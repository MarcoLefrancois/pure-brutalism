import { beforeAll, expect, it, vi } from 'vitest';
import * as THREE from 'three';

/** Only its colours are needed, and the arena asks for a browser. */
vi.mock('../src/game/stage', () => ({ COLORS: { amber: 0xffaa00 } }));
/** The shell of the ball is painted on a canvas: here nobody looks at it. */
beforeAll(() => { const g = new Proxy({}, { get: () => () => {}, set: () => true }); vi.stubGlobal('document', { createElement: () => ({ getContext: () => g }) }); });

it('is drawn smaller in the hand, and has its true size again a fifth of a second after it leaves', async () => {
  const { Ball, IN_HAND } = await import('../src/game/ball'), b = new Ball(new THREE.Scene()), run = (held: boolean, s: number) => { for (let t = 0; t < s; t += 1 / 60) b.update(held, 0.6, 1 / 60); return b.mesh.scale.x; };
  expect(run(false, 0.5)).toBeCloseTo(1); expect(run(true, 0.5)).toBeCloseTo(IN_HAND.size, 2); expect(run(false, 0.2)).toBeGreaterThan(0.98);
  // A frozen picture changes nothing.
  b.update(true, 0.6, 0); expect(b.mesh.scale.x).toBeGreaterThan(0.98);
});
