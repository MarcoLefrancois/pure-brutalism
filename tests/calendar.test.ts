import { describe, expect, it } from 'vitest';
import { ALL, DAYS, close, enter, isFinal, mine, over, sheet, start, table, type Club, type Season } from '../src/core/season';
import { gate, legs, standing } from '../src/game/calendar';

const score = (a: number, b: number) => ({ ...sheet(), score: [a, b] as [number, number] });
/** A day with my score, mine first or not: the sheet counts the club at home first. */
const day = (s: Season, a: number, b: number) => { if (mine(s)) { enter(s, score(a, b), true); close(s, ...(isFinal(s) ? [] : [score(9, 3), score(8, 3)])); } else close(s, score(a, b)); };

describe('the calendar', () => {
  it('gives each rival two matches, one at home and one away, five days apart', () => {
    for (const c of ALL) { const l = legs(start(3, c as Club)); expect(l.map((r) => r.foe)).not.toContain(c); expect(new Set(l.map((r) => r.foe)).size).toBe(5); for (const r of l) { expect(r.legs).toHaveLength(2); expect(r.legs[1].day - r.legs[0].day).toBe(5); expect(r.legs[0].home).toBe(!r.legs[1].home); } }
  });
  it('has one match called next, and says how the others ended', () => {
    const s = start(5), is = () => legs(s).flatMap((r) => r.legs).sort((a, b) => a.day - b.day).map((d) => d.is); expect(is().filter((x) => x === 'next')).toHaveLength(1); expect(standing(s)).toMatch(/^Ten matches/);
    day(s, 20, 10); day(s, 5, 12); day(s, 9, 9); expect(is().slice(0, 5)).toEqual(['won', 'lost', 'drawn', 'next', 'later']); expect(standing(s)).toBe('1 won, 1 lost, 1 drawn. 7 matches to go, then the final.');
  });
  it('tells the truth about the final, every day of a season', () => {
    for (const mineWins of [true, false]) {
      const s = start(8); expect(gate(s)).toBe('The first two get in.');
      while (s.day < DAYS) { day(s, mineWins ? 30 : 1, 10); if (s.day < DAYS) expect(gate(s).startsWith('You are in')).toBe(table(s).findIndex((r) => r.club === 0) < 2); }
      expect(isFinal(s)).toBe(true); expect(gate(s).endsWith('You are not in it.')).toBe(!mine(s)); expect(standing(s)).toMatch(/Only the final is left\.$/);
      day(s, 40, 10); expect(over(s)).toBe(true); expect(gate(s)).toMatch(/are champions\.$/);
    }
  });
});
