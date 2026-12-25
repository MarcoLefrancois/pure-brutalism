// @ts-expect-error no types for Node
import { readFileSync } from 'node:fs';
// @ts-expect-error no types for Node
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { heatOf } from '../src/core/air';
import { bare, LEGACY } from '../src/core/gear';
import { COST, SCHOOL, costOf, drill, full, harvest, lesson, nightOf, owed, place, ripen, schooled, standing, stop } from '../src/core/growth';
import type { Mark } from '../src/core/marks';
import { buy, crew, known } from '../src/core/purse';
import { RISE, choose, waiting } from '../src/core/relief';
import { ALL, DAYS, bout, close, enter, isFinal, mine, next, over, ours, revive, rivals, sheet, simulate, start, today, type Club, type Result, type Season, type Sheet } from '../src/core/season';
import { STRONG, type Attributes } from '../src/core/squads';
import { LINE } from '../src/core/story';
import { HEIR } from '../src/core/tales';
import { MENTOR, aged, ageOf, ceiling, winter } from '../src/core/years';

const KEYS = ['AGR', 'ATT', 'DEF', 'SPD', 'THR', 'POW', 'STA', 'INT'] as const, copy = <T>(v: T): T => JSON.parse(JSON.stringify(v)), whole = (s: Season) => expect(revive(JSON.stringify(s))).toEqual(copy(s));
const man = (s: Season, name: string) => crew(s, ours(s)).find((p) => p.name === name)!, one = (s: Season, name: string) => standing(s, man(s, name));
/** A result as the season keeps it, with these marks for my men, by number. */
const result = (mine: Record<number, Partial<Mark>>, o: Partial<Result> = {}): Result => { const { book: _, ...l } = sheet(); return { ...l, score: [0, 0], day: 0, clubs: [0, 1], played: false, marks: [Object.fromEntries(Object.entries(mine).map(([n, q]) => [n, { mark: 6, share: 100, did: {}, ...q }])), {}], ...o }; };
/** A season in which my men have learned this much, by name, and nothing else happened. */
const taught = (xp: Record<string, number>, s = start(1)): Season => { s.results.push(result(Object.fromEntries(Object.entries(xp).map(([name, v]) => [man(s, name).number, { xp: v }])))); return s; };
/** Matches nobody plays, until the day `until`. */
const run = (s: Season, until = DAYS + 1): Season => { while (s.day < until) { const l = today(s).map((_, k) => simulate(bout(s, k))); delete s.tales; if (mine(s)) { const [f, ...r] = l; enter(s, f, false); close(s, ...r); } else close(s, ...l); } return s; };
const played = run(start(41), 3), eve = run(start(43), DAYS);

describe('what an evening teaches', () => {
  it('is eight times the mark, whole from half the match on', () => { expect(lesson(6, 100)).toBe(48); expect(lesson(6, 50)).toBe(48); expect(lesson(6, 25)).toBe(24); expect(lesson(7.4, 100)).toBe(59); expect(lesson(10, 100)).toBe(80); });
  it('is kept with the mark on the night of the match, for every man of the six clubs who has one', () => {
    for (const r of played.results) for (const side of r.marks!) for (const q of Object.values(side)) { if (q.mark === undefined) { expect(q.xp).toBeUndefined(); continue; } expect(q.xp! - (q.extra ?? 0)).toBeGreaterThanOrEqual(lesson(q.mark, q.share)); expect([undefined, SCHOOL.night, SCHOOL.hero]).toContain(q.extra); }
    whole(played);
  });
  /** One match of mine: Wragg, 21, is the Striker looked at. Mercer and Ramsden, 26 and 28, start. */
  const night = (s: Season, name = 'Wragg') => { enter(s, { ...sheet(), score: [0, 0] }, true); s.mine!.marks = [{ [man(s, name).number]: { mark: 6, share: 100, did: {} } }, {}]; close(s, { ...sheet() }, { ...sheet() }); return s.results.find((r) => r.clubs[0] === 0)!.marks![0][known(0).find((p) => p.name === name)!.number].xp!; };
  it('comes sooner to a boy: with a veteran of his trade, in handed-down steel, in the story of his mentor, once each', () => {
    const alone = start(1); alone.year = 0; const base = night(alone); expect(base).toBe(Math.round(48 * MENTOR));
    // Nobody of his trade left who is past his prime: Ramsden grows young again under another name.
    const steel = start(1); steel.year = 1; steel.gear = [{ club: 0, number: 10, from: [{ name: 'Ledoux', year: 0 }] }]; expect(night(steel)).toBe(Math.round(48 * MENTOR * LEGACY.learn));
    const yes = start(1); yes.tales = [{ plot: 'heir', year: 0, day: 0, name: 'Ramsden', other: 'Wragg', said: 'yes' }]; expect(night(yes)).toBe(Math.round(48 * MENTOR * HEIR.learn));
    const no = start(1); no.tales = [{ plot: 'heir', year: 0, day: 0, name: 'Ramsden', other: 'Wragg', said: 'no' }]; expect(night(no)).toBe(Math.round(48 * MENTOR * HEIR.slow));
    const grown = start(1); expect(night(grown, 'Mercer')).toBe(48);
  });
  it('does not change when the veteran leaves afterwards', () => { const s = copy(played), was = harvest(s); s.buys = []; s.year = 1; expect(harvest(s)).toEqual(was); });
});

