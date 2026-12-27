import { describe, expect, it } from 'vitest';
import { defaultTuning } from '../src/core/tuning';
import { LOB, PYLON_TOP, loftOf, shutterFor, shotOf, passOf, powerOf, STRIKE, ENERGY, INJURY, INJURY_TICKS, SYNERGY, synergy, damageOf, ARENA, BALL_R, BREAKER, BREAKERS, OVERLOAD, LOCKDOWN, SURGE, DEAD_WEIGHT, SPOTS, SHUTTER, SHUTTERS, multiplier, shutterShut, NO_INPUT, attackDir, createMatch, faceOff, step, type GameEvent, type Input, type Match } from '../src/core/match';
import { aiInputs } from '../src/core/ai';
import { COACH, order } from '../src/core/coach';
import { CINDERFALL } from '../src/core/invited';
import { linkFor } from '../src/core/links';
import { play } from '../src/core/session';
import { FULL, LEVELS, skillOf } from '../src/core/skill';
import { ANVIL, ARCHETYPE, CLUBS, VESPERA, type Attributes, type Role, type Squad } from '../src/core/squads';
import { layoutOf } from '../src/game/layout';

const idle = NO_INPUT;
const NEUTRAL: Attributes = { AGR: 70, ATT: 70, DEF: 70, SPD: 70, THR: 70, POW: 70, STA: 70, INT: 70 };
/** One player a side with neutral attributes, already in play: the validated feel of The Hit. */
function duel(attrs: [Attributes, Attributes] = [NEUTRAL, NEUTRAL], role: Role = 'Striker'): Match {
  const squad = (attr: Attributes): Squad => ({ club: '', short: '', members: [{ role, number: 1, home: [-9, 0], attr }] });
  const m = createMatch(1, [squad(attrs[0]), squad(attrs[1])]);
  m.phase = 'play'; Object.assign(m.players[0], { x: -9, y: 0 }); Object.assign(m.players[1], { x: 12, y: 0 });
  return m;
}
const run = (m: Match, n: number, f: (i: number) => Input[]) => {
  const out: GameEvent[] = [];
  for (let i = 0; i < n; i++) { step(m, f(i)); out.push(...m.events); }
  return out;
};

describe('ball', () => {
  it('a tap passes low, a hold passes a lob', () => {
    for (const [ticks, lob] of [[3, false], [20, true]] as const) {
      const m = duel(); m.ball.owner = 0;
      const ev = run(m, ticks + 1, (i) => [{ ...idle, fire: i < ticks }, idle]);
      expect(ev.find((e) => e.type === 'shot')).toMatchObject({ lob });
      expect(m.ball.owner).toBe(-1);
    }
  });
  it('the longer the pass is held, the higher and the farther it goes, up to a point', () => {
    const lob = (ticks: number) => { const m = duel(); m.active = 0; m.players[1].y = 14; m.ball.owner = 0; let top = 0, land = 0; for (let i = 0; i < ticks + 90; i++) { step(m, [{ ...idle, fire: i < ticks }, idle]); top = Math.max(top, m.ball.z); if (!land && i > ticks + 5 && m.ball.z === 0) land = m.ball.x; } return { top, land }; };
    const [short, mid, long, longer] = [LOB.from, LOB.from + LOB.time / 2, LOB.from + LOB.time, 90].map(lob);
    expect(short.top).toBeGreaterThan(SHUTTER.height); expect(mid.top).toBeGreaterThan(short.top + 0.5); expect(long.top).toBeGreaterThan(mid.top + 0.5); expect(long.land).toBeGreaterThan(short.land + 4); expect(longer.top).toBeCloseTo(long.top, 5);
  });
  it('a high lob flies over a pylon, a low ball never does', () => {
    const over = (z: number) => { const m = duel(); m.players[0].y = m.players[1].y = 14; const py = m.pylons[0]; Object.assign(m.ball, { x: py.x - 3, y: py.y, z, vx: 25, vz: 3, shooter: 0 }); return run(m, 15, () => [idle, idle]).some((e) => e.type === 'pylon'); };
    expect(over(PYLON_TOP + 0.5)).toBe(false); expect(over(0.6)).toBe(true);
  });
  it('aftertouch bends the shot without speeding it up', () => {
    const shoot = (curve: boolean) => {
      const m = duel(); m.players[1].y = 14; m.ball.owner = 0;
      run(m, 25, (i) => [{ x: 0, y: i > 2 ? 1 : 0, fire: i < 2, sprint: false, curve }, idle]);
      return { y: m.ball.y, v: Math.hypot(m.ball.vx, m.ball.vy) };
    };
    const straight = shoot(false), bent = shoot(true);
    expect(Math.abs(straight.y)).toBeLessThan(0.1);
    expect(bent.y).toBeGreaterThan(2);
    expect(bent.v).toBeCloseTo(straight.v, 5);
  });
  it('FIRE pressed just before the ball arrives shoots on reception', () => {
    const m = duel(); m.players[1].y = 14;
    Object.assign(m.ball, { x: -6.8, y: 0, vx: -12 });
    const ev = run(m, 10, (i) => [{ ...idle, fire: i === 0 }, idle]);
    expect(ev.map((e) => e.type)).toEqual(['pickup', 'shot']);
  });
  it('a pylon scores until it breaks on the third hit, then deflects the ball', () => {
    const hit = (hits: number) => {
      const m = duel(); m.players[0].y = 14; m.players[1].y = 14; m.pylons[0].hits = hits;
      Object.assign(m.ball, { x: -9, y: -8, vx: -20, shooter: 0 });
      const ev = run(m, 25, () => [idle, idle]);
      return { m, ev: ev.find((e) => e.type === 'pylon') };
    };
    const third = hit(2), after = hit(3);
    expect(third.ev).toMatchObject({ hits: 3, scored: true }); expect(third.m.score).toEqual([2, 0]);
    expect(Math.abs(third.m.ball.vy)).toBeLessThan(0.01);
    expect(after.ev).toMatchObject({ scored: false }); expect(after.m.score).toEqual([0, 0]);
    expect(Math.abs(after.m.ball.vy)).toBeGreaterThan(5);
  });
});

describe('goals', () => {
  const shootAt = (y: number, z = 0) => {
    const m = duel(); m.players[1].y = 14; Object.assign(m.ball, { x: 27, y, z, vx: 30, vz: z ? 3 : 0, shooter: 0 });
    return { m, ev: run(m, 12, () => [idle, idle]) };
  };
  it('counts between the posts only', () => {
    expect(shootAt(0).m.score).toEqual([10, 0]);
    expect(shootAt(6).m.score).toEqual([0, 0]);
    expect(shootAt(0, 3).m.score).toEqual([0, 0]);
  });
  it('everyone pulls up after a goal, whatever the sticks say', () => {
    const m = duel(); m.players[1].y = 14; Object.assign(m.players[0], { vx: 9 }); Object.assign(m.ball, { x: 27, y: 0, vx: 30, shooter: 0 });
    run(m, 60, () => [{ ...idle, x: -1, sprint: true }, { ...idle, x: 1 }]); expect(m.phase).toBe('goal');
    for (const p of m.players) expect(Math.hypot(p.vx, p.vy)).toBeLessThan(0.1);
  });
  it('goes back to kickoff, then play', () => {
    const { m } = shootAt(0); const seen = new Set<string>();
    run(m, 380, () => { seen.add(m.phase); return [idle, idle]; });
    expect([...seen]).toEqual(['goal', 'kickoff', 'play']);
  });
});

