import { describe, expect, it } from 'vitest';
import { aloud, Sound } from '../src/game/audio';

/** Only the clock of the sounds: running or not. */
const heard = (state: string) => { const s = new Sound(), c = { state, suspend: async () => { c.state = 'suspended'; }, resume: async () => { c.state = 'running'; } }; s.ctx = c as unknown as AudioContext; return { s, c }; };
describe('a hidden page', () => {
  it('makes no sound at all, and sounds again when it comes back', () => { const { s, c } = heard('running'); s.away(true); expect(c.state).toBe('suspended'); s.away(true); s.away(false); expect(c.state).toBe('running'); });
  it('does not start by itself what nobody has started yet', () => { const { s, c } = heard('suspended'); s.away(true); s.away(false); expect(c.state).toBe('suspended'); });
});

describe('an iPhone', () => {
  it('gets its sound back after a call, at the next press', () => { const { s, c } = heard('interrupted'); s.unlock(); expect(c.state).toBe('running'); });
  it('gets it back when the page returns, if the phone had cut it before the page was hidden', () => { const { s, c } = heard('interrupted'); s.away(true); expect(c.state).toBe('suspended'); s.away(false); expect(c.state).toBe('running'); });
  it('is woken by the finger that lifts, each time', () => {
    const { s, c } = heard('suspended'), page = new EventTarget(); s.listen(page);
    page.dispatchEvent(new Event('touchend')); expect(c.state).toBe('running'); c.state = 'interrupted'; page.dispatchEvent(new Event('touchend')); expect(c.state).toBe('running');
  });
  it('stays silent while the page is hidden', () => { const { s, c } = heard('running'); s.away(true); s.unlock(); expect(c.state).toBe('suspended'); });
  it('plays with the Silent switch on, and other browsers are left alone', () => { const n = { audioSession: { type: 'auto' } }; aloud(n); expect(n.audioSession.type).toBe('playback'); expect(() => aloud({})).not.toThrow(); });
});
