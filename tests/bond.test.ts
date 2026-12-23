import { describe, expect, it } from 'vitest';
import { BOND, chemistry, chemistryAfter, tie } from '../src/core/bond';
import { buy, offer } from '../src/core/purse';
import { ALL, blankSeason, close, enter, revive, sheet, side, type Season, type Sheet } from '../src/core/season';
import { CHEMISTRY, SYNERGY, createMatch, roomOf, synergy } from '../src/core/match';
import { ANVIL, BOILERMEN } from '../src/core/squads';

const NINE = [1, 2, 3, 4, 5, 6, 7, 8, 9], on = (l: number[]) => Object.fromEntries(l.map((n) => [n, 80]));
const day = (s: Season, men: number[]) => { const l: Sheet = { ...sheet(), spent: [on(men), on(NINE)] }; enter(s, l, true); const other = { ...sheet(), spent: [on(NINE), on(NINE)] } as Sheet; close(s, other, structuredClone(other)); };

describe('team chemistry', () => {
  it('opens at the level that changes nothing, in every club', () => { const s = blankSeason(1); for (const c of ALL) { expect(chemistry(s, c, NINE)).toBe(CHEMISTRY.level); expect(side(s, c).chemistry).toBe(CHEMISTRY.level); } });
  it('grows with every match played together, for those who played, up to a limit', () => {
    const s = blankSeason(1); day(s, [1, 2, 3, 4, 5, 6, 7, 8, 10]); expect(tie(s, 0, 2, 3)).toBe(BOND.first + 1); expect(tie(s, 0, 2, 9)).toBe(BOND.first); expect(tie(s, 0, 10, 2)).toBe(BOND.bench + 1); expect(tie(s, 0, 2, 10)).toBe(tie(s, 0, 10, 2));
    for (let i = 0; i < 5; i++) day(s, NINE); expect(chemistry(s, 0, NINE)).toBe(100); expect(tie(s, 0, 2, 3)).toBe(BOND.full);
  });
  it('drops for a reserve, and more for a man who has just signed', () => {
    const s = blankSeason(1); s.purse[0] = 900; const p = offer(s)!.number, sub = chemistry(s, 0, [...NINE.slice(0, 8), 10]), said = chemistryAfter(s, 0, p, 5); expect(sub).toBeLessThan(CHEMISTRY.level); expect(said).toBeLessThan(sub); expect(s.buys).toEqual([]); expect(s.purse[0]).toBe(900);
    buy(s, 0, 'sign', p, 5); const nine = NINE.map((n) => (n === 5 ? p : n)); expect(chemistry(s, 0, nine)).toBe(said); day(s, nine); expect(tie(s, 0, p, 2)).toBe(1);
  });
  it('is the same after a reload, and adds nothing to the file', () => { const s = blankSeason(1); day(s, NINE); const text = JSON.stringify(s), b = revive(text)!; expect(side(b, 0).chemistry).toBe(side(s, 0).chemistry); expect(text).not.toContain('chemistry'); });
  it('carries the line synergy and the window of the moves, and leaves an ordinary match alone', () => {
    const at = (c?: number) => createMatch(1, [{ ...BOILERMEN }, { ...ANVIL, chemistry: c }]); expect([synergy(at(), 1), roomOf(at(), 1)]).toEqual([1, 1]); expect([synergy(at(CHEMISTRY.level), 1), roomOf(at(CHEMISTRY.level), 1)]).toEqual([1, 1]);
    expect(synergy(at(100), 1)).toBeGreaterThan(1.25); expect(synergy(at(40), 1)).toBeLessThan(0.85); expect(roomOf(at(100), 1)).toBeGreaterThan(1); expect(roomOf(at(40), 1)).toBeLessThan(1); expect(roomOf(at(40), 0)).toBe(1);
    const m = at(100); m.lost[1] = 3; expect(synergy(m, 1)).toBe(0); expect(SYNERGY.fade).toBeCloseTo(1 / 3);
  });
});
