import * as THREE from 'three';

/** A figure sculpted from its painting (tools/sculpt). It stands in the same skeleton as the others. */
export interface Sculpt { geometry: THREE.BufferGeometry; map: THREE.Texture }
const base = import.meta.env.BASE_URL;
async function load(name: string): Promise<Sculpt> {
  const [bin, map] = await Promise.all([fetch(`${base}sculpt/${name}.bin`).then((r) => { if (!r.ok) throw new Error(`${name}: ${r.status}`); return r.arrayBuffer(); }), new THREE.TextureLoader().loadAsync(`${base}sculpt/${name}.webp`)]);
  const { vertices: n, triangles: t } = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 0, 64))) as { vertices: number; triangles: number }, g = new THREE.BufferGeometry(); let at = 64;
  const take = (count: number) => { const a = new Float32Array(bin, at, count); at += count * 4; return a; }, set = (k: string, a: THREE.TypedArray, s: number) => g.setAttribute(k, new THREE.BufferAttribute(a, s));
  set('position', take(n * 3), 3); const normal = take(n * 3); set('normal', normal, 3); set('hull', normal, 3); set('uv', take(n * 2), 2); set('skinWeight', take(n * 4), 4);
  g.setIndex(new THREE.BufferAttribute(new Uint32Array(bin, at, t * 3), 1)); at += t * 12; set('skinIndex', new Uint16Array(bin, at, n * 4), 4);
  set('color', new Float32Array(n * 3).fill(1), 3); set('glow', new Float32Array(n), 1);
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; return { geometry: g, map };
}
/** Who has been sculpted so far. Anyone missing, or a file that will not load, keeps the body made in code. */
const SCULPTED: Record<string, string> = { Stannard: 'one', Garrick: 'two', Thackray: 'three', Boothroyd: 'four', Quill: 'five', Ludlam: 'six', Priestley: 'seven', Mercer: 'eight', Ramsden: 'nine' };
const ready = new Map<string, Sculpt>();
export const sculpts = Promise.all(Object.entries(SCULPTED).map(async ([who, file]) => { try { ready.set(who, await load(file)); } catch (e) { console.warn('sculpt', e); } }));
export const sculpted = (who?: string): Sculpt | undefined => (who ? ready.get(who) : undefined);
export const isSculpted = (who?: string): boolean => !!who && who in SCULPTED;
