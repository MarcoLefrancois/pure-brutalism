import { describe, expect, it } from 'vitest';
import { aiInputs } from '../src/core/ai';
import { attackDir, createMatch, NO_INPUT, step, type GameEvent, type Input, type Match } from '../src/core/match';
import { chooseActive, play } from '../src/core/session';
import { LEVELS } from '../src/core/skill';
import { CLUBS, type Attributes, type Role, type Squad } from '../src/core/squads';

const EVEN: Attributes = { AGR: 70, ATT: 70, DEF: 70, SPD: 70, THR: 70, POW: 70, STA: 70, INT: 70 };
const men = (...roles: Role[]): Squad => ({ club: '', short: '', members: roles.map((role, i) => ({ role, number: i + 1, home: [-9, 0], attr: EVEN })) });

/** I pass across the front of their goal, `far` metres, and do `then` with the buttons once the ball has left. `back`: he stands with his back to the goal. `x`: how far up the floor. */
function cross(far: number, then: (since: number, m: Match) => Partial<Input>, { back = false, x = 20, foe = [-20, 0] as [number, number] } = {}) {
  const m = createMatch(1, [men('Striker', 'Playmaker'), men('Striker')]), [p, q, o] = m.players; m.phase = 'play'; m.active = 0; m.ball.owner = 0;
  Object.assign(p, { x, y: -far / 2, fx: 0, fy: 1 }); Object.assign(q, { x, y: far / 2, fx: back ? -1 : 1, fy: 0 }); Object.assign(o, { x: foe[0], y: foe[1] });
  let side = 0; const events: (GameEvent & { at: number })[] = []; let left = -1, bent = 0;
  for (let i = 0; i < 150; i++) {
    const me: Input = { ...NO_INPUT, fire: i < 3, ...(left < 0 ? {} : then(i - left, m)) }; chooseActive(m, 0, me, false);
    const l = m.players.map(() => NO_INPUT); l[m.active] = me; step(m, l);
    for (const e of m.events) { events.push({ ...e, at: i }); if (e.type === 'goal') side = Math.sign(m.ball.y); if (e.type === 'shot' && left < 0) left = i; }
    if (left >= 0 && m.ball.owner < 0 && !events.some((e) => e.type === 'pickup')) bent = Math.max(bent, Math.abs(m.ball.x - x));
  }
  const got = events.find((e) => e.type === 'pickup' && e.by === 1), shot = events.find((e) => e.type === 'shot' && e.by === 1) as (GameEvent & { type: 'shot'; at: number }) | undefined;
  return { m, side, events, got, shot, bent, wait: got && shot ? shot.at - got.at : undefined };
}
const tap = (at: number) => (since: number) => ({ strike: since >= at && since < at + 3 });

describe('one-timer', () => {
  it('SHOOT pressed while the pass travels: he strikes it as it comes, whatever the distance', () => {
    for (const far of [6, 10, 14, 18, 24]) { const r = cross(far, tap(2)); expect(r.wait, `${far} m`).toBe(0); expect(r.events.some((e) => e.type === 'goal' && e.team === 0), `${far} m`).toBe(true); }
  });
  it('nothing pressed, nothing shot: he takes the ball', () => { const r = cross(12, () => ({})); expect(r.got).toBeDefined(); expect(r.shot).toBeUndefined(); expect(r.m.ball.owner).toBe(1); });
  it('the earlier the call and the longer the pass, the harder the shot, never above a full one', () => {
    const speed = (far: number, at: number) => cross(far, tap(at)).shot!.speed;
    expect(speed(10, 1)).toBeGreaterThan(speed(6, 1) + 1); expect(speed(14, 1)).toBeGreaterThan(speed(10, 1) + 1); expect(speed(14, 1)).toBeGreaterThan(speed(14, 15) + 1); expect(speed(24, 1)).toBeLessThanOrEqual(34 * 1.3 + 0.01);
  });
  it('the stick picks the corner, and does not bend the pass', () => {
    for (const y of [-1, 1]) { const r = cross(12, (since) => ({ strike: since >= 2 && since < 5, y, x: 1 })); expect(r.wait).toBe(0); expect(r.bent).toBeLessThan(0.4); expect(r.side).toBe(y); }
  });
  it('a button kept down does not bend the shot it asked for', () => { const r = cross(12, () => ({ strike: true, y: 1 })); expect(r.wait).toBe(0); expect(r.events.some((e) => e.type === 'goal' && e.team === 0)).toBe(true); });
  it('PASS still bends a pass', () => { const r = cross(14, () => ({ fire: true, x: 1 })); expect(r.bent).toBeGreaterThan(1); });
  it('far from their goal SHOOT bends the pass, as it always did', () => { const r = cross(14, () => ({ strike: true, x: 1 }), { x: -20 }); expect(r.shot).toBeUndefined(); expect(r.bent).toBeGreaterThan(1); });
  it('with his back to the goal he needs the time to turn round, or he only takes the ball', () => {
    const short = cross(6, tap(2), { back: true }); expect(short.got).toBeDefined(); expect(short.shot).toBeUndefined(); expect(cross(18, tap(2), { back: true }).wait).toBe(0);
  });
  it('hit before the ball comes, he does not shoot', () => {
    const r = cross(18, (since, m) => { if (since === 12) Object.assign(m.players[1], { mode: 'down', timer: 60 }); return tap(2)(since); }); expect(r.shot).toBeUndefined();
  });
  it('a pass cut out is not struck by the one who cut it', () => { const r = cross(18, tap(2), { foe: [20, 0] }); const first = r.events.find((e) => e.type === 'pickup'); if (first && first.type === 'pickup' && first.by === 2) expect(r.events.some((e) => e.type === 'shot' && e.by === 2)).toBe(false); });
  it('control goes to the shooter as soon as he is called', () => { let at = -1; cross(18, (since, m) => { if (since === 4) at = m.active; return tap(2)(since); }); expect(at).toBe(1); });
});

describe('one-timer, simulated players', () => {
  const count = (squads: [Squad, Squad], n: number) => { let k = 0; for (let g = 0; g < n; g++) { const m = createMatch(700 + g, squads); while (m.phase !== 'over') { play(m); for (const e of m.events) if (e.type === 'shot' && e.once) k++; } } return k / n; };
  it('clubs use it, now and then', () => { const k = count([CLUBS[0], CLUBS[3]], 8); expect(k).toBeGreaterThan(0.4); expect(k).toBeLessThan(6); });
  it('teams without a style never do: the recorded matches stay what they were', () => { const bare = (s: Squad): Squad => ({ ...s, style: undefined }); expect(count([bare(CLUBS[0]), bare(CLUBS[1])], 4)).toBe(0); });
  it('a match replays identically', () => { const once = () => { const m = createMatch(77, [CLUBS[2], CLUBS[4]]); while (m.phase !== 'over') play(m); return [m.tick, m.rng, ...m.score]; }; expect(once()).toEqual(once()); });
  it('the easier the level, the rarer it is', () => { const [a, b, c] = LEVELS.map((l) => l.skill.once); expect(a).toBeLessThan(b); expect(b).toBeLessThan(c); });
  it('my own team-mates never shoot without me', () => {
    const m = createMatch(5, [CLUBS[0], CLUBS[1]]); m.phase = 'play'; m.active = 7; const d = attackDir(m, 0);
    Object.assign(m.ball, { owner: -1, shooter: 7, to: 8, aftertouch: 33, x: d * 15, y: -4, z: 0.6, vx: 0, vy: 26 }); Object.assign(m.players[8], { x: d * 15, y: 6 }); expect(aiInputs(m)[8].strike ?? false).toBe(false);
  });
});
