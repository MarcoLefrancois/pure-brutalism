import { describe, expect, it } from 'vitest';
import { fingered } from '../src/game/touch';

/** A button of 50 by 40 at 10, 20, and the events a browser sends it. */
function button() {
  const el = Object.assign(new EventTarget(), { getBoundingClientRect: () => ({ left: 10, top: 20, right: 60, bottom: 60 }) as DOMRect }); let n = 0, now = 1000; fingered(el, () => n++, () => now);
  const send = (type: string, o: Record<string, unknown> = {}) => el.dispatchEvent(Object.assign(new Event(type), { pointerId: 2, pointerType: 'touch', isPrimary: false, clientX: 30, clientY: 40, ...o }));
  return { send, pressed: () => n, wait: (ms: number) => { now += ms; } };
}
describe('a button beside the thumbs', () => {
  it('answers a second finger, which gets no click from the browser', () => { const b = button(); b.send('pointerdown'); expect(b.pressed()).toBe(0); b.send('pointerup'); expect(b.pressed()).toBe(1); });
  it('answers a finger alone, a mouse and a keyboard once, by their click', () => {
    for (const o of [{ isPrimary: true }, { isPrimary: true, pointerType: 'mouse' }]) { const b = button(); b.send('pointerdown', o); b.send('pointerup', o); expect(b.pressed()).toBe(0); b.send('click'); expect(b.pressed()).toBe(1); }
    const b = button(); b.send('click'); expect(b.pressed()).toBe(1);
  });
  it('never counts one finger twice, if a browser sends the click after all', () => { const b = button(); b.send('pointerdown'); b.send('pointerup'); b.wait(300); b.send('click'); expect(b.pressed()).toBe(1); b.wait(500); b.send('click'); expect(b.pressed()).toBe(2); });
  it('lets go of it when the finger leaves the button first', () => { const b = button(); b.send('pointerdown'); b.send('pointerup', { clientX: 90 }); expect(b.pressed()).toBe(0); });
  it('ignores a finger the browser takes away, or one that landed elsewhere', () => { const b = button(); b.send('pointerdown'); b.send('pointercancel'); b.send('pointerup'); expect(b.pressed()).toBe(0); b.send('pointerup', { pointerId: 7 }); expect(b.pressed()).toBe(0); });
});
