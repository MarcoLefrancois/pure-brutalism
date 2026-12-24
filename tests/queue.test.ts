import { describe, expect, it } from 'vitest';
import { Queue } from '../src/game/queue';

/** A screen, a processor and a chip, all in ms. Tells how many images a second, how old the buttons are on screen, and the longest queue. */
function run(chip: number, screen = 7, work = 4, guard: 'queue' | 'idle' | 'none' = 'queue') {
  const q = new Queue(), out: number[] = [], images: { start: number; shown: number }[] = []; let free = 0, longest = 0, ready = 0;
  for (let n = 1; n < 3000; n++) {
    const now = n * screen; if (now < ready) continue;
    while (out.length && out[0] <= now) q.done(out.shift()!);
    const wait = q.waits(now); if (guard === 'queue' ? wait : guard === 'idle' && out.length) continue;
    const sent = now + work; while (out.length && out[0] <= sent) q.done(out.shift()!);
    q.sent(sent); free = Math.max(free, sent) + chip; out.push(free); ready = sent; longest = Math.max(longest, out.length); images.push({ start: now, shown: Math.ceil(free / screen) * screen });
  }
  const late = images.slice(100), span = late[late.length - 1].start - late[0].start; let age = 0;
  for (let i = 1; i < late.length; i++) { const a = late[i - 1].start, b = late[i].start; age += (b - a) * (late[i].shown - (a + b) / 2); }
  return { rate: (1000 * (late.length - 1)) / span, age: age / span, longest };
}
describe('The images waiting for the chip', () => {
  it('keeps the pace of the screen when the chip can', () => { expect(run(5).rate).toBeCloseTo(1000 / 7, 0); expect(run(10, 16.7).rate).toBeCloseTo(1000 / 16.7, 0); });
  it('never lets more than one image wait', () => { for (const chip of [3, 8, 12, 16, 25, 60]) expect(run(chip).longest).toBeLessThanOrEqual(2); });
  // Against a guard that sees the chip finish at the very moment it does. The real one saw it late, and lost a refresh more.
  it('draws at least as much as a guard that waits for an idle chip, and the buttons are less than a refresh older', () => {
    for (const screen of [7, 16.7]) for (const chip of [3, 5, 8, 10, 12, 14, 16, 20, 25, 33]) { const q = run(chip, screen), idle = run(chip, screen, 4, 'idle'); expect(q.rate).toBeGreaterThanOrEqual(idle.rate - 0.1); expect(q.age).toBeLessThan(idle.age + screen); }
  });
  it('answers much sooner than no guard at all when the chip is late', () => { expect(run(16).age).toBeLessThan(run(16, 7, 4, 'none').age / 2); });
  it('gives up on an image the chip never finishes', () => { const q = new Queue(); q.waits(0); q.sent(4); q.waits(7); q.sent(11); expect(q.waits(14)).toBe(true); expect(q.waits(300)).toBe(false); expect(q.length).toBe(0); });
});