describe('tackle', () => {
  const clash = (sprint: boolean, victim = NEUTRAL) => {
    const m = duel([NEUTRAL, victim]); m.ball.owner = 1; m.players[1].x = -1;
    const ev = run(m, 40, (i) => [{ x: 1, y: 0, sprint, fire: false, strike: i >= 22, curve: false }, idle]);
    return { m, hit: ev.find((e) => e.type === 'tackle') };
  };
  it('strips the ball; a sprinting tackle is heavy', () => {
    expect(clash(false).hit).toMatchObject({ heavy: false, stripped: true, victim: 1 });
    expect(clash(true).hit).toMatchObject({ heavy: true, stripped: true, victim: 1 });
  });
  it('a Tank shrugs off a weak tackle and keeps the ball', () => {
    const weak = duel([ARCHETYPE.Playmaker, ARCHETYPE.Tank]); weak.ball.owner = 1; weak.players[1].x = -7;
    const ev = run(weak, 20, (i) => [{ ...idle, x: 1, strike: i === 1 }, { ...idle, x: 1 }]);
    expect(ev.find((e) => e.type === 'tackle')).toMatchObject({ stripped: false });
    expect(weak.ball.owner).toBe(1);
  });
  it('power follows the closing speed: head-on beats a chase from behind', () => {
    const power = (away: number) => {
      const m = duel(); m.players[0].x = -4; m.players[1].x = away > 0 ? -1 : 3; m.ball.y = 12;
      const hit = run(m, 40, (i) => [{ x: 1, y: 0, sprint: true, fire: false, strike: i >= 14, curve: false }, { ...idle, x: away, sprint: true }]).find((e) => e.type === 'tackle');
      return hit?.type === 'tackle' ? hit.power : NaN;
    };
    expect(power(1)).toBeLessThan(0.35); expect(power(-1)).toBeGreaterThan(0.8);
  });
  it('a missed tackle leaves the player exposed', () => {
    const m = duel(); m.players[1].y = 14;
    run(m, 19, (i) => [{ ...idle, y: -1, strike: i === 0 }, idle]);
    expect(m.players[0].mode).toBe('recover');
  });
});

describe('difficulty', () => {
  it('changes the habits of the opponents only, and only when a person plays', () => {
    const m = createMatch(3); m.skill = LEVELS[0].skill; m.active = 7;
    expect(skillOf(m, m.players[10])).toBe(LEVELS[0].skill); expect(skillOf(m, m.players[3])).toBe(FULL);
    m.active = -1; expect(skillOf(m, m.players[10])).toBe(FULL);
  });
  it('an easier opponent warns longer before he tackles', () => {
    const warning = (level: number) => {
      const m = createMatch(3); m.phase = 'play'; m.skill = LEVELS[level].skill; m.active = 7; m.ball.owner = 7; m.overload.wait = 9999;
      m.players.forEach((p, i) => Object.assign(p, { x: (p.team ? 24 : -28), y: -15 + (i % 9) * 0.1 })); Object.assign(m.players[7], { x: 0, y: 5 }); Object.assign(m.players[12], { x: 2.4, y: 5 });
      for (let i = 0; i < 200; i++) { step(m, aiInputs(m).map((q, id) => (id === 7 ? idle : q))); if (m.events.some((e) => e.type === 'lunge' && e.by === 12)) return i; } return 999;
    };
    expect(warning(0)).toBeGreaterThan(warning(1)); expect(warning(1)).toBeGreaterThan(warning(2)); expect(warning(0)).toBeLessThan(200);
  });
});

describe('slide', () => {
  const hold = (m: Match, n: number, from = 0, other: Input = idle) => run(m, n, (i) => [{ ...idle, x: 1, fire: i >= from }, other]);
  it('has its own button: a tackle kept down stays a tackle', () => {
    const kinds = (key: 'fire' | 'strike') => { const m = duel(); m.players[1].y = 14; return run(m, 30, () => [{ ...idle, x: 1, [key]: true }, idle]).map((e) => e.type).filter((e) => e === 'lunge' || e === 'slide'); };
    expect(kinds('strike')).toEqual(['lunge']); expect(kinds('fire')).toEqual(['slide']);
  });
  it('only a person shoots what he reaches: an opponent who meant to tackle does not', () => {
    const asked = (active: number) => { const m = duel(); m.active = active; Object.assign(m.ball, { x: -7, y: 0, z: 0.3, owner: -1 }); step(m, [{ ...idle, strike: true }, idle]); expect(m.players[0].buffer).toBeGreaterThan(0); return m.players[0].first; };
    expect(asked(0)).toBe('shot'); expect(asked(-1)).toBe('pass');
  });
  it('saves a charge that is about to miss, never one that lands', () => {
    const kinds = (x: number, y: number) => { const m = duel(); m.ball.owner = 1; Object.assign(m.players[1], { x, y }); return run(m, 40, (i) => [{ ...idle, x: 1, strike: i === 0, fire: i > 0 }, idle]).map((e) => e.type); };
    const miss = kinds(12, 14), hit = kinds(-7, 0); expect(miss).toContain('slide'); expect(hit).toContain('tackle'); expect(hit).not.toContain('slide');
  });
  it('takes the legs of a Tank and frees the ball, for little harm', () => {
    const m = duel([ARCHETYPE.Playmaker, ARCHETYPE.Tank]); m.ball.owner = 1; m.players[1].x = -4.5;
    const trip = hold(m, 40).find((e) => e.type === 'trip');
    expect(trip).toMatchObject({ victim: 1, stripped: true, clean: false }); expect(m.ball.owner).not.toBe(1);
    expect(m.players[1].energy).toBeGreaterThan(ENERGY.full * 0.9);
  });
  it('a Disruptor comes up with the ball, and letting go of the button does not shoot it', () => {
    const m = duel([NEUTRAL, NEUTRAL], 'Disruptor'); m.ball.owner = 1; m.players[1].x = -4.5;
    const ev = run(m, 90, (i) => [{ ...idle, x: 1, fire: i < 60 }, idle]);
    expect(ev.find((e) => e.type === 'trip')).toMatchObject({ clean: true }); expect(m.ball.owner).toBe(0); expect(ev.some((e) => e.type === 'shot')).toBe(false);
  });
  it('missing one leaves the man on the floor longer than a missed charge', () => {
    const up = (key: 'fire' | 'strike') => { const m = duel(); m.players[1].y = 14; let n = 0; run(m, 120, (i) => { if (m.players[0].mode !== 'free') n++; return [{ ...idle, x: 1, [key]: i < 3 }, idle]; }); return n; };
    expect(up('fire')).toBeGreaterThan(up('strike') + 4);
  });
  it('is as long as the man is made for it: speed, technique, weight and wear', () => {
    const far = (role: Role, change: Partial<Attributes> = {}, energy = ENERGY.full) => { const m = duel([{ ...ARCHETYPE[role], ...change }, NEUTRAL], role); Object.assign(m.players[0], { x: -20, energy }); m.players[1].y = 14; let from = 0; for (let i = 0; i < 90; i++) { step(m, [{ ...idle, x: 1, fire: true }, idle]); if (m.events.some((e) => e.type === 'slide')) from = m.players[0].x; if (from && m.players[0].mode === 'recover') break; } return m.players[0].x - from; };
    const [tank, striker, disruptor] = (['Tank', 'Striker', 'Disruptor'] as const).map((q) => far(q));
    expect(tank).toBeLessThan(3.8); expect(striker).toBeGreaterThan(tank + 0.8); expect(disruptor).toBeGreaterThan(striker + 0.4); expect(disruptor).toBeLessThan(6);
    expect(far('Enforcer', { SPD: 90 })).toBeGreaterThan(far('Enforcer') + 0.4); expect(far('Enforcer', { ATT: 40, AGR: 40 })).toBeLessThan(far('Enforcer') - 0.8);
    expect(far('Striker', {}, 0)).toBeLessThan(striker);
  });
  it('leaves a bystander alone and goes for the carrier behind him', () => {
    const m = duel(); const extra = { ...m.players[1], id: 2, attr: { ...NEUTRAL } }; m.players.push(extra); m.brains.push({ ...m.brains[1] });
    m.ball.owner = 1; Object.assign(m.players[1], { x: -4.5, y: 0 }); Object.assign(extra, { x: -5.7, y: 1.25 });
    const trips = run(m, 60, () => [{ ...idle, x: 1, fire: true }, idle, idle]).filter((e) => e.type === 'trip');
    expect(trips).toHaveLength(1); expect(trips[0]).toMatchObject({ victim: 1, stripped: true });
  });
  it('turns to a carrier off to the side, never to one right behind', () => {
    const won = (x: number, y: number) => { const m = duel(); Object.assign(m.players[1], { x, y }); m.ball.owner = 1; return hold(m, 60).some((e) => e.type === 'trip' && e.stripped); };
    expect(won(-6, 5)).toBe(true); expect(won(-17, 0)).toBe(false);
  });
  it('gathers a loose ball on the floor, never one overhead', () => {
    for (const [z, owner] of [[0.3, 0], [4, -1]] as const) { const m = duel(); m.players[1].y = 14; Object.assign(m.ball, { x: -5.5, y: 0.6, z, vx: 0, vy: 0, vz: 0, owner: -1 }); let mine = -1; for (let i = 0; i < 26; i++) { step(m, [{ ...idle, x: 1, fire: true }, idle]); if (z > 1) { m.ball.z = z; m.ball.vz = 0; } if (m.ball.owner === 0) mine = 0; } expect(mine).toBe(owner); }
  });
});