describe('the night a story ends well', () => {
  /** My match of the day against the club of the day, with two marks on my side: 7 for number 8, 6 for number 3. */
  const evening = (o: Partial<Sheet> & { said?: Result['said'] }, set: (s: Season) => void = () => undefined, both = true) => {
    const s = copy(played); set(s); const { said, ...l } = o; enter(s, { ...sheet(), score: [10, 0], ...l }, true); if (said) s.mine!.said = said; s.mine!.marks = [{ 8: { mark: 7, share: 100, did: {} }, 3: { mark: 6, share: 100, did: {} }, 12: { share: 4, did: {} } }, both ? { 8: { mark: 9, share: 100, did: {} } } : {}];
    const r = s.mine!; close(s, { ...sheet() }, { ...sheet() }); return { s, r, mine: r.marks![0], theirs: r.marks![1] };
  };
  const blood = (s: Season) => { const [a, b] = today(s)[0], q = { name: 'x', number: 1, role: 'Tank' as const }; s.results.push({ ...result({}), day: s.day - 1, clubs: [a, b], hurt: Array.from({ length: 4 }, () => ({ team: 0 as const, man: q, by: q, starter: true, grave: false })) }); expect(heatOf(s, a, b)).toBeGreaterThan(LINE); };
  const word = (o: Partial<NonNullable<Result['said']>> = {}) => ({ tone: 'Respectful' as const, kept: true, promise: '', line: '', ...o });
  it('is not an ordinary win', () => { const { mine, theirs, s, r } = evening({}); expect(nightOf(s, r, 0)).toBeUndefined(); expect([mine[8], mine[3], theirs[8]].map((q) => q.extra)).toEqual([undefined, undefined, undefined]); expect(mine[8].xp).toBe(56); });
  it('is a Rivalry Night won: 20 for each, 40 for the best mark, nothing for the others', () => {
    const { mine, theirs, s, r } = evening({}, blood); expect(nightOf(s, r, 0)).toBe('rivalry'); expect([mine[8].extra, mine[3].extra, mine[12].extra, theirs[8].extra]).toEqual([40, 20, undefined, undefined]); expect([mine[8].xp, mine[3].xp, mine[12].xp]).toEqual([96, 68, undefined]);
    const lost = evening({ score: [0, 10] }, blood); expect([lost.mine[8].extra, lost.theirs[8].extra]).toEqual([undefined, 40]); expect(evening({ score: [5, 5] }, blood).mine[8].extra).toBeUndefined();
  });
  it('is a promise kept, even in defeat, and the man who kept it comes first', () => {
    expect(evening({ score: [0, 10], said: word() }).mine[8].extra).toBe(40); expect(evening({ said: word({ kept: false }) }).mine[8].extra).toBeUndefined();
    const by = (n: number) => { const p = known(0).find((q) => q.number === n)!; return { name: p.name!, number: n, role: p.role }; }, him = { name: 'Volkov', number: 4, role: 'Disruptor' as const };
    const { mine } = evening({ hurt: [{ team: 1, man: him, by: by(3), starter: true, grave: false }], said: word({ tone: 'Aggressive' }) }); expect([mine[8].extra, mine[3].extra]).toEqual([20, 40]);
  });
  it('is the final, for whoever takes the cup, and never twice for one night', () => {
    const s = copy(eve), [a, b] = today(s)[0]; expect(isFinal(s)).toBe(true); const f = (score: [number, number]) => { const z = copy(s), l = simulate(bout(z, 0)); l.score = score; const at = mine(z); if (at) { enter(z, l, false); close(z); } else close(z, l); return z.results[z.results.length - 1]; };
    for (const [score, won] of [[[10, 0], 0], [[0, 10], 1]] as [[number, number], 0 | 1][]) { const r = f(score); const l = r.marks!.map((q) => Object.values(q).map((v) => v.extra ?? 0)); expect(Math.max(...l[1 - won])).toBe(0); expect(l[won].filter((v) => v === SCHOOL.hero)).toHaveLength(1); expect(Math.max(...l[won])).toBe(SCHOOL.hero); }
    const tie = f([5, 5]), at = tie.clubs.indexOf(a); expect(nightOf({ ...s, day: DAYS + 1 }, tie, at as 0 | 1)).toBe('final'); expect(nightOf({ ...s, day: DAYS + 1 }, tie, tie.clubs.indexOf(b) as 0 | 1)).toBeUndefined();
  });
});

