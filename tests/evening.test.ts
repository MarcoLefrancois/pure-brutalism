import { describe, expect, it } from 'vitest';
import type { Mark } from '../src/core/marks';
import type { Club, Season } from '../src/core/season';
import { kindOf, nights, ranked, tell, told } from '../src/game/evening';

describe('what is said of an evening', () => {
  it('names what counted most for him, three deeds at most, then the worst of what counted against him', () => {
    expect(tell({ hits: 12, won: 9, broke: 2, passes: 1 })).toBe('9 balls won, 2 men put out, 12 hits'); expect(tell({ goals: 1, passes: 4 })).toBe('1 goal, 4 passes');
    expect(tell({ lost: 9, breakers: 1 })).toBe('1 Breaker, 9 balls lost'); expect(tell({ saves: 3, letin: 2, lost: 1 })).toBe('3 saves, 2 goals let in'); expect(tell({ lost: 1 })).toBe('1 ball lost');
  });
  it('never hides a man put out behind a few lost balls', () => { expect(tell({ passes: 9, hits: 11, lost: 6, breakers: 2, won: 5, broke: 1 })).toBe('5 balls won, 9 passes, 1 man put out, 6 balls lost'); });
  it('says so when there is nothing', () => { expect(tell({})).toBe('Nothing to tell'); expect(tell({ goals: 0 })).toBe('Nothing to tell'); });
  it('puts the best first and whoever was hardly there last', () => {
    const man = (number: number, mark?: number) => ({ number, name: `N${number}`, role: 'Tank' as const, evening: { ...(mark !== undefined && { mark }), share: mark === undefined ? 4 : 100, did: {} } as Mark });
    expect(ranked([man(1, 5.2), man(12), man(7, 8.1), man(3, 5.2)]).map((q) => q.number)).toEqual([7, 1, 3, 12]);
  });
  it('says which deeds count against him', () => { expect(told({ goals: 1, lost: 2 })).toEqual([{ deed: 'goals', n: 1, text: 'goal' }, { deed: 'lost', n: 2, text: 'balls lost' }]); });
  it('lights a great night and a bad one', () => { expect([kindOf(), kindOf(4.9), kindOf(5), kindOf(6.9), kindOf(7)]).toEqual(['none', 'poor', '', '', 'fine']); });
  it('keeps a hole for each match he was not judged in, and leaves out the others', () => {
    const r = (clubs: [Club, Club], marks?: unknown) => ({ clubs, marks }), s = { results: [r([2, 5], [{}, { 7: { mark: 6.1 } }]), r([0, 1], [{ 7: { mark: 9 } }, {}]), r([5, 3], [{ 7: { share: 4 } }, {}]), r([5, 1])] } as unknown as Season;
    expect(nights(s, 5, 7)).toEqual([6.1, undefined, undefined]);
  });
});
