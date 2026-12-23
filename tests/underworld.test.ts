import { describe, expect, it } from 'vitest';
import { PROTO, SCRUTINY, barred, overclock, stage, type Under } from '../src/core/underworld';
import { buy, crew } from '../src/core/purse';
import { winter } from '../src/core/years';
import { choose, waiting } from '../src/core/relief';
import { effect } from '../src/core/squads';
import { ALL, close, enter, isFinal, mine, next, over, revive, sheet, side, start, today, type Season, type Sheet } from '../src/core/season';

const nine = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, 50])), score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], goals: [1, 0], spent: [nine, nine], ...o });
const day = (s: Season, o: Partial<Sheet> = {}): Season => { if (mine(s)) { enter(s, score(o), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); return s; };
const man = (s: Season, n: number) => crew(s, 0).find((p) => p.number === n)!;
/** Mercer (8) wears his implant, and they have written. */
const open = (seed = 1, under: Under = { scrutiny: 0, worn: [] }): Season => { const s = start(seed); s.purse[0] = 9000; buy(s, 0, 'fit', 8); s.under = under; return s; };
const same = (s: Season) => expect(revive(JSON.stringify(s))).toEqual(JSON.parse(JSON.stringify(s)));

describe('the terminal', () => {
  it('stays shut until a man of mine is gravely hurt', () => {
    let grave = 0, light = 0; for (let i = 0; i < 60; i++) { const s = start(i), foe = today(s)[0].find((c) => c !== 0)!, by = crew(s, foe)[3]; day(s, { hurt: [{ team: 0, man: { name: 'Mercer', number: 8, role: 'Striker' }, by: { name: by.name!, number: by.number, role: by.role }, starter: true, grave: false }] }); const g = s.results[0].hurt[0].grave; expect(!!s.under).toBe(g); if (g) { grave++; expect(s.under).toEqual({ scrutiny: 0, worn: [], fresh: true }); same(s); } else light++; } expect(grave).toBeGreaterThan(0); expect(light).toBeGreaterThan(0);
    const theirs = start(1); day(theirs); expect(theirs.under).toBeUndefined();
  });
  it('doubles what an implant does, good and bad, and takes it into the match', () => {
    const s = open(), was = man(s, 8), purse = s.purse[0]; expect(overclock(s, 8)).toBe(true); const now = side(s, 0).members.find((p) => p.number === 8)!, { gain, loss } = effect(was); expect(now.proto).toBe(true); expect(now.implant).toBe(was.implant);
    for (const [k, v] of [...Object.entries(gain), ...Object.entries(loss)]) expect(now.attr[k as 'SPD']).toBe(was.attr[k as 'SPD'] + v); expect(s.purse[0]).toBe(purse - PROTO.price); expect(s.under!.scrutiny).toBe(SCRUTINY.deal); same(s);
  });
  it('refuses a man without an implant, a second time, a second deal and an empty purse', () => {
    const s = open(); buy(s, 0, 'fit', 9); expect(barred(s, 2)).toBe('bare'); expect(barred(start(1), 8)).toBe('bare'); overclock(s, 8); expect(barred(s, 8)).toBe('done'); expect(barred(s, 9)).toBe('today'); expect(overclock(s, 9)).toBe(false); day(s); expect(barred(s, 9)).toBeUndefined(); s.purse[0] = PROTO.price - 1; expect(barred(s, 9)).toBe('money');
  });
});
describe('the scrutiny', () => {
  it('rises with every overclocked man on the floor, and falls when there is none', () => {
    const s = open(); overclock(s, 8); day(s); expect(s.under!.scrutiny).toBe(SCRUTINY.deal + SCRUTINY.match); const { 8: _, ...without } = nine; day(s, { spent: [without, nine] }); expect(s.under!.scrutiny).toBe(SCRUTINY.deal + SCRUTINY.match - SCRUTINY.quiet);
    s.under!.scrutiny = 99; day(s); expect(s.under!.scrutiny).toBe(100); s.under = { scrutiny: 2, worn: [] }; day(s); expect(s.under.scrutiny).toBe(0);
  });
  it('is halved by the winter, and the implant is still open', () => {
    const s = open(); overclock(s, 8); while (!over(s)) day(s); const v = s.under!.scrutiny, n = next(s, 2); for (let r = waiting(n); r; r = waiting(n)) choose(n, r, r.number); expect(n.under).toEqual({ scrutiny: Math.floor(v / 2), worn: ['Mercer'] }); expect(man(n, 8).proto).toBe(true); same(n);
  });
  it('has three stages', () => expect([0, 39, 40, 74, 75, 100].map(stage)).toEqual(['low', 'low', 'press', 'press', 'league', 'league']));
});
describe('the price of it', () => {
  it('ages a man faster', () => { const run = (worn: string[]) => { const s = open(1, { scrutiny: 0, worn }); buy(s, 0, 'fit', 9); while (!over(s)) day(s); return winter(s).drift.Ramsden.SPD!; }; expect(run(['Ramsden']) / run([])).toBeGreaterThan(1.1); });
  it('marks him about twice as often', () => {
    const rate = (worn: string[]) => { let n = 0, g = 0; for (let i = 0; i < 1200; i++) { const s = open(i, { scrutiny: 0, worn }), foe = today(s)[0].find((c) => c !== 0)!, by = crew(s, foe)[3]; day(s, { hurt: [{ team: 0, man: { name: 'Mercer', number: 8, role: 'Striker' }, by: { name: by.name!, number: by.number, role: by.role }, starter: true, grave: false }] }); if (s.results[0].hurt[0].grave) { g++; if (s.scars?.length) n++; } } return n / g; }, r = rate(['Mercer']) / rate([]); expect(r).toBeGreaterThan(1.5); expect(r).toBeLessThan(2.6);
  });
});
describe('a file from the shelf', () => {
  it('is refused with a gauge or a man that cannot be', () => { for (const u of [{ scrutiny: 101, worn: [] }, { scrutiny: 1.5, worn: [] }, { scrutiny: 0, worn: ['Nobody'] }, { scrutiny: 0, worn: ['Mercer', 'Mercer'] }, { scrutiny: 0 }, null]) { const s = open(); s.under = u as Under; expect(revive(JSON.stringify(s))).toBeUndefined(); } });
  it('changes nothing for whoever never dealt', () => { const a = start(3), b = start(3); b.under = { scrutiny: 0, worn: [] }; for (const c of ALL) expect(side(a, c)).toEqual(side(b, c)); });
});
