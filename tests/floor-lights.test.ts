import { describe, expect, it } from 'vitest';
import { ARENA } from '../src/core/match';
import { HUNT, RACKS, aim, oval, type Show } from '../src/game/floor-lights';

describe('beams on the floor', () => {
  it('always lands on the pitch, in every show', () => {
    for (const show of ['walkin', 'goal', 'play'] as Show[]) for (let i = 0; i < RACKS.length; i++) for (let t = 0; t < 30; t += 0.1) {
      const q = aim(show, i, t, { x: 27, z: -15 }), { long, turn } = oval(RACKS[i], q, 2);
      expect(Math.abs(q.x)).toBeLessThanOrEqual(ARENA.halfX); expect(Math.abs(q.z)).toBeLessThanOrEqual(ARENA.halfY); expect(long).toBeGreaterThanOrEqual(2); expect(Number.isFinite(turn)).toBe(true);
    }
  });
  it('holds the scorer once the hunt is over, all four around him', () => {
    const at = { x: 12, z: 4 }, l = RACKS.map((_, i) => aim('goal', i, HUNT.goal, at));
    for (const q of l) { expect(q.z).toBeCloseTo(at.z); expect(Math.abs(q.x - at.x)).toBeLessThan(1.1); } expect(new Set(l.map((q) => q.x.toFixed(2))).size).toBe(4);
  });
});
