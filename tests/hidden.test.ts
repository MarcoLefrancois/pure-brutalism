import { describe, expect, it } from 'vitest';
import { Sound } from '../src/game/audio';

/** Only the clock of the sounds: running or not. */
const heard = (state: string) => { const s = new Sound(), c = { state, suspend: async () => { c.state = 'suspended'; }, resume: async () => { c.state = 'running'; } }; s.ctx = c as unknown as AudioContext; return { s, c }; };
describe('a hidden page', () => {
  it('makes no sound at all, and sounds again when it comes back', () => { const { s, c } = heard('running'); s.away(true); expect(c.state).toBe('suspended'); s.away(true); s.away(false); expect(c.state).toBe('running'); });
  it('does not start by itself what nobody has started yet', () => { const { s, c } = heard('suspended'); s.away(true); s.away(false); expect(c.state).toBe('suspended'); });
});