describe('the shot', () => {
  const ready = () => { const m = duel(); m.players[1].y = 14; m.ball.owner = 0; return m; };
  const loose = (ticks: number) => { const m = ready(), e = run(m, ticks + 1, (i) => [{ ...idle, strike: i < ticks }, idle]).find((q) => q.type === 'shot'); return e?.type === 'shot' ? e.speed : 0; };
  it('leaves harder the longer it is held, up to a limit', () => {
    const tap = loose(3), half = loose(19), full = loose(STRIKE.late + STRIKE.time), more = loose(120);
    expect(half).toBeGreaterThan(tap + 3); expect(full).toBeGreaterThan(half + 3); expect(more).toBeCloseTo(full, 5); expect(powerOf(0)).toBe(0);
  });
  it('costs the legs while it builds, and is lost with the ball', () => {
    const far = (strike: boolean) => { const m = ready(); run(m, 60, () => [{ ...idle, x: 1, sprint: true, strike }, idle]); return m.players[0].x; }; expect(far(true)).toBeLessThan(far(false) - 2);
    const m = ready(); Object.assign(m.players[1], { x: -6.5, y: 0, fx: -1 }); const ev = run(m, 40, (i) => [{ ...idle, strike: true }, { ...idle, x: -1, strike: i === 2 }]);
    expect(ev.some((e) => e.type === 'tackle')).toBe(true); expect(ev.some((e) => e.type === 'shot')).toBe(false); expect(m.players[0].strikeHeld).toBeLessThan(40);
  });
  it('goes for the goal, where a pass goes to a mate', () => {
    const m = createMatch(3); m.phase = 'play'; const p = m.players[7], o = m.players[8]; Object.assign(p, { x: 12, y: 0, fx: 1, fy: 0 }); Object.assign(o, { x: 20, y: 5, vx: 0, vy: 0 }); m.ball.owner = 7;
    const k = passOf(m, p, false, defaultTuning), g = shotOf(m, p, idle, defaultTuning); expect(k.y / k.x).toBeCloseTo(5 / 8, 1); expect(Math.abs(p.y + (g.y / g.x) * (ARENA.halfX - p.x))).toBeLessThan(2.9);
  });
  it('bends in flight on either button, and never sends the shooter to the floor', () => {
    for (const key of ['fire', 'strike'] as const) { const m = ready(); m.active = 0; const ev = run(m, 25, (i) => [{ ...idle, y: i > 3 ? 1 : 0, strike: i < 2, ...(i > 3 ? { [key]: true } : {}) }, idle]); expect(m.ball.y).toBeGreaterThan(2); expect(ev.some((e) => e.type === 'slide' || e.type === 'lunge')).toBe(false); }
  });
});

describe('breakers', () => {
  /** Player 0 sends the ball straight at a breaker. */
  const bank = (m: Match, index: number, team = 0) => { const q = BREAKERS[index], s = Math.sign(q.y); Object.assign(m.ball, { x: q.x, y: q.y - s * 3, z: 0.6, vx: 0, vy: s * 25, vz: 0, owner: -1, shooter: team }); return run(m, 12, () => [idle, idle]); };
  const quiet = () => { const m = duel(); m.players[0].x = -28; m.players[1].x = 28; m.players[0].y = m.players[1].y = 10; return m; };
  it('takes the colour of whoever hits it, and can be taken back', () => {
    const m = quiet();
    expect(bank(m, 0).find((e) => e.type === 'breaker')).toMatchObject({ index: 0, team: 0, held: 1 });
    expect(bank(m, 0).some((e) => e.type === 'breaker')).toBe(false);
    bank(m, 0, 1); expect(m.breakers).toEqual([1, -1, -1]);
  });
  it('springs back on its own, and a new owner starts the clock again', () => {
    const m = quiet(); bank(m, 0); m.springs[0] = 40; bank(m, 0, 1); expect(m.breakers[0]).toBe(1); expect(m.springs[0]).toBeGreaterThan(BREAKER.holds - 13);
    Object.assign(m.ball, { x: 0, y: 0, vx: 0, vy: 0, shooter: -1 }); m.springs[0] = 3;
    expect(run(m, 5, () => [idle, idle]).filter((e) => e.type === 'spring')).toHaveLength(1); expect(m.breakers[0]).toBe(-1); expect(multiplier(m, 1)).toBe(1);
  });
  it('a slow ball, a loose ball or bare wall throws nothing', () => {
    const m = quiet();
    bank(m, 0, -1); expect(m.breakers[0]).toBe(-1);
    Object.assign(m.ball, { x: 8, y: -14, vx: 0, vy: -25, shooter: 0 }); run(m, 12, () => [idle, idle]); expect(m.breakers).toEqual([-1, -1, -1]);
  });
  it('two are worth x1.5, three x2, on goals and pylons, and a goal clears them', () => {
    for (const [held, goal, pylon] of [[1, 10, 2], [2, 15, 3], [3, 20, 4]] as const) {
      const m = quiet(); for (let i = 0; i < held; i++) bank(m, i);
      expect(multiplier(m, 0)).toBe(goal / 10); expect(multiplier(m, 1)).toBe(1);
      Object.assign(m.ball, { x: -14, y: -3, z: 0.6, vx: 0, vy: -20, shooter: 0 }); run(m, 20, () => [idle, idle]); expect(m.score[0]).toBe(pylon);
      Object.assign(m.ball, { x: 27, y: 0, z: 0, vx: 30, vy: 0, owner: -1, shooter: 0 }); run(m, 12, () => [idle, idle]); expect(m.score[0]).toBe(pylon + goal);
      run(m, 290, () => [idle, idle]); expect(m.breakers).toEqual([-1, -1, -1]);
    }
  });
});

describe('a chain of breakers', () => {
  const bank = (m: Match, index: number, team: number) => { const q = BREAKERS[index], s = Math.sign(q.y); Object.assign(m.ball, { x: q.x, y: q.y - s * 3, z: 0.6, vx: 0, vy: s * 25, vz: 0, owner: -1, shooter: team }); run(m, 12, () => [idle, idle]); };
  it('winds up again those the team already holds, never those of the others', () => {
    const m = duel(); m.players[0].y = m.players[1].y = 0; bank(m, 0, 0); m.springs[0] = 60; bank(m, 1, 1); expect(m.springs[0]).toBeLessThan(60);
    bank(m, 2, 0); expect(m.springs[0]).toBeGreaterThan(BREAKER.holds - 13); expect(multiplier(m, 0)).toBe(1.5);
  });
  it('is what a carrier aims at when he faces it, and not when he faces away', () => {
    const m = createMatch(3), p = m.players[6]; m.players.forEach((q, i) => { if (i !== 6) Object.assign(q, { x: -25, y: 10 }); }); Object.assign(p, { x: 18, y: -9, fx: 0, fy: -1 }); m.ball.owner = 6;
    expect(shotOf(m, p, idle, defaultTuning).breaker).toBe(2); p.fy = 1; expect(shotOf(m, p, idle, defaultTuning).breaker).toBeUndefined();
  });
});

