import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createMatch } from '../src/core/match';
import { brokeAs, KEPT, MOST, PLAYED, Played, ranAs, readPlayed } from '../src/game/played-log';

const AT = '2027-01-01T12:00:00.000Z', m = createMatch(1);
const save = (p: Played) => p.save(m, AT, 'abc', () => 'Chip');
describe('the log of the matches somebody played', () => {
  let kept: Record<string, string>; beforeEach(() => { kept = {}; vi.stubGlobal('localStorage', { getItem: (k: string) => kept[k] ?? null, setItem: (k: string, v: string) => { kept[k] = v; } }); }); afterEach(() => vi.unstubAllGlobals());
  it('tells how it ran', () => { const p = new Played(); for (let i = 0; i < 980; i++) p.image(10.2, 1); for (let i = 0; i < 20; i++) p.image(40, 0.75); p.image(10, 0.85); save(p); const [r] = readPlayed(); expect(r).toMatchObject({ mid: 10, slow: 40, worst: 40, stops: 0, low: 0.75, last: 0.85, chip: 'Chip', over: false }); expect(ranAs(r)).toBe('100 images a second, 1 in 100 takes 40 ms, the longest 40 ms. Picture at 85%, 75% at its smallest. Chip'); });
  it('counts the times it stood still, not the page that was hidden', () => { const p = new Played(); p.image(10, 1); p.away(); p.image(9000, 1); p.image(900, 1); save(p); expect(readPlayed()[0]).toMatchObject({ images: 2, stops: 1, worst: 900, mid: 10 }); });
  it('keeps an error once, and how many times it came', () => { const p = new Played(); for (let i = 0; i < 500; i++) p.error('boom', m); for (let i = 0; i < 50; i++) p.error(`other ${i}`, m); save(p); const { errors } = readPlayed()[0]; expect(errors).toHaveLength(KEPT.errors); expect(errors[0]).toMatchObject({ text: 'boom', times: 500 }); expect(brokeAs(errors[0])).toMatch(/^Error in the game, 500 times, 1st half \d:\d\d\. boom$/); });
  it('writes once, and nothing for a match nobody saw', () => { save(new Played()); expect(readPlayed()).toEqual([]); const p = new Played(); p.image(10, 1); save(p); save(p); expect(readPlayed()).toHaveLength(1); });
  it('keeps the last ones, and leaves out what makes no sense', () => { for (let i = 0; i < MOST + 3; i++) { const p = new Played(); p.image(10, 1); save(p); } expect(readPlayed()).toHaveLength(MOST); kept[PLAYED] = JSON.stringify([readPlayed()[0], null, { at: 3 }]); expect(readPlayed()).toHaveLength(1); kept[PLAYED] = '{'; expect(readPlayed()).toEqual([]); });
});
