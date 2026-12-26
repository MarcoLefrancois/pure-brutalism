import * as THREE from 'three';
import { BALL_R } from '../core/match';
import { LOOK } from './look-config';

/** Places kept behind the ball, and the least distance between two of them, in metres. */
const KEPT = 40, STEP = 0.12;
interface Place { x: number; y: number; z: number; age: number }

/** What the ball leaves in the air: a flat band in its colour, and a shorter, paler one inside it. Cut to a point, never faded. One draw. */
export class BallTrail {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private readonly at = new Float32Array(KEPT * 4 * 3); private readonly ink = new Float32Array(KEPT * 4 * 3); private readonly past: Place[] = [];
  private readonly tint = new THREE.Color(); private readonly pale = new THREE.Color(); private readonly white = new THREE.Color(0xffffff);
  private readonly way = new THREE.Vector3(); private readonly toEye = new THREE.Vector3(); private readonly side = new THREE.Vector3();
  constructor(scene: THREE.Object3D) {
    const g = new THREE.BufferGeometry(), index: number[] = [];
    // The pale band comes last in the same draw: it is painted over the other.
    for (const s of [0, 2]) for (let i = 0; i < KEPT - 1; i++) { const a = i * 4 + s, b = a + 4; index.push(a, a + 1, b, b, a + 1, b + 1); }
    g.setAttribute('position', new THREE.BufferAttribute(this.at, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('color', new THREE.BufferAttribute(this.ink, 3).setUsage(THREE.DynamicDrawUsage)); g.setIndex(index); g.setDrawRange(0, 0);
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false })); this.mesh.frustumCulled = false; scene.add(this.mesh);
  }
  clear(): void { this.past.length = 0; this.mesh.geometry.setDrawRange(0, 0); }
  get length(): number { return this.past.length; }
  /** Once a frame while the ball is free. `eye`: the camera, which the band always faces. `strong`: a trail that means something. Nothing moves when `dt` is 0. */
  follow(ball: THREE.Vector3, eye: THREE.Vector3, colour: number, strong: boolean, dt: number): void {
    const { lasts, width, core, plain, bold } = LOOK.vfx.trail, l = this.past;
    if (dt > 0) {
      for (const p of l) p.age += dt; while (l.length && l[l.length - 1].age > lasts) l.pop();
      const gap = l.length ? Math.hypot(ball.x - l[0].x, ball.y - l[0].y, ball.z - l[0].z) : 1;
      // The ball has been put somewhere else: nothing joins the two places.
      if (gap > 6) l.length = 0;
      if (gap > STEP) { l.unshift({ x: ball.x, y: ball.y, z: ball.z, age: 0 }); if (l.length > KEPT) l.pop(); }
    }
    const n = l.length; this.mesh.material.opacity = strong ? bold : plain; if (n < 2) { this.mesh.geometry.setDrawRange(0, 0); return; }
    this.tint.setHex(colour); this.pale.copy(this.tint).lerp(this.white, 0.6);
    for (let i = 0; i < KEPT; i++) {
      const p = l[Math.min(i, n - 1)], a = l[Math.min(i + 1, n - 1)], b = l[Math.max(0, Math.min(i, n - 1) - 1)], o = i * 12;
      this.way.set(b.x - a.x, b.y - a.y, b.z - a.z); this.toEye.set(eye.x - p.x, eye.y - p.y, eye.z - p.z).normalize();
      // Flying straight at the lens it has no side: it keeps that of the place before.
      this.way.cross(this.toEye); if (this.way.lengthSq() > 1e-6) this.side.copy(this.way).normalize();
      const left = i >= n - 1 ? 0 : 1 - i / (n - 1), w = BALL_R * width * left, c = BALL_R * width * core * Math.max(0, left * 1.8 - 0.8);
      for (let k = 0; k < 4; k++) {
        const s = (k % 2 ? 1 : -1) * (k < 2 ? w : c), q = o + k * 3; this.at[q] = p.x + this.side.x * s; this.at[q + 1] = p.y + this.side.y * s; this.at[q + 2] = p.z + this.side.z * s;
        (k < 2 ? this.tint : this.pale).toArray(this.ink, q);
      }
    }
    this.mesh.geometry.setDrawRange(0, Infinity); this.mesh.geometry.getAttribute('position').needsUpdate = this.mesh.geometry.getAttribute('color').needsUpdate = true;
  }
}
