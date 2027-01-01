import { beforeEach, describe, expect, it } from 'vitest';
import { close, enter, next, over, sheet, start, type Season } from '../src/core/season';
import { ASIDE, HONOURS, LEDGER, ROOM, Shelf } from '../src/game/shelf';

let kept: Map<string, string>, shelf: Shelf;
beforeEach(() => { kept = new Map(); shelf = new Shelf(() => ({ getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => { kept.set(k, v); } })); });
const played = (seed: number): Season => { const s = start(seed); enter(s, { ...sheet(), score: [10, 0] }, true); close(s, sheet(), sheet()); return s; };
/** As a version with four clubs would have left it. */
const foreign = (seed: number) => { const s = played(seed); return JSON.stringify({ ...s, men: s.men.slice(0, 4) }); };

describe('the shelf of the season', () => {
  it('tells an empty shelf from a season it cannot read, and touches neither', () => {
    expect(shelf.read()).toBeUndefined();
    for (const t of [foreign(1), '{', 'null']) { kept.set(LEDGER, t); expect(shelf.read()).toBe('lost'); expect([...kept]).toEqual([[LEDGER, t]]); }
  });
  it('gives back what it kept', () => { const s = played(2); shelf.keep(s); expect(shelf.read()).toEqual(JSON.parse(JSON.stringify(s))); });
  it('puts aside a season it cannot read before a new one takes its place, once', () => {
    const t = foreign(3); kept.set(LEDGER, t); shelf.clear(); shelf.clear(); shelf.keep(start(4));
    expect(JSON.parse(kept.get(ASIDE)!)).toEqual([t]); expect(shelf.older()).toBeUndefined();
  });
  it('puts nothing aside when the season can be read: START OVER was asked for twice', () => { shelf.keep(played(5)); shelf.clear(); expect(kept.has(ASIDE)).toBe(false); });
  it('keeps the last few only', () => { for (let i = 0; i < ROOM + 3; i++) { kept.set(LEDGER, foreign(i)); shelf.clear(); } const l = JSON.parse(kept.get(ASIDE)!); expect(l).toHaveLength(ROOM); expect(l.at(-1)).toBe(foreign(ROOM + 2)); });
  it('goes back to a season put aside once it can be read, and loses neither', () => {
    const old = played(6), now = played(7), odd = foreign(8); kept.set(ASIDE, JSON.stringify([JSON.stringify(old), odd])); shelf.keep(now);
    expect(shelf.older()?.seed).toBe(6); expect(shelf.swap(now)?.seed).toBe(6); expect((shelf.read() as Season).seed).toBe(6);
    expect(JSON.parse(kept.get(ASIDE)!)).toEqual([odd, JSON.stringify(now)]); expect(shelf.swap(old)?.seed).toBe(7);
  });
  it('lists every season put aside that can be read, the last one first, and goes back to any of them', () => {
    const [a, b, c] = [played(21), played(22), played(23)], odd = foreign(24), now = JSON.stringify(c); kept.set(ASIDE, JSON.stringify([JSON.stringify(a), odd, JSON.stringify(b)])); shelf.keep(c);
    const l = shelf.aside(); expect(l.map((o) => o.season.seed)).toEqual([22, 21]); expect(shelf.swap(c, l[1].text)?.seed).toBe(21); expect((shelf.read() as Season).seed).toBe(21);
    expect(JSON.parse(kept.get(ASIDE)!)).toEqual([odd, JSON.stringify(b), now]); expect(shelf.aside().map((o) => o.season.seed)).toEqual([23, 22]);
  });
  it('moves nothing for a season that is no longer put aside', () => {
    const now = played(25); kept.set(ASIDE, JSON.stringify([JSON.stringify(played(26))])); shelf.keep(now); const before = [...kept];
    expect(shelf.swap(now, JSON.stringify(played(27)))).toBeUndefined(); expect([...kept]).toEqual(before);
  });
  it('does not put aside a season nobody has played', () => { kept.set(ASIDE, JSON.stringify([JSON.stringify(played(9))])); shelf.swap(start(10)); expect(JSON.parse(kept.get(ASIDE)!)).toEqual([]); expect(shelf.older()).toBeUndefined(); });
  it('works without a store', () => { const none = new Shelf(() => { throw new Error('blocked'); }); expect(none.read()).toBeUndefined(); none.keep(start(1)); none.clear(); expect(none.older()).toBeUndefined(); expect(none.swap(start(1))).toBeUndefined(); });
  it('engraves a season once it is over, once, and keeps what a new club would erase', () => {
    const end = (s: Season) => { while (!over(s)) { enter(s, { ...sheet(), score: [10, 0] }, true); close(s, ...(s.day < 10 ? [sheet(), sheet()] : [])); } return s; };
    const s = start(11); shelf.engrave(s); expect(shelf.honours()).toEqual([]); end(s); shelf.engrave(s); shelf.engrave(s); expect(shelf.honours()).toMatchObject([{ year: 2075, club: 0, place: 1, champion: 0 }]);
    shelf.engrave(end(next(s, 12))); shelf.clear(); shelf.keep(start(13, 3)); expect(shelf.honours().map((h) => h.year)).toEqual([2075, 2076]);
  });
  it('leaves out a line of the honours that does not hold', () => { const good = { seed: 1, year: 2075, club: 2, place: 3, champion: 5 }; kept.set(HONOURS, JSON.stringify([good, null, { ...good, club: 9 }, { ...good, place: 0 }, { ...good, scorer: { name: 4 } }])); expect(shelf.honours()).toEqual([good]); kept.set(HONOURS, '{'); expect(shelf.honours()).toEqual([]); });
});