describe('shutters', () => {
  const shut = (up: boolean) => { const m = duel(); m.players[0].y = m.players[1].y = 14; m.gate = up ? SHUTTER.open + 5 : 60; expect(shutterShut(m, 0)).toBe(up); return m; };
  const fire = (up: boolean, z = 0.6, vz = 0) => { const m = shut(up); Object.assign(m.ball, { x: -5, y: SHUTTERS[0].y, z, vx: 30, vz, shooter: 0 }); run(m, 25, () => [idle, idle]); return m.ball.x; };
  it('stops a low shot, lets it through when down, and a lob clears it', () => {
    expect(fire(true)).toBeLessThan(-0.5); expect(fire(false)).toBeGreaterThan(2); expect(fire(true, 1.5, 9)).toBeGreaterThan(2);
  });
  it('a pass held long enough goes over from anywhere, even leaning on it, and lands on the mate behind', () => {
    for (const from of [-0.9, -2, -4, -8]) for (const to of [2.5, 5, 9]) {
      const m = createMatch(3); m.phase = 'play'; m.gate = SHUTTER.open + 5; m.active = 6; m.players.forEach((q) => Object.assign(q, { x: q.team ? 25 : -25, y: 14 }));
      const y = SHUTTERS[0].y, p = m.players[6]; Object.assign(p, { x: from, y, fx: 1, fy: 0 }); Object.assign(m.players[7], { x: to, y }); m.ball.owner = 6; m.ball.x = from + 0.75; m.ball.y = y;
      const n = LOB.from + LOB.time, ev = run(m, n + 80, (i) => m.players.map((q) => (q.id === 6 && i < n ? { ...idle, fire: true } : idle)));
      expect(ev.filter((e) => e.type === 'clang'), `${from} to ${to}`).toEqual([]); expect(ev.find((e) => e.type === 'pickup'), `${from} to ${to}`).toMatchObject({ by: 7 });
    }
  });
  it('is told in advance: a tap hits it, a short lob too from up close, a long one goes over', () => {
    const m = shut(true), p = m.players[0]; Object.assign(p, { x: -2, y: SHUTTERS[0].y, fx: 1, fy: 0 }); m.ball.owner = 0; m.ball.x = -1.25; m.ball.y = p.y;
    const say = (held: number) => shutterFor(m, passOf(m, p, held >= LOB.from, defaultTuning, loftOf(held)), defaultTuning);
    expect([say(3), say(LOB.from), say(LOB.from + LOB.time)]).toEqual(['hit', 'hit', 'over']); m.gate = 60; expect(say(3)).toBeUndefined();
  });
  it('stops a sprinting player, and the gaps stay open', () => {
    const dash = (y: number) => { const m = shut(true); Object.assign(m.players[0], { x: -6, y }); run(m, 70, () => [{ ...idle, x: 1, sprint: true }, idle]); return m.players[0].x; };
    expect(dash(SHUTTERS[0].y)).toBeLessThan(-0.8); expect(dash(0)).toBeGreaterThan(2);
  });
  it('announces itself, and both rise together', () => {
    const m = duel(); m.players[0].y = m.players[1].y = 14; const ev = run(m, SHUTTER.period * 2, () => { m.ball.vx = 0; return [idle, idle]; }).filter((e) => e.type === 'shutter' && e.index === 0).map((e) => (e.type === 'shutter' ? e.move : ''));
    expect(ev).toEqual(['warn', 'shut', 'open', 'warn', 'shut', 'open']);
    m.gate = SHUTTER.open + 5; expect([shutterShut(m, 0), shutterShut(m, 1)]).toEqual([true, true]); m.gate = 60; expect([shutterShut(m, 0), shutterShut(m, 1)]).toEqual([false, false]);
  });
});

describe('overloads', () => {
  it('is announced, offered on the halfway line, then withdrawn', () => {
    const m = duel(); m.overload.wait = 1; m.players[1].x = 20;
    const ev = run(m, OVERLOAD.arm + OVERLOAD.stay + 5, () => [idle, idle]).filter((e) => e.type === 'overload');
    expect(ev.map((e) => e.move)).toEqual(['warn', 'up', 'gone']); expect(m.overload.wait).toBeGreaterThan(OVERLOAD.gap - 10);
  });
  it('goes to the first one over it, once it is up, for five seconds', () => {
    const m = duel(); Object.assign(m.overload, { kind: DEAD_WEIGHT, spot: 1, age: -10 }); Object.assign(m.players[1], { x: 0.5, y: 0 }); m.ball.x = 25;
    expect(run(m, 8, () => [idle, idle]).some((e) => e.type === 'overload')).toBe(false);
    const ev = run(m, 305, () => [idle, idle]).filter((e) => e.type === 'overload');
    expect(ev.map((e) => e.move)).toEqual(['up', 'taken', 'end']); expect(ev[1]).toMatchObject({ team: 1, by: 1 });
  });
  it('Lockdown stops shots and runs at the goal of whoever took it, and only that one', () => {
    const shoot = (team: 0 | 1) => { const m = duel(); m.power[team][LOCKDOWN] = 200; m.players[1].y = 14; Object.assign(m.ball, { x: 24, y: 0, z: 0.6, vx: 34, shooter: 0 }); return { ev: run(m, 25, () => [idle, idle]), m }; };
    const mine = shoot(1); expect(mine.m.score).toEqual([0, 0]); expect(mine.ev.some((e) => e.type === 'clang')).toBe(true);
    expect(shoot(0).m.score).toEqual([10, 0]);
    const m = duel(); m.power[1][LOCKDOWN] = 200; m.players[1].y = 14; Object.assign(m.players[0], { x: 26, y: 0 }); m.ball.owner = 0;
    run(m, 90, () => [{ ...idle, x: 1 }, idle]); expect(m.score).toEqual([0, 0]);
  });
  it('Surge strikes down the first opponent to touch the ball, once, and a friend not at all', () => {
    const m = duel(); m.power[0][SURGE] = 200; Object.assign(m.ball, { x: 5, y: 0, z: 0.6, vx: 25, shooter: 0 });
    const ev = run(m, 40, () => [idle, idle]); expect(ev.filter((e) => e.type === 'shock')).toHaveLength(1); expect(m.players[1].mode).toBe('down'); expect(m.power[0][SURGE]).toBe(0);
    const f = duel(); f.power[0][SURGE] = 200; Object.assign(f.ball, { x: -13, y: 0, z: 0.6, vx: 14 }); run(f, 30, () => [idle, idle]); expect(f.ball.owner).toBe(0);
  });
  it('Surge punishes whoever tackles the carrier, who keeps the ball', () => {
    const m = duel(); m.power[0][SURGE] = 200; Object.assign(m.players[1], { x: -6, y: 0, fx: -1, fy: 0 }); m.ball.owner = 0;
    const ev = run(m, 20, (i) => [idle, { ...idle, strike: i === 1 }]); expect(ev.some((e) => e.type === 'shock')).toBe(true); expect(m.ball.owner).toBe(0); expect(m.players[0].mode).toBe('free');
  });
  it('a charged shot fells the keeper but does not go in by itself', () => {
    const m = duel(undefined, 'Goalkeeper'); m.power[0][SURGE] = 200; Object.assign(m.players[1], { x: 28, y: 0 }); Object.assign(m.ball, { x: 18, y: 0, z: 0.6, vx: 34, shooter: 0 });
    run(m, 60, () => [idle, idle]); expect(m.players[1].mode).toBe('down'); expect(m.score).toEqual([0, 0]);
  });
  it('Dead Weight slows the other side only, and a new kickoff clears everything', () => {
    const m = duel(); m.power[0][DEAD_WEIGHT] = 250; m.players[0].y = 14; m.players[1].y = -14; m.ball.x = 25; m.ball.y = 5;
    run(m, 60, () => [{ ...idle, x: 1 }, { ...idle, x: -1 }]); expect(-m.players[1].vx / m.players[0].vx).toBeCloseTo(OVERLOAD.slow, 2);
    m.phase = 'goal'; m.timer = 1; run(m, 1, () => [idle, idle]); expect(m.power.flat().every((n) => n === 0)).toBe(true); expect(SPOTS.reduce((n, s) => n + s.y, 0)).toBe(0);
  });
});

