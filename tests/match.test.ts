import { describe, expect, it } from 'vitest';
import { ARENA, BALL_R, NO_INPUT, attackDir, createMatch, step, type GameEvent, type Input, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { ARCHETYPE, type Attributes, type Role, type Squad } from '../src/core/squads';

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
  it('a tap shoots low and fast, a hold shoots a lob', () => {
    for (const [ticks, lob] of [[3, false], [20, true]] as const) {
      const m = duel(); m.ball.owner = 0;
      const ev = run(m, ticks + 1, (i) => [{ ...idle, fire: i < ticks }, idle]);
      expect(ev.find((e) => e.type === 'shot')).toMatchObject({ lob });
      expect(m.ball.owner).toBe(-1);
    }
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
    const ev = run(m, 40, (i) => [{ x: 1, y: 0, sprint, fire: i >= 22, curve: false }, idle]);
    return { m, hit: ev.find((e) => e.type === 'tackle') };
  };
  it('strips the ball; a sprinting tackle is heavy', () => {
    expect(clash(false).hit).toMatchObject({ heavy: false, stripped: true, victim: 1 });
    expect(clash(true).hit).toMatchObject({ heavy: true, stripped: true, victim: 1 });
  });
  it('a Tank shrugs off a weak tackle and keeps the ball', () => {
    const weak = duel([ARCHETYPE.Playmaker, ARCHETYPE.Tank]); weak.ball.owner = 1; weak.players[1].x = -7;
    const ev = run(weak, 20, (i) => [{ ...idle, x: 1, fire: i === 1 }, { ...idle, x: 1 }]);
    expect(ev.find((e) => e.type === 'tackle')).toMatchObject({ stripped: false });
    expect(weak.ball.owner).toBe(1);
  });
  it('power follows the closing speed: head-on beats a chase from behind', () => {
    const power = (away: number) => {
      const m = duel(); m.players[0].x = -4; m.players[1].x = away > 0 ? -1 : 3; m.ball.y = 12;
      const hit = run(m, 40, (i) => [{ x: 1, y: 0, sprint: true, fire: i >= 14, curve: false }, { ...idle, x: away, sprint: true }]).find((e) => e.type === 'tackle');
      return hit?.type === 'tackle' ? hit.power : NaN;
    };
    expect(power(1)).toBeLessThan(0.35); expect(power(-1)).toBeGreaterThan(0.8);
  });
  it('a missed tackle leaves the player exposed', () => {
    const m = duel(); m.players[1].y = 14;
    run(m, 19, (i) => [{ ...idle, y: -1, fire: i === 0 }, idle]);
    expect(m.players[0].mode).toBe('recover');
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
  it('a diving keeper stops a shot that beats a standing one', () => {
    const shots = (dive: boolean) => { let stopped = 0; for (let seed = 1; seed <= 40; seed++) {
      const m = duel(undefined, 'Goalkeeper'); m.rng = seed * 7919; m.players[0].y = 14; Object.assign(m.players[1], { x: 28, y: 0, fx: -1, fy: 0 });
      Object.assign(m.ball, { x: 12, y: 0, z: 0.8, vx: 31, vy: 4.6, vz: 5, shooter: 0 });
      if (run(m, 45, (i) => [idle, dive && i === 14 ? { ...idle, dive: { vy: 8, z: 1 } } : idle]).some((e) => e.type === 'save')) stopped++;
    } return stopped; };
    const standing = shots(false), diving = shots(true); expect(diving).toBeGreaterThan(standing + 10);
  });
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
      for (const p of m.players) if (!(Math.abs(p.x) <= ARENA.halfX && Math.abs(p.y) <= ARENA.halfY)) throw new Error(`player ${p.id} out at ${i}`);
      if (human && m.players[m.active].team !== 0) throw new Error('control left the team');
    }
    return { m, sides, state: JSON.stringify(m) };
  };
  it('ends, changes sides and stays in bounds, simulated or with a person', () => {
    for (let s = 1; s <= 8; s++) for (const human of [false, true]) { const { m, sides } = full(s, human); expect(m.phase).toBe('over'); expect(sides.size).toBe(2); }
  });
  it('replays identically', () => { expect(full(7, true).state).toBe(full(7, true).state); });
});
