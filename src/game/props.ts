import * as THREE from 'three';
import type { Bone } from './body';
import { ANCHOR, COAL, DOOR, GIVES, LINE, STEAM, STRIKES, WHEEL, gripped, hauled, type Celebration, type Signature } from './celebrate';
import type { Figure } from './figure';
import { inked } from './ink';
import { ramp } from './look';

/** What a man brings to his celebration: modelled with Sculta, written by tools/sculpt/props/prop.mjs. */
export interface Made { parts: Record<string, THREE.BufferGeometry> }
const base = import.meta.env.BASE_URL, made = new Map<string, Promise<Made>>();
export function bring(name: string): Promise<Made> {
  let p = made.get(name); if (!p) { made.set(name, (p = read(name))); /* A failed read is not kept: the next man who needs it asks again. */ p.catch(() => made.delete(name)); } return p;
}
async function read(name: string): Promise<Made> {
  const b = await fetch(`${base}props/${name}.bin`).then((r) => { if (!r.ok || !r.body) throw new Error(`${name}: ${r.status}`); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); });
  return unpack(b);
}
export function unpack(b: ArrayBuffer): Made {
  const h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 0, 512))) as { vertices: number; index: number; min: number[]; size: number[]; parts: { name: string; from: number; count: number }[] }, n = h.vertices; let at = 512;
  const P = new Uint16Array(b, at, n * 3); at += P.byteLength; const I = new Uint16Array(b, at, h.index); at += I.byteLength; const N = new Int8Array(b, at, n * 4); at += n * 4; const C = new Uint8Array(b, at, n * 4);
  const parts: Made['parts'] = {}, c = new THREE.Color();
  for (const q of h.parts) {
    const g = new THREE.BufferGeometry(), pos = new Float32Array(q.count * 3), nor = new Float32Array(q.count * 3), col = new Float32Array(q.count * 3);
    for (let i = 0; i < q.count; i++) { const v = I[q.from + i]; for (let k = 0; k < 3; k++) { pos[i * 3 + k] = h.min[k] + (P[v * 3 + k] / 65535) * h.size[k]; nor[i * 3 + k] = N[v * 4 + k] / 127; } c.setRGB(C[v * 4] / 255, C[v * 4 + 1] / 255, C[v * 4 + 2] / 255).toArray(col, i * 3); }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); parts[q.name] = g;
  }
  return { parts };
}

