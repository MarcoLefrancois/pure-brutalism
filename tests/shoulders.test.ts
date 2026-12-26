// Vite's types only: the game itself never reads a file.
// @ts-expect-error no types for Node
import { readdirSync, readFileSync } from 'node:fs';
// @ts-expect-error no types for Node
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { drawIn, HIP_Y } from '../src/game/body';

/** The body of a .bin file (tools/sculpt/thin.mjs), with what the shoulder reads. */
function sculpted(file: string): THREE.BufferGeometry {
  const raw = gunzipSync(readFileSync(`public/sculpt/${file}`)), b = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length) as ArrayBuffer;
  const { vertices: n, body, shade, min, size } = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 0, 256))), at = 256 + n * 10 + (body + shade) * 2, g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(new Uint16Array(b, 256, n * 3), (v, i) => min[i % 3] + (v / 65535) * size[i % 3]), 3));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(b, at + n * 4, n * 4), 4, true)); g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(b, at + n * 8, n * 4), 4));
  return g;
}
const bodies: { file: string; in: number }[] = (readdirSync('public/sculpt') as string[]).filter((f) => f.endsWith('.bin')).map((file) => ({ file, in: drawIn(sculpted(file), HIP_Y * 0.169) }));

describe('A raised arm', () => {
  it('comes in toward the neck on every narrow body, by 8 to 10 cm', () => { const narrow = bodies.filter((b) => b.in > 0); expect(narrow).toHaveLength(18); for (const b of narrow) { expect(b.in, b.file).toBeGreaterThan(0.08); expect(b.in, b.file).toBeLessThanOrEqual(0.1); } });
  it('stays where it was on a heavy man: his helmet is in the way', () => { for (const f of ['one', 'two', 'three', 'twelve', 'anvil_one', 'anvil_eight', 'forge_two']) expect(bodies.find((b) => b.file === `${f}.bin`)!.in, f).toBe(0); expect(bodies.filter((b) => b.in === 0)).toHaveLength(15); });
});