describe('points', () => {
  it('come every 100 before 24, every 200 after', () => {
    expect(COST).toEqual({ young: 100, grown: 200 }); const at = (name: string, xp: number) => one(taught({ [name]: xp }), name);
    expect([at('Wragg', 99).free, at('Wragg', 100).free, at('Wragg', 250).free]).toEqual([0, 1, 2]); expect([at('Mercer', 199).free, at('Mercer', 200).free, at('Mercer', 599).free]).toEqual([0, 1, 2]); expect([at('Wragg', 130).next, at('Mercer', 130).next]).toEqual([70, 70]);
  });
  it('cost one in the two numbers of his trade, two elsewhere, and stay where they are put', () => {
    const s = taught({ Mercer: 600 }), was = man(s, 'Mercer').attr; expect(KEYS.filter((k) => costOf('Striker', k) === 1)).toEqual(KEYS.filter((k) => STRONG.Striker.includes(k)));
    expect(place(s, 0, 8, 'THR')).toBe(true); expect(one(s, 'Mercer')).toMatchObject({ earned: 3, spent: 1, free: 2 }); expect(place(s, 0, 8, 'INT')).toBe(true); expect(schooled(s)).toBe(true);
    expect(man(s, 'Mercer').attr).toEqual({ ...was, THR: was.THR + 1, INT: was.INT + 1 }); expect(stop(s, 0, 8, 'THR')).toBe('points'); expect(place(s, 0, 8, 'THR')).toBe(false); expect(s.grown).toEqual({ Mercer: { THR: 1, INT: 1 } });
    const t = taught({ Mercer: 200 }); expect(stop(t, 0, 8, 'INT')).toBe('points'); expect(place(t, 0, 8, 'INT')).toBe(false); expect(t.grown).toBeUndefined(); expect(stop(t, 0, 99, 'SPD')).toBe('gone');
  });
  it('take no number above 99, the implant aside', () => {
    const s = taught({ Mercer: 60000 }); s.purse[0] = 9999; buy(s, 0, 'fit', 8); while (place(s, 0, 8, 'SPD')); expect(bare(man(s, 'Mercer')).SPD).toBe(99); expect(man(s, 'Mercer').attr.SPD).toBeGreaterThan(99); expect(stop(s, 0, 8, 'SPD')).toBe('best'); expect(drill(s, 0, 8)).toBeGreaterThan(0); expect(bare(man(s, 'Mercer')).THR).toBe(99); expect(drill(s, 0, 8)).toBe(0); expect(schooled(s)).toBe(true);
  });
  it('are placed for me in the lower of his two numbers first', () => {
    const s = taught({ Mercer: 1000, Ramsden: 400 }), [a, b] = STRONG.Striker, was = bare(man(s, 'Mercer')), gap = Math.abs(was[a] - was[b]); expect(owed(s, 0)).toBe(7); expect(drill(s, 0, 8)).toBe(5); const is = bare(man(s, 'Mercer'));
    expect(is[a] + is[b] - was[a] - was[b]).toBe(5); expect(Math.abs(is[a] - is[b])).toBe(gap >= 5 ? gap - 5 : (5 - gap) % 2); for (const k of KEYS) if (k !== a && k !== b) expect(is[k]).toBe(was[k]); expect(one(s, 'Ramsden').free).toBe(2); expect(owed(s, 0)).toBe(2); expect(schooled(s)).toBe(true);
  });
  it('are placed at once by the five other clubs, never by mine', () => { for (const c of rivals(played)) expect(owed(played, c), String(c)).toBe(0); const s = run(copy(played), 6); expect(rivals(s).some((c) => crew(s, c).some((p) => s.grown?.[p.name!]))).toBe(true); for (const p of crew(s, 0)) expect(s.grown?.[p.name!]).toBeUndefined(); expect(owed(s, 0)).toBeGreaterThan(0); for (const c of rivals(s)) expect(owed(s, c)).toBe(0); whole(s); });
  it('wait from one season to the next, and a birthday takes none of them back', () => {
    const s = taught({ Cinder: 350, Mercer: 390 }); s.day = DAYS + 1; s.results.push({ ...result({}), day: DAYS, score: [1, 0] }); expect(ageOf(s, 'Cinder')).toBe(23); expect(one(s, 'Cinder')).toMatchObject({ free: 3, next: 50 }); expect(place(s, 0, 12, 'POW')).toBe(true); const was = man(s, 'Cinder').attr.POW, n = next(s, 2);
    expect(one(n, 'Cinder')).toEqual({ xp: 350, total: 850, earned: 3, spent: 1, free: 2, next: 150 }); expect(one(n, 'Mercer')).toEqual({ xp: 390, total: 1190, earned: 1, spent: 0, free: 1, next: 10 }); expect(man(n, 'Cinder').attr.POW).toBe(was); expect(n.lore).toMatchObject({ Cinder: [350, 3, 50], Mercer: [390, 1, 190] }); const again = ripen(n); for (const p of ALL.flatMap((c) => crew(n, c))) expect(again[p.name!]).toEqual(n.lore![p.name!]);
  });
  it('raise the wages, like everything that makes a man better, and touch no other man', () => { const s = taught({ Mercer: 2000 }), was = crew(s, 0); drill(s, 0, 8); crew(s, 0).forEach((p, i) => { if (p.number !== 8) expect(p).toEqual(was[i]); }); });
});