const spout = new THREE.Vector3();
/** The steam that leaves his shoulders during a gesture that has some. */
export function vent(f: Figure, act: Celebration, dt: number, smoke: (x: number, y: number, z: number) => void): void {
  const span = STEAM[act], t = f.cheered; if (!span || t < span[0] || t >= span[1]) return;
  for (const n of ['armL', 'armR'] as const) if (Math.random() < dt * 24) { f.bones[n].getWorldPosition(spout); smoke(spout.x + (Math.random() - 0.5) * 0.3, spout.y + 0.25, spout.z - 0.1); }
}
/** The dust that flies off the shoulder a fist has just brushed. */
export function dusted(f: Figure, fist: Bone, smoke: (x: number, y: number, z: number) => void): void { const s = fist === 'handR' ? 1 : -1; for (let n = 0; n < 9; n++) { f.bones.chest.localToWorld(spout.set(s * (0.3 + n * 0.06), 0.4 + (n % 3) * 0.1, -0.1 + (n % 4) * 0.1)); smoke(spout.x, spout.y, spout.z); } }
const smooth = (a: number, b: number, v: number) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Mercer's valve: out of his chest plate, turned by the fists that hold it, then let go. */
export class Valve {
  readonly root = new THREE.Group(); private readonly wheel = new THREE.Group(); private speed = 0; private readonly l = new THREE.Vector3(); private readonly r = new THREE.Vector3();
  constructor({ parts }: Made) {
    const paint = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp });
    const put = (to: THREE.Object3D, ...names: string[]) => { for (const n of names) { const m = new THREE.Mesh(parts[n], paint); m.castShadow = true; m.frustumCulled = false; to.add(m); } const ink = inked(names.map((n) => parts[n]), 0.012, 40); ink.children.forEach((o) => { o.frustumCulled = false; }); to.add(ink); };
    put(this.root, 'stem'); put(this.wheel, 'wheel', 'nut'); this.root.add(this.wheel); this.root.position.set(0, WHEEL.y, WHEEL.plate); this.hide();
  }
  /** Too small to be drawn, but still in the scene: its shaders are ready before the first goal. */
  hide(): void { this.root.scale.setScalar(1e-4); this.speed = 0; }
  /** Off the man who wore it: his club is not playing. */
  leave(): void { this.hide(); this.root.removeFromParent(); }
  /** After the body moved, `t` seconds into the gesture, below zero when there is none. */
  update(dt: number, t: number, f: Figure): void {
    if (t < 0) { this.hide(); return; } if (this.root.parent !== f.bones.chest) f.bones.chest.add(this.root);
    this.root.scale.setScalar(Math.max(1e-4, smooth(0.08, 0.3, t)));
    if (t < GIVES) {
      f.root.updateMatrixWorld(true); const c = f.bones.chest, fist = (n: 'handL' | 'handR', out: THREE.Vector3) => c.worldToLocal(f.bones[n].localToWorld(out.set(0, -0.11, 0)));
      fist('handL', this.l); fist('handR', this.r); const was = this.wheel.rotation.z, now = Math.atan2(this.l.y - this.r.y, this.l.x - this.r.x); this.wheel.rotation.z = now; if (dt > 0) this.speed = (now - was) / dt;
      return;
    }
    // Nothing holds it any more: it runs on, and slows down.
    if (this.speed > -14 && t < 1.8) this.speed = -14; this.speed *= Math.exp(-dt * 1.1); this.wheel.rotation.z += this.speed * dt;
  }
}
/** One of the two chains: as many links as it takes to go out of the picture, drawn in one go. */
const LINK = 0.115, LINKS = 110;
function chain(): THREE.InstancedMesh {
  const g = new THREE.TorusGeometry(0.043, 0.0145, 5, 8).scale(0.8, 1.65, 1), m = new THREE.InstancedMesh(g, new THREE.MeshToonMaterial({ color: 0x5f6672, gradientMap: ramp }), LINKS), o = new THREE.Object3D();
  for (let i = 0; i < LINKS; i++) { o.position.y = i * LINK; o.rotation.y = i % 2 ? Math.PI / 2 : 0.25; o.updateMatrix(); m.setMatrixAt(i, o.matrix); }
  m.frustumCulled = false; m.castShadow = true; return m;
}
/** Reid's anchor: the chain he hauls, and what hangs at the other end of it, up in the dark of the roof. */
export class Anchor {
  readonly root = new THREE.Group(); private readonly iron = new THREE.Group(); private readonly rope = chain(); private readonly tail = chain(); private readonly l = new THREE.Vector3(); private readonly r = new THREE.Vector3();
  constructor({ parts }: Made) {
    const paint = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp }), all = Object.values(parts);
    for (const g of all) { const m = new THREE.Mesh(g, paint); m.castShadow = true; m.frustumCulled = false; this.iron.add(m); } const ink = inked(all, 0.014, 40); ink.children.forEach((o) => { o.frustumCulled = false; });
    this.iron.add(ink); this.tail.position.y = 1.42; this.iron.add(this.tail); const [x, z] = STRIKES.anchor.spot!; this.iron.position.set(x, 0, z); this.iron.rotation.set(0.05, -0.12, -0.07); this.root.add(this.iron, this.rope); this.hide();
  }
  hide(): void { this.root.scale.setScalar(1e-4); }
  leave(): void { this.hide(); this.root.removeFromParent(); }
  update(_dt: number, t: number, f: Figure): void {
    if (t < 0) { this.hide(); return; } if (this.root.parent !== f.root) f.root.add(this.root); this.root.scale.setScalar(1);
    const land = ANCHOR.lands, fall = Math.max(0, Math.min(1, (t - ANCHOR.goes) / (land - ANCHOR.goes)));
    this.iron.visible = fall > 0; this.iron.position.y = ANCHOR.high * (1 - fall ** 1.6);
    // The chain he hauls comes down through his fists; let go, it runs back up to the roof.
    this.rope.visible = fall < 1; if (!this.rope.visible) return;
    if (!fall) { f.root.updateMatrixWorld(true); const fist = (n: 'handL' | 'handR', out: THREE.Vector3) => f.root.worldToLocal(f.bones[n].localToWorld(out.set(0, -0.11, 0))); fist('handR', this.r).lerp(fist('handL', this.l), gripped(t)); this.rope.position.x = this.r.x; this.rope.position.z = this.r.z; }
    const drop = 6 * (1 - smooth(0, 0.18, t)); this.rope.position.y = 0.55 + drop - (hauled(t) % (2 * LINK)) + ANCHOR.high * fall ** 1.4;
  }
}
/** A broken piece of the floor: four uneven corners, and a ridge that leans to one side. */
function slab(): THREE.BufferGeometry {
  const a = [-0.5, 0, 0.3], b = [0.45, 0, 0.36], c = [0.56, 0, -0.26], d = [-0.4, 0, -0.34], e = [-0.05, 1, -0.02], f = [0.36, 0.72, 0.03], g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([a, b, f, a, f, e, b, c, f, c, d, e, c, e, f, d, a, e].flat()), 3)); g.computeVertexNormals(); return g;
}
const FROST = 0xbfe4ff, SPLIT = 9;
/** What Lindqvist does to the floor: it splits away from the heel, and the edges of the ice stand up. Nothing of it moves afterwards. */
export class Ice {
  readonly root = new THREE.Group(); private readonly veins: THREE.Mesh; private readonly shards: THREE.InstancedMesh; private readonly o = new THREE.Object3D(); private readonly at: { x: number; z: number; r: number; tall: number; turn: number; lean: number }[] = [];
  constructor() {
    // Each vein runs out in broken lines, wide at the heel, and throws a branch or two. The same floor every time.
    let seed = 41; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), p: number[] = [];
    const vein = (x: number, z: number, a: number, wide: number, steps: number, step: number, deep: number) => { for (let i = 0; i < steps; i++) { const w = wide * (1 - i / steps), e = wide * (1 - (i + 1) / steps), b = a + (rnd() - 0.5) * 0.75, l = step * (0.7 + rnd() * 0.6), nx = x + Math.cos(b) * l, nz = z + Math.sin(b) * l, sx = -Math.sin(b), cx = Math.cos(b); p.push(x + sx * w, 0, z + cx * w, nx + sx * e, 0, nz + cx * e, nx - sx * e, 0, nz - cx * e, x + sx * w, 0, z + cx * w, nx - sx * e, 0, nz - cx * e, x - sx * w, 0, z - cx * w); if (deep && i > 0 && rnd() < 0.6) vein(nx, nz, b + (rnd() < 0.5 ? 0.8 : -0.8), e * 0.7, 3, step * 0.7, 0); x = nx; z = nz; } };
    for (let i = 0; i < SPLIT; i++) vein(0, 0, ((i + (rnd() - 0.5) * 0.5) / SPLIT) * 6.283, 0.06, 6, 0.46, 1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3));
    this.veins = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: FROST, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3 })); this.veins.position.y = 0.02;
    for (let i = 0; i < 20; i++) { const a = (i / 20) * 6.283 + rnd() * 0.25, r = 0.95 + rnd() * 1.15, low = Math.sin(a) > 0.4 ? 0.55 : 1; this.at.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, r, /* In front of the boots they stay low. */ tall: (0.14 + rnd() ** 2 * 0.5) * low, turn: rnd() * 6.283, lean: 0.2 + rnd() * 0.6 }); }
    this.shards = new THREE.InstancedMesh(slab(), new THREE.MeshToonMaterial({ color: FROST, gradientMap: ramp }), this.at.length); this.shards.castShadow = true;
    for (const m of [this.veins, this.shards]) m.frustumCulled = false; this.root.add(this.veins, this.shards); this.hide();
  }
  hide(): void { this.root.scale.setScalar(1e-4); }
  leave(): void { this.hide(); this.root.removeFromParent(); }
  update(_dt: number, t: number, f: Figure): void {
    const u = t - STRIKES.ice.at[0]; if (t < 0 || u < 0) { this.hide(); return; } if (this.root.parent !== f.root) f.root.add(this.root);
    this.root.scale.setScalar(1); this.root.position.set(-0.17, 0, 0.2); const out = 1 - (1 - Math.min(1, u / 0.28)) ** 3; this.veins.scale.set(out, 1, out);
    this.at.forEach((q, i) => { const k = smooth(0, 0.09, u - q.r * 0.11), o = this.o; o.position.set(q.x, -0.04, q.z); o.rotation.set(Math.sin(Math.atan2(q.z, q.x)) * q.lean, q.turn, -Math.cos(Math.atan2(q.z, q.x)) * q.lean); o.scale.set(q.tall * 0.75, Math.max(1e-3, q.tall * k * (1 + 0.3 * Math.max(0, 1 - Math.abs(u - q.r * 0.11 - 0.1) / 0.06))), q.tall * 0.5); o.updateMatrix(); this.shards.setMatrixAt(i, o.matrix); }); this.shards.instanceMatrix.needsUpdate = true;
  }
}

