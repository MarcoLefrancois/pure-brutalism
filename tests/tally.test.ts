import { describe, expect, it } from 'vitest';
import { createMatch } from '../src/core/match';
import { play } from '../src/core/session';
import { best, count, rows, tally, type Line } from '../src/core/tally';

const whole = (seed: number) => { const m = createMatch(seed), t = tally(); let goals = 0, out = 0; while (m.phase !== 'over') { play(m); count(t, m); for (const e of m.events) { if (e.type === 'goal') goals++; if (e.type === 'injury') out++; } } return { m, t, goals, out }; };

describe('the match in numbers', () => {
  it('counts every goal of a match, and the possession makes a hundred', () => {
    for (const seed of [1, 2, 3]) {
      const { t, goals } = whole(seed), r = Object.fromEntries(rows(t).map((q) => [q.name, q.of]));
      expect(t.goals).toHaveLength(goals); expect(r.Goals[0] + r.Goals[1]).toBe(goals); expect(r.Possession[0] + r.Possession[1]).toBe(100);
      expect(r['Shots on target'][0]).toBe(r.Goals[0] + r.Saves[1]); expect(r.Hits[0]).toBeGreaterThanOrEqual(r['Balls won'][0]);
      r['Link-Ups'].forEach((n) => expect(Number.isInteger(n)).toBe(true));
    }
  });
  it('changes nothing in the match it watches', () => {
    const a = createMatch(7), b = createMatch(7), t = tally(); for (let i = 0; i < 3000; i++) { play(a); play(b); count(t, b); } expect(b).toEqual(a);
  });
  it('names a man of the match, and nobody before the kick-off', () => {
    expect(best(tally(), [0, 0])).toBeUndefined(); const { m, t } = whole(4); expect(best(t, m.score)).toBeDefined();
  });
  it('gives a tie to the side that won, and only a tie', () => {
    const line = (team: 0 | 1, o: Partial<Line>): Line => ({ ...blank, team, ...o }), of = (...l: Line[]) => ({ ...tally(), lines: l }), blank = whole(4).t.lines.map((l) => Object.fromEntries(Object.entries(l).map(([k, v]) => [k, typeof v === 'number' ? 0 : v])) as unknown as Line)[0];
    const lost = line(0, { hits: 6 }), won = line(1, { hits: 5 }); expect(best(of(lost, won), [0, 10])).toBe(lost);
    const a = line(0, { goals: 1, hits: 3 }), b = line(1, { goals: 1, hits: 3 }); expect(best(of(a, b), [0, 10])).toBe(b); expect(best(of(a, b), [10, 0])).toBe(a); expect(best(of(a, b), [5, 5])).toBe(a);
  });
  it('does not count a keeper who is beaten', () => {
    const m = createMatch(5), t = tally(); m.events = [{ type: 'save', by: 0, x: 0, y: 0, speed: 30, how: 'beaten' }]; count(t, m); expect(rows(t).find((r) => r.name === 'Saves')!.of).toEqual([0, 0]);
  });
});
