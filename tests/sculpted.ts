// Vite's types only: the game itself never reads a file.
// @ts-expect-error no types for Node
import { readdirSync, readFileSync } from 'node:fs';
// @ts-expect-error no types for Node
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';

/** The body of a .bin file (tools/sculpt/thin.mjs), with what the shoulder reads. */
export function sculpted(file: string): THREE.BufferGeometry {
  const raw = gunzipSync(readFileSync(`public/sculpt/${file}`)), b = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length) as ArrayBuffer;
  const { vertices: n, body, shade, min, size } = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 0, 256))), at = 256 + n * 10 + (body + shade) * 2, g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(new Uint16Array(b, 256, n * 3), (v, i) => min[i % 3] + (v / 65535) * size[i % 3]), 3));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(b, at + n * 4, n * 4), 4, true)); g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(b, at + n * 8, n * 4), 4));
  return g;
}
/** Every body of the game. */
export const FILES = (readdirSync('public/sculpt') as string[]).filter((f) => f.endsWith('.bin'));