const block = (w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.frustumCulled = false; return o; };
/** Out of the way until it is wanted: too small to be drawn, but in the scene. */
abstract class Piece {
  readonly root = new THREE.Group();
  hide(): void { this.root.scale.setScalar(1e-4); }
  leave(): void { this.hide(); this.root.removeFromParent(); }
}
const NEON = 0xff3ca5, MINT = 0x87f0b4, EMBER = new THREE.Color(0xff6a1c).multiplyScalar(1.7), SOOT = new THREE.Color(0x17130f);
/** The two shutters of Neon Circuit that slam behind Sato, and are gone. */
export class Door extends Piece {
  private readonly leaf = [new THREE.Group(), new THREE.Group()];
  constructor() {
    super(); const steel = new THREE.MeshToonMaterial({ color: 0x3a363d, gradientMap: ramp }), light = new THREE.MeshBasicMaterial({ color: NEON });
    this.leaf.forEach((g, i) => { const s = i ? -1 : 1; g.add(block(1.5, 2.9, 0.09, steel, s * 0.76, 1.45)); for (let n = 0; n < 7; n++) g.add(block(1.36, 0.022, 0.03, light, s * 0.78, 0.3 + n * 0.4, 0.05)); g.add(block(0.05, 2.9, 0.12, light, s * 0.03, 1.45)); this.root.add(g); }); this.root.position.z = -0.75; this.hide();
  }
  update(_dt: number, t: number): void {
    const near = smooth(DOOR.shut - 0.12, DOOR.shut, t) * (1 - smooth(DOOR.opens, DOOR.open, t)); if (t < 0 || !near) { this.hide(); return; }
    this.root.scale.setScalar(1); this.leaf.forEach((g, i) => { g.position.x = (i ? -1 : 1) * 1.7 * (1 - near); g.scale.x = Math.max(0.02, near); });
  }
}
/** The line Takahashi draws: up from the floor, off the left fist, and away over his head. */
export class Line extends Piece {
  private readonly glow = new THREE.MeshBasicMaterial({ color: MINT, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false }); private readonly core = new THREE.MeshBasicMaterial({ color: MINT, transparent: true });
  private readonly legs = [new THREE.Group(), new THREE.Group()]; private readonly corner = new THREE.Vector3(); private readonly a = new THREE.Vector3(); private readonly b = new THREE.Vector3(); private readonly d = new THREE.Vector3();
  constructor() { super(); for (const g of this.legs) { for (const [r, m] of [[0.011, this.core], [0.042, this.glow]] as const) { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 6).translate(0, 0.5, 0), m); o.frustumCulled = false; g.add(o); } this.root.add(g); } this.hide(); }
  private stretch(g: THREE.Group, from: THREE.Vector3, to: THREE.Vector3, k: number): void { this.d.subVectors(to, from); const l = this.d.length(); g.visible = k > 0; g.position.copy(from); g.quaternion.setFromUnitVectors(UP, this.d.divideScalar(l)); g.scale.set(1, Math.max(1e-3, l * k), 1); }
  update(_dt: number, t: number, f: Figure): void {
    if (t < LINE.from) { this.hide(); return; } this.root.scale.setScalar(1);
    // It comes off wherever his fist really is, at the angle it came in.
    if (t < LINE.hit + 0.02) { f.root.updateMatrixWorld(true); f.root.worldToLocal(f.bones.handL.localToWorld(this.corner.set(-0.02, -0.12, 0.04))); }
    const { x, y, z } = this.corner, slope = 0.66, run = (y - 0.03) / slope; this.a.set(x - run, 0.03, z + 0.1); this.b.set(x - 3.4, y + 3.4 * slope, z - 0.35);
    this.stretch(this.legs[0], this.a, this.corner, smooth(LINE.from, LINE.hit, t)); this.stretch(this.legs[1], this.corner, this.b, smooth(LINE.hit, LINE.out, t));
    const left = 1 - smooth(LINE.fades, LINE.fades + 0.3, t), flash = Math.max(0, 1 - Math.abs(t - LINE.hit) / 0.16); this.core.opacity = left; this.glow.opacity = (0.28 + 0.4 * flash) * left;
  }
}
const UP = new THREE.Vector3(0, 1, 0), LUMPS = 11, HEAP = { x: 1, z: 0.62 };
/** The grate in his chest, lit from behind. */
function grate(): THREE.Texture {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!, r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, '#ffd27a'); r.addColorStop(0.35, '#ff7a1c'); r.addColorStop(0.7, '#8a2404'); r.addColorStop(1, '#000'); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** Kowalski's shovel, in the line of his two fists, two loads of coal that catch fire where they fall, and the fire in him. */
export class Coal extends Piece {
  private readonly tool = new THREE.Group(); private readonly lumps: THREE.InstancedMesh; private readonly fire = new THREE.MeshBasicMaterial({ map: grate(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }); private readonly heart: THREE.Mesh; private readonly at: { r: number; a: number; s: number; w: number; from: THREE.Vector3 }[] = [];
  private readonly l = new THREE.Vector3(); private readonly r = new THREE.Vector3(); private readonly y = new THREE.Vector3(); private readonly z = new THREE.Vector3(); private readonly x = new THREE.Vector3(); private readonly m = new THREE.Matrix4(); private readonly o = new THREE.Object3D(); private readonly c = new THREE.Color(); private readonly q = new THREE.Quaternion();
  constructor({ parts }: Made) {
    super(); const paint = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp }), all = Object.values(parts); for (const g of all) { const m = new THREE.Mesh(g, paint); m.castShadow = true; m.frustumCulled = false; this.tool.add(m); } const ink = inked(all, 0.009, 40); ink.children.forEach((o) => { o.frustumCulled = false; }); this.tool.add(ink);
    this.lumps = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshBasicMaterial(), LUMPS * 2); this.lumps.frustumCulled = false;
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647); for (let i = 0; i < LUMPS * 2; i++) { this.at.push({ r: 0.34 * Math.sqrt(rnd()), a: rnd() * 6.283, s: 0.055 + 0.045 * rnd(), w: rnd(), from: new THREE.Vector3() }); this.lumps.setColorAt(i, SOOT); }
    this.heart = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.62), this.fire); this.heart.frustumCulled = false; this.heart.position.set(0, 0.0, 0.42); this.root.add(this.tool, this.lumps, this.heart); this.hide();
  }
  override leave(): void { super.leave(); this.heart.removeFromParent(); }
  override hide(): void { super.hide(); this.fire.opacity = 0; }
  update(_dt: number, t: number, f: Figure): void {
    if (t < 0) { this.hide(); return; } if (this.heart.parent !== f.bones.chest) f.bones.chest.add(this.heart); this.root.scale.setScalar(1); f.root.updateMatrixWorld(true);
    const fist = (n: 'handL' | 'handR', out: THREE.Vector3) => f.root.worldToLocal(f.bones[n].localToWorld(out.set(0, -0.11, 0))); fist('handL', this.l); fist('handR', this.r);
    // Both fists hold it, then the right one alone, upright, the blade on the floor.
    const alone = smooth(COAL.planted, STRIKES.stoke.at[2] - 0.04, t); this.y.subVectors(this.r, this.l).normalize().lerp(UP, alone).normalize(); this.z.set(0, 1 - alone, 0.25 + alone).addScaledVector(this.y, -this.y.dot(this.z)).normalize(); this.x.crossVectors(this.y, this.z); this.tool.quaternion.setFromRotationMatrix(this.m.makeBasis(this.x, this.y, this.z));
    this.tool.position.copy(this.l).addScaledVector(this.y, -0.6); this.x.copy(this.r); this.x.y = 0.02; this.tool.position.lerp(this.x, alone); this.tool.scale.setScalar(Math.max(1e-3, smooth(0.02, 0.16, t)));
    this.q.copy(this.tool.quaternion);
    this.at.forEach((p, i) => {
      const n = i < LUMPS ? 0 : 1, out = COAL.thrown[n], bite = STRIKES.stoke.at[n], o = this.o, u = Math.max(0, Math.min(1, (t - out - p.w * 0.05) / COAL.flies)); let size = p.s;
      if (t < bite) size = 1e-4;
      if (t < out) { p.from.set(Math.cos(p.a) * p.r * 0.32, 0.17 + Math.sin(p.a) * p.r * 0.4, 0.05 + p.w * 0.07).applyQuaternion(this.q).add(this.tool.position); o.position.copy(p.from); }
      else { const X = HEAP.x + Math.cos(p.a) * p.r, Z = HEAP.z + Math.sin(p.a) * p.r, Y = 0.04 + (0.34 - p.r) * 0.55 * p.w; o.position.set(p.from.x + (X - p.from.x) * u, p.from.y + (Y - p.from.y) * u + 2.6 * u * (1 - u), p.from.z + (Z - p.from.z) * u); }
      o.rotation.set(p.a + u * 5, p.a * 2 + u * 3, 0); o.scale.setScalar(size); o.updateMatrix(); this.lumps.setMatrixAt(i, o.matrix);
      const hot = smooth(0, 0.35, t - out - COAL.flies) * (0.55 + 0.45 * Math.sin(t * 9 + p.a * 5) * p.w) * (0.45 + 0.55 * (1 - p.r / 0.34)); this.lumps.setColorAt(i, this.c.copy(SOOT).lerp(EMBER, hot));
    });
    this.lumps.instanceMatrix.needsUpdate = true; if (this.lumps.instanceColor) this.lumps.instanceColor.needsUpdate = true;
    this.fire.opacity = (0.3 * smooth(COAL.thrown[0] + COAL.flies, COAL.thrown[0] + COAL.flies + 0.3, t) + 0.6 * smooth(COAL.planted, COAL.planted + 0.4, t)) * (0.88 + 0.12 * Math.sin(t * 8.4));
  }
}

