// @ts-expect-error no types for Node
import { readFileSync } from 'node:fs';
// @ts-expect-error no types for Node
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { PLAYABLE } from '../src/core/invited';
import { defaultTactics } from '../src/core/tactics';
import { createMatch } from '../src/core/match';
import { play } from '../src/core/session';
import { USUAL, book, marks, note, rate, type Deeds, type Mark } from '../src/core/marks';
import { bout, close, enter, follow, isFinal, kickOff, mine, over, revive, sheet, simulate, start, today, type Season } from '../src/core/season';
import type { Role } from '../src/core/squads';

const TRADES = Object.keys(USUAL) as Role[], men = (l: Season['results'][number]): Mark[] => (l.marks ?? []).flatMap((q) => Object.values(q));
/** The rest of a day nobody watches. */
const day = (s: Season): Season => { const res = today(s).map((_, k) => simulate(bout(s, k))); if (mine(s)) { const [f, ...rest] = res; enter(s, f, false); close(s, ...rest); } else close(s, ...res); return s; };

describe('the mark of a man', () => {
  it('is 6 on an ordinary evening of his trade, however long he stayed', () => {
    // As much as his trade usually does in the time he had, in balls won and balls lost only: they weigh 1 and -0.5.
    for (const role of TRADES) for (const share of [100, 50, 20]) { const owed = USUAL[role][0] * (share / 100), won = Math.ceil(owed); expect(rate(role, { won, lost: (won - owed) * 2 }, share)).toBe(6); }
  });
  it('is what the table of the specification says, worked out by hand', () => {
    // Worth, less the usual, over the spread: 6 + 1.2 of that.
    const l: [Role, Deeds, number, number][] = [
      ['Striker', { goals: 2, passes: 5, hits: 5, lost: 3 }, 100, 7.1], //      8 + 2 + 1 - 1.5 = 9.5; 4.2 / 4.7
      ['Goalkeeper', { saves: 4, letin: 3 }, 100, 5.7], //                      6 - 4.5 = 1.5; -0.7 / 3.3
      ['Tank', { broke: 1, won: 3, hits: 5 }, 100, 6.8], //                     3 + 3 + 1 = 7; 2.5 / 4.0
      ['Enforcer', { won: 9, hits: 10, broke: 2 }, 100, 7.4], //                9 + 2 + 6 = 17; 6.6 / 5.8
      ['Disruptor', { won: 2, lost: 4 }, 100, 4.0], //                          2 - 2 = 0; -7.2 / 4.4
      ['Playmaker', { moves: 3, breakers: 2, passes: 10 }, 100, 6.8], //        3 + 2 + 4 = 9; 2.4 / 3.7
      ['Striker', { goals: 1 }, 25, 7.4], //                                    4 - 1.325 = 2.675; over 4.7 x 0.5
    ];
    for (const [role, did, share, mark] of l) expect([role, rate(role, did, share)]).toEqual([role, mark]);
  });
  it('never leaves 3 to 10, and has one decimal', () => {
    for (const role of TRADES) { expect(rate(role, { goals: 40 }, 100)).toBe(10); expect(rate(role, { lost: 90 }, 100)).toBe(3); }
    for (let n = 0; n < 40; n++) { const v = rate('Striker', { passes: n }, 100)!; expect(Math.round(v * 10) / 10).toBe(v); }
  });
  it('is not given to a man who was there for less than a tenth of the match', () => { expect(rate('Striker', { goals: 3 }, 9)).toBeUndefined(); expect(rate('Striker', { goals: 3 }, 10)).toBe(10); });
});

