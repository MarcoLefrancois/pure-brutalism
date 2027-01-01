import { beforeEach, describe, expect, it } from 'vitest';
import { close, enter, propose, sheet, start, type Season } from '../src/core/season';
import { ASIDE, LEDGER, Shelf } from '../src/game/shelf';

/** One browser, two windows on the same career: one store, a shelf each. */
let kept: Map<string, string>, room: number, a: Shelf, b: Shelf;
const open = () => new Shelf(() => ({ getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => { if ([...kept].reduce((n, [q, t]) => n + (q === k ? 0 : t.length), v.length) > room) throw new Error('QuotaExceededError'); kept.set(k, v); } }));
const play = (s: Season): Season => { enter(s, { ...sheet(), score: [10, 0] }, true); close(s, sheet(), sheet()); return s; };
const aside = () => JSON.parse(kept.get(ASIDE) ?? '[]') as string[], now = () => kept.get(LEDGER)!;
let mine: Season, theirs: Season;
beforeEach(() => { kept = new Map(); room = Infinity; a = open(); b = open(); a.keep(start(1)); mine = a.read() as Season; theirs = b.read() as Season; });

describe('the same career in two windows', () => {
  it('does not write a trade over a match played in the other window', () => {
    expect(a.keep(play(mine))).toBe(true); const day = now(); theirs.nine = [...propose(theirs, 0)];
    expect(b.moved).toBe(true); expect(b.keep(theirs)).toBe(false); expect(now()).toBe(day); expect(b.newer()?.day).toBe(1); expect(a.moved).toBe(false);
  });
  it('goes on by turns when each reads what the other left', () => {
    a.keep(play(mine)); const s = b.read() as Season; expect(b.moved).toBe(false); s.nine = [...propose(s, 0)]; expect(b.keep(s)).toBe(true); expect(a.keep(mine)).toBe(false); expect(a.newer()?.nine).toEqual(s.nine);
  });
  it('keeps mine when I say so, and puts the other aside', () => {
    a.keep(play(mine)); const day = now(); theirs.nine = [...propose(theirs, 0)];
    expect(b.settle(theirs, true)).toBe(theirs); expect(now()).toBe(JSON.stringify(theirs)); expect(aside()).toEqual([day]); expect(b.keep(theirs)).toBe(true);
  });
  it('takes the other when I say so, and puts mine aside', () => {
    a.keep(play(mine)); play(theirs); theirs.nine = [...propose(theirs, 0)]; const lost = JSON.stringify(theirs);
    expect(b.settle(theirs, false)?.day).toBe(1); expect(aside()).toEqual([lost]); expect(b.moved).toBe(false); expect(b.older()?.nine).toEqual(theirs.nine);
  });
  it('puts a mere trade aside too, before the first match', () => { mine.nine = [...propose(mine, 0)]; a.keep(mine); const trade = now(); play(theirs); expect(b.settle(theirs, true)).toBe(theirs); expect(aside()).toEqual([trade]); });
  it('moves nothing when there is no room for both', () => {
    a.keep(play(mine)); const before = [...kept]; room = now().length + 50; expect(b.settle(theirs, true)).toBeUndefined(); expect([...kept].filter(([k]) => k === LEDGER)).toEqual(before); expect(b.moved).toBe(true);
  });
  it('does not offer a season it cannot read, and keeps it as it is', () => { kept.set(LEDGER, '{"later":1}'); expect(b.moved).toBe(true); expect(b.newer()).toBeUndefined(); expect(b.keep(theirs)).toBe(false); expect(b.settle(theirs, false)).toBeUndefined(); expect(b.settle(theirs, true)).toBe(theirs); expect(aside()).toEqual(['{"later":1}']); });
  it('says nothing when both wrote the same, or when the browser was emptied', () => { a.keep(play(mine)); play(theirs); expect(b.keep(theirs)).toBe(true); kept.clear(); expect(b.moved).toBe(false); expect(b.keep(theirs)).toBe(true); });
  it('puts the other window’s season aside too when a file takes the place of mine', () => { a.keep(play(mine)); const day = now(); play(theirs); theirs.nine = [...propose(theirs, 0)]; b.take(b.pack(play(start(9))), theirs); expect(aside()).toEqual([day, JSON.stringify(theirs)]); });
});