describe('what a boy has in him', () => {
  it('stops him, old lessons included, and says nothing before', () => {
    for (let seed = 1; seed < 12; seed++) {
      const s = taught({ Wragg: 5000 }, start(seed)), top = ceiling(seed, 'Wragg'); s.year = 1; s.drift = { Wragg: { SPD: 2.5, THR: 2.5 } }; let n = 0; expect(full(s, man(s, 'Wragg'))).toBe(false); while (place(s, 0, 10, n % 2 ? 'SPD' : 'INT')) n++; expect(n).toBe(top - 5); expect(full(s, man(s, 'Wragg'))).toBe(true); expect(stop(s, 0, 10, 'THR')).toBe('ceiling'); expect(drill(s, 0, 10)).toBe(0); expect(one(s, 'Wragg').free).toBeGreaterThan(0); expect(owed(s, 0)).toBe(0);
      // He is 24: whatever he has kept can be placed.
      s.year = 3; expect(ageOf(s, 'Wragg')).toBe(24); expect(full(s, man(s, 'Wragg'))).toBe(false); expect(place(s, 0, 10, 'SPD')).toBe(true);
    }
  });
  it('is what the scout spoke of, for a boy who came up', () => {
    let s = start(1); s.day = DAYS + 1; s.results.push({ ...result({}), day: DAYS, score: [1, 0] }); const n = next(s, 2), r = waiting(n)!; choose(n, r, r.other); const boy = crew(n, 0).find((p) => p.number === r.number)!; n.results.push(result({ [r.number]: { xp: 9000 } })); expect(drill(n, 0, r.number)).toBe(RISE[r.tops[0]]); expect(full(n, crew(n, 0).find((p) => p.number === r.number)!)).toBe(true); expect(bare(crew(n, 0).find((p) => p.number === r.number)!)).not.toEqual(bare(boy));
  });
});

describe('the winter', () => {
  it('teaches nobody anything any more, and wears the old as before', () => {
    const s = run(copy(eve)), w = winter(s); for (const [name, d] of Object.entries(w.drift)) for (const v of Object.values(d)) expect([name, v < 0]).toEqual([name, true]);
    for (const c of ALL) for (const p of known(c)) if ((ageOf(s, p.name) ?? 99) < 27) expect(w.drift[p.name!]).toBeUndefined();
    const n = next(s, 3); for (const c of ALL) for (const p of crew(n, c)) { const was = crew(s, c).find((q) => q.name === p.name); if (was && ageOf(s, p.name)! < 27 && c === ours(s)) expect(bare(p)).toEqual(bare(was)); } whole(n); for (const c of rivals(n)) expect(owed(n, c)).toBe(0);
  });
});

