import { describe, expect, it } from 'vitest';
import { AID, ALL, aided, close, enter, honour, isFinal, mine, next, over, revive, rivals, sheet, start, table, type Club, type Season, type Sheet } from '../src/core/season';
import { KINDS, PRIZE, RESULTS, SAD, STYLES, aims, asked, begin, goalOf, levelOf, met, missedAfter, offersFor, prize, reached, sad, take, type Goal, type Level, type Risk } from '../src/core/goals';
import { crew } from '../src/core/purse';
import { choose, waiting } from '../src/core/relief';
import { give, unclaimed } from '../src/core/gear';
import { ageOf } from '../src/core/years';
import { hypeOf } from '../src/core/air';
import { Shelf } from '../src/game/shelf';

const score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], ...o });
/** A whole season, which my club wins or loses from end to end. */
const year = (s: Season, lost = false): Season => { while (!over(s)) { if (mine(s)) { enter(s, score(lost ? { score: [0, 10] } : {}), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); } return s; };
const settle = (s: Season): Season => { for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number); for (let g = unclaimed(s); g; g = unclaimed(s)) give(s, g, g.number); return s; };
const RESULT = ['wins', 'place', 'final', 'title'], LEVELS: Level[] = [0, 1, 2], goal = (kind: Goal['kind'], need: number, risk: Risk, foe?: Club): Goal => ({ kind, need, risk, ...(foe !== undefined && { foe }) });
/** Everybody after the same thing: my club too. */
const all = (s: Season, g: Goal): Season => { s.aims!.offers[g.risk] = g; s.aims!.mine = g.risk; s.aims!.others = rivals(s).map(() => g); return s; };

describe('the three goals of a season', () => {
  it('are one of each risk, three different kinds, and one or two of them about results', () => {
    const seen = new Set<string>(), counts = new Set<number>();
    for (let seed = 1; seed <= 200; seed++) for (const c of ALL) for (const level of LEVELS) {
      const l = offersFor(start(seed), c, level), n = l.filter((g) => RESULT.includes(g.kind)).length; expect(l.map((g) => g.risk)).toEqual([0, 1, 2]); expect(new Set(l.map((g) => g.kind)).size).toBe(3);
      expect(n).toBeGreaterThan(0); expect(n).toBeLessThan(3); counts.add(n); for (const g of l) { seen.add(g.kind); if (g.kind === 'beat') expect(g.foe).not.toBe(c); else expect(g.foe).toBeUndefined(); }
    }
    expect([...seen].sort()).toEqual([...KINDS].sort()); expect([...counts].sort()).toEqual([1, 2]);
  });
  it('follow the matches won the year before, and a first season is asked for the most', () => {
    expect(Array.from({ length: 11 }, (_, n) => levelOf(n))).toEqual([0, 0, 0, 1, 2, 2, 2, 2, 2, 2, 2]);
    for (let seed = 1; seed <= 30; seed++) { const fits = (l: Goal[], level: Level) => l.every((g) => [RESULTS[level][g.risk], ...STYLES[level][g.risk]].some(([k, n]) => k === g.kind && n === g.need)); expect(fits(start(seed).aims!.offers, 2)).toBe(true); const n = next(year(start(seed), true), seed); expect(fits(n.aims!.offers, 0)).toBe(true); }
  });
  it('never bring back the one I took, forty winters in a row', () => {
    let s = start(7), again = 0; for (let y = 0; y < 40; y++) { take(s, (y % 3) as Risk); const was = goalOf(s, 0)!; s = settle(next(year(s, y % 2 > 0), y)); for (const g of s.aims!.offers) { expect(g.kind === was.kind && g.need === was.need).toBe(false); if (g.kind === was.kind) again++; } } expect(again).toBeGreaterThan(0);
  });
  it('never ask a club without a boy for the goals of one', () => {
    let none = 0, some = 0; for (let seed = 1; seed <= 40; seed++) for (const c of ALL) for (const level of LEVELS) { const s = start(seed); s.year = seed % 2 ? 0 : 4; const green = crew(s, c).some((p) => p.role !== 'Goalkeeper' && (ageOf(s, p.name) ?? 99) <= 24), has = offersFor(s, c, level).some((g) => g.kind === 'young'); if (green) some += +has; else { none++; expect(has).toBe(false); } }
    expect(none).toBeGreaterThan(0); expect(some).toBeGreaterThan(0);
  });
  it('are the same each time the same season begins, and on the shelf', () => {
    for (const me of ALL) { const s = year(start(3, me)), a = next(s, 9), b = next(s, 9); expect(a.aims).toEqual(b.aims); expect(revive(JSON.stringify(a))).toEqual(a); }
    const kinds = new Set<string>(), risks = new Set<number>(); for (let seed = 1; seed <= 40; seed++) for (const g of start(seed).aims!.others) { kinds.add(g.kind); risks.add(g.risk); } expect(risks.size).toBe(3); expect(kinds.size).toBeGreaterThan(8);
  });
});