describe('mass and keeper', () => {
  it('a Tank takes longer than a Striker to get going', () => {
    const covered = (role: Role) => { const m = duel(undefined, role); m.players[1].y = 14; m.ball.y = 12; run(m, 12, () => [{ ...idle, x: 1 }, idle]); return m.players[0].x + 9; };
    expect(covered('Tank')).toBeLessThan(covered('Striker') * 0.85);
  });
  it('a hard ball bounces off a body instead of passing through', () => {
    const m = duel(); m.players[0].y = 14; m.players[1].x = 0; Object.assign(m.ball, { x: -5, y: 0, z: 0.5, vx: 33, vy: 0, shooter: 0 });
    const ev = run(m, 25, () => [idle, idle]);
    expect(ev.some((e) => e.type === 'body' && e.by === 1)).toBe(true); expect(m.ball.x).toBeLessThan(2);
  });
  /** Forty shots at a standing keeper, `off` metres beside him: what became of each. */
  const barrage = (off: number) => { const out: { how?: string; vx: number; vy: number; z: number; goal: boolean }[] = []; for (let seed = 1; seed <= 40; seed++) {
    const m = duel(undefined, 'Goalkeeper'); m.rng = seed * 7919; m.players[0].y = 14; Object.assign(m.players[1], { x: 27, y: 0, fx: -1, fy: 0 }); Object.assign(m.ball, { x: 20, y: off, z: 0.8, vx: 33, vy: 0, vz: 1, shooter: 0 });
    let r = { vx: 0, vy: 0, z: 0 } as (typeof out)[number]; for (let i = 0; i < 40; i++) { step(m, [idle, idle]); const e = m.events.find((q) => q.type === 'save'); if (e?.type === 'save' && !r.how) r = { ...r, how: e.how, vx: m.ball.vx, vy: m.ball.vy }; if (m.events.some((q) => q.type === 'goal')) { r.goal = true; break; } } out.push(r);
  } return out; };
  it('no shot goes through a keeper: at the body it is stopped, every time', () => {
    const all = barrage(0); expect(all.every((r) => r.how && r.how !== 'touched')).toBe(true); expect(all.some((r) => r.goal)).toBe(false);
    for (const r of all) if (r.how === 'spilled' || r.how === 'beaten') expect(r.vx).toBeLessThan(0);
  });
  it('at arm\'s length fingers may only slow it and bend it away from him', () => {
    const bent = barrage(1).filter((r) => r.how === 'touched'); expect(bent.length).toBeGreaterThan(2);
    for (const r of bent) { expect(r.vx).toBeGreaterThan(0); expect(r.vx).toBeLessThan(29); expect(r.vy).toBeGreaterThan(0); }
  });
  it('a keeper goes down at the feet of a carrier and comes up with the ball', () => {
    const m = createMatch(4); m.phase = 'play'; m.overload.wait = 9999; const k = m.players.find((p) => p.team === 1 && p.role === 'Goalkeeper')!, s = m.players.find((p) => p.team === 0 && p.role === 'Striker')!;
    m.players.forEach((p, i) => { if (p !== k && p !== s) Object.assign(p, { x: -20, y: -12 + i }); }); Object.assign(k, { x: 27, y: 0 }); Object.assign(s, { x: 21, y: 0.5 }); m.ball.owner = s.id; let won = false, down = false;
    for (let i = 0; i < 90 && !won; i++) { step(m, aiInputs(m).map((q, id) => (id === s.id ? { ...idle, x: 1 } : q))); if (m.events.some((e) => e.type === 'slide' && e.by === k.id)) down = true; won = m.ball.owner === k.id; }
    expect(down).toBe(true); expect(won).toBe(true);
  });
  it('a diving keeper stops a shot that beats a standing one', () => {
    const shots = (dive: boolean) => { let stopped = 0; for (let seed = 1; seed <= 40; seed++) {
      const m = duel(undefined, 'Goalkeeper'); m.rng = seed * 7919; m.players[0].y = 14; Object.assign(m.players[1], { x: 28, y: 0, fx: -1, fy: 0 });
      Object.assign(m.ball, { x: 12, y: 0, z: 0.8, vx: 31, vy: 4.6, vz: 5, shooter: 0 });
      if (run(m, 45, (i) => [idle, dive && i === 14 ? { ...idle, dive: { vy: 8, z: 1 } } : idle]).some((e) => e.type === 'save')) stopped++;
    } return stopped; };
    const standing = shots(false), diving = shots(true); expect(diving).toBeGreaterThan(standing + 10);
  });
});

describe('team sense', () => {
  /** Boilermen Striker with the ball, Anvil defending the right-hand goal. */
  const attack = (x: number, y: number) => { const m = createMatch(5); m.phase = 'play'; const s = m.players.find((p) => p.team === 0 && p.role === 'Striker')!; Object.assign(s, { x, y }); m.ball.owner = s.id; m.active = s.id; return { m, s }; };
  it('someone stands in the line of a shot', () => {
    const { m, s } = attack(14, 3);
    for (const p of m.players) if (p.team === 1 && p.role !== 'Goalkeeper') Object.assign(p, { x: 20, y: p.y });
    const off = () => Math.min(...m.players.filter((p) => p.team === 1 && p.role !== 'Goalkeeper' && p.x > s.x).map((p) => Math.abs((p.x - s.x) * -s.y - (p.y - s.y) * (30 - s.x)) / Math.hypot(30 - s.x, s.y)));
    for (let i = 0; i < 50; i++) { step(m, aiInputs(m).map((q, id) => (id === s.id ? idle : q))); if (m.ball.owner !== s.id) return; }
    expect(off()).toBeLessThan(1);
  });
  it('a carrier pressed by a person gets rid of the ball sooner than one pressed by the machine', () => {
    const kept = (human: boolean) => { let sum = 0; for (let g = 0; g < 60; g++) {
      const m = createMatch(100 + g); m.phase = 'play'; const c = m.players.find((p) => p.team === 1 && p.role === 'Playmaker')!, foe = m.players.find((p) => p.team === 0 && p.role === 'Disruptor')!;
      Object.assign(c, { x: 4, y: 0 }); Object.assign(foe, { x: 0.5, y: 0 }); m.ball.owner = c.id; m.active = human ? foe.id : -1;
      let i = 0; for (; i < 60 && m.ball.owner === c.id; i++) { m.active = human ? foe.id : -1; step(m, aiInputs(m).map((q, id) => (id === foe.id ? idle : q))); } sum += i;
    } return sum / 60; };
    expect(kept(true)).toBeLessThan(kept(false) - 4);
  });
});

describe('a carrier shut in a corner', () => {
  /** Where all eighteen stood in match 102013, Whitlock in the corner, mirrored to the corner at +x, +y. */
  const HIS = [[-27, 0.4], [5.3, -3.1], [6, 9.8], [15.3, -5.8], [13.8, 4.6], [15.7, 14.6], [24.7, -9.1], [25.6, 7.1], [29.41, 16.45]];
  const THEIRS = [[28.6, 2], [27.86, 16.4], [29.4, 12.4], [29.04, 15.31], [24.8, 6.2], [24.9, -5.1], [12.1, 11.1], [16.4, 4.1], [12.1, -4.1]];
  it.each([[-1, -1], [-1, 1], [1, -1], [1, 1]])('gives the ball up instead of standing there, corner %i, %i', (sx, sy) => {
    const team = attackDir(createMatch(3), 0) === sx ? 0 : 1, m = createMatch(3, team ? [ANVIL, VESPERA] : [VESPERA, ANVIL]); m.phase = 'play';
    m.players.forEach((p, i) => { const [x, y] = (p.team === team ? HIS : THEIRS)[i % 9]; p.x = x * sx; p.y = y * sy; m.brains[i].cooldown = 600; });
    const c = m.players[team * 9 + 8]; m.ball.owner = c.id; m.brains[c.id].held = 60;
    let i = 0; for (; i < 200 && m.ball.owner === c.id; i++) play(m); expect(i).toBeLessThan(115);
  });
  const stands = (m: Match): number => {
    let owner = -1, x = 0, y = 0, still = 0, worst = 0;
    while (m.phase !== 'over') {
      play(m); const p = m.players[m.ball.owner];
      if (m.phase !== 'play' || !p || p.id !== owner || Math.hypot(p.x - x, p.y - y) > 0.5) { still = 0; owner = m.ball.owner; x = p?.x ?? 0; y = p?.y ?? 0; } else worst = Math.max(worst, ++still);
    }
    return worst;
  };
  // Both stood still with the ball, for four seconds and for three, until somebody took it from them.
  it.each([[102013, 1, 3], [124010, 1, 0]])('never stands still for two seconds in match %i', (seed, a, b) => { expect(stands(createMatch(seed, [CLUBS[a], CLUBS[b]]))).toBeLessThan(120); });
  // Three men held each of them for four seconds just short of 29 m, where the corner used to start. As WATCH plays it: the duel, and the floor of the home club.
  it.each([[302028, ANVIL, CINDERFALL], [402161, CINDERFALL, ANVIL]])('nor when he is held just short of the corner, in match %i', (seed, a, b) => { expect(stands(faceOff(createMatch(seed, [a, b], undefined, layoutOf(a.short))))).toBeLessThan(120); });
});

