import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createMatch, GOAL_TICKS, TICK } from '../src/core/match';
import { HOUSES } from '../src/game/houses';
import { RISES, salute } from '../src/game/salute';

const END = GOAL_TICKS * TICK, times = Array.from({ length: 20 }, (_, i) => RISES + ((END - RISES) * i) / 19);

describe('the end of a goal, in the hall of the Maniacs', () => {
  it('turns to the colossus there, and nowhere else', () => { for (const c of Object.keys(HOUSES)) expect(!!salute(c, 3), c).toBe(c === 'MANIACS'); });
  it('leaves the scorer his time first, and the colossus more than a second', () => { expect(salute('MANIACS', RISES - 0.01)).toBeUndefined(); expect(RISES).toBeGreaterThan(1.5); expect(END - RISES).toBeGreaterThan(1.4); });
  it('keeps its head in the picture, on its knee and then standing, and the lamps out of its face', () => {
    for (const aspect of [16 / 9, 4 / 3]) for (const side of [-28, 0, 28]) for (const t of times) {
      const { eye, look, fov } = salute('MANIACS', t, side)!, c = new THREE.PerspectiveCamera(fov, aspect, 0.1, 200); c.position.copy(eye); c.lookAt(look.x, look.y, look.z); c.updateMatrixWorld();
      const at = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).project(c), up = Math.min(1, Math.max(0, (t - RISES) / 1.15)), top = 21.5 + 7 * up, head = at(0, top, -30); expect(Math.abs(head.x)).toBeLessThan(0.3); expect(head.y, JSON.stringify([aspect, side, t])).toBeLessThan(0.95); expect(head.y).toBeGreaterThan(0);
      for (const k of [-1, 1]) expect(Math.abs(at(k * 6.6, 19.4, -21).x - at(k * 1.8, 19, -30).x)).toBeGreaterThan(0.1);
    }
  });
  it('never stands near a pylon', () => { for (const side of [-28, 0, 28]) for (const t of times) { const { eye } = salute('MANIACS', t, side)!; for (const p of createMatch().pylons) expect(Math.hypot(eye.x - p.x, eye.z - p.y)).toBeGreaterThan(3.2); } });
});
