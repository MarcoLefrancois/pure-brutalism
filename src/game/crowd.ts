import * as THREE from 'three';
import { TV } from './device';
import { HOUSES, type House } from './houses';
import { block, part, toon, weld } from './look';

/** The crowd of The Iron Boiler: a few bodies, hundreds of seats, moved on the graphics chip. */
const SKIN = [0x6e5040, 0x4a3024, 0x7c604c, 0x36231a];
const COATS = [0x1c252b, 0x261f1c, 0x171e24, 0x302620, 0x1a2327, 0x382d23, 0x212026];
/** Sides of each part of a fan. The crowd was a third of all the triangles a television had to draw. */
const sides = (n: number): number => (TV ? 4 : n);
function fan(kind: number, scarf: number, cap: number): THREE.BufferGeometry {
  const skin = SKIN[kind % 4], up = kind % 2 === 1, out: THREE.BufferGeometry[] = [];
  // glow = 1 marks the clothes, which take the colour of the seat.
  const add = (g: THREE.BufferGeometry, x: number, y: number, z: number, color: number, tint = 0, rot?: [number, number, number]) => out.push(part(g, { at: [x, y, z], color, glow: tint, rot }));
  add(block(0.34, 0.52, 0.24, 2.8, 0.14, sides(8)), 0, 0.95, 0, 0xffffff, 1); add(block(0.17, 0.2, 0.18, 2.4, 0, sides(7)), 0, 1.68, 0, skin);
  add(block(0.2, 0.06, 0.2, 3, 0, sides(7)), 0, 1.47, 0, kind % 3 ? scarf : 0x57544c);
  if (kind === 0) add(block(0.19, 0.1, 0.2, 2.6, 0, sides(7)), 0, 1.82, -0.01, 0x1c1c1f);
  if (kind === 1) { add(block(0.2, 0.09, 0.2, 3, 0, sides(7)), 0, 1.83, 0, 0x5c4722); add(block(0.2, 0.02, 0.26, 3, 0, sides(7)), 0, 1.77, 0.05, 0x5c4722); }
  if (kind === 2) add(block(0.185, 0.12, 0.19, 2.4, 0, sides(7)), 0, 1.81, -0.02, cap);
  if (kind === 3) add(block(0.19, 0.16, 0.18, 2.2, 0, sides(7)), 0, 1.76, -0.05, 0x2a1a12);
  for (const s of [1, -1]) {
    if (up) { add(block(0.1, 0.34, 0.1, 2.4, 0, sides(6)), 0.42 * s, 1.68, 0.04, 0xffffff, 1, [0, 0, -0.22 * s]); add(block(0.09, 0.1, 0.09, 2.2, 0, sides(6)), 0.5 * s, 2.05, 0.05, skin); }
    else { add(block(0.1, 0.34, 0.1, 2.4, 0, sides(6)), 0.38 * s, 1.05, 0.12, 0xffffff, 1, [-0.5, 0, 0.1 * s]); add(block(0.09, 0.09, 0.09, 2.2, 0, sides(6)), 0.28 * s, 0.82, 0.36, skin); }
  }
  return weld(out);
}

const rnd = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v); };
export interface Seat { x: number; y: number; z: number; face: number }
export class Crowd {
  private readonly time = { value: 0 }; private readonly roar = { value: 0 }; private want = 0;
  private readonly blocks: { mesh: THREE.InstancedMesh; kind: number; seats: { i: number; x: number }[] }[] = [];
  private readonly flashes: THREE.Points; private readonly power: Float32Array;
  constructor(scene: THREE.Object3D, seats: Seat[]) {
    const d = new THREE.Object3D();
    const taken = seats.filter((_, i) => rnd(i, 1) > 0.09);
    for (let kind = 0; kind < 4; kind++) {
      const mine = taken.map((s, i) => ({ s, i })).filter(({ i }) => Math.floor(rnd(i, 2) * 4) === kind), g = fan(kind, 0, 0), seat = new Float32Array(mine.length);
      const mesh = new THREE.InstancedMesh(g, toon({ rim: 0xff9a2e, rimPower: 0.12, move: [this.time, this.roar] }), mine.length);
      mine.forEach(({ s, i }, n) => {
        d.position.set(s.x + (rnd(i, 3) - 0.5) * 0.4, s.y, s.z + (rnd(i, 4) - 0.5) * 0.3); d.rotation.y = s.face + (rnd(i, 5) - 0.5) * 0.5; d.scale.setScalar(1.12 + rnd(i, 6) * 0.22); d.updateMatrix();
        mesh.setMatrixAt(n, d.matrix); seat[n] = rnd(i, 7);
      });
      g.setAttribute('seat', new THREE.InstancedBufferAttribute(seat, 1)); mesh.frustumCulled = false; scene.add(mesh); this.blocks.push({ mesh, kind, seats: mine.map(({ s, i }) => ({ i, x: s.x })) });
    }
    this.wear(HOUSES.BOILERMEN);
    const lit = taken.filter((_, i) => rnd(i, 10) < 0.14), at = new Float32Array(lit.length * 3); this.power = new Float32Array(lit.length * 3);
    lit.forEach((s, i) => at.set([s.x, s.y + 2.5, s.z + 0.2], i * 3));
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(at, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.power, 3));
    const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d')!, r = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    r.addColorStop(0, '#fff'); r.addColorStop(0.25, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 32, 32);
    this.flashes = new THREE.Points(g, new THREE.PointsMaterial({ size: 1.5, map: new THREE.CanvasTexture(c), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.flashes.frustumCulled = false; scene.add(this.flashes);
  }
  /** Coats, scarves and caps of the home club. In a final the hall is cut in two, and scarves stay in the pocket. */
  wear(home: House, against?: House): void {
    const c = new THREE.Color();
    for (const { mesh, kind, seats } of this.blocks) {
      const g = fan(kind, against ? 0x57544c : home.scarf, against ? 0x2a2724 : home.cap), kept = mesh.geometry.attributes.color as THREE.BufferAttribute; (kept.array as Float32Array).set(g.attributes.color.array as Float32Array); kept.needsUpdate = true; g.dispose();
      seats.forEach(({ i, x }, n) => { const h = against && x > 0 ? against : home; mesh.setColorAt(n, c.setHex(rnd(i, 8) < (against ? 0.5 : h.share) ? h.coat : COATS[Math.floor(rnd(i, 9) * COATS.length)])); }); mesh.instanceColor!.needsUpdate = true;
    }
  }
  /** The far stand, seen from above, is a dark edge: a television leaves it out. */
  set shown(on: boolean) { for (const { mesh } of this.blocks) mesh.visible = on; }
  /** 0 = waiting, 1 = on its feet. */
  excite(level: number): void { this.want = Math.max(this.want, level); }
  get mood(): number { return this.want; }
  update(dt: number): void {
    this.want = Math.max(0, this.want - dt * 0.42); this.roar.value += (Math.min(1, this.want) - this.roar.value) * (1 - Math.exp(-dt * 5)); this.time.value += dt;
    const chance = dt * (0.12 + this.roar.value * 2.6);
    for (let i = 0; i < this.power.length; i += 3) {
      const v = Math.random() < chance ? 1 : this.power[i] * Math.exp(-dt * 9); this.power[i] = v; this.power[i + 1] = v; this.power[i + 2] = v;
    }
    this.flashes.geometry.attributes.color.needsUpdate = true;
  }
}