describe('full match', () => {
  /** A clumsy but active person: keeps running, taps FIRE, switches player now and then. */
  const person = (i: number): Input => ({ x: [1, 1, 0, -1][Math.floor(i / 50) % 4], y: [0, 1, -1, 0][Math.floor(i / 35) % 4], sprint: i % 200 < 80, fire: i % 40 < 3, curve: false });
  const full = (seed: number, human: boolean) => {
    const m = createMatch(seed), sides = new Set<number>(); let i = 0;
    for (; m.phase !== 'over' && i < 60 * 400; i++) {
      play(m, human ? person(i) : undefined, i % 90 === 0); sides.add(attackDir(m, 0));
      const b = m.ball;
      if (!(Math.abs(b.x) <= ARENA.halfX - BALL_R + 1e-9 && Math.abs(b.y) <= ARENA.halfY - BALL_R + 1e-9)) throw new Error(`ball out at ${i}: ${b.x},${b.y}`);
      for (const p of m.players) if (!p.out && !(Math.abs(p.x) <= ARENA.halfX && Math.abs(p.y) <= ARENA.halfY)) throw new Error(`player ${p.id} out at ${i}`);
      if (human && m.players[m.active].team !== 0) throw new Error('control left the team');
    }
    return { m, sides, state: JSON.stringify(m) };
  };
  it('ends, changes sides and stays in bounds, simulated or with a person', () => {
    for (let s = 1; s <= 8; s++) for (const human of [false, true]) { const { m, sides } = full(s, human); expect(m.phase).toBe('over'); expect(sides.size).toBe(2); }
  });
  it('replays identically', () => { expect(full(7, true).state).toBe(full(7, true).state); });
});

describe('energy', () => {
  /** Player 0 runs into player 1 and tackles. */
  const hit = (m: Match) => { Object.assign(m.ball, { x: -20, y: -14, owner: -1, vx: 0, vy: 0 }); Object.assign(m.players[0], { x: -8, y: 0, fx: 1, fy: 0, mode: 'free', vx: 6 }); Object.assign(m.players[1], { x: -5.6, y: 0, vx: 0, mode: 'free', timer: 0 }); return run(m, 20, (i) => [{ ...idle, x: 1, strike: i < 2 }, idle]); };
  const sprint = (m: Match, n: number) => { Object.assign(m.players[1], { x: 28, y: -14 }); Object.assign(m.players[0], { x: -28, y: 14 }); run(m, n, () => [{ ...idle, x: 1, sprint: true }, idle]); return m.players[0]; };
  it('follows the notebook formula, and never less than 5', () => {
    expect(damageOf(ARCHETYPE.Tank, ARCHETYPE.Striker)).toBeCloseTo(88 * 0.45 + 66 * 0.15 - 46 * 0.35 - 6.6);
    expect(damageOf(ARCHETYPE.Playmaker, ARCHETYPE.Tank)).toBe(5);
  });
  it('a tackle costs the victim, not the tackler, and says once when nothing is left', () => {
    const m = duel(); expect(hit(m).some((e) => e.type === 'tackle')).toBe(true);
    expect(m.players[0].energy).toBe(100); expect(m.players[1].energy).toBeCloseTo(100 - damageOf(NEUTRAL, NEUTRAL));
    m.players[1].energy = 3; run(m, 120, () => [idle, idle]); expect(hit(m).filter((e) => e.type === 'spent')).toHaveLength(1); expect(m.players[1].energy).toBe(0);
    run(m, 120, () => [idle, idle]); expect(hit(m).some((e) => e.type === 'spent')).toBe(false);
  });
  it('a spent player is slower but still runs, with a short breath', () => {
    const top = (energy: number) => { const m = duel(); m.players[0].energy = energy; m.players[0].stamina = 0; return sprint(m, 50).vx; };
    const m = duel(); run(m, 60, () => [idle, idle]); expect(m.players[0].stamina).toBe(1); m.players[0].energy = 0; run(m, 60, () => [idle, idle]); expect(m.players[0].stamina).toBeCloseTo(ENERGY.breath);
    expect(top(0) / top(100)).toBeGreaterThan(0.86); expect(top(0) / top(100)).toBeLessThan(0.95);
  });
  it('comes back a little at half time, never during play or after a goal', () => {
    const m = duel(); m.players[0].energy = 30; m.players[1].energy = 95; run(m, 300, () => [idle, idle]); expect(m.players[0].energy).toBe(30);
    m.phase = 'half'; m.timer = 1; run(m, 2, () => [idle, idle]); expect(m.half).toBe(2); expect(m.players.map((p) => p.energy)).toEqual([50, 100]);
  });
});

describe('injuries', () => {
  const real = () => { const m = createMatch(3); m.phase = 'play'; return m; };
  /** Morozov's team hits player `id`, who has nothing left, until he stays down. */
  const break_ = (m: Match, id: number, by: number, energy = 0) => {
    const was = { ...INJURY }; INJURY.base = 1;
    m.players.forEach((p, i) => { if (i !== id && i !== by) { p.y = p.team ? 15 : -15; } });
    Object.assign(m.ball, { x: 20, y: -10, owner: -1, vx: 0, vy: 0 });
    Object.assign(m.players[by], { x: -8, y: 0, fx: 1, fy: 0, mode: 'free', vx: 6, fireHeld: 0 }); Object.assign(m.players[id], { x: -5.6, y: 0, vx: 0, mode: 'free', timer: 0, energy });
    const ev = run(m, 20, (i) => m.players.map((p) => (p.id === by ? { ...idle, x: 1, strike: i < 2 } : idle))); Object.assign(INJURY, was);
    return ev.find((e) => e.type === 'injury');
  };
  const quiet = (m: Match) => () => m.players.map(() => idle);
  it('is worth half a goal, multiplied by the breakers', () => {
    for (const [held, points] of [[0, 5], [2, 8], [3, 10]] as const) { const m = real(); for (let i = 0; i < held; i++) { m.breakers[i] = 1; m.springs[i] = 600; } expect(break_(m, 6, 16)).toMatchObject({ victim: 6, team: 1, points }); expect(m.score).toEqual([0, points]); }
  });
  it('stops the clock, brings on the closest profile fresh, and keeps the breakers', () => {
    const m = real(); m.breakers[1] = 0; m.springs[1] = 500; m.players[7].energy = 40; break_(m, 7, 16);
    const clock = m.clock, spring = m.springs[1]; expect(m.phase).toBe('injury');
    run(m, INJURY_TICKS + 5, quiet(m)); expect(m.phase).toBe('kickoff'); expect(m.clock).toBe(clock); expect(m.springs[1]).toBe(spring); expect(m.breakers).toEqual([-1, 0, -1]);
    expect(m.players[7]).toMatchObject({ id: 7, team: 0, role: 'Striker', number: 10, energy: 100, mode: 'free' }); expect(m.bench[0]).toHaveLength(2);
  });
  it('with an empty bench the team plays short, and the match still ends', () => {
    const m = real(); m.bench[0] = []; break_(m, 6, 16); run(m, INJURY_TICKS + 5, quiet(m)); expect(m.players[6].out).toBe(true);
    let guard = 0; while (m.phase !== 'over' && guard++ < 60000) { play(m); expect(m.ball.owner).not.toBe(6); } expect(m.phase).toBe('over'); expect(m.players[6].y).toBe(-80);
  });
  it('two men of a club at most: the next one falls, worth nothing, and the other club still has its own two', () => {
    const m = real(), carry = (id: number, by: number) => { const e = break_(m, id, by); if (e) run(m, INJURY_TICKS + 5, quiet(m)); m.phase = 'play'; return e; };
    for (let i = 0; i < INJURY.most; i++) expect(carry(6 + i, 16)).toBeDefined();
    const score = [...m.score]; expect(carry(5, 16)).toBeUndefined(); expect(m.players[5]).toMatchObject({ energy: 0, out: false, mode: 'down' }); expect(m.score).toEqual(score); expect(m.bench[0]).toHaveLength(1);
    run(m, 200, quiet(m)); expect(m.players[5].mode).toBe('free'); expect(carry(16, 6)).toBeDefined(); expect(m.carried).toEqual([INJURY.most, 1]);
  });
  it('spares anyone who still has energy', () => { const m = real(); expect(break_(m, 6, 16, 90)).toBeUndefined(); expect(m.players[6].energy).toBeLessThan(90); expect(m.phase).toBe('play'); });
});

