import { describe, expect, it } from 'vitest';
import { CLIMB, dots, handScales, PACE, Pace, SCALES } from '../src/game/pace';
const run = (p: Pace, screen: number, drawn: number, n = PACE.looks + PACE.settles) => { let hit = 0; for (let i = 0; i < n; i++) { p.beat(screen); hit += +p.drew(drawn); } return hit; };
describe('a picture the chip can hold', () => {
  it('stays whole when it is quick enough', () => { const p = new Pace(); run(p, 7, 8, 1000); expect(p.scale).toBe(1); });
  it('gives up sharpness when a quick screen shows only every other image', () => { const p = new Pace(); expect(run(p, 7, 14)).toBe(1); expect(p.scale).toBe(SCALES[1]); });
  it('does not ask a slow screen for more than it shows', () => { const p = new Pace(); run(p, 16.7, 16.7, 1000); expect(p.scale).toBe(1); });
  it('gets smaller one step at a time, and tells when', () => { const p = new Pace(); expect(run(p, 7, 21)).toBe(1); expect(p.scale).toBe(SCALES[1]); });
  it('keeps three quarters of the size as long as it draws 60 a second', () => { const p = new Pace(); run(p, 7, 14, 5000); expect(p.scale).toBe(0.75); run(p, 7, 21, 2 * PACE.looks); expect(p.scale).toBe(0.65); });
  it('stops at the smallest', () => { const p = new Pace(); run(p, 7, 40, 5000); expect(p.scale).toBe(SCALES[SCALES.length - 1]); });
  it('forgives a few slow images', () => { const p = new Pace(); for (let i = 0; i < 1000; i++) { p.beat(7); p.drew(i % 5 ? 8 : 60); } expect(p.scale).toBe(1); });
  it('tries a sharper one at the next match', () => { const p = new Pace(); expect(p.retry()).toBe(false); run(p, 7, 21); expect(p.retry()).toBe(true); expect(p.scale).toBe(1); });
});
describe('a chip another program takes for a while', () => {
  /** Plays that long, in ms; `cost` of an image at a given size, never under a refresh. Returns the sizes it went through. */
  const live = (p: Pace, screen: number, span: number, cost: (s: number) => number) => { const sizes = [p.scale]; for (let t = 0; t < span;) { const ms = Math.max(screen, cost(p.scale)); p.beat(screen); if (p.drew(ms)) sizes.push(p.scale); t += ms; } return sizes; };
  const dotsOf = (whole: number) => (s: number) => whole * s * s;
  it('does not take one odd short refresh for the pace of the screen', () => { const p = new Pace(SCALES, true); for (let i = 0; i < 1000; i++) { p.beat(i % 300 === 10 ? 9 : 16.7); p.drew(16.7); } expect(p.scale).toBe(1); });
  it('gets its sharp picture back in the same match', () => { const p = new Pace(SCALES, true); live(p, 7, 5000, dotsOf(40)); expect(p.scale).toBe(0.65); live(p, 7, 4 * CLIMB.calm, dotsOf(6)); expect(p.scale).toBe(1); });
  it('gets it back on a screen at 60 a second too', () => { const p = new Pace(SCALES, true); live(p, 16.7, 9000, dotsOf(60)); expect(p.scale).toBe(0.65); live(p, 16.7, 4 * CLIMB.calm, dotsOf(8)); expect(p.scale).toBe(1); });
  it('does not try what it can tell is too much', () => { const p = new Pace(SCALES, true); live(p, 7, 5000, dotsOf(18.5)); expect(p.scale).toBe(0.75); expect(live(p, 7, 300_000, dotsOf(18.5))).toEqual([0.75]); });
  it('tries less and less often what fails', () => { const p = new Pace(SCALES, true), cost = (s: number) => (s > 0.8 ? 14 : 6); live(p, 7, 5000, cost); expect(p.scale).toBe(0.75); const tries = live(p, 7, 300_000, cost).filter((s) => s === 0.85).length; expect(tries).toBeGreaterThan(1); expect(tries).toBeLessThan(7); });
  it('leaves a phone at the size it found', () => { const p = new Pace(handScales(2.625)); live(p, 7, 5000, dotsOf(40)); const low = p.scale; live(p, 7, 300_000, dotsOf(3)); expect(p.scale).toBe(low); });
});
describe('the picture on a phone', () => {
  it('gets every dot the screen can show, up to three', () => { expect(dots(2.625, true)).toBe(2.625); expect(dots(4, true)).toBe(3); expect(dots(1, true)).toBe(1); });
  it('stays as it was on a computer', () => { expect(dots(2, false)).toBe(1.5); expect(dots(1, false)).toBe(1); });
  it('shrinks by steps, never below what phones had before', () => { for (const screen of [1, 1.5, 2, 2.625, 3, 4]) { const all = handScales(screen).map((s) => s * dots(screen, true)); expect(all[0]).toBe(dots(screen, true)); expect(all.at(-1)).toBeCloseTo(Math.min(screen, 1.5)); expect([...all].sort((a, b) => b - a)).toEqual(all); } });
  it('holds a slow phone at the last step, and says that nothing smaller is left', () => { const p = new Pace(handScales(2.625)); expect(p.spent).toBe(false); run(p, 16.7, 33, 5000); expect(p.scale * 2.625).toBeCloseTo(1.5); expect(p.spent).toBe(true); });
  it('leaves a phone alone when it draws all its screen shows', () => { const p = new Pace(handScales(2.625)); run(p, 16.7, 16.7, 5000); expect(p.scale).toBe(1); });
  it('has one size only on a coarse screen', () => { expect(new Pace(handScales(1)).spent).toBe(true); });
});
