import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { BONES, HIP_Y, lengthen } from '../src/game/body';
import sculpt from '../src/game/sculpt.ts?raw';
import her from '../tools/sculpt/boiler_six_marks.py?raw';

/** Two points: one that follows the chest, one that follows the shin. */
function points() {
  const g = new THREE.BufferGeometry(), at = (b: (typeof BONES)[number]) => [BONES.indexOf(b), 0, 0, 0];
  g.setAttribute('position', new THREE.Float32BufferAttribute([0, 1.34, 0, 0.17, 0.52, 0], 3));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute([...at('chest'), ...at('shinL')], 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute([1, 0, 0, 0, 1, 0, 0, 0], 4)); return g;
}
describe('Longer legs', () => {
  it('stretch the leg, and lift the trunk without stretching it', () => {
    const p = lengthen(points(), 1.169).attributes.position; expect(p.getY(0)).toBeCloseTo(1.34 + HIP_Y * 0.169); expect(p.getY(1)).toBeCloseTo(0.52 * 1.169);
  });
  it('leave everybody else as he was', () => { const p = lengthen(points(), 1).attributes.position; expect([p.getY(0), p.getY(1)]).toEqual([Math.fround(1.34), Math.fround(0.52)]); });
  it('are the same length for the sculptor and for the game', () => {
    const game = /LEGS: Record<string, number> = \{ Ludlam: ([\d.]+) \}/.exec(sculpt)![1], marks = /^LEGS = ([\d.]+)/m.exec(her)![1]; expect(game).toBe(marks);
  });
});