describe('line synergies', () => {
  const real = () => { const m = createMatch(3); m.phase = 'play'; return m; };
  /** Energy taken by one identical tackle. */
  const cost = (m: Match, by: number, on: number) => {
    m.players.forEach((p, i) => { if (i !== by && i !== on) p.y = p.team ? 15 : -15; }); Object.assign(m.ball, { x: 20, y: -10, owner: -1, vx: 0, vy: 0 });
    Object.assign(m.players[by], { x: -8, y: 0, fx: 1, fy: 0, vx: 6 }); Object.assign(m.players[on], { x: -5.6, y: 0, vx: 0 });
    run(m, 20, (i) => m.players.map((p) => (p.id === by ? { ...idle, x: 1, strike: i < 2 } : idle))); return 100 - m.players[on].energy;
  };
  it('the pack is up only while its team is behind, and says so once', () => {
    const m = real(), quiet = () => m.players.map(() => idle); expect(synergy(m, 0)).toBe(0); m.score = [0, 2]; expect(synergy(m, 0)).toBe(1);
    expect(run(m, 30, quiet).filter((e) => e.type === 'rally')).toEqual([{ type: 'rally', team: 0 }]); m.score = [2, 2]; expect(synergy(m, 0)).toBe(0);
  });
  it('the pack hits harder while behind', () => { const even = real(), behind = real(); behind.score = [0, 2]; expect(cost(behind, 3, 15)).toBeGreaterThan(cost(even, 3, 15)); });
  it('the pack lasts longer while behind', () => {
    const left = (score: [number, number]) => { const m = real(); m.score = score; Object.assign(m.players[6], { x: -20, y: -12 }); run(m, 60, () => m.players.map((p) => (p.id === 6 ? { ...idle, x: 1, sprint: true } : idle))); return m.players[6].stamina; };
    expect(left([0, 2])).toBeGreaterThan(left([0, 0]));
  });
  it('Heavy Impact costs more energy, whatever the score', () => {
    const plain = real(); plain.squads = [plain.squads[0], { ...plain.squads[1], synergy: undefined }]; expect(cost(real(), 16, 6) / cost(plain, 16, 6)).toBeCloseTo(1 + SYNERGY.impact * (ANVIL.might ?? 1));
  });
  it('fades with every starter carried off, not with a substitute', () => {
    const m = real(), carry = (id: number) => { m.phase = 'injury'; m.timer = 1; m.hurt = id; run(m, 2, () => m.players.map(() => idle)); };
    carry(16); expect(synergy(m, 1)).toBeCloseTo(2 / 3); carry(16); expect(synergy(m, 1)).toBeCloseTo(2 / 3); carry(15); carry(14); expect(synergy(m, 1)).toBeCloseTo(0);
  });
});

describe('substitutions', () => {
  const real = () => { const m = createMatch(3); m.phase = 'play'; m.active = 1; return m; }, quiet = (m: Match) => () => m.players.map(() => idle);
  const stop = (m: Match, phase: 'goal' | 'half' | 'injury') => { m.phase = phase; m.timer = 1; return run(m, 1, quiet(m)); };
  it('waits for the next stoppage, then sends him on fresh in the same place', () => {
    const m = real(); m.players[6].energy = 20; expect(order(m, 0, { out: 6, on: 12 })).toBe(true); run(m, 60, quiet(m)); expect(m.players[6].number).toBe(7);
    const home = m.players[6].home, ev = stop(m, 'goal'); expect(ev.filter((e) => e.type === 'swap')).toMatchObject([{ team: 0, id: 6, off: { number: 7, role: 'Striker' }, on: { number: 12, role: 'Enforcer' } }]);
    expect(m.players[6]).toMatchObject({ number: 12, role: 'Enforcer', energy: 100, home }); expect(m.bench[0].map((q) => q.number)).toEqual([10, 11]); expect(m.swaps[0]).toEqual([]); expect(m.phase).toBe('kickoff');
  });
  it('refuses the keeper, the other team, a man not on the bench and a finished match', () => {
    const m = real(); expect([order(m, 0, { out: 0, on: 10 }), order(m, 0, { out: 12, on: 10 }), order(m, 0, { out: 6, on: 3 })]).toEqual([false, false, false]); m.phase = 'over'; expect(order(m, 0, { out: 6, on: 10 })).toBe(false);
  });
  it('one reserve goes to one place only', () => { const m = real(); order(m, 0, { out: 6, on: 10 }); order(m, 0, { out: 7, on: 10 }); expect(m.swaps[0]).toEqual([{ out: 7, on: 10 }]); });
  it('keeps the synergy whole, unlike an injury', () => { const m = real(); order(m, 1, { out: 16, on: 12 }); stop(m, 'half'); expect(m.players[16].number).toBe(12); expect(synergy(m, 1)).toBe(1); });
  it('an injured man is replaced by the one already asked for him, and spares the one promised elsewhere', () => {
    const m = real(); order(m, 0, { out: 6, on: 12 }); m.hurt = 6; stop(m, 'injury'); expect(m.players[6].number).toBe(12); expect(m.bench[0]).toHaveLength(2);
    const n = real(); order(n, 0, { out: 7, on: 10 }); n.hurt = 6; stop(n, 'injury'); expect(n.players[7].number).toBe(10); expect(n.players[6].number).not.toBe(10); expect(n.bench[0]).toHaveLength(1);
  });
  it('the simulated bench rests its most worn man and keeps one reserve, a person decides alone', () => {
    const m = real(); m.players.forEach((p) => { if (p.role !== 'Goalkeeper') p.energy = 10; }); m.players[15].energy = 5; stop(m, 'goal'); expect(m.players[15].number).toBeGreaterThan(9); expect(m.bench[1]).toHaveLength(2); stop(m, 'goal'); stop(m, 'goal'); expect(m.bench[1]).toHaveLength(COACH.keep); expect(m.bench[0]).toHaveLength(3);
  });
});

