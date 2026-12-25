import { describe, expect, it } from 'vitest';
import { attackDir, createMatch, DROP, dueling, faceOff, momentOf, NO_INPUT, step, type GameEvent, type Input, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { LEVELS } from '../src/core/skill';
import { CLUBS } from '../src/core/squads';

const start = (a = CLUBS[0], b = CLUBS[1], seed = 7): Match => faceOff(createMatch(seed, [a, b]));
/** Each man presses `when` ticks from the right moment, or never. `stick`: where the first one points. */
function drop(m: Match, when: [number?, number?], stick: Partial<Input> = {}): GameEvent[] {
  const d = m.drop!, men = [...d.men], out: GameEvent[] = [];
  for (let i = 0; i < 200 && m.phase === 'kickoff'; i++) {
    const e = momentOf(d) + 1, inputs = m.players.map((p): Input => ({ ...NO_INPUT, ...(p.id === men[0] && stick), strike: men.some((id, team) => id === p.id && when[team] === e) }));
    step(m, inputs); out.push(...m.events);
  }
  return out;
}
const result = (l: GameEvent[]) => l.find((e) => e.type === 'drop' && e.move !== 'swing');

describe('the duel at the drop', () => {
  it('sets one man of each club at the same distance, whoever plays', () => {
    for (const a of CLUBS) for (const b of CLUBS) {
      if (a === b) continue; const m = start(a, b), [p, q] = m.drop!.men.map((id) => m.players[id]);
      expect([p.team, q.team]).toEqual([0, 1]); expect(Math.hypot(p.x, p.y)).toBe(DROP.gap); expect(Math.hypot(q.x, q.y)).toBe(DROP.gap); expect(p.x).toBe(-q.x);
      expect(m.players.filter((o) => Math.hypot(o.x, o.y) < 3)).toHaveLength(2);
    }
  });
  it('goes to the closest press, before or after the moment', () => {
    for (const [when, team] of [[[0, 3], 0], [[5, -2], 1], [[-4, 6], 0], [[undefined, 9], 1], [[-30, 11], 1]] as [[number?, number?], number][]) {
      const m = start(), men = [...m.drop!.men], r = result(drop(m, when)); expect(r).toMatchObject({ move: 'won', team, by: men[team] }); expect(m.phase).toBe('play'); expect(m.ball.shooter).toBe(men[team]);
    }
  });
  it('is loose when both are level, both miss, or nobody presses', () => {
    for (const when of [[2, 2], [-3, 3], [-30, -20], []] as [number?, number?][]) { const m = start(); expect(result(drop(m, when))).toMatchObject({ move: 'loose' }); expect(m.phase).toBe('play'); expect(m.ball.shooter).toBe(-1); }
  });
  it('gives one press only, and none before the ball is up', () => {
    const m = start(), d = m.drop!, men = [...d.men]; let swings = 0;
    while (m.phase === 'kickoff') { step(m, m.players.map((p) => ({ ...NO_INPUT, strike: p.id === men[0] && d.at % 2 === 0 }))); swings += m.events.filter((e) => e.type === 'drop' && e.move === 'swing').length; }
    expect(swings).toBe(1); expect(d.press[0]! + DROP.up).toBeLessThanOrEqual(2);
    const held = start(), who = held.drop!.men[0]; while (held.phase === 'kickoff') { step(held, held.players.map((p) => ({ ...NO_INPUT, fire: p.id === who }))); expect(held.events.some((e) => e.type === 'drop' && e.move === 'swing')).toBe(false); }
  });
  it('sends the ball where the stick points, and to a mate without it', () => {
    for (const y of [-1, 1]) { const m = start(); drop(m, [0, 4], { y }); expect(m.ball.vy * y).toBeGreaterThan(5); }
    const m = start(); drop(m, [0, 4], { x: -attackDir(m, 0) }); expect(m.ball.vx * attackDir(m, 0)).toBeLessThan(-5);
    const free = start(); drop(free, [0, 4]); expect(free.players[free.ball.to!].team).toBe(0);
  });
  it('does not slide or shoot with the button that won it', () => {
    const m = start(), men = [...m.drop!.men]; const seen: GameEvent[] = [];
    for (let i = 0; i < 130; i++) { const e = momentOf(m.drop!) + 1; step(m, m.players.map((p) => ({ ...NO_INPUT, fire: p.id === men[0] && e >= 0 }))); seen.push(...m.events); }
    expect(result(seen)).toMatchObject({ move: 'won', team: 0 }); expect(seen.filter((e) => e.type === 'slide' || e.type === 'lunge')).toHaveLength(0);
  });
  it('comes back at every kickoff, lasts under two seconds, and replays the same', () => {
    const whole = (): unknown[] => { const m = start(CLUBS[0], CLUBS[5], 31); let drops = 0, longest = 0, t = 0, was = '';
      while (m.phase !== 'over') { if (m.phase === 'kickoff') { if (was !== 'kickoff') { expect(dueling(m)).toBeDefined(); t = 0; } longest = Math.max(longest, ++t); } was = m.phase; play(m); drops += m.events.filter((e) => e.type === 'drop' && e.move !== 'swing').length; }
      expect(longest).toBeLessThan(120); return [drops, m.score, m.tick, m.rng]; };
    const one = whole(); expect(one[0]).toBeGreaterThan(1); expect(whole()).toEqual(one);
  });
  it('leaves nobody ahead by his club, and the level sets how precise the rival is', () => {
    const miss = LEVELS.map(({ skill }) => { let sum = 0; for (let s = 0; s < 60; s++) { const m = start(CLUBS[0], CLUBS[1], s); m.skill = skill; const me = m.drop!.men[0]; while (m.phase === 'kickoff') { play(m, NO_INPUT); expect(m.active).toBe(me); for (const e of m.events) if (e.type === 'drop' && e.move === 'swing' && e.team === 1) sum += Math.min(20, Math.abs(e.off)); } } return sum / 60; });
    expect(miss[0]).toBeGreaterThan(miss[1]); expect(miss[1]).toBeGreaterThan(miss[2]);
  });
});
