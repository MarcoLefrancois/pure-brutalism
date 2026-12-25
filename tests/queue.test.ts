import { describe, expect, it } from 'vitest';
import { Queue } from '../src/game/queue';

/** A screen, a processor and a chip, all in ms. Tells how many images a second, how old the buttons are on screen, and the longest queue. `over`: how long an image still takes once the chip has started on the next one, as on a phone. */
function run(chip: number, screen = 7, work = 4, guard: 'queue' | 'idle' | 'none' = 'queue', over = 0, hand = false) {
  const q = new Queue(hand), out: number[] = [], images: { start: number; shown: number }[] = []; let free = 0, longest = 0, ready = 0;
  for (let n = 1; n < 3000; n++) {
    const now = n * screen; if (now < ready) continue;
    while (out.length && out[0] <= now) q.done(out.shift()!);
    const wait = q.waits(now); if (guard === 'queue' ? wait : guard === 'idle' && out.length) continue;
    const sent = now + work; while (out.length && out[0] <= sent) q.done(out.shift()!);
    q.sent(sent); free = Math.max(free, sent) + chip; out.push(free + over); ready = sent; longest = Math.max(longest, out.length); images.push({ start: now, shown: Math.ceil((free + over) / screen) * screen });
  }
  const late = images.slice(100), span = late[late.length - 1].start - late[0].start; let age = 0;
  for (let i = 1; i < late.length; i++) { const a = late[i - 1].start, b = late[i].start; age += (b - a) * (late[i].shown - (a + b) / 2); }
  return { rate: (1000 * (late.length - 1)) / span, age: age / span, longest };
}
/** A phone at 60 Hz, tapped for 120 ms every 700: while the finger lands, the page hears nothing from the chip. */
function tapped(chip: number, assumes: boolean) {
  const q = new Queue(true), out: number[] = [], starts: number[] = []; let free = 0, ready = 0, deaf = false;
  for (let n = 1; n < 3000; n++) {
    const now = n * 16.7; if (now < ready) continue; const held = now % 700 < 120, late = deaf && !held; deaf = held;
    if (!held) while (out.length && out[0] <= now) { const at = out.shift()!; q.done(late ? now : at, late); } else if (assumes) while (out.length && q.assume(now)) out.shift();
    if (q.waits(now)) continue; const sent = now + 8; if (!held) while (out.length && out[0] <= sent) q.done(out.shift()!);
    q.sent(sent); free = Math.max(free, sent) + chip; out.push(free + 12); ready = sent; starts.push(now);
  }
  const gaps = starts.slice(100).map((t, i) => t - starts[99 + i]); return { rate: 1000 / (gaps.reduce((a, b) => a + b) / gaps.length), longest: Math.max(...gaps) };
}
describe('The images waiting for the chip', () => {
  it('keeps the pace of the screen when the chip can', () => { expect(run(5).rate).toBeCloseTo(1000 / 7, 0); expect(run(10, 16.7).rate).toBeCloseTo(1000 / 16.7, 0); });
  it('never lets more than one image wait', () => { for (const chip of [3, 8, 12, 16, 25, 60]) expect(run(chip).longest).toBeLessThanOrEqual(2); });
  // Against a guard that sees the chip finish at the very moment it does. The real one saw it late, and lost a refresh more.
  it('draws at least as much as a guard that waits for an idle chip, and the buttons are less than a refresh older', () => {
    for (const screen of [7, 16.7]) for (const chip of [3, 5, 8, 10, 12, 14, 16, 20, 25, 33]) { const q = run(chip, screen), idle = run(chip, screen, 4, 'idle'); expect(q.rate).toBeGreaterThanOrEqual(idle.rate - 0.1); expect(q.age).toBeLessThan(idle.age + screen); }
  });
  it('answers much sooner than no guard at all when the chip is late', () => { expect(run(16).age).toBeLessThan(run(16, 7, 4, 'none').age / 2); });
  // A Pixel 10, 2026-12-24: 59 images a second when nothing holds them back, each one 33 ms old; 44 to 52 under the rule of a computer.
  it('keeps the pace of the screen on a phone, whose chip works on two images at once', () => {
    expect(run(14, 16.7, 8, 'queue', 12).rate).toBeLessThan(45);
    for (const chip of [10, 14, 16]) { const q = run(chip, 16.7, 8, 'queue', 12, true); expect(q.rate).toBeCloseTo(1000 / 16.7, 0); expect(q.longest).toBeLessThanOrEqual(3); }
    for (const screen of [8.3, 11.1]) expect(run(14, screen, 8, 'queue', 12, true).rate).toBeGreaterThan(1.4 * run(14, screen, 8, 'queue', 12).rate);
  });
  it('does not make the buttons of a phone older when it keeps up', () => { for (const chip of [10, 14, 16]) expect(run(chip, 16.7, 8, 'queue', 12, true).age).toBeLessThan(run(chip, 16.7, 8, 'queue', 12).age + 1); });
  it('holds a phone that is really late to the rule of a computer', () => { for (const screen of [8.3, 16.7]) for (const chip of [33, 50]) { const phone = run(chip, screen, 8, 'queue', 12, true), rule = run(chip, screen, 8, 'queue', 12); expect(phone.age).toBeLessThan(rule.age + 2); expect(phone.rate).toBeGreaterThan(rule.rate - 1); } });
  // Chrome on a Pixel 10, 2026-12-24: seven taps in five seconds, 36 to 44 images a second and up to 17 holes; none left at 58.
  it('goes on drawing while a finger lands, though the chip cannot be heard', () => {
    expect(tapped(14, false).longest).toBeGreaterThan(80);
    for (const chip of [10, 14, 16]) { const q = tapped(chip, true); expect(q.rate).toBeGreaterThan(58); expect(q.longest).toBeLessThan(35); }
  });
  it('does not take an answer heard late for a long image', () => {
    const cost = (late: boolean) => { const q = new Queue(true); for (let t = 0; t < 1000; t += 20) { q.sent(t); q.done(t + 15); } q.sent(1000); q.done(1120, late); q.sent(1121); q.sent(1122); return q.waits(1123); };
    expect(cost(false)).toBe(true); expect(cost(true)).toBe(false);
  });
  it('gives up on an image the chip never finishes', () => { const q = new Queue(); q.waits(0); q.sent(4); q.waits(7); q.sent(11); expect(q.waits(14)).toBe(true); expect(q.waits(300)).toBe(false); expect(q.length).toBe(0); });
});
