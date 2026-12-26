import * as THREE from 'three';
import { snapped } from './snap';

/** Sixteen numbers of a matrix are written by hand each frame: nothing here allocates once built. */
const MOST = 120, STRIDE = 9, FALL = 24, FLOOR = 0.05;
const X = 0, Y = 1, Z = 2, VX = 3, VY = 4, VZ = 5, LIFE = 6, SPAN = 7, WIDE = 8;
/** Seconds of its own path that a spark covers, and its longest streak in metres. */
const STREAK = 0.06, LONGEST = 0.85;
/** How much wider and longer they are drawn from right above the pitch: at their true size they would be one pixel wide. */
const BOLD = { wide: 3.2, long: 1.5 };

/** Hot metal: thin bars that point where they fly, fall, bounce once or twice and go out. One draw. With nothing burning it draws no bar, but stays in the picture: its shader is ready before the first blow, not during it. */
export class Sparks {
  readonly mesh: THREE.InstancedMesh; private readonly p = new Float32Array(MOST * STRIDE); private next = 0;
  private readonly amber = new THREE.Color(0xffae00).multiplyScalar(1.5); private readonly white = new THREE.Color(0xffffff).multiplyScalar(1.15);
  constructor(scene: THREE.Object3D) {
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), snapped(new THREE.MeshBasicMaterial({ fog: false })), MOST);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.mesh.frustumCulled = false;
    for (let i = 0; i < MOST; i++) this.mesh.setColorAt(i, this.amber);
    (this.mesh.instanceMatrix.array as Float32Array).fill(0); this.mesh.count = 0; scene.add(this.mesh);
  }
  get burning(): number { let n = 0; for (let i = 0; i < MOST; i++) if (this.p[i * STRIDE + LIFE] > 0) n++; return n; }
  /** `n` sparks from a point. `dx`, `dz`: the way the blow went. When the store is full, the oldest give up their place. */
  burst(x: number, y: number, z: number, n: number, speed: number, dx = 0, dz = 0): void {
    const p = this.p;
    for (let i = 0; i < n; i++) {
      const at = this.next, o = at * STRIDE, a = Math.random() * 6.2832, s = speed * (0.35 + Math.random() * 0.65); this.next = (at + 1) % MOST;
      p[o + X] = x; p[o + Y] = Math.max(FLOOR, y); p[o + Z] = z; p[o + VX] = Math.cos(a) * s + dx; p[o + VY] = speed * (0.25 + Math.random() * 0.6); p[o + VZ] = Math.sin(a) * s + dz;
      p[o + LIFE] = p[o + SPAN] = 0.28 + Math.random() * 0.4; p[o + WIDE] = 0.018 + Math.random() * 0.022;
      this.mesh.setColorAt(at, Math.random() < 0.35 ? this.white : this.amber);
    }
    this.mesh.instanceColor!.needsUpdate = true; this.mesh.count = MOST;
  }
  /** 0: a camera down on the floor. 1: right above the pitch. */
  above = 0;
  clear(): void { this.p.fill(0); (this.mesh.instanceMatrix.array as Float32Array).fill(0); this.mesh.instanceMatrix.needsUpdate = true; this.mesh.count = 0; }
  update(dt: number): void {
    if (!this.mesh.count || dt <= 0) return;
    const p = this.p, m = this.mesh.instanceMatrix.array as Float32Array, bold = 1 + (BOLD.wide - 1) * this.above, long = 1 + (BOLD.long - 1) * this.above; let alive = false;
    for (let i = 0; i < MOST; i++) {
      const o = i * STRIDE, q = i * 16; if (p[o + LIFE] <= 0) continue;
      p[o + LIFE] -= dt; if (p[o + LIFE] <= 0) { m.fill(0, q, q + 16); continue; }
      alive = true; p[o + VY] -= FALL * dt; p[o + X] += p[o + VX] * dt; p[o + Y] += p[o + VY] * dt; p[o + Z] += p[o + VZ] * dt;
      if (p[o + Y] < FLOOR) { p[o + Y] = FLOOR; p[o + VY] *= -0.42; p[o + VX] *= 0.65; p[o + VZ] *= 0.65; }
      // The long side lies along the flight; the two others are any pair square to it.
      const vx = p[o + VX], vy = p[o + VY], vz = p[o + VZ], v = Math.hypot(vx, vy, vz) || 1, fx = vx / v, fy = vy / v, fz = vz / v, h = Math.hypot(fx, fz);
      const sx = h > 1e-3 ? fz / h : 1, sz = h > 1e-3 ? -fx / h : 0, ux = fy * sz, uy = fz * sx - fx * sz, uz = -fy * sx;
      const w = p[o + WIDE] * bold * Math.min(1, (p[o + LIFE] / p[o + SPAN]) * 2.5), l = Math.max(w, Math.min(LONGEST, v * STREAK) * long);
      m[q] = sx * w; m[q + 1] = 0; m[q + 2] = sz * w; m[q + 3] = 0; m[q + 4] = ux * w; m[q + 5] = uy * w; m[q + 6] = uz * w; m[q + 7] = 0;
      m[q + 8] = fx * l; m[q + 9] = fy * l; m[q + 10] = fz * l; m[q + 11] = 0; m[q + 12] = p[o + X]; m[q + 13] = p[o + Y]; m[q + 14] = p[o + Z]; m[q + 15] = 1;
    }
    this.mesh.instanceMatrix.needsUpdate = true; this.mesh.count = alive ? MOST : 0;
  }
}
