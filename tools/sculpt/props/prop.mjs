// What a man brings to his celebration: a Sculta recipe, cut down to what the game reads.
// node tools/sculpt/props/prop.mjs valve
import { execSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
/** No prop costs more than this: spec R16. */
const MOST = { triangles: 1500, bytes: 20000 };
const name = process.argv[2]; if (!/^[a-z_]+$/.test(name ?? '')) throw new Error('node tools/sculpt/props/prop.mjs <name>');
const here = import.meta.dirname, out = resolve(here, '../../../public/props', `${name}.bin`), tmp = mkdtempSync(join(tmpdir(), 'prop-')), glb = join(tmp, 'prop.glb');
console.log(execSync(`npx -y sculta-3d@0.5.1 eval --strict --scene --out "${glb}" "${join(here, name + '.sculta')}"`, { encoding: 'utf8' }).trim());
const file = readFileSync(glb); rmSync(tmp, { recursive: true });
const long = file.readUInt32LE(12), g = JSON.parse(file.subarray(20, 20 + long).toString()), bin = file.subarray(28 + long);
const KIND = { 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, WIDE = { SCALAR: 1, VEC3: 3 };
const read = (i) => { const a = g.accessors[i], v = g.bufferViews[a.bufferView], T = KIND[a.componentType], at = (v.byteOffset ?? 0) + (a.byteOffset ?? 0), n = a.count * WIDE[a.type]; if (v.byteStride && v.byteStride !== WIDE[a.type] * T.BYTES_PER_ELEMENT) throw new Error('interleaved'); return new T(Uint8Array.from(bin.subarray(at, at + n * T.BYTES_PER_ELEMENT)).buffer); };
const pos = [], nor = [], col = [], idx = [], parts = [];
/** The file is Y up; the recipes are written in the frame of the bone, so the axes go back to those of Sculta. */
const back = (a, i) => [a[i], -a[i + 2], a[i + 1]];
for (const n of g.nodes.filter((q) => q.mesh !== undefined)) {
  if (n.matrix || n.rotation || n.scale) throw new Error(`${n.name}: turned in the file`);
  const move = n.translation ?? [0, 0, 0], from = idx.length;
  for (const p of g.meshes[n.mesh].primitives) {
    const P = read(p.attributes.POSITION), N = read(p.attributes.NORMAL), base = pos.length / 3, c = g.materials[p.material].pbrMetallicRoughness.baseColorFactor;
    for (let i = 0; i < P.length; i += 3) { pos.push(...back([P[i] + move[0], P[i + 1] + move[1], P[i + 2] + move[2]], 0)); nor.push(...back(N, i)); col.push(...c.slice(0, 3).map((x) => Math.round(x * 255)), 255); }
    for (const i of read(p.indices)) idx.push(base + i);
  }
  parts.push({ name: n.name ?? g.meshes[n.mesh].name, from, count: idx.length - from });
}
const v = pos.length / 3, min = [0, 1, 2].map((k) => Math.min(...pos.filter((_, i) => i % 3 === k))), size = [0, 1, 2].map((k) => Math.max(...pos.filter((_, i) => i % 3 === k)) - min[k]);
const P = Uint16Array.from(pos, (x, i) => Math.round(((x - min[i % 3]) / size[i % 3]) * 65535)), N = new Int8Array(v * 4); for (let i = 0; i < v; i++) for (let k = 0; k < 3; k++) N[i * 4 + k] = Math.round(nor[i * 3 + k] * 127);
const head = Buffer.alloc(512, 32); head.write(JSON.stringify({ vertices: v, index: idx.length, min, size, parts }));
const bytes = (a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength), packed = gzipSync(Buffer.concat([head, bytes(P), bytes(Uint16Array.from(idx)), bytes(N), Buffer.from(col)]), { level: 9 });
if (idx.length / 3 > MOST.triangles || packed.length > MOST.bytes) throw new Error(`${name}: ${idx.length / 3} triangles, ${packed.length} bytes`);
writeFileSync(out, packed); console.log(`${name}.bin: ${idx.length / 3} triangles, ${v} vertices, ${packed.length} bytes; ${parts.map((p) => `${p.name} ${p.count / 3}`).join(', ')}; min ${min.map((x) => x.toFixed(3))} size ${size.map((x) => x.toFixed(3))}`);
