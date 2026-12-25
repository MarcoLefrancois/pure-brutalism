import { describe, expect, it } from 'vitest';
import { buy, crew, refusal } from '../src/core/purse';
import { ALL, close, enter, isFinal, mine, next, over, revive, sheet, start, type Club, type Season, type Sheet } from '../src/core/season';
import { IMPLANTS, STRONG } from '../src/core/squads';
import { LEGACY, gearOf, give, heirs, markOf, perks, unclaimed } from '../src/core/gear';
import { harvest } from '../src/core/growth';
import { FIRST, choose, waiting } from '../src/core/relief';
import { tie } from '../src/core/bond';

const score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], ...o });
const year = (s: Season): Season => { while (!over(s)) { if (mine(s)) { enter(s, score({ spent: [Object.fromEntries(crew(s, s.club ?? 0).slice(0, 9).map((p) => [p.number, 50])), {}] }), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); } return s; };
const picked = (s: Season): Season => { for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number); return s; };
/** Garrick, a Tank of 34, wears an implant and leaves. */
const gone = (): Season => { const s = start(1); s.purse[0] = 9999; buy(s, 0, 'fit', 2); return next(year(s), 2); };

describe('the implant of a man who leaves', () => {
  it('waits for my word, in the hands of the boy I take', () => {
    const n = gone(), g = unclaimed(n)!; expect(g).toEqual({ club: 0, number: FIRST, from: [{ name: 'Garrick', year: 0 }], open: true }); const r = waiting(n)!; choose(n, r, r.other); expect(g.number).toBe(FIRST + 1); expect(crew(n, 0)[1].implant).toBe(IMPLANTS.Tank.name); expect(revive(JSON.stringify(n))).toEqual(n);
    give(n, g, FIRST + 1); expect(unclaimed(n)).toBeUndefined(); expect(revive(JSON.stringify(n))).toEqual(n); expect(refusal(n, 0, 'fit', FIRST + 1)).toBe('done');
  });
  it('keeps what set him apart: three points of breath, on top of what the implant does', () => {
    const n = picked(gone()), with_ = crew(n, 0)[1], bare = crew({ ...n, gear: undefined }, 0)[1]; expect(markOf({ name: 'Garrick', role: 'Tank' })).toBe('STA'); expect(with_.attr.STA - bare.attr.STA).toBe(LEGACY.perk); expect(with_.attr.POW - bare.attr.POW).toBe(IMPLANTS.Tank.gain.POW); expect(with_.legacy).toEqual(['Garrick']); expect(bare.legacy).toBeUndefined();
  });
  it('is only for his trade, and a man who had one of his own loses it', () => {
    const s = start(1, 2); s.purse[2] = 9999; buy(s, 2, 'fit', 1); buy(s, 2, 'fit', 9); let n = picked(next(year(s), 2)); while (!n.gear?.some((g) => g.open)) n = picked(next(year(n), 3)); const g = unclaimed(n)!, l = heirs(n, g), role = crew(n, 2).find((p) => p.number === g.number)!.role; expect(l.every((p) => p.role === role)).toBe(true); expect(l.map((p) => p.number)).toContain(g.number);
    const other = crew(n, 2).find((p) => p.role !== role)!; give(n, g, other.number); expect(g.open).toBe(true);
    const to = l.find((p) => p.number !== g.number); if (to) { n.purse[2] = 9999; if (!to.implant) buy(n, 2, 'fit', to.number); give(n, g, to.number); expect(n.buys.some((b) => b.club === 2 && b.deal === 'fit' && b.number === to.number)).toBe(false); expect(crew(n, 2).find((p) => p.number === to.number)!.legacy).toHaveLength(1); }
    expect(revive(JSON.stringify(n))).toEqual(n);
  });
  it('remembers the last three men, and no more', () => { expect(perks(['Garrick', 'Struthers', 'Garrick'], 'Tank')).toEqual({ STA: 6, DEF: 3 }); expect(markOf({ name: 'Garrick II', role: 'Tank' })).toBe(STRONG.Tank[0]); });
  it('makes a boy one of them sooner', () => { const n = picked(gone()); expect(tie(n, 0, 1, FIRST)).toBe(5); expect(tie({ ...n, gear: undefined }, 0, 1, FIRST)).toBe(0); });
  it('makes a boy learn faster', () => { const n = picked(gone()), up = (s: Season) => { const q = structuredClone(s); enter(q, score(), true); q.mine!.marks = [{ [FIRST]: { mark: 6, share: 100, did: {} } }, {}]; close(q, score(), score()); return harvest(q).Hartley; }; const a = up({ ...n, gear: undefined }), b = up(n); expect(b).toBeGreaterThan(a); expect(b / a).toBeCloseTo(LEGACY.learn, 1); });
  it('holds for sixteen years, in every club', () => {
    for (const c of ALL) { let s = start(3, c), most = 0; for (let i = 0; i < 16; i++) { s.purse[c] = 9999; for (const p of crew(s, c)) buy(s, c, 'fit', p.number); s = picked(next(year(s), i)); expect(revive(JSON.stringify(s)), `${c}/${i}`).toEqual(s); for (let g = unclaimed(s); g; g = unclaimed(s)) { const l = heirs(s, g); give(s, g, l[i % l.length].number); } const back = revive(JSON.stringify(s)); expect(back, `${c}/${i}`).toEqual(s); for (const g of s.gear ?? []) { most = Math.max(most, g.from.length); expect(gearOf(s, g.club, g.number)).toBe(g); expect(g.from.length).toBeLessThanOrEqual(LEGACY.names); } } expect(most).toBeGreaterThan(0); }
  });
  it('opens the seasons written before, and refuses a piece nobody can have worn', () => {
    const n = picked(gone()), g = n.gear![0]; const { gear: _, ...old } = n; expect(revive(JSON.stringify(old))).toBeDefined();
    for (const bad of [{ club: 9 }, { from: [] }, { from: [{ name: 'Nobody', year: 0 }] }, { from: [{ name: 'Garrick', year: 1 }] }, { open: 1 }, { club: 1 as Club, open: true }]) expect(revive(JSON.stringify({ ...n, gear: [{ ...g, ...bad }] }))).toBeUndefined(); expect(revive(JSON.stringify({ ...n, gear: [g, g] }))).toBeUndefined();
  });
});
