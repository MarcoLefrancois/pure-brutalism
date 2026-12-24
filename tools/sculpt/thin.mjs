// Fewer triangles where the shape does not need them, then small numbers instead of large ones, then gzip.
// node tools/sculpt/thin.mjs <raw> <out> [share of the triangles kept] [largest error, in metres]
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { MeshoptSimplifier as S } from 'three/examples/jsm/libs/meshopt_simplifier.module.js';
const [raw, out, share = '0.25', slack = '0.003'] = process.argv.slice(2), file = readFileSync(raw), bin = file.buffer.slice(file.byteOffset, file.byteOffset + file.length);
const { vertices: n, triangles: t } = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 0, 64))); let at = 64;
const take = (T, count) => { const a = new T(bin, at, count); at += a.byteLength; return a; };
const pos = take(Float32Array, n * 3), nor = take(Float32Array, n * 3), uv = take(Float32Array, n * 2), bw = take(Float32Array, n * 4), idx = take(Uint32Array, t * 3), ink = take(Float32Array, n), bi = take(Uint16Array, n * 4);
await S.ready;
// The paint must not slide: a drift on the label costs as much as a dent in the shape.
const attr = new Float32Array(n * 5); for (let i = 0; i < n; i++) { attr.set(nor.subarray(i * 3, i * 3 + 3), i * 5); attr.set(uv.subarray(i * 2, i * 2 + 2), i * 5 + 3); }
const thin = (from, keep, error) => S.simplifyWithAttributes(from, pos, 3, attr, 5, [0.25, 0.25, 0.25, 2, 2], null, Math.round(t * keep) * 3, error, ['ErrorAbsolute'])[0];
// Nobody costs more than this to draw, however much he wears.
const MOST = 22000;
const body = thin(idx, Math.min(+share, MOST / t), +slack), shade = thin(body, 0.05, 0.02);
const seen = new Int32Array(n).fill(-1), order = []; for (const i of body) if (seen[i] < 0) { seen[i] = order.length; order.push(i); }
const v = order.length; if (v > 65535) throw new Error('too many vertices for a 16-bit index');
const min = [0, 1, 2].map((k) => Math.min(...order.map((i) => pos[i * 3 + k]))), size = [0, 1, 2].map((k) => Math.max(...order.map((i) => pos[i * 3 + k])) - min[k]);
const P = new Uint16Array(v * 3), U = new Uint16Array(v * 2), N = new Int8Array(v * 4), W = new Uint8Array(v * 4), B = new Uint8Array(v * 4);
order.forEach((i, j) => {
  for (let k = 0; k < 3; k++) { P[j * 3 + k] = Math.round(((pos[i * 3 + k] - min[k]) / size[k]) * 65535); N[j * 4 + k] = Math.round(nor[i * 3 + k] * 127); }
  N[j * 4 + 3] = Math.round(ink[i] * 127); // how thick the black contour is here
  for (let k = 0; k < 2; k++) U[j * 2 + k] = Math.round(uv[i * 2 + k] * 65535);
  let rest = 255; for (let k = 3; k > 0; k--) { W[j * 4 + k] = Math.round(bw[i * 4 + k] * 255); rest -= W[j * 4 + k]; } W[j * 4] = rest; for (let k = 0; k < 4; k++) B[j * 4 + k] = bi[i * 4 + k];
});
const head = Buffer.alloc(256, 32); head.write(JSON.stringify({ vertices: v, body: body.length, shade: shade.length, min, size }));
const bytes = (a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength), index = (a) => bytes(Uint16Array.from(a, (i) => seen[i]));
writeFileSync(out, gzipSync(Buffer.concat([head, bytes(P), bytes(U), index(body), index(shade), bytes(N), bytes(W), bytes(B)]), { level: 9 }));
console.log(`${out.split(/[\\/]/).pop()}: ${t} -> ${body.length / 3} triangles (${shade.length / 3} for the shadow), ${v} vertices, ${Math.round(readFileSync(out).length / 1024)} kB`);
