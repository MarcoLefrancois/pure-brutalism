import * as THREE from 'three';
import { GIVES, STEAM, WHEEL, type Celebration } from './celebrate';
import type { Figure } from './figure';
import { inked } from './ink';
import { ramp } from './look';

/** What a man brings to his celebration: modelled with Sculta, written by tools/sculpt/props/prop.mjs. */
export interface Made { parts: Record<string, THREE.BufferGeometry> }
const base = import.meta.env.BASE_URL, made = new Map<string, Promise<Made>>();
export function bring(name: string): Promise<Made> {
  let p = made.get(name); if (!p) made.set(name, (p = read(name))); return p;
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
