import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { AT, BONES, PARENT, type Bone } from '../src/game/body';
import { cocked, released, THROW, type Throw, type Turns } from '../src/game/gestures';

/** The bones in the rest position, turned by a gesture: where the shoulder, the elbow and the wrist are, seen by a man looking along +z. */
function pose(kind: Throw, turns: Turns, side: number) {
  const bones = {} as Record<Bone, THREE.Object3D>, k = side > 0 ? 'L' : 'R';
  for (const n of BONES) { const b = (bones[n] = new THREE.Object3D()), p = PARENT[n], from = p ? AT[p] : [0, 0, 0], [x, z, y] = turns[n] ?? [0, 0, 0]; b.position.set(AT[n][0] - from[0], AT[n][1] - from[1], AT[n][2] - from[2]); b.rotation.set(x, y, z); if (p) bones[p].add(b); }
  bones.hips.updateMatrixWorld(true); const at = (n: Bone) => bones[n].getWorldPosition(new THREE.Vector3());
  return { shoulder: at(`arm${k}`), elbow: at(`fore${k}`), wrist: at(`hand${k}`), head: at('head'), ball: bones[`hand${k}`].localToWorld(new THREE.Vector3(THROW.palm.x, THROW.palm.y, THROW.palm.z[kind])) };
}
const back = (k: Throw, side: number, wind = 1) => pose(k, cocked(k, side, wind), side), leaves = (k: Throw, side: number) => pose(k, released(k, side, 0), side), after = (k: Throw, side: number) => pose(k, released(k, side, THROW.time), side);
/** From the head bone to the crown of a helmet, about. */
const CROWN = 0.3;

for (const side of [1, -1]) describe(`Thrown with the ${side > 0 ? 'left' : 'right'} arm`, () => {
  it('a shot is drawn back behind the head, elbow at shoulder height', () => {
    for (const wind of [0, 0.5, 1]) { const p = back('shot', side, wind); expect(p.ball.z).toBeLessThan(p.head.z - 0.15); expect(p.ball.y).toBeGreaterThan(p.head.y); expect(p.elbow.y).toBeGreaterThan(p.shoulder.y - 0.1); expect(Math.sign(p.ball.x)).toBe(side); }
  });
  it('a shot leaves high and in front, then the arm comes down across the body', () => {
    const p = leaves('shot', side), q = after('shot', side);
    expect(p.ball.y).toBeGreaterThan(p.head.y + CROWN); expect(p.ball.z).toBeGreaterThan(p.shoulder.z + 0.2); expect(q.wrist.y).toBeLessThan(q.shoulder.y - 0.2); expect(q.wrist.x * side).toBeLessThan(0.1);
  });
  it('a pass goes from behind the hip to beside the knee, never above the elbow before it leaves, and the hand goes on up', () => {
    const b = back('pass', side), p = leaves('pass', side), q = after('pass', side);
    expect(b.ball.z).toBeLessThan(b.shoulder.z - 0.3); expect(b.ball.y).toBeLessThan(b.elbow.y); expect(p.ball.y).toBeLessThan(AT.hips[1]); expect(p.ball.z).toBeGreaterThan(p.shoulder.z); expect(q.wrist.y).toBeGreaterThan(q.shoulder.y);
  });
  it('a lob is drawn far back with a long arm, and leaves straight over the head, higher than a shot', () => {
    const b = back('lob', side), p = leaves('lob', side), q = after('lob', side);
    expect(b.ball.z).toBeLessThan(b.head.z - 0.5); expect(b.wrist.distanceTo(b.shoulder)).toBeGreaterThan(0.6); expect(p.ball.y).toBeGreaterThan(leaves('shot', side).ball.y); expect(Math.abs(p.ball.z - p.head.z)).toBeLessThan(0.35); expect(q.wrist.z).toBeGreaterThan(q.shoulder.z + 0.2); expect(q.wrist.y).toBeLessThan(q.head.y);
  });
});
it('Every throw is the same gesture with either arm', () => { for (const k of ['shot', 'pass', 'lob'] as const) { const l = back(k, 1), r = back(k, -1); expect(l.ball.x).toBeCloseTo(-r.ball.x); expect(l.ball.y).toBeCloseTo(r.ball.y); expect(l.ball.z).toBeCloseTo(r.ball.z); } });
