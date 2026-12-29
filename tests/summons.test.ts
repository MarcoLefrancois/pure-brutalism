import { describe, expect, it } from 'vitest';
import { ALL, DAYS, close, enter, isFinal, mine, over, sheet, start, table, type Club, type Season, type Sheet } from '../src/core/season';
import { chemistry } from '../src/core/bond';
import { buy, crew } from '../src/core/purse';
import { LAW, banned, called, reply, summon, type Case } from '../src/core/underworld';
import { propose } from '../src/core/season';
import { charge } from '../src/game/stories';
import { fallout, inFile, raided } from '../src/game/summons';

const score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], goals: [1, 0], ...o });
const day = (s: Season, o: Partial<Sheet> = {}): Season => { if (mine(s)) { enter(s, score(o), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); return s; };
/** The morning the league comes, `at` matches into a season, with `worn` overclocked men. */
const morning = (scrutiny: number, at = 3, worn = 1, me: Club = 0, o: Partial<Sheet> = {}): { s: Season; c: Case } => {
  const s = start(2, me); s.purse[me] = 9000; const l = crew(s, me).filter((p) => p.role !== 'Goalkeeper').slice(0, worn); for (const p of l) buy(s, me, 'fit', p.number);
  for (let i = 0; i < at; i++) day(s, o); s.under = { scrutiny, worn: l.map((p) => p.name!) }; s.purse[me] = 7000; summon(s); return { s, c: called(s)! };
};

describe('The Raid, on its page', () => {
  it('shows the points and the place as they were, and as the table has them now', () => {
    for (const me of ALL) { const { s, c } = morning(88, 4, 1, me), was = JSON.stringify(s), r = raided(s, c); expect(c.kind).toBe('raid'); expect(r.points[1]).toBe(table(s).find((q) => q.club === me)!.points); expect(r.points[0] - r.points[1]).toBe(LAW.points); expect(table(s)[r.rank[1]].club).toBe(me); expect(r.rank[1]).toBeGreaterThanOrEqual(r.rank[0]); expect(JSON.stringify(s)).toBe(was); }
  });
  it('names every match he is not there for, the final too', () => {
    for (let at = 1; at <= DAYS; at++) {
      const { s, c } = morning(88, at), { missed } = raided(s, c), t = structuredClone(s); reply(t, 'yes'); let n = 0; for (; !over(t) && banned(t, 0, c.name); n++) { const foe = missed[n].foe; if (t.day < DAYS || s.day === DAYS) expect(foe).toBeDefined(); else expect(missed[n].when).toBe('The final, if you are in it'); t.under!.scrutiny = 0; day(t); if (foe !== undefined) expect(t.results.at(-1)!.day === DAYS || t.results.some((r) => r.day === t.day - 1 && r.clubs.includes(0) && r.clubs.includes(foe))).toBe(true); }
      expect(missed).toHaveLength(n);
    }
    const lost = morning(88, DAYS, 1, 0, { score: [0, 10], goals: [0, 1] }); expect(mine(lost.s)).toBe(false); expect(raided(lost.s, lost.c).missed).toEqual([{ when: 'No match left' }]);
  });
});
describe('The Scandal, on its page', () => {
  it('counts Team Chemistry before it, now, and once he is held', () => {
    const { s, c } = morning(97), { heat, chem } = fallout(s, c), nine = propose(s, 0); expect(c.kind).toBe('scandal'); expect(heat).toHaveLength(5); for (const f of heat) expect(f.heat).toBeGreaterThanOrEqual(LAW.heat); expect(chem[1]).toBe(chemistry(s, 0, nine)); expect(chem[0]).toBe(Math.min(100, chem[1] + LAW.bond));
    const t = structuredClone(s); reply(t, 'yes'); expect(chem[2]).toBe(chemistry(t, 0, nine)); const purse = s.purse[0]; reply(s, 'no'); expect(s.purse[0]).toBe(purse + LAW.fee);
  });
});
describe('The Subpoena, on its page', () => {
  it('has the photograph of whoever I dealt for, three at most', () => { expect(inFile(morning(78, 3, 0).s)).toEqual([]); expect(inFile(morning(78, 3, 5).s)).toHaveLength(3); const { s } = morning(78, 3, 1); s.under!.papers = crew(s, 0).at(-1)!.name; const l = inFile(s); expect(l[0].why).toBe('Overclocked'); expect(l.map((q) => q.man.name)).toContain(s.under!.worn[0]); });
  it('says what I have when it is not enough', () => { const c: Case = { kind: 'subpoena', day: 3, odds: 78 }; expect(charge(c, { cost: 1200, have: 800 }).yes).toMatchObject({ head: 'PAY 1,200', text: 'You have 800.', cost: 'They do not take less.' }); expect(charge(c, { cost: 3500, have: 7000 }).yes!.cost).toBe('The file goes back in the drawer.'); });
});
