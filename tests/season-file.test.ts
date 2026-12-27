import { beforeEach, describe, expect, it } from 'vitest';
import { close, enter, next, over, sheet, start, type Season } from '../src/core/season';
import { fileName } from '../src/game/season-file';
import { ASIDE, HONOURS, LEDGER, Shelf } from '../src/game/shelf';

/** A browser with so much room, in characters. */
const browser = (room = Infinity) => {
  const kept = new Map<string, string>(), used = () => [...kept.values()].reduce((n, v) => n + v.length, 0);
  const box = { kept, room, shelf: new Shelf(() => ({ getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => { if (used() - (kept.get(k)?.length ?? 0) + v.length > box.room) throw new Error('QuotaExceededError'); kept.set(k, v); } })) };
  return box;
};
const played = (seed: number, club: 0 | 3 = 0): Season => { const s = start(seed, club); enter(s, { ...sheet(), score: [10, 0] }, true); close(s, sheet(), sheet()); return s; };
const ended = (s: Season): Season => { while (!over(s)) { enter(s, { ...sheet(), score: [10, 0] }, true); close(s, ...(s.day < 10 ? [sheet(), sheet()] : [])); } return s; };
const plain = (s: unknown) => JSON.parse(JSON.stringify(s));

let here: ReturnType<typeof browser>, there: ReturnType<typeof browser>;
beforeEach(() => { here = browser(); there = browser(); });

describe('a season that cannot be kept', () => {
  it('says so, and says when it can', () => { here.room = 100; expect(here.shelf.keep(played(1))).toBe(false); here.room = Infinity; expect(here.shelf.keep(played(1))).toBe(true); });
  it('says so in a browser that refuses everything', () => { expect(new Shelf(() => { throw new Error('blocked'); }).keep(played(1))).toBe(false); });
  it('says so when only the honours find no room', () => { const s = ended(start(2)); here.shelf.keep(s); here.room = JSON.stringify(s).length + 10; expect(here.shelf.engrave(s)).toBe(false); here.room = Infinity; expect(here.shelf.engrave(s)).toBe(true); });
});

describe('the season in a file', () => {
  it('comes back the same in another browser, with the honours', () => {
    const first = ended(start(3)), s = next(first, 4); here.shelf.engrave(first); here.shelf.keep(s);
    expect(plain(there.shelf.take(here.shelf.pack(s)))).toEqual(plain(s)); expect(plain(there.shelf.read())).toEqual(plain(s)); expect(there.shelf.honours()).toEqual(here.shelf.honours()); expect(there.shelf.honours()).toHaveLength(1); expect(there.kept.has(ASIDE)).toBe(false);
  });
  it('refuses what is not one, and touches nothing', () => {
    const now = played(5); here.shelf.keep(now); const before = [...here.kept], good = here.shelf.pack(now), odd = JSON.parse(good) as { season: Season };
    const cut = { ...odd, season: { ...odd.season, men: odd.season.men.slice(0, 4) } };
    for (const t of ['', ' ', 'null', '[]', '7', '{}', good.slice(0, -20), JSON.stringify(now), JSON.stringify({ ...odd, game: 'another' }), JSON.stringify({ ...odd, season: null }), JSON.stringify(cut)]) expect(here.shelf.take(t, now)).toBe('bad');
    expect([...here.kept]).toEqual(before);
  });
  it('puts the season it replaces aside, for OLD SEASON', () => {
    const now = played(6), other = here.shelf.pack(played(7, 3)); here.shelf.keep(now); const s = here.shelf.take(other, now) as Season;
    expect(s.seed).toBe(7); expect((here.shelf.read() as Season).seed).toBe(7); expect(here.shelf.older()?.seed).toBe(6); expect(here.shelf.swap(s)?.seed).toBe(6);
  });
  it('puts aside one this version cannot read, as it is', () => { const odd = JSON.stringify({ ...played(8), men: [] }); here.kept.set(LEDGER, odd); expect((here.shelf.take(here.shelf.pack(played(9))) as Season).seed).toBe(9); expect(JSON.parse(here.kept.get(ASIDE)!)).toEqual([odd]); });
  it('puts nothing aside for a season nobody has played, nor for the same one twice', () => {
    here.shelf.take(here.shelf.pack(played(10)), start(11)); expect(here.kept.has(ASIDE)).toBe(false);
    const s = played(12); here.shelf.keep(s); here.shelf.take(here.shelf.pack(s), s); expect(here.kept.has(ASIDE)).toBe(false);
  });
  it('adds its honours to those already here, once, and leaves out those that do not hold', () => {
    const a = ended(start(13)), b = ended(start(14, 3)); there.shelf.engrave(a); there.shelf.engrave(b); here.shelf.engrave(b); const t = JSON.parse(there.shelf.pack(b)) as { honours: unknown[] }; t.honours.push({ seed: 1, club: 99 }, null);
    here.shelf.take(JSON.stringify(t)); here.shelf.take(JSON.stringify(t)); expect(here.shelf.honours().map((h) => h.seed).sort()).toEqual([13, 14]);
  });
  it('changes nothing when there is no room for both', () => {
    const now = played(15); here.shelf.keep(now); here.shelf.engrave(ended(start(16))); const before = [here.kept.get(LEDGER), here.kept.get(HONOURS)], used = [...here.kept.values()].join('').length; here.room = used + 200;
    expect(here.shelf.take(there.shelf.pack(played(17)), now)).toBe('full'); expect([here.kept.get(LEDGER), here.kept.get(HONOURS)]).toEqual(before); expect(here.shelf.older()).toBeUndefined();
  });
  it('puts aside a career on the first morning of a new year, whatever takes its place', () => {
    const now = next(ended(start(30)), 31); expect([now.day, now.year]).toEqual([0, 1]);
    here.shelf.keep(now); here.shelf.take(there.shelf.pack(played(32, 3)), now); expect(here.shelf.older()?.seed).toBe(31);
    there.shelf.keep(now); there.kept.set(ASIDE, JSON.stringify([JSON.stringify(played(33, 3))])); expect(there.shelf.swap(now)?.seed).toBe(33); expect(there.shelf.older()?.seed).toBe(31);
  });
  it('leaves the season in play where it is when OLD SEASON finds no room for both', () => {
    const now = played(22); enter(now, { ...sheet(), score: [10, 0] }, true); close(now, sheet(), sheet()); here.shelf.keep(now); here.kept.set(ASIDE, JSON.stringify([JSON.stringify(played(23, 3))])); const before = [...here.kept];
    here.room = [...here.kept.values()].join('').length; expect(here.shelf.swap(now)).toBeUndefined(); expect([...here.kept]).toEqual(before);
    here.room = Infinity; expect(here.shelf.swap(now)?.seed).toBe(23); expect(here.shelf.older()?.seed).toBe(22);
  });
  it('still opens where nothing can be kept, if no season is lost for it', () => { const none = new Shelf(() => { throw new Error('blocked'); }), t = here.shelf.pack(played(18)); expect((none.take(t) as Season).seed).toBe(18); expect(none.take(t, played(19))).toBe('full'); });
  it('has a name that says which one', () => { expect(fileName(played(20))).toBe('pure-brutalism-boilermen-2075-day-2.json'); expect(fileName(ended(start(21)))).toBe('pure-brutalism-boilermen-2075-end.json'); });
});
