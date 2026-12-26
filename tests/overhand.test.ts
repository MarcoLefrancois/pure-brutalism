import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { AT, BONES, PARENT, type Bone } from '../src/game/body';
import { cocked, OVERHAND, released, type Turns } from '../src/game/overhand';

/** The bones in the rest position, turned by a gesture: where the shoulder, the elbow and the wrist are, seen by a man looking along +z. */
function pose(turns: Turns, side: number) {
  const bones = {} as Record<Bone, THREE.Object3D>, k = side > 0 ? 'L' : 'R';
  for (const n of BONES) { const b = (bones[n] = new THREE.Object3D()), p = PARENT[n], from = p ? AT[p] : [0, 0, 0], [x, z, y] = turns[n] ?? [0, 0, 0]; b.position.set(AT[n][0] - from[0], AT[n][1] - from[1], AT[n][2] - from[2]); b.rotation.set(x, y, z); if (p) bones[p].add(b); }
  bones.hips.updateMatrixWorld(true); const at = (n: Bone) => bones[n].getWorldPosition(new THREE.Vector3());
  return { shoulder: at(`arm${k}`), elbow: at(`fore${k}`), wrist: at(`hand${k}`), head: at('head'), ball: bones[`hand${k}`].localToWorld(new THREE.Vector3(OVERHAND.palm.x, OVERHAND.palm.y, OVERHAND.palm.z)) };
}
/** Top of the head bone to the crown of a helmet, about. */
const CROWN = 0.3;

describe('The shot over the shoulder', () => {
  for (const side of [1, -1]) {
    it(`draws the ball back behind the head, elbow at shoulder height (${side > 0 ? 'left' : 'right'} arm)`, () => {
      for (const wind of [0, 0.5, 1]) { const p = pose(cocked(side, wind), side); expect(p.ball.z).toBeLessThan(p.head.z - 0.15); expect(p.ball.y).toBeGreaterThan(p.head.y); expect(p.elbow.y).toBeGreaterThan(p.shoulder.y - 0.1); expect(Math.sign(p.ball.x)).toBe(side); }
    });
    it(`lets it go high and in front, then comes down across the body (${side > 0 ? 'left' : 'right'} arm)`, () => {
      const p = pose(released(side, 0), side), q = pose(released(side, OVERHAND.time), side);
      expect(p.ball.y).toBeGreaterThan(p.head.y + CROWN); expect(p.ball.z).toBeGreaterThan(p.shoulder.z + 0.2); expect(q.wrist.y).toBeLessThan(q.shoulder.y - 0.2); expect(q.wrist.x * side).toBeLessThan(0.1);
    });
  }
  it('is the same gesture with either arm', () => { const l = pose(cocked(1, 1), 1), r = pose(cocked(-1, 1), -1); expect(l.ball.x).toBeCloseTo(-r.ball.x); expect(l.ball.y).toBeCloseTo(r.ball.y); expect(l.ball.z).toBeCloseTo(r.ball.z); });
});
