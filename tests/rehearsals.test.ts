import { describe, expect, it } from 'vitest';
import { Rehearsals } from '../src/game/rehearsals';

describe('What is drawn ahead of a match', () => {
  it('goes one step at a time, in order', () => {
    const r = new Rehearsals(), done: string[] = []; r.add(() => { done.push('a'); }, () => { done.push('b'); });
    r.next(); expect(done).toEqual(['a']); r.next(); expect(done).toEqual(['a', 'b']); expect(r.left).toBe(0); r.next(); expect(done).toHaveLength(2);
  });
  it('asks again a step that was not ready, and lets nothing pass before it', () => {
    const r = new Rehearsals(), done: string[] = []; let ready = false; r.add(() => ready, () => { done.push('drawn'); });
    r.next(); r.next(); expect(r.left).toBe(2); expect(done).toEqual([]); ready = true; r.next(); r.next(); expect(done).toEqual(['drawn']);
  });
  it('owes nothing to a match that starts first', () => {
    const r = new Rehearsals(); let drawn = 0; r.add(() => { drawn++; }, () => { drawn++; }); r.next(); r.drop(); r.next(); expect(drawn).toBe(1); expect(r.left).toBe(0);
  });
  it('keeps what is added after a step has emptied the list', () => {
    const r = new Rehearsals(); let later = 0; r.add(() => { r.drop(); r.add(() => { later++; }); }); r.next(); r.next(); expect(later).toBe(1);
  });
  it('keeps what a match only shows later, from the step it had reached', () => {
    const r = new Rehearsals(), done: string[] = []; r.add(() => { done.push('marker'); }); r.keep(() => { done.push('built'); }, () => { done.push('drawn'); }); r.add(() => { done.push('trail'); });
    r.next(); r.next(); r.drop(); expect(r.left).toBe(1); r.next(); r.next(); expect(done).toEqual(['marker', 'built', 'drawn']);
  });
});