/** What a signature brings. `on`: what it hangs from. */
export interface Prop { readonly root: THREE.Object3D; leave(): void; update(dt: number, t: number, f: Figure): void }
const MADE: Partial<Record<Signature, { on: (f: Figure) => THREE.Object3D; make: () => Promise<Prop> }>> = {
  valve: { on: (f) => f.bones.chest, make: async () => new Valve(await bring('valve')) },
  anchor: { on: (f) => f.root, make: async () => new Anchor(await bring('anchor')) },
  ice: { on: (f) => f.root, make: async () => new Ice() },
  shutter: { on: (f) => f.root, make: async () => new Door() },
  angle: { on: (f) => f.root, make: async () => new Line() },
  stoke: { on: (f) => f.root, make: async () => new Coal(await bring('shovel')) },
};
/** Everybody's props, each on its man as soon as a match has him in a squad: none may be asked for, or compiled, at his first goal. */
export class Wardrobe {
  private readonly made = new Map<Signature, Promise<Prop>>(); private readonly ready = new Map<Signature, Prop>(); private worn = new Map<Figure, Signature>();
  /** Who has a signature tonight. The props of the others are put away. */
  dress(men: readonly [Figure, Signature][]): void {
    const now = new Map<Figure, Signature>(); for (const [f, act] of men) if (MADE[act] && ![...now.values()].includes(act)) now.set(f, act);
    for (const [f, act] of this.worn) if (now.get(f) !== act) this.ready.get(act)?.leave();
    const before = this.worn; this.worn = now;
    for (const [f, act] of now) {
      if (before.get(f) === act && this.made.has(act)) continue; const { on, make } = MADE[act]!; let p = this.made.get(act); if (!p) this.made.set(act, (p = make()));
      // Without it his hands are empty, and the rest of the gesture is still his. It is asked for again at the next match.
      p.then((q) => { this.ready.set(act, q); if (this.worn.get(f) === act) on(f).add(q.root); }).catch(() => { this.made.delete(act); });
    }
  }
  /** After the body moved. `act`: the gesture of the moment, whoever makes it. */
  update(dt: number, f: Figure, act: Celebration): void { const own = this.worn.get(f); if (own) this.ready.get(own)?.update(dt, act === own ? f.cheered : -1, f); }
}