describe('a career that began before the points', () => {
  const old = JSON.parse(gunzipSync(readFileSync(new URL('./saves/before-marks.json.gz', import.meta.url))).toString()) as Record<string, Season>;
  it('counts 48 for every match of the season under way, and those before for the threshold only', () => {
    for (const [name, raw] of Object.entries(old)) {
      const s = revive(JSON.stringify(raw))!, got = harvest(s), here = (n: string) => s.results.filter((r) => r.clubs.some((c, at) => known(c).some((p) => p.name === n && p.number in r.spent[at as 0 | 1]))).length;
      for (const c of ALL) for (const p of crew(s, c)) { const l = standing(s, p, got), m = here(p.name!); expect([name, p.name, l.xp]).toEqual([name, p.name, 48 * (m + (s.past?.[p.name!]?.[0] ?? 0))]); expect(l.earned).toBe(Math.floor((48 * m) / (ageOf(s, p.name)! < 24 ? 100 : 200))); expect(l.spent).toBe(0); }
    }
  });
  it('is finished, and goes on to the next season', () => {
    for (const name of ['1-08', '2-10', '4-10']) { const s = run(revive(JSON.stringify(old[name]))!); drill(s, ours(s)); whole(s); expect(over(s)).toBe(true); const n = next(s, 9); whole(n); expect(n.lore).toBeDefined(); for (const p of crew(n, ours(n))) { const was = crew(s, ours(s)).find((q) => q.name === p.name); if (was) { expect(standing(n, p).xp).toBe(standing(s, was).xp); expect(standing(n, p).earned).toBe(standing(s, was).earned); } } whole(run(n, 2)); }
  });
});

describe('a file from the shelf', () => {
  const s = run(copy(played), 7); drill(s, 0); const n = next(run(copy(s)), 5), q = Object.keys(s.grown!)[0];
  const wrong = (base: Season, f: (z: Season) => void) => { const z = copy(base); f(z); return revive(JSON.stringify(z)); };
  it('comes back as it was', () => { whole(s); whole(n); });
  it('is refused with one point too many, or points no man can have', () => {
    const me = crew(s, 0).find((p) => s.grown![p.name!])!, k = STRONG[me.role][0]; expect(wrong(s, () => undefined)).toBeDefined(); expect(wrong(s, (z) => { z.grown![me.name!][k] = (z.grown![me.name!][k] ?? 0) + standing(s, me).free + 1; })).toBeUndefined();
    for (const d of [{ LUCK: 1 }, { SPD: 0.5 }, { SPD: -1 }, { SPD: '1' }, null, []]) expect(wrong(s, (z) => { z.grown![q] = d as Partial<Attributes>; })).toBeUndefined(); expect(wrong(s, (z) => { z.grown!.Nobody = { SPD: 1 }; })).toBeUndefined(); expect(wrong(s, (z) => { z.grown = [] as never; })).toBeUndefined();
  });
  it('is refused with experience nobody can have', () => {
    const first = (z: Season) => Object.values(z.results[0].marks![0]).find((v) => v.mark !== undefined)!; for (const v of [-1, 1.5, 9999, '48']) expect(wrong(s, (z) => { first(z).xp = v as number; })).toBeUndefined(); for (const v of [10, 41, -20]) expect(wrong(s, (z) => { first(z).extra = v; })).toBeUndefined();
    for (const l of [[1, 2], [100, 2, 0], [100, 1, 200], [-1, 0, 0], [1.5, 0, 0], 'x']) expect(wrong(n, (z) => { z.lore!.Mercer = l as never; })).toBeUndefined(); expect(wrong(n, (z) => { z.lore!.Nobody = [0, 0, 0]; })).toBeUndefined(); expect(wrong(s, (z) => { z.lore = {}; })).toBeUndefined();
  });
  it('never brings the game down, however it was damaged', () => {
    const text = JSON.stringify(n); let seed = 7; const dice = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    for (let i = 0; i < 150; i++) { const at = Math.floor(dice() * text.length), size = Math.floor(dice() * 6), bad = text.slice(0, at) + ['', '0', '-1', 'null', '"x"', '[]', '{}'][Math.floor(dice() * 7)] + text.slice(at + size); expect(() => revive(bad)).not.toThrow(); }
  });
});

describe('a man without his implant', () => {
  it('has the numbers the years left him, whatever he wears', () => {
    const s = start(3); s.purse[0] = 99999; for (const p of crew(s, 0)) buy(s, 0, 'fit', p.number); s.year = 1; s.gear = [{ club: 0, number: 2, from: [{ name: 'Struthers', year: 0, cup: true }] }]; s.under = { scrutiny: 0, worn: ['Ramsden'] };
    for (const c of ALL) for (const p of crew(s, c)) { const raw = known(c as Club).find((q) => q.name === p.name)!; expect([p.name, bare(p)]).toEqual([p.name, aged(s, raw).attr]); }
  });
});