describe('Link-Up Moves', () => {
  const still = (m: Match, who: number, link = true) => (i: number) => m.players.map((p) => (p.id === who && i === 0 ? { ...idle, link } : idle));
  /** Only the men named stay near; everyone else waits in a corner. */
  const scene = (at: Record<number, [number, number]>, owner: number) => {
    const m = createMatch(3); m.phase = 'play'; m.gate = 1;
    m.players.forEach((p, i) => { const q = at[i]; Object.assign(p, q ? { x: q[0], y: q[1] } : { x: (p.team ? 20 : -29) + (i % 3) * 1.3, y: 15.5 - Math.floor((i % 9) / 3) * 1.3 }); });
    m.ball.owner = owner; Object.assign(m.ball, { x: at[owner][0], y: at[owner][1] }); return m;
  };
  const relay = () => scene({ 4: [6, -3], 6: [8, -12] }, 4), trap = () => scene({ 1: [-4, 0], 2: [4, 0], 15: [0, 0] }, 15);
  const moves = (ev: GameEvent[]) => ev.flatMap((e) => (e.type === 'link' ? [e.move] : []));
  it('Pinball Relay: off the pylon, faster, into the run of the partner, for breath from both', () => {
    const m = relay(), ev = run(m, 110, still(m, 4));
    expect(moves(ev)).toEqual(['start', 'made']); expect(ev.some((e) => e.type === 'pylon')).toBe(true); expect(ev.find((e) => e.type === 'pickup')).toMatchObject({ by: 6 });
    expect(m.score[0]).toBe(2);
  });
  it('is only offered to the right pair, with breath left', () => {
    const m = relay(); expect(linkFor(m, m.players[4])).toMatchObject({ kind: 0, b: 6 }); m.players[6].stamina = 0.4; expect(linkFor(m, m.players[4])).toBeUndefined();
    const n = scene({ 1: [6, -3], 6: [8, -12] }, 1); expect(linkFor(n, n.players[1])).toBeUndefined();
  });
  it('an opponent who takes the ball breaks the link and empties both men', () => {
    const m = relay(); run(m, 1, still(m, 4)); m.ball.owner = 16; const ev = run(m, 1, still(m, 4, false));
    expect(moves(ev)).toEqual(['broken']); expect(m.players[4].stamina).toBeLessThan(0.02); expect(m.players[6].stamina).toBeLessThan(0.02);
  });
  it('The Guillotine: both arrive together, worth 1.5 tackles, and never injures by itself', () => {
    const m = trap(), a = m.players[1].attr, b = m.players[2].attr, o = m.players[15].attr, ev = run(m, 60, still(m, 1));
    expect(moves(ev)).toEqual(['start', 'made']); expect(m.players[15].mode).toBe('down'); expect(100 - m.players[15].energy).toBeCloseTo(1.5 * Math.max(damageOf(a, o), damageOf(b, o)));
    expect(ev.filter((e) => e.type === 'tackle')).toHaveLength(1); expect(ev.some((e) => e.type === 'injury')).toBe(false);
  });
  it('The Guillotine needs a man on each side, and a carrier who lets go in time breaks it', () => {
    const same = scene({ 1: [-4, 0], 2: [-4, 2], 15: [0, 0] }, 15); expect(linkFor(same, same.players[1])).toBeUndefined();
    const m = trap(), ev = run(m, 60, (i) => m.players.map((p) => (p.id === 1 && i === 0 ? { ...idle, link: true } : p.id === 15 && i === 10 ? { ...idle, kick: { x: 0, y: 1, speed: 25, lob: false } } : idle)));
    expect(moves(ev)).toEqual(['start', 'broken']); expect(m.players[15].mode).toBe('free'); expect(m.players[15].energy).toBe(100);
  });

  const only = (m: Match, id: number, first: Partial<Input>, later: Partial<Input> = {}) => (i: number) => m.players.map((p) => (p.id === id ? { ...idle, ...(i ? later : first) } : idle));
  const sling = (owner: number) => scene({ 1: [-2, 0], 6: [-4, 3], 12: [4, 0] }, owner);
  it('Slingshot Launch: the Tank throws the Striker and the ball over the defence, whoever carried it', () => {
    for (const owner of [1, 6]) {
      const m = sling(owner); let high = 0; const ev: GameEvent[] = []; for (let i = 0; i < 90; i++) { step(m, only(m, owner, { link: true })(i)); high = Math.max(high, m.players[6].lift); ev.push(...m.events); }
      expect(moves(ev)).toEqual(['start', 'made']); expect(high).toBeGreaterThan(3); expect(m.ball.owner).toBe(6); expect(m.players[6].x).toBeGreaterThan(10); expect(m.players[6].lift).toBe(0);
    }
  });
  it('nobody can touch him in the air, and a Tank floored before the throw breaks it', () => {
    const m = sling(6); let guard = 0; while (m.players[6].mode !== 'air' && guard++ < 60) step(m, only(m, 6, { link: true })(guard - 1)); expect(m.players[6].mode).toBe('air');
    Object.assign(m.players[12], { x: m.players[6].x + 1.5, y: m.players[6].y, fx: -1, fy: 0 }); run(m, 10, only(m, 12, { strike: true })); expect(m.players[6].mode).toBe('air');
    const n = sling(6); run(n, 2, only(n, 6, { link: true })); n.players[1].mode = 'down'; n.players[1].timer = 50; expect(moves(run(n, 2, only(n, 6, {})))).toEqual(['broken']);
  });
  it('a half that ends in mid-flight brings him down', () => { const m = sling(6); let g = 0; while (m.players[6].mode !== 'air' && g++ < 60) step(m, only(m, 6, { link: true })(g - 1)); m.clock = 1; run(m, 90, only(m, 6, {})); expect(m.phase).toBe('half'); expect(m.players[6].lift).toBe(0); });
  const door = () => scene({ 1: [-20, 3], 3: [-20, -3], 15: [-15, 0] }, 15);
  it('Iron Wall Trap: two men in front, no blow, and the ball changes hands with the breath given back', () => {
    const m = door(), ev = run(m, 50, only(m, 3, { link: true })); expect(moves(ev)).toEqual(['start', 'made']); expect(ev.some((e) => e.type === 'tackle')).toBe(false);
    expect(m.ball.owner).toBe(3); expect(m.players[15].energy).toBe(100); expect(m.players[3].stamina).toBeGreaterThan(0.95);
  });
  it('the wall stops a shot, a pass to the side goes round it', () => {
    const go = (kick: { x: number; y: number }) => { const m = door(); return moves(run(m, 60, (i) => m.players.map((p) => (p.id === 3 && !i ? { ...idle, link: true } : p.id === 15 && i === 17 ? { ...idle, kick: { ...kick, speed: 30, lob: false } } : idle)))); };
    expect(go({ x: -1, y: 0 })).toEqual(['start', 'made']); expect(go({ x: 0, y: 1 })).toEqual(['start', 'broken']);
  });
  it('the trap needs a Disruptor and its own third', () => {
    const m = scene({ 1: [-20, 3], 2: [-20, -3], 15: [-15, 0] }, 15); expect(linkFor(m, m.players[1])?.kind).not.toBe(3); const n = scene({ 1: [-2, 3], 3: [-2, -3], 15: [3, 0] }, 15); expect(linkFor(n, n.players[3])).toBeUndefined();
  });
  const duo = () => scene({ 7: [16, -3], 8: [20, 4], 9: [28.5, 0] }, 7);
  it('Showstopper Finish: out, back first time, then a harder strike', () => {
    const m = duo(); m.active = 7; const ev = run(m, 40, only(m, 7, { link: true })); expect(moves(ev)).toEqual(['start']); expect(m.ball.owner).toBe(7);
    const shot = run(m, 1, () => m.players.map((p) => (p.id === 7 ? { ...idle, kick: { x: 1, y: 0, speed: 30, lob: false } } : idle))); expect(moves(shot)).toEqual(['made']); expect(m.ball.vx).toBeGreaterThan(36);
  });
  it('FIRE pressed early strikes the return, it never lunges', () => { const m = duo(); m.active = 7; const ev = run(m, 60, (i) => m.players.map((p) => (p.id === 7 ? { ...idle, link: i === 0, fire: i === 6 } : idle))); expect(ev.some((e) => e.type === 'lunge' || e.type === 'slide')).toBe(false); expect(moves(ev)).toEqual(['start', 'made']); });
  it('needs the star of the club', () => { const m = duo(); expect(linkFor(m, m.players[7])?.kind).toBe(4); m.players[7].star = false; expect(linkFor(m, m.players[7])?.kind).not.toBe(4); });
});
