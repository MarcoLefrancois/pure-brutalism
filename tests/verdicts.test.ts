import { describe, expect, it } from 'vitest';
import { honest, merge, renew, type Answer } from '../src/game/verdicts';

const said = (v: Answer['v'], t: number, of = 0): Answer => ({ v, why: [], note: '', t, of });
describe('the verdicts of the listening page', () => {
  it('keeps the last word on each sound, wherever it was said', () => {
    expect(merge({ shot: said('keep', 1), post: said('cut', 9) }, { shot: said('redo', 2), post: said('keep', 3), wall: said('keep', 1) })).toEqual({ shot: said('redo', 2), post: said('cut', 9), wall: said('keep', 1) });
    expect(merge({ shot: said('keep', 1) }, {})).toEqual({ shot: said('keep', 1) });
  });
  it('asks again about a sound made again, and puts the old verdict away', () => {
    const old = { ...said('redo', 5, 1), note: 'shorter' }, now = renew(old, 2); expect(now.v).toBeUndefined(); expect(now.note).toBe(''); expect(now.past).toEqual([old]); expect(renew(now, 2)).toBe(now);
    const kept = said('keep', 5, 2); expect(renew(kept, 2)).toBe(kept); expect(renew(kept, 0)).toBe(kept);
    const early: Answer = { v: 'redo', why: [], note: '' }; expect(renew(early, 1)).toBe(early); expect(renew(early, 2).v).toBeUndefined();
  });
  it('writes down nothing but verdicts', () => { expect(honest({ shot: said('keep', 1) })).toBe(true); for (const x of [null, [], 'x', { shot: null }, { shot: { v: 'keep' } }]) expect(honest(x)).toBe(false); });
});
