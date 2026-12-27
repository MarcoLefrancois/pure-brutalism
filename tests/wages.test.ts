import { describe, expect, it } from 'vitest';
import { WAGE, bill, crew, paid, payroll, wage } from '../src/core/purse';
import { airOf } from '../src/core/air';
import { ALL, close, enter, revive, sheet, start, type Season, type Sheet } from '../src/core/season';
import { fitted } from '../src/core/squads';

const nine = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, 50])), score = (): Sheet => ({ ...sheet(), score: [10, 0], goals: [1, 0], spent: [nine, nine] });
const day = (s: Season): Season => { enter(s, score(), true); close(s, score(), score()); return s; };

describe('wages', () => {
  it('ask more for a better man, and more each winter until the third season', () => {
    const p = crew(start(1), 0)[7], strong = { ...p, attr: { ...p.attr, SPD: p.attr.SPD + 10, POW: p.attr.POW + 10 } }, at = (year: number) => wage({ year }, p); expect(wage({}, strong)).toBeGreaterThan(wage({}, p)); expect(wage({}, fitted(p))).toBeGreaterThanOrEqual(wage({}, p));
    expect(at(1)).toBeGreaterThan(at(0)); expect(at(2)).toBeGreaterThan(at(1)); expect(at(9)).toBe(at(2)); expect(wage({ year: 0 }, p, 1)).toBe(at(1)); const none = { ...p, attr: { ...p.attr } }; for (const k of Object.keys(none.attr) as (keyof typeof none.attr)[]) none.attr[k] = 30; expect(wage({}, none)).toBeGreaterThanOrEqual(WAGE.low);
  });
  it('come out of the takings of all six clubs, the same evening', () => {
    const s = start(1), was = [...s.purse], due = ALL.map((c) => payroll(s, c)); day(s); for (const c of ALL) { const r = s.results.find((q) => q.clubs.includes(c))!, at = r.clubs.indexOf(c) as 0 | 1, l = bill(r, at, airOf(s, r.clubs, r.day)); expect(l.find((q) => q[0] === 'wages')).toEqual(['wages', 12, -due[c]]); if (c === 0) expect(s.purse[c]).toBe(was[c] + paid(l)); } expect(revive(JSON.stringify(s))).toEqual(JSON.parse(JSON.stringify(s)));
  });
  it('never leave a debt', () => { const s = start(1); s.year = 2; for (const c of ALL) for (const p of crew(s, c)) (s.drift ??= {})[p.name!] = Object.fromEntries(Object.keys(p.attr).map((k) => [k, 60])); s.purse = ALL.map(() => 0); day(s); expect(s.purse.every((v) => v >= 0)).toBe(true); expect(s.purse.some((v) => v === 0)).toBe(true); });
  it('say what a club had before, even when it could not pay it all', () => { const s = start(1); s.purse = ALL.map(() => 1); const was = [...s.purse]; day(s); for (const r of s.results) expect(r.had).toEqual([was[r.clubs[0]], was[r.clubs[1]]]); const t = JSON.parse(JSON.stringify(s)) as Season; expect(revive(JSON.stringify(t))).toEqual(t); for (const r of t.results) delete r.had; expect(revive(JSON.stringify(t))).toBeDefined(); t.results[0].had = [-5, 0]; expect(revive(JSON.stringify(t))).toBeUndefined(); });
  it('are written with the match: what happens later does not change the page', () => { const s = day(start(1)), r = s.results[0], l = paid(bill(r, 0)); s.year = 5; expect(paid(bill(r, 0))).toBe(l); });
  it('were not asked for in the matches played before', () => { const s = day(start(1)); for (const r of s.results) delete r.wages; const t = revive(JSON.stringify(s))!; expect(t).toBeDefined(); expect(bill(t.results[0], 0).some((q) => q[0] === 'wages')).toBe(false); s.results[0].wages = [-5, 0]; expect(revive(JSON.stringify(s))).toBeUndefined(); });
});