describe('the marks of a match', () => {
  const s = start(31), b = bout(s, 0), m = kickOff(b), l = sheet(); while (m.phase !== 'over') { play(m); follow(l, m); }
  it('are the same whether somebody followed it or not', () => {
    const a = start(31), z = start(31); enter(a, l, true); enter(z, simulate(b), false); expect(a.mine!.marks).toBeDefined(); expect(a.mine!.marks).toEqual(z.mine!.marks);
  });
  it('agree with what the match kept: goals, men put out, and who was there', () => {
    const [mine, theirs] = marks(l.book!)!;
    [mine, theirs].forEach((side, team) => {
      expect(Object.values(side).reduce((n, q) => n + (q.did.goals ?? 0), 0)).toBe(l.scorers.filter((q) => q.team === team).reduce((n, q) => n + q.goals, 0));
      expect(Object.values(side).reduce((n, q) => n + (q.did.broke ?? 0), 0)).toBe(l.hurt.filter((h) => h.team !== team).length);
      expect(Object.keys(l.spent[team])).toEqual(expect.arrayContaining(Object.keys(side))); expect(Object.keys(side).length).toBeGreaterThanOrEqual(9);
      for (const q of Object.values(side)) { expect(q.share).toBeGreaterThanOrEqual(0); expect(q.share).toBeLessThanOrEqual(100); expect(q.mark === undefined).toBe(q.share < 10); if (q.mark !== undefined) { expect(q.mark).toBeGreaterThanOrEqual(3); expect(q.mark).toBeLessThanOrEqual(10); } }
    });
  });
  it('change nothing in the match they watch', () => { const a = createMatch(7), z = createMatch(7), n = book(); for (let i = 0; i < 3000; i++) { play(a); play(z); note(n, z); } expect(z).toEqual(a); });
  it('are not there for a match nobody played', () => { expect(marks(book())).toBeUndefined(); const q = start(3); enter(q, { ...sheet(), score: [10, 0] }, true); expect(q.mine).not.toHaveProperty('marks'); expect(q.mine).not.toHaveProperty('book'); });
});

describe('the marks of a season', () => {
  const s = day(start(12));
  it('are given in the three matches of the day, and come back from a file as they were', () => {
    expect(s.results).toHaveLength(3); for (const r of s.results) { expect(r).not.toHaveProperty('book'); expect(men(r).length).toBeGreaterThanOrEqual(18); } expect(revive(JSON.stringify(s))).toEqual(JSON.parse(JSON.stringify(s)));
  });
  it('come back between my match and the end of the day', () => { const q = start(13); enter(q, simulate(bout(q, 0)), false); expect(revive(JSON.stringify(q))!.mine!.marks).toEqual(JSON.parse(JSON.stringify(q.mine!.marks))); });
  it('are refused when they cannot be', () => {
    const wrong = (f: (side: Record<string, unknown>, first: Mark) => void) => { const q = JSON.parse(JSON.stringify(s)) as Season, side = q.results[0].marks![0]; f(side as Record<string, unknown>, Object.values(side)[0]); return revive(JSON.stringify(q)); };
    expect(wrong(() => undefined)).toBeDefined();
    for (const v of [11, 2.9, 7.45, '7', null]) expect(wrong((_, q) => { (q as { mark: unknown }).mark = v; })).toBeUndefined();
    for (const v of [-1, 101, 50.5, 9]) expect(wrong((_, q) => { q.share = v; })).toBeUndefined();
    expect(wrong((_, q) => { q.did.goals = -1; })).toBeUndefined(); expect(wrong((_, q) => { (q.did as Record<string, number>).dance = 1; })).toBeUndefined(); expect(wrong((_, q) => { delete (q as Partial<Mark>).did; })).toBeUndefined();
    expect(wrong((side) => { side[999] = { mark: 6, share: 100, did: {} }; })).toBeUndefined(); expect(wrong((side) => { side[1] = null; })).toBeUndefined();
    const q = JSON.parse(JSON.stringify(s)); q.results[0].marks = [{}]; expect(revive(JSON.stringify(q))).toBeUndefined();
  });
});

describe('a career that began before the marks', () => {
  // Written by 0.6.28: every morning of a first season, my match of one day already played, then three mornings of the next three seasons.
  const old = JSON.parse(gunzipSync(readFileSync(new URL('./saves/before-marks.json.gz', import.meta.url))).toString()) as Record<string, Season>;
  it('opens, every one of them, exactly as it was, with the usual plan of its club', () => { expect(Object.keys(old)).toHaveLength(25); for (const [name, s] of Object.entries(old)) expect([name, JSON.parse(JSON.stringify(revive(JSON.stringify(s)) ?? null))]).toEqual([name, { ...s, tactics: defaultTactics(PLAYABLE[s.club ?? 0].style) }]); });
  it('goes on with marks from today, and none for the days gone by', () => {
    for (const name of ['1-03-played', '2-05', '4-10']) {
      const s = revive(JSON.stringify(old[name]))!, before = s.results.length; if (s.mine) close(s, simulate(bout(s, 1)), simulate(bout(s, 2))); else day(s);
      expect(s.results.slice(0, before).every((r) => !r.marks)).toBe(true); expect(s.results.slice(before + (name === '1-03-played' ? 1 : 0)).every((r) => men(r).length >= 18)).toBe(true); expect(revive(JSON.stringify(s))).toBeDefined(); expect(over(s)).toBe(name === '4-10');
    }
    expect(isFinal(old['4-10'])).toBe(true);
  });
});
