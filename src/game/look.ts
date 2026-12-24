import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

/** The house style: banded paint, a hard black contour, and a neon edge cut by the arena lights. */
export const ramp = new THREE.DataTexture(new Uint8Array([70, 135, 215, 255]), 4, 1, THREE.RedFormat);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;

/** One light for each bone of the skeleton (BONES, body.ts), then the stripe over the helmet (from above, the shoulders hide everything else) and the band round it. */
const LIT = 21;
/** Where the neon edge starts on a player, from 0 facing the lens to 1 seen edge on. */
const RIM_EDGE = 0.7;
/** The logo on the left shoulder, seen from above: its middle on the body at rest, and half its width. Every body has its shoulder plate there. */
const BADGE = { x: 0.42, z: -0.02, r: 0.14 };
/** Worn by whoever has no logo. */
const BARE = new THREE.DataTexture(new Uint8Array(4), 1, 1); BARE.needsUpdate = true;
export interface ToonOptions { /** How far longer legs raise the trunk: the logo and the lights are placed on the first skeleton. */ lift?: number; /** The logo on his shoulder. */ badge?: THREE.Texture; rim: number; rimPower?: number; crowd?: { value: number }[]; map?: THREE.Texture }
export function toon({ lift = 0, rim, rimPower = 1, crowd, map, badge }: ToonOptions): THREE.MeshToonMaterial {
  const m = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp, map: map ?? null });
  const rimColor = { value: new THREE.Color(rim).multiplyScalar(rimPower) }; m.userData.rim = rimColor;
  // How much each bone is lit by an implant. One list for each man: the body itself may be shared.
  const lit = { value: new Float32Array(LIT) }; m.userData.lit = lit;
  m.onBeforeCompile = (s) => {
    s.uniforms.rimColor = rimColor; if (!crowd) { s.uniforms.lit = lit; s.uniforms.lift = { value: lift }; s.uniforms.badge = { value: badge ?? BARE }; }
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute float glow; varying float vGlow; varying vec3 vRest;${crowd ? '\nattribute float seat; uniform float time; uniform float roar;' : `\nvarying float vLit; varying float vTop; uniform float lift; uniform float lit[${LIT}];`}`)
      .replace('#include <color_vertex>', crowd
        // Skin keeps its own colour; only the clothes take the colour of the seat.
        ? 'vGlow = 0.0; vColor = vec4(color * mix(vec3(1.0), instanceColor, glow), 1.0);'
        : '#include <color_vertex>\nvGlow = glow; vRest = position - vec3(0.0, lift, 0.0); vTop = normal.y; vLit = 0.0;\n#ifdef USE_SKINNING\nvLit = dot(skinWeight, vec4(lit[int(skinIndex.x)], lit[int(skinIndex.y)], lit[int(skinIndex.z)], lit[int(skinIndex.w)]));\n#endif');
    if (crowd) {
      s.uniforms.time = crowd[0] as { value: number }; s.uniforms.roar = crowd[1] as { value: number };
      s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        transformed.y += abs(sin(time * (2.2 + fract(seat * 7.0) * 1.6 + roar * 5.0) + seat * 40.0)) * (0.04 + roar * 0.42);
        transformed.x += sin(time * 1.3 + seat * 60.0) * 0.05 * position.y;`);
    }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform vec3 rimColor; varying float vGlow; varying vec3 vRest;${crowd ? '' : ` varying float vLit; varying float vTop; uniform sampler2D badge; uniform float lit[${LIT}];`}
        float hash(vec3 p) { p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float cloud(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        ${crowd ? '' : `if (vGlow < -0.1) {
          // Seven years of matches: grime in broad stains, chips where the paint went, long scratches.
          float grime = cloud(vRest * 13.0), chip = cloud(vRest * vec3(80.0, 48.0, 80.0) + 9.0), cut = cloud(vec3(vRest.x * 60.0 + vRest.y * 46.0, vRest.y * 7.0 - vRest.x * 5.0, vRest.z * 9.0));
          diffuseColor.rgb *= 0.72 + 0.46 * grime;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.15, 0.075, 0.04), 0.6 * smoothstep(0.76, 0.82, chip) * smoothstep(0.45, 0.6, grime));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.06, 0.05, 0.05), 0.75 * smoothstep(0.82, 0.86, cut));
        }
        // Read from above: ahead of him is the top of the logo. Always sampled, so that its mipmaps hold.
        vec2 spot = (vRest.xz - vec2(${BADGE.x}, ${BADGE.z})) / ${BADGE.r}; vec4 logo = texture2D(badge, vec2(0.5 - spot.x * 0.5, 0.5 + spot.y * 0.5));
        float worn = vRest.y > 1.5 && vTop > 0.1 && dot(spot, spot) < 1.0 ? logo.a : 0.0; diffuseColor.rgb = mix(diffuseColor.rgb, logo.rgb, worn);`}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        ${crowd ? '' : '// A painting lights itself: not through the logo.\n        totalEmissiveRadiance = mix(totalEmissiveRadiance, logo.rgb * 0.45, worn);'}
        vec3 eye = normalize(vViewPosition); float edge = 1.0 - max(dot(normal, eye), 0.0);
        float side = smoothstep(-0.25, 0.5, normal.y * 0.8 + abs(normal.x) * 0.55);
        ${crowd ? 'float cutout = smoothstep(0.62, 0.74, edge);' : `// One hard step, one pixel soft: a line of neon inside the black one, never a haze.
        float soft = max(fwidth(edge), 0.004), cutout = smoothstep(${RIM_EDGE.toFixed(2)} - soft, ${RIM_EDGE.toFixed(2)} + soft, edge);`}
        totalEmissiveRadiance += rimColor * cutout * side;
        totalEmissiveRadiance += diffuseColor.rgb * max(vGlow, 0.0) * 2.6;
        ${crowd ? '' : `float crest = max(lit[${LIT - 2}] * step(1.8, vRest.y) * smoothstep(0.075, 0.062, abs(vRest.x)), lit[${LIT - 1}] * smoothstep(0.045, 0.036, abs(vRest.y - 1.95))); diffuseColor.rgb *= 1.0 - 0.9 * max(crest, min(1.0, vLit) * 0.6);
        totalEmissiveRadiance = mix(totalEmissiveRadiance, vec3(1.0, 0.36, 0.0) * 1.15, crest);
        if (vLit > 0.01) { float band = smoothstep(0.30, 0.40, abs(fract(vRest.y * 9.0) - 0.5)); totalEmissiveRadiance = mix(totalEmissiveRadiance, vec3(1.0, 0.34, 0.0) * (0.22 + 0.85 * band), min(1.0, vLit) * (0.35 + 0.6 * band)); }`}
        // One hard highlight, as a brush would leave it: wide on bare steel, thin on paint.
        float hit = dot(normal, normalize(vec3(-0.38, 0.6, 0.7)));
        totalEmissiveRadiance += (vGlow < -0.75 ? vec3(0.3, 0.31, 0.32) * smoothstep(0.86, 0.9, hit) : vGlow < -0.1 ? diffuseColor.rgb * 0.5 * smoothstep(0.93, 0.95, hit) : vec3(0.0));`);
  };
  m.customProgramCacheKey = () => (crowd ? 'crowd' : 'toon');
  return m;
}

/** Black contour: the same body, pushed out along smooth normals and drawn inside out. A fourth number thins it on small parts; without one, WebGL reads 1. */
export function contour(width: number): THREE.MeshBasicMaterial {
  const m = new THREE.MeshBasicMaterial({ color: 0x050608, side: THREE.BackSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 hull;')
      .replace('#include <begin_vertex>', `vec3 transformed = position + hull.xyz * hull.w * ${width.toFixed(4)};`);
  };
  m.customProgramCacheKey = () => `contour${width}`;
  return m;
}

type V3 = [number, number, number];
/** Mesh density. The shadow only needs the silhouette, so it is built from a much lighter body. */
export const detail = { value: 1 };
const seg4 = (n: number) => Math.max(4, Math.round(n * detail.value));
/** Rounded block: n = 2 is an egg, n = 6 is almost a box. `taper` widens (+) or narrows (-) the top. */
export function block(rx: number, ry: number, rz: number, n = 3, taper = 0, seg = Math.max(rx, ry, rz) < 0.03 ? 5 : Math.max(rx, ry, rz) < 0.06 ? 6 : Math.max(rx, ry, rz) < 0.14 ? 9 : 14): THREE.BufferGeometry {
  seg = seg4(seg); const g = new THREE.SphereGeometry(1, seg, Math.max(3, Math.round(seg * 0.7))), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 / (Math.abs(x) ** n + Math.abs(y) ** n + Math.abs(z) ** n) ** (1 / n), w = 1 + taper * y * k;
    p.setXYZ(i, x * k * rx * w, y * k * ry, z * k * rz * w);
  }
  return g;
}
/** One ring of a limb: height, centre x, centre z, half-width, half-depth. */
export type Ring = [y: number, x: number, z: number, rx: number, rz: number];
/** A continuous limb through its rings, smoothed between them: thigh, knee and calf are one skin. */
export function limb(rings: Ring[], around = 14, between = 3): THREE.BufferGeometry {
  around = Math.max(6, Math.round(around * 0.85 * detail.value)); between = detail.value < 1 ? 1 : Math.min(3, between);
  const at = (k: number, f: number) => { const q = (i: number) => rings[Math.max(0, Math.min(rings.length - 1, i))][k], i = Math.floor(f), u = f - i, a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2); return 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3); };
  const rows = (rings.length - 1) * between + 1, pos: number[] = [], idx: number[] = [];
  for (let r = 0; r < rows; r++) { const f = Math.min(rings.length - 1, r / between); for (let a = 0; a < around; a++) { const t = (a / around) * Math.PI * 2; pos.push(at(1, f) + Math.cos(t) * at(3, f), at(0, f), at(2, f) + Math.sin(t) * at(4, f)); } }
  for (let r = 0; r < rows - 1; r++) for (let a = 0; a < around; a++) { const n = (a + 1) % around, p = r * around + a, q = r * around + n; idx.push(p, q, p + around, q, q + around, p + around); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
}
export interface PartOptions { at: V3; /** Where this point is on the painted sheet of the figure. */ wrap?: (x: number, y: number, z: number) => [number, number]; skin?: (x: number, y: number, z: number) => [number, number, number]; color: number; rot?: V3; glow?: number; uv?: [number, number, number, number]; bone?: number }
export function part(geo: THREE.BufferGeometry, o: PartOptions): THREE.BufferGeometry {
  let g = geo.clone(); if (!o.uv) g.deleteAttribute('uv'); g.deleteAttribute('normal');
  g = mergeVertices(g, 1e-4); if (o.rot) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...o.rot)));
  g.translate(...o.at); g.computeVertexNormals();
  const n = g.attributes.position.count, c = new THREE.Color(o.color), hull = (g.attributes.normal.array as Float32Array).slice();
  const col = new Float32Array(n * 3), uv = new Float32Array(n * 2).fill(0.045), idx = new Uint16Array(n * 4), w = new Float32Array(n * 4), old = g.attributes.uv;
  for (let i = 0; i < n; i++) {
    // Painted form: undersides fall into shadow, tops catch the lamps.
    c.toArray(col, i * 3); const shade = (o.glow ?? 0) > 0 || o.uv ? 1 : 0.9 + 0.16 * hull[i * 3 + 1]; col[i * 3] *= shade; col[i * 3 + 1] *= shade; col[i * 3 + 2] *= shade;
    const p = g.attributes.position, s = o.skin?.(p.getX(i), p.getY(i), p.getZ(i));
    idx[i * 4] = s ? s[0] : o.bone ?? 0; w[i * 4] = s ? 1 - s[2] : 1; if (s) { idx[i * 4 + 1] = s[1]; w[i * 4 + 1] = s[2]; }
    if (o.wrap) { const [u, v] = o.wrap(p.getX(i), p.getY(i), p.getZ(i)); uv[i * 2] = u; uv[i * 2 + 1] = v; }
    if (o.uv && old) { uv[i * 2] = o.uv[0] + old.getX(i) * o.uv[2]; uv[i * 2 + 1] = o.uv[1] + old.getY(i) * o.uv[3]; }
  }
  const set = (k: string, a: THREE.TypedArray, s: number) => g.setAttribute(k, new THREE.BufferAttribute(a, s));
  set('color', col, 3); set('uv', uv, 2); set('skinIndex', idx, 4); set('skinWeight', w, 4); set('hull', hull, 3); set('glow', new Float32Array(n).fill(o.glow ?? 0), 1);
  return g;
}
export const weld = (parts: THREE.BufferGeometry[]): THREE.BufferGeometry => mergeGeometries(parts);
