import { describe, expect, it } from 'vitest';
import { PLAYABLE } from '../src/core/invited';
import { dressed, room } from '../src/core/friendly';
import { PRESSURE, bare, lastSeen, planOf, pressured } from '../src/core/rival-plan';
import { ALL, bout, close, enter, foeOf, next, over, revive, side, simulate, start, today, type Club, type Result, type Season } from '../src/core/season';
import { defaultTactics } from '../src/core/tactics';

const usual = (c: Club) => defaultTactics(PLAYABLE[c].style);
/** A season where Anvil had these evenings, W, L or D, and nobody else played. */
const after = (nights: string, seed = 5): Season => ({ ...start(seed), day: nights.length, results: [...nights].map((n, day) => ({ day, clubs: day % 2 ? [1, 2] : [2, 1], score: day % 2 ? (n === 'W' ? [20, 10] : n === 'L' ? [10, 20] : [10, 10]) : n === 'W' ? [10, 20] : n === 'L' ? [20, 10] : [10, 10] }) as Result) });
const evening = (s: Season) => { const l = today(s).map((_, i) => simulate(bout(s, i))), mine = today(s)[0].includes(s.club ?? 0); if (mine) enter(s, l[0], false); close(s, ...(mine ? l.slice(1) : l)); };
const without = (s: Season): string => JSON.stringify({ ...s, tactics: undefined, results: s.results.map((r) => ({ ...r, plans: undefined })) });

describe('the plan of a rival', () => {
  it('is put under pressure by two defeats in a row, and freed by two more', () => {
    for (const [nights, on] of [['', false], ['L', false], ['LL', true], ['LDL', false], ['LWL', false], ['LLW', true], ['LLWL', true], ['LLDLL', false], ['LLLL', false], ['LLLLLL', true]] as const) expect(pressured(after(nights), 1), nights).toBe(on);
    expect(pressured(after('LL'), 2)).toBe(false);
  });
  it('is Pack Press on most nights under pressure, and nothing else changes', () => {
    let n = 0; const kept = usual(1);
    for (let seed = 0; seed < 2000; seed++) { const p = planOf(after('LL', seed), 1); if (p.strategy === 'pack-press') n++; else expect(p).toEqual(kept); expect([p.formation, p.trailing]).toEqual([kept.formation, kept.trailing]); }
    expect(n / 2000).toBeGreaterThan(PRESSURE.often - 0.03); expect(n / 2000).toBeLessThan(PRESSURE.often + 0.03);
    for (let seed = 0; seed < 50; seed++) expect(planOf(after('LW', seed), 1)).toEqual(kept);
    expect(planOf(after('LL'), 3)).toEqual(usual(3));
  });
  it('gives the same night however often it is asked, and after a reload', () => {
    const s = start(41); for (let d = 0; d < 6; d++) { evening(s); const l = ALL.map((c) => planOf(s, c)), b = revive(JSON.stringify(s))!; expect(ALL.map((c) => planOf(s, c))).toEqual(l); expect(ALL.map((c) => planOf(b, c))).toEqual(l); }
  }, 60_000);
  it('is kept with every match, as both sides walked out', () => {
    const s = start(12); let pressing = 0;
    for (let d = 0; d < 8; d++) {
      s.tactics = { formation: 'trap-counter', strategy: d % 2 ? 'tempo' : 'balanced', trailing: 'hold-shape', training: 'rest' };
      const out = ALL.map((c) => bare(side(s, c).tactics!)); evening(s); const l = s.results.filter((r) => r.day === d); expect(l).toHaveLength(3);
      for (const r of l) { expect(r.plans).toEqual([out[r.clubs[0]], out[r.clubs[1]]]); pressing += r.plans!.filter((p, i) => p.strategy === 'pack-press' && r.clubs[i] !== 3).length; }
    }
    expect(pressing).toBeGreaterThan(0);
  }, 60_000);
  it('is known from his last match, against anybody', () => {
    const s = start(7); expect(lastSeen(s, 1)).toEqual({ plan: usual(1) }); evening(s); evening(s);
    for (const c of ALL) { const r = s.results.filter((q) => q.clubs.includes(c)).pop()!; expect(lastSeen(s, c)).toMatchObject({ day: 1, plan: r.plans![r.clubs.indexOf(c)] }); }
  }, 30_000);
  it('says why it may change, until it has', () => {
    const with_ = (nights: string, last: 'balanced' | 'pack-press') => { const s = after(nights), r = s.results[s.results.length - 1], p = { ...usual(1), strategy: last }; r.plans = r.clubs[0] === 1 ? [p, usual(2)] : [usual(2), p]; return lastSeen(s, 1).mood; };
    expect(with_('LL', 'balanced')).toBe('trouble'); expect(with_('LLW', 'pack-press')).toBeUndefined(); expect(with_('LLLL', 'pack-press')).toBe('over'); expect(with_('W', 'balanced')).toBeUndefined();
  });
  it('counts for the six clubs from the first morning, sessions included, and in the next season', () => {
    for (const me of ALL) { const s = start(3, me); for (const c of ALL) expect(side(s, c).tactics).toMatchObject(usual(c)); expect(side(s, foeOf(s)).tactics!.training).not.toBe(undefined); }
    const s = start(9); while (!over(s)) evening(s); expect(next(s, 10).tactics).toEqual(usual(0));
  }, 60_000);
  it('opens a career written before, and shows the usual plans until they are seen', () => {
    const s = start(21); evening(s); evening(s); const old = revive(without(s))!; expect(old).toBeDefined(); expect(old.tactics).toEqual(usual(0));
    for (const c of ALL) expect(lastSeen(old, c)).toMatchObject({ plan: usual(c) }); expect(lastSeen(old, 1).day).toBeUndefined();
    evening(old); expect(lastSeen(old, 1).day).toBe(2); expect(revive(JSON.stringify(old))).toBeDefined();
    const odd = JSON.parse(JSON.stringify(old)) as Season; odd.results[6].plans = [usual(0), { ...usual(1), strategy: 'nothing' as 'tempo' }]; expect(revive(JSON.stringify(odd))).toBeUndefined();
  }, 60_000);
  it('never moves in a single match', () => {
    const s = room(1, 0); expect(s.tactics).toBeUndefined(); expect(dressed(s, 1)).toEqual([PLAYABLE[0], PLAYABLE[1]]);
    s.tactics = { ...usual(0), strategy: 'tempo' }; expect(bare(dressed(s, 1)[1].tactics!)).toEqual(usual(1));
  });
});
