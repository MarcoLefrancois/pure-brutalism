import { describe, expect, it } from 'vitest';
import { PACE, Pace, SCALES } from '../src/game/pace';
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
