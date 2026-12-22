import * as THREE from 'three';

/** A figure sculpted from its painting (tools/sculpt). It stands in the same skeleton as the others. */
export interface Sculpt { geometry: THREE.BufferGeometry; /** A rougher one, enough for a shadow. */ shade: THREE.BufferGeometry; map: THREE.Texture }
const base = import.meta.env.BASE_URL;
async function load(name: string): Promise<Sculpt> {
  const [bin, map] = await Promise.all([fetch(`${base}sculpt/${name}.bin`).then((r) => { if (!r.ok || !r.body) throw new Error(`${name}: ${r.status}`); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }), new THREE.TextureLoader().loadAsync(`${base}sculpt/${name}.webp`)]);
  const { vertices: n, body, shade, min, size } = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 0, 256))) as { vertices: number; body: number; shade: number; min: number[]; size: number[] }; let at = 256;
  const short = (count: number) => { const a = new Uint16Array(bin, at, count); at += count * 2; return a; }, byte = () => { const a = new Uint8Array(bin, at, n * 4); at += n * 4; return a; };
  // Written by tools/sculpt/thin.mjs: places are fractions of the bounding box, everything else is a small normalized integer.
  const position = Float32Array.from(short(n * 3), (v, i) => min[i % 3] + (v / 65535) * size[i % 3]), uv = short(n * 2), whole = short(body), rough = short(shade), normal = new Int8Array(byte().slice().buffer), skinWeight = byte(), skinIndex = byte();
  const parts = { position: new THREE.BufferAttribute(position, 3), normal: new THREE.BufferAttribute(normal, 4, true), hull: new THREE.BufferAttribute(normal, 4, true), uv: new THREE.BufferAttribute(uv, 2, true), skinWeight: new THREE.BufferAttribute(skinWeight, 4, true), skinIndex: new THREE.BufferAttribute(skinIndex, 4), color: new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3), glow: new THREE.BufferAttribute(new Float32Array(n), 1) };
  const dress = (index: Uint16Array) => { const g = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(parts)) g.setAttribute(k, a); g.setIndex(new THREE.BufferAttribute(index, 1)); return g; };
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; return { geometry: dress(whole), shade: dress(rough), map };
}
/** Who has been sculpted so far. Anyone missing, or a file that will not load, keeps the body made in code. */
const SCULPTED: Record<string, string> = { Stannard: 'one', Garrick: 'two', Thackray: 'three', Boothroyd: 'four', Quill: 'five', Ludlam: 'six', Priestley: 'seven', Mercer: 'eight', Ramsden: 'nine', Wragg: 'ten', Oakes: 'eleven', Cinder: 'twelve', Zatvorov: 'anvil_one', Gromov: 'anvil_two', Lisenko: 'anvil_three', Volkov: 'anvil_four', Sorokin: 'anvil_five', Drozdov: 'anvil_six', Kasatkin: 'anvil_seven', Morozov: 'anvil_eight', Ryabin: 'anvil_nine', Zimin: 'anvil_ten', Kuvaldin: 'anvil_eleven', Medvedko: 'anvil_twelve' };
const ready = new Map<string, Sculpt>();
export const sculpts = Promise.all(Object.entries(SCULPTED).map(async ([who, file]) => { try { ready.set(who, await load(file)); } catch (e) { console.warn('sculpt', e); } }));
export const sculpted = (who?: string): Sculpt | undefined => (who ? ready.get(who) : undefined);
export const isSculpted = (who?: string): boolean => !!who && who in SCULPTED;
