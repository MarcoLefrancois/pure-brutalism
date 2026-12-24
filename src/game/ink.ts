import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { contour, ramp } from './look';

/** The players' style on the arena itself: banded steel, a black contour, black creases. */

/** Bare steel painted by hand: the same bands of light as the armour, one hard highlight and its thinner echo. `shine` is how bare the steel is. */
export function enamel(from: THREE.MeshStandardMaterial, shine = 0.3): THREE.MeshToonMaterial {
  const m = new THREE.MeshToonMaterial({ color: from.color, map: from.map, gradientMap: ramp }); m.name = from.name;
  m.onBeforeCompile = (s) => {
    s.uniforms.shine = { value: shine };
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float shine;');
    s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float hit = dot(normal, normalize(vec3(-0.38, 0.6, 0.7)));
        totalEmissiveRadiance += diffuseColor.rgb * shine * (smoothstep(0.86, 0.875, hit) + 0.5 * smoothstep(0.7, 0.715, hit) * smoothstep(0.8, 0.785, hit) + 0.12);`);
  };
  m.customProgramCacheKey = () => 'enamel';
  return m;
}

/** Places only, without an index: all that a contour or a crease needs. */
const bare = (g: THREE.BufferGeometry): THREE.BufferGeometry => {
  const flat = g.index ? g.toNonIndexed() : g, b = new THREE.BufferGeometry();
  b.setAttribute('position', flat.attributes.position.clone()); b.setAttribute('normal', flat.attributes.normal.clone()); return b;
};
/** Which way each corner is pushed. The faces that meet there share one direction, or the contour would tear open along the edges. */
function hulled(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const p = g.attributes.position, n = g.attributes.normal, met = new Map<string, THREE.Vector3[]>(), v = new THREE.Vector3(), hull = new Float32Array(p.count * 3);
  const key = (i: number) => [p.getX(i), p.getY(i), p.getZ(i)].map((x) => Math.round(x * 1e4)).join();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(n, i); const l = met.get(key(i)); if (!l) met.set(key(i), [v.clone()]); else if (l.every((q) => q.dot(v) < 0.99)) l.push(v.clone()); }
  for (let i = 0; i < p.count; i++) { v.set(0, 0, 0); for (const q of met.get(key(i))!) v.add(q); v.clampLength(0, 1.75).toArray(hull, i * 3); }
  g.setAttribute('hull', new THREE.BufferAttribute(hull, 3)); return g;
}
const crease = new THREE.LineBasicMaterial({ color: 0x050608 });
/** Contour and creases of some geometries, in one draw each. `sharp`: degrees between two faces that make a crease; a round pipe must stay under it. */
export function inked(parts: THREE.BufferGeometry[], width: number, sharp = 24): THREE.Group {
  const all = parts.map((g) => hulled(bare(g))), lines = parts.map((g) => new THREE.EdgesGeometry(g, sharp)), out = new THREE.Group();
  out.add(new THREE.Mesh(mergeGeometries(all), contour(width)), new THREE.LineSegments(mergeGeometries(lines), crease));
  for (const g of [...all, ...lines]) g.dispose();
  return out;
}
/** The same, for pieces that already stand somewhere: the drawing belongs in their parent. */
export const inkedInPlace = (pieces: THREE.Mesh[], width: number, sharp?: number): THREE.Group =>
  inked(pieces.map((m) => { m.updateMatrix(); return m.geometry.clone().applyMatrix4(m.matrix); }), width, sharp);
