import * as THREE from 'three';

/** Points kept behind each man, metres between two of them, and seconds each one lasts: a plain trail, then a great one. */
const KEPT = 40, STEP = 0.22, LASTS = [0, 0.22, 0.6];
/** Heights of the ribbon, and half the width of the band on the floor, which is what shows from above. */
const LOW = 0.35, HIGH = 1.5, HALF = 0.34, FLOOR = 0.05;
interface Point { x: number; z: number; left: number; of: number }

/** Phantom Step: light hangs in the air where a man has just run, one ribbon upright and one on the floor. One mesh for everybody. */
export class Dash {
  readonly mesh: THREE.Mesh; private readonly at: Float32Array; private readonly ink: Float32Array; private readonly past: Point[][]; private readonly tint = new THREE.Color();
  constructor(scene: THREE.Object3D, private readonly men: number) {
    const n = men * KEPT * 4, g = new THREE.BufferGeometry(), index: number[] = []; this.at = new Float32Array(n * 3); this.ink = new Float32Array(n * 3); this.past = Array.from({ length: men }, () => []);
    for (let i = 0; i < men; i++) for (let k = 0; k < KEPT - 1; k++) for (const s of [0, 2]) { const a = (i * KEPT + k) * 4 + s, b = a + 4; index.push(a, a + 1, b, b, a + 1, b + 1); }
    g.setAttribute('position', new THREE.BufferAttribute(this.at, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('color', new THREE.BufferAttribute(this.ink, 3).setUsage(THREE.DynamicDrawUsage)); g.setIndex(index);
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    this.mesh.frustumCulled = false; this.mesh.visible = false; scene.add(this.mesh);
  }
  /** Once a frame for each man. `how`: 0 not running faster, 1 a short trail, 2 a long one. */
  follow(i: number, x: number, z: number, how: number, colour: number, dt: number): void {
    const l = this.past[i], had = l.length > 0; if (!had && !how) { if (i === this.men - 1) this.close(); return; }
    for (const p of l) p.left -= dt; while (l.length && l[l.length - 1].left <= 0) l.pop();
    const head = l[0], gap = head ? Math.hypot(x - head.x, z - head.z) : 1;
    // He has been put somewhere else: nothing joins the two places.
    if (gap > 4) l.length = 0;
    if (how && gap > STEP) { l.unshift({ x, z, left: LASTS[how], of: LASTS[how] }); if (l.length > KEPT) l.pop(); }
    this.tint.setHex(colour);
    for (let k = 0; k < KEPT; k++) {
      const p = l[Math.min(k, l.length - 1)], q = l[Math.min(k + 1, l.length - 1)] ?? p, o = (i * KEPT + k) * 12, w = p && k < l.length ? Math.max(0, p.left / p.of) ** 1.4 : 0;
      const px = p?.x ?? 0, pz = p?.z ?? 0, dx = p ? (k + 1 < l.length ? p.x - q.x : l.length > 1 ? l[l.length - 2].x - p.x : 0) : 0, dz = p ? (k + 1 < l.length ? p.z - q.z : l.length > 1 ? l[l.length - 2].z - p.z : 0) : 0, d = Math.hypot(dx, dz) || 1, sx = (-dz / d) * HALF, sz = (dx / d) * HALF;
      this.at.set([px, LOW, pz, px, HIGH, pz, px - sx, FLOOR, pz - sz, px + sx, FLOOR, pz + sz], o);
      for (let c = 0; c < 4; c++) { const s = w * (c === 1 ? 0.25 : c === 0 ? 0.7 : 0.8); this.ink.set([this.tint.r * s, this.tint.g * s, this.tint.b * s], o + c * 3); }
    }
    if (i === this.men - 1) this.close();
  }
  private close(): void {
    const on = this.past.some((l) => l.length > 1); this.mesh.visible = on; if (!on) return;
    this.mesh.geometry.getAttribute('position').needsUpdate = this.mesh.geometry.getAttribute('color').needsUpdate = true;
  }
}