describe('the one I take', () => {
  it('is asked before the first match, once and for all', () => {
    const s = start(1); expect(asked(s)).toBe(true); expect(goalOf(s, 0)).toBeUndefined(); expect(take(s, 1)).toBe(true); expect(asked(s)).toBe(false); expect(take(s, 2)).toBe(false); expect(goalOf(s, 0)).toEqual(s.aims!.offers[1]);
    const late = start(1); enter(late, score(), true); close(late, score(), score()); expect(asked(late)).toBe(false); expect(take(late, 1)).toBe(false);
  });
  it('comes in the winter when the season was begun before there were goals', () => {
    const s = start(1); enter(s, score(), true); close(s, score(), score()); delete s.aims; begin(s); expect(s.aims).toBeUndefined(); expect(revive(JSON.stringify(s))).toEqual(s); year(s);
    expect(ALL.map((c) => [prize(s, c), missedAfter(s, c)])).toEqual(ALL.map(() => [0, 0])); expect(honour(s).aim).toBeUndefined(); const n = next(s, 2); expect(asked(n)).toBe(true); expect(n.aims!.offers).toHaveLength(3);
  });
  it('comes at once when nothing has been played yet', () => {
    const n = settle(next(year(start(1)), 2)); delete n.aims; begin(n); expect(asked(n)).toBe(true); expect(n.aims!.offers.every((g) => [RESULTS[1][g.risk], ...STYLES[1][g.risk]].some(([k, v]) => k === g.kind && v === g.need))).toBe(true); expect(revive(JSON.stringify(n))).toEqual(n);
  });
  it('is written in the honours, reached or not', () => {
    for (const lost of [false, true]) { const s = start(5); all(s, goal('wins', 4, 0)); year(s, lost); expect(honour(s).aim).toEqual({ kind: 'wins', need: 4, risk: 0, met: !lost }); const box = new Map<string, string>(), shelf = new Shelf(() => ({ getItem: (k) => box.get(k) ?? null, setItem: (k, v) => void box.set(k, v) })); shelf.engrave(s); expect(shelf.honours()[0].aim).toEqual(honour(s).aim); }
  });
  it('is refused on a shelf when it makes no sense', () => {
    const bad = (f: (s: Season) => void) => { const s = start(4); f(s); return revive(JSON.stringify(s)); };
    expect(bad(() => {})).toBeDefined(); for (const f of [(s: Season) => { s.aims!.offers.pop(); }, (s: Season) => { s.aims!.mine = 7 as Risk; }, (s: Season) => { s.aims!.offers[0].kind = 'x' as 'wins'; }, (s: Season) => { s.aims!.others[2].need = -1; }, (s: Season) => { s.aims!.missed[3] = 0.5; }, (s: Season) => { s.aims!.offers[0] = goal('beat', 1, 0, 0); }, (s: Season) => { (s as { aims: unknown }).aims = null; }]) expect(bad(f)).toBeUndefined();
  });
});

describe('what it pays', () => {
  it('is given once in the winter, by risk, to each of the six', () => {
    for (const me of ALL) for (const risk of [0, 1, 2] as Risk[]) {
      const s = all(start(11, me), goal('wins', 5, risk)); year(s); s.purse = ALL.map(() => 50_000); const n = next(s, 1), help = aided(s), t = table(s);
      for (const c of ALL) { const won = t.find((r) => r.club === c)!.won, due = won >= 5 ? PRIZE[risk] : 0; expect(prize(s, c)).toBe(due); if (c === me) expect(n.purse[c]).toBe(50_000 + due + (help.includes(c) ? AID.credits : 0)); }
      expect(s.purse).toEqual(ALL.map(() => 50_000));
    }
  });
  it('is there before the others do their buying', () => {
    let bought = 0; for (let seed = 1; seed <= 12; seed++) { const s = all(start(seed), goal('row', 1, 2)); year(s, true); s.purse = ALL.map(() => 0); const n = next(s, seed); for (const c of rivals(s)) if (n.purse[c] < prize(s, c) + (aided(s).includes(c) ? AID.credits : 0)) bought++; } expect(bought).toBeGreaterThan(0);
  });
  it('is nothing at all when it is missed, and nothing is taken', () => {
    const s = all(start(2), goal('row', 11, 2)); year(s); s.purse = ALL.map(() => 700); expect(ALL.map((c) => prize(s, c))).toEqual(ALL.map(() => 0)); expect(next(s, 3).purse[0]).toBe(700 + (aided(s).includes(0) ? AID.credits : 0));
  });
});

describe('a crowd that has waited too long', () => {
  it('starts lower after three in a row, for any club, until one is reached', () => {
    for (const me of ALL) {
      let s = start(6, me); for (let y = 1; y <= 4; y++) { all(s, goal('row', 11, 0)); s = settle(next(year(s), y)); for (const c of ALL) { expect(s.aims!.missed[c]).toBe(y); expect(sad(s, c)).toBe(y >= 3); expect(hypeOf(s, c)).toBe(y >= 3 ? SAD.hype : 50); } expect(revive(JSON.stringify(s))).toEqual(s); }
      all(s, goal('margin', 1, 0)); year(s); const n = next(s, 9); for (const c of ALL) { const ok = met(s, c, goal('margin', 1, 0)); expect(n.aims!.missed[c]).toBe(ok ? 0 : 5); expect(hypeOf(n, c)).toBe(ok ? 50 : SAD.hype); } expect(n.aims!.missed[me]).toBe(0);
    }
  });
});

describe('how a season is judged', () => {
  const won = year(start(8)), lost = year(start(8), true), n = (s: Season, k: Goal['kind'], foe?: Club) => reached(s, 0, goal(k, 1, 0, foe));
  it('counts the ten matches of the table, and the final only for the cup', () => {
    expect([n(won, 'wins'), n(won, 'place'), n(won, 'final'), n(won, 'title'), n(won, 'row'), n(won, 'home'), n(won, 'beat', 3), n(won, 'margin')]).toEqual([10, 1, 1, 1, 10, 5, 2, 10]);
    expect([n(lost, 'wins'), n(lost, 'place'), n(lost, 'final'), n(lost, 'title'), n(lost, 'row'), n(lost, 'home'), n(lost, 'beat', 3), n(lost, 'margin')]).toEqual([0, 6, 0, 0, 0, 0, 0, 0]);
  });
  it('counts the men sent to the crane, and the best of the boys', () => {
    const s = start(8), l = crew(s, 0), boy = l.find((p) => p.role !== 'Goalkeeper' && ageOf(s, p.name)! <= 24), old = l.find((p) => ageOf(s, p.name)! > 24)!, foe = crew(s, 1)[3], m = (p: typeof foe) => ({ name: p.name!, number: p.number, role: p.role });
    const side = (0 as 0 | 1), f = score({ scorers: [{ team: side, number: old.number, goals: 4 }, ...(boy ? [{ team: side, number: boy.number, goals: 2 }] : [])], hurt: [{ team: 1, man: m(foe), by: m(old), starter: true, grave: false }] });
    s.results.push({ ...f, day: 0, clubs: [0, 1], played: true }); expect(reached(s, 0, goal('crane', 1, 0))).toBe(1); expect(reached(s, 1, goal('crane', 1, 0))).toBe(0); expect(reached(s, 0, goal('young', 1, 0))).toBe(boy ? 2 : 0);
  });
  it('waits for the end to judge a place and a crowd, and keeps what is won', () => {
    const s = start(8); for (let d = 0; d < 3; d++) { enter(s, score({ score: d % 2 ? [0, 10] : [10, 0] }), true); close(s, score(), score()); }
    expect(reached(s, 0, goal('place', 4, 2))).toBeLessThan(5); expect(met(s, 0, goal('place', 4, 2))).toBe(false); expect(met(s, 0, goal('crowd', 1, 1))).toBe(false); const had = reached(s, 0, goal('wins', 1, 0)); if (had) expect(met(s, 0, goal('wins', had, 0))).toBe(true); expect(prize(s, 0)).toBe(0);
    expect(met(won, 0, goal('place', 4, 2))).toBe(true); expect(met(lost, 0, goal('place', 4, 2))).toBe(false); expect(met(won, 0, goal('trophy', 1, 1))).toBe(reached(won, 0, goal('trophy', 1, 1)) > 0);
  });
  it('is drawn for the six from the same rule', () => { const s = start(8); expect(aims(s, ALL.map(() => 2))).toEqual(s.aims); });
});
