import * as THREE from 'three';
import { ConvexGeometry } from 'three/addons/geometries/ConvexGeometry.js';
import { along, BONES, HIP_X, type Bone, type Look } from './body';
import { block, limb, part, weld } from './look';

/**
 * The Cyber Maniacs, after Marco's pictures. The keeper is sealed in amber from helmet to boots: dark visor, breather, black numbers.
 * The others wear his amber sheet: steel helmet with lit eyes, steel cuirass, bare arms in bandages, white numbers.
 * Ravok has a helmet of his own, amber and split, a seam on his chest and a torn steel shoulder.
 * Same skeleton, same paint and same single skin as the body in body.ts, so every movement, implant, shadow and blow works on him as on the others.
 */
type V3 = [number, number, number];
const STRAP = 0x7d8185, UNDER = 0x1d1e22, GLASS = 0x0c1118, SHINE = 0x7fa3b4, INK = 0x0b0c0f, GLOVE = 0x26262a, LEATHER = 0x4a3427, TAPE = 0xa8966f, BOOT = 0x38322e, EYES = 0xffc65a, SKIN = [0xb0724c, 0x9d623f, 0xb9805a, 0x6b412a, 0x8a5735];
/** Surfaces, read by the paint: bare metal shines and rusts, painted plates chip. */
const METAL = -1, PAINT = -0.5, /** Steel in flat faces: the highlight of METAL would whiten a whole face at once. */ SHEET = -0.7;
/** Where the number of the chest is on the painted sheet (`plate`, in figure.ts). The sheet is twice as wide as it is high. */
const DIGITS = { u: 0.34, v: 0.51, back: 0.79 };

/** A plate cut from sheet: a box with its edges taken off. `top` and `low` widen or narrow its two ends. */
function slab(rx: number, ry: number, rz: number, top = 1, low = 1, c = Math.min(rx, ry, rz) * 0.45): THREE.BufferGeometry {
  const at: THREE.Vector3[] = [];
  for (const x of [1, -1]) for (const y of [1, -1]) for (const z of [1, -1]) { const k = y > 0 ? top : low; for (const [a, b, d] of [[0, c, c], [c, 0, c], [c, c, 0]]) at.push(new THREE.Vector3(x * (rx - a) * k, y * (ry - b), z * (rz - d) * k)); }
  return new ConvexGeometry(at);
}
/** Where a face shows the number: how squarely it must look that way, and which way is right and up for whoever reads it. */
interface Stencil { face: V3; right: V3; up: V3; at: V3; /** Height of the digits, in metres. */ tall: number; u?: number }
/** Hard edges: every face keeps its own light. The contour still needs the shared direction `part` gave each corner. */
function faceted(g: THREE.BufferGeometry, stencils: Stencil[] = [], paint = 0): THREE.BufferGeometry {
  const f = g.toNonIndexed(), v = new THREE.Vector3(), n = new THREE.Vector3(), t = new THREE.Vector3(); g.dispose(); f.computeVertexNormals();
  const { position: p, normal, uv, color } = f.attributes, base = new THREE.Color(paint), dot = (a: THREE.Vector3, [x, y, z]: V3) => a.x * x + a.y * y + a.z * z;
  if (stencils.length) for (let i = 0; i < p.count; i += 3) {
    n.fromBufferAttribute(normal, i); const s = stencils.find((q) => dot(n, q.face) > 0.96);
    for (let j = i; j < i + 3; j++) {
      // The sheet is painted in the colour of the club already: only the faces that show it go white underneath.
      if (!s) { color.setXYZ(j, color.getX(j) * base.r, color.getY(j) * base.g, color.getZ(j) * base.b); continue; }
      t.fromBufferAttribute(p, j).sub(v.set(...s.at)); const k = 0.4 / s.tall; uv.setXY(j, (s.u ?? DIGITS.u) + dot(t, s.right) * k * 0.5, DIGITS.v + dot(t, s.up) * k);
    }
  }
  f.setIndex([...Array(p.count).keys()]); return f;
}

/** Only the keeper is closed from head to foot. */
export const closed = (role: Look['role']): boolean => role === 'Goalkeeper';

const RUST = 0x6b4128, HOLE = 0x050506;
/** The star of the Maniacs, as Marco painted him: he was broken once, and strapped back together. */
export const MENDED = 'Ravok';
/** Turns the flat side (+z) of a part to `n`, then rolls it by `spin` about it. */
const facing = (n: THREE.Vector3, spin = 0): V3 => { const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), spin))); return [e.x, e.y, e.z]; };

export function buildSuit({ role, kit, seed, name }: Look): THREE.BufferGeometry {
  const out: THREE.BufferGeometry[] = [], { main, steel } = kit, big = role === 'Tank' || role === 'Goalkeeper', m = role === 'Tank' ? 1.26 : big ? 1.18 : 1.08, W = big ? 1.12 : 1.03, B = (b: Bone) => BONES.indexOf(b);
  const shut = closed(role), skin = SKIN[(seed * 7 + 2) % SKIN.length], /** Steel on the men of the field, paint on the keeper. */ hard = shut ? main : steel;
  const tone = (c: number) => (c === main ? PAINT : c === steel ? METAL : 0), flat = (c: number) => (c === steel ? SHEET : tone(c));
  const add = (bone: Bone, g: THREE.BufferGeometry, at: V3, color: number, rot?: V3) => out.push(part(g, { at, color, rot, glow: tone(color), bone: B(bone) }));
  const flex = (g: THREE.BufferGeometry, color: number, skin: (x: number, y: number, z: number) => [number, number, number], at: V3 = [0, 0, 0], rot?: V3) => out.push(part(g, { at, color, rot, skin, glow: tone(color) }));
  /** The same two, cut from sheet. */
  const plate = (bone: Bone, g: THREE.BufferGeometry, at: V3, color: number, rot?: V3) => out.push(faceted(part(g, { at, color, rot, glow: flat(color), bone: B(bone) })));
  const bent = (g: THREE.BufferGeometry, color: number, skin: (x: number, y: number, z: number) => [number, number, number], at: V3 = [0, 0, 0], rot?: V3) => out.push(faceted(part(g, { at, color, rot, skin, glow: flat(color) })));
  const tube = (r: number, h: number, s = 14) => new THREE.CylinderGeometry(r, r, h, s), bolt = (r = 0.014) => block(r, r, r, 2.1, 0, 5), across: V3 = [0, 0, Math.PI / 2];
  const own = name === MENDED;
  /** A crack mended with bolted straps. `on`: the point of the surface above (x, y), and which way it looks. */
  const seam = (bone: Bone, line: [number, number][], straps: [x: number, y: number, spin: number][], on: (x: number, y: number) => [THREE.Vector3, THREE.Vector3], wide: number, k = 1) => {
    for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], cut = 3; for (let j = 0; j < cut; j++) { const q = (t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], [p, n] = on(...q((j + 0.5) / cut)), u = on(...q(j / cut))[0], v = on(...q((j + 1) / cut))[0], d = v.clone().sub(u), e = d.clone().applyQuaternion(new THREE.Quaternion().setFromUnitVectors(n, new THREE.Vector3(0, 0, 1)));
      add(bone, block(wide, d.length() * 0.62, 0.007, 4, 0, 6), [p.x, p.y, p.z], HOLE, facing(n, Math.atan2(-e.x, e.y))); } }
    for (const [x, y, spin] of straps) { const [p, n] = on(x, y), rot = facing(n, spin), at = p.clone().addScaledVector(n, 0.008), side = new THREE.Vector3(1, 0, 0).applyEuler(new THREE.Euler(...rot));
      plate(bone, slab(0.036 * k, 0.0125 * k, 0.008), [at.x, at.y, at.z], STRAP, rot); for (const o of [1, -1]) { const b = at.clone().addScaledVector(side, 0.024 * k * o).addScaledVector(n, 0.008); add(bone, block(0.0062 * k, 0.0062 * k, 0.005, 2.1, 0, 6), [b.x, b.y, b.z], INK, rot); } }
  };
  const core = along([['chest', 9], ['spine', 1.33], ['hips', 1.14]], 0.07);

  // Trunk: a dark suit, three bands on the belly, and a cuirass painted like the rest.
  flex(limb([[1.74, 0, -0.01, 0.12, 0.11], [1.66, 0, -0.01, 0.27, 0.155], [1.56, 0, 0, 0.36, 0.2], [1.44, 0, 0.005, 0.34, 0.21], [1.3, 0, 0, 0.275 * W, 0.19 * W], [1.16, 0, 0, 0.245 * W, 0.178 * W], [1.03, 0, -0.005, 0.28, 0.2], [0.93, 0, -0.01, 0.27, 0.195], [0.85, 0, 0, 0.16, 0.13]], 22, 4), UNDER, core);
  for (const [y, w] of [[1.283, 0.158], [1.216, 0.14], [1.149, 0.124]]) bent(slab(w * W, 0.029, 0.05, 1.04, 0.94), hard, core, [0, y, 0.158 * W]);
  for (const s of [1, -1]) bent(slab(0.03, 0.08, 0.1), shut ? steel : main, core, [0.232 * s * W, 1.21, 0]);
  {
    // A breastplate beaten to a flat prow: the number stays whole on it, and the sides fall away from the light.
    const at: [number, number, number][] = [[0.2, 1.705, 0.09], [0.2, 1.705, -0.12], [0.185, 1.61, 0.262], [0.17, 1.4, 0.295], [0.34, 1.62, 0.17], [0.402, 1.52, 0.11], [0.285, 1.345, 0.175], [0.185, 1.335, 0.25], [0.19, 1.62, -0.24], [0.165, 1.38, -0.232], [0.34, 1.62, -0.16], [0.402, 1.52, -0.11], [0.285, 1.345, -0.155]];
    const g = new ConvexGeometry(at.flatMap(([x, y, z]) => [1, -1].map((s) => new THREE.Vector3(x * s * W, y, z * W))));
    out.push(faceted(part(g, { at: [0, 0, 0], color: 0xffffff, bone: B('chest'), glow: flat(hard) }), [shut ? { face: [0, 0.14, 0.99], right: [1, 0, 0], up: [0, 1, 0], at: [0, 1.5, 0], tall: 0.28 } : { face: [0, 0.14, 0.99], right: [1, 0, 0], up: [0, 1, 0], at: [0.095 * W, 1.51, 0], tall: 0.29, u: DIGITS.back }, { face: [0, 0, -1], right: [-1, 0, 0], up: [0, 1, 0], at: [0, 1.5, 0], tall: 0.3, u: DIGITS.back }], hard));
    // Two pectoral plates: a groove down the middle, another under them.
    if (own) { const n = new THREE.Vector3(0, 0.155, 0.988).normalize(); seam('chest', [[-0.13, 1.6], [-0.148, 1.56], [-0.108, 1.525], [-0.118, 1.49], [-0.07, 1.45], [-0.075, 1.425], [-0.05, 1.4]], [[-0.125, 1.545, 0.42], [-0.105, 1.5, 0.42], [-0.078, 1.452, 0.42]], (x, y) => [new THREE.Vector3(x * W, y, (0.262 + (1.61 - y) * 0.157) * W), n], 0.0055, 1.15); }
    if (!shut) { add('chest', block(0.0055, 0.1, 0.012, 4), [0, 1.51, 0.277 * W], INK, [-0.155, 0, 0]); add('chest', block(0.16 * W, 0.0055, 0.012, 4), [0, 1.412, 0.29 * W], INK); }
  }
  { const collar = new THREE.TorusGeometry(0.172, 0.038, 7, 18); collar.rotateX(Math.PI / 2 - 0.16); collar.scale(1.1, 1, 1); add('chest', collar, [0, 1.728, 0.008], main); }
  add('chest', block(0.31 * W, 0.024, 0.222 * W, 3.4), [0, 1.335, 0], steel); plate('spine', slab(0.12, 0.09, 0.05), [0, 1.24, -0.17 * W], steel);
  for (const s of [1, -1]) { for (const y of [1.375, 1.405]) add('chest', block(0.036, 0.006, 0.012, 4), [0.236 * s * W, y + 0.02, 0.236 * W], INK, [0, 0.72 * s, 0]); add('chest', bolt(), [0.262 * s * W, 1.6, 0.22 * W], steel); }

  // Belt, pouches, and the plate below it.
  add('hips', block(0.288 * W, 0.034, 0.208 * W, 5), [0, 1.07, 0], shut ? main : LEATHER); plate('hips', slab(0.062, 0.046, 0.026), [0, 1.07, 0.216 * W], steel); plate('hips', slab(0.082, 0.1, 0.036, 1, 0.55), [0, 0.945, 0.198], shut ? UNDER : main); plate('hips', slab(0.13, 0.09, 0.034, 1, 0.7), [0, 0.965, -0.2], main);
  for (const s of [1, -1]) { plate('hips', slab(0.042, 0.052, 0.03), [0.168 * s * W, 1.062, 0.186 * W], shut ? main : LEATHER, [0, 0.5 * s, 0]); plate('hips', slab(0.03, 0.075, 0.075, 1, 0.85), [0.285 * s * W, 1.035, 0.01], shut ? main : LEATHER);
    if (!shut) plate('chest', slab(0.036, 0.085, 0.13), [0.17 * s, 1.68, 0.03], LEATHER, [0.1, 0, -0.14 * s]); }
  flex(limb([[1.86, 0, 0, 0.09, 0.092], [1.77, 0, -0.01, 0.102 * m, 0.1], [1.69, 0, -0.02, 0.17 * m, 0.115]], 14, 3), UNDER, along([['head', 9], ['neck', 1.83], ['chest', 1.72]], 0.04));

  const P = role === 'Tank' ? 1.24 : big ? 1.17 : 1.06;
  for (const [s, k] of [[1, 'L'], [-1, 'R']] as const) {
    const b = (n: string) => `${n}${k}` as Bone, X = (y: number) => (0.41 + (1.6 - y) * 0.235) * s, tilt = -0.34 * s;
    const arm = along([[b('arm'), 9], [b('fore'), 1.24], [b('hand'), 0.93]], 0.06), leg = along([[b('leg'), 9], [b('shin'), 0.52], [b('foot'), 0.11]], 0.07), ride = (): [number, number, number] => [B(b('clav')), B(b('arm')), 0.5];
    // Shoulder: a deep dome, its number read from the stands and from above, a dark lip and a second plate.
    bent(slab(0.118 * P, 0.07 * P, 0.158 * P, 1, 0.86), main, ride, [0.555 * s, 1.515, 0], [0, 0, tilt * 1.5]); bent(slab(0.182 * P, 0.018, 0.208 * P), steel, ride, [0.498 * s, 1.588, 0], [0, 0, tilt]);
    {
      const c = Math.cos(tilt), n = Math.sin(tilt), at: V3 = [0.482 * s, 1.668, 0], pad = part(slab(0.176 * P, 0.112 * P, 0.202 * P, 0.8, 1, 0.045 * P), { at, color: own && s < 0 ? steel : 0xffffff, rot: [0, 0, tilt], skin: ride, glow: own && s < 0 ? SHEET : PAINT });
      // On top for the eye above, right way up for the stand he faces; on the side for the stand he runs along.
      if (own && s < 0) {
        // Torn open: jagged holes flush with the plate, a lip of rust round each. Points in the plate's own frame: across and along it.
        out.push(faceted(pad)); const rot: V3 = [0, 0, tilt], e = new THREE.Euler(...rot), top = (x: number, z: number): V3 => [x, 0.113, z], front = (x: number, y: number): V3 => [x * (1 - (y + 0.112) * 0.9), y, 0.203 - (y + 0.112) * 0.18], side = (z: number, y: number): V3 => [-0.177 + (y + 0.112) * 0.157, y, z * (1 - (y + 0.112) * 0.9)];
        const rip = (l: V3[], out3: V3) => { for (const [k, lift, color] of [[1.28, 0.002, RUST], [1, 0.005, HOLE]] as const) { const m3 = new THREE.Vector3(); l.forEach((q) => m3.add(new THREE.Vector3(...q))); m3.divideScalar(l.length);
          const at3 = l.flatMap((q) => [0, 1].map((d) => new THREE.Vector3(...q).sub(m3).multiplyScalar(k).add(m3).addScaledVector(new THREE.Vector3(...out3), d ? lift : -0.006).multiplyScalar(P)));
          bent(new ConvexGeometry(at3.map((q) => q.applyEuler(e))), color, ride, at); } };
        const F: V3 = [0, 0.17, 0.985], S: V3 = [-0.985, 0.17, 0], T: V3 = [0, 1, 0];
        rip([front(-0.12, 0.07), front(-0.05, 0.085), front(-0.075, 0.02)], F); rip([front(-0.085, 0.045), front(-0.02, 0.03), front(-0.055, -0.045)], F);
        rip([side(0.1, 0.07), side(0.02, 0.085), side(0.055, -0.01)], S); rip([side(0.06, 0.02), side(-0.02, 0.0), side(0.03, -0.07)], S);
        rip([top(-0.1, 0.12), top(-0.03, 0.13), top(-0.075, 0.03)], T); rip([top(-0.085, 0.06), top(-0.02, 0.05), top(-0.04, -0.02)], T); rip([top(0.03, -0.12), top(0.07, -0.08), top(0.02, -0.06)], T);
      } else out.push(faceted(pad, [{ face: [-n, c, 0], right: [c, n, 0], up: [0, 0, -1], at, tall: 0.2 * P }, { face: [c * s, n * s, 0], right: [0, 0, -s], up: [-n, c, 0], at, tall: 0.15 * P }], main));
    }
    for (const z of [0.13, -0.13]) flex(bolt(0.015), steel, ride, [0.655 * s, 1.545, z * P], [0, 0, tilt]);
    // Arm: the suit shows at the biceps, the gauntlet takes the whole forearm.
    flex(limb([[1.7, X(1.68), 0, 0.05, 0.05], [1.65, X(1.65), 0, 0.1 * m, 0.11 * m], [1.55, X(1.55), 0, 0.118 * m, 0.126 * m], [1.42, X(1.42), 0.01, 0.104 * m, 0.12 * m], [1.31, X(1.31), 0.004, 0.082 * m, 0.092 * m], [1.24, X(1.24), -0.004, 0.078 * m, 0.084 * m], [1.15, X(1.15), 0, 0.09 * m, 0.092 * m], [1.0, X(1.0), 0, 0.06 * m, 0.064 * m], [0.9, X(0.92), 0, 0.048, 0.052]], 14, 4), shut ? UNDER : skin, arm);
    if (!shut) {
      flex(limb([[1.7, X(1.68), 0, 0.06, 0.06], [1.64, X(1.64), 0, 0.112 * m, 0.122 * m], [1.54, X(1.54), 0, 0.13 * m, 0.138 * m], [1.45, X(1.45), 0.01, 0.122 * m, 0.136 * m], [1.42, X(1.42), 0.012, 0.09 * m, 0.1 * m]], 14, 3), UNDER, arm);
      flex(limb([[1.325, X(1.325), 0.004, 0.08 * m, 0.09 * m], [1.31, X(1.31), 0.004, 0.092 * m, 0.102 * m], [1.24, X(1.24), -0.004, 0.09 * m, 0.096 * m], [1.18, X(1.18), 0, 0.097 * m, 0.1 * m], [1.165, X(1.165), 0, 0.08 * m, 0.085 * m]], 14, 3), GLOVE, arm);
      bent(slab(0.022, 0.07, 0.056), main, arm, [X(1.25) + 0.09 * s * m, 1.25, 0], [0, 0, 0.2 * s]);
      for (let i = 0; i < 6; i++) { const y = 1.15 - i * 0.041, r = (0.106 - Math.abs(i - 0.6) * 0.0078) * m; add(b('fore'), block(r, 0.027, r * 1.03, 3.2), [X(y), y, 0], TAPE, [0.12 * (i % 2 ? 1 : -1), 0, 0.17 * s]); }
    }
    plate(b('arm'), slab(0.03, 0.055, 0.08 * m), [X(1.4) + 0.098 * s * m, 1.4, 0], main, [0, 0, 0.2 * s]); if (shut) flex(block(0.052, 0.05, 0.045, 2.6), main, arm, [X(1.245), 1.245, -0.078 * m]);
    if (shut) { plate(b('fore'), slab(0.098 * m, 0.125, 0.104 * m, 1.06, 0.8, 0.036), [X(1.085), 1.09, 0.002], main, [0, 0, 0.23 * s]); plate(b('fore'), slab(0.108 * m, 0.013, 0.114 * m), [X(1.175), 1.182, 0.002], steel, [0, 0, 0.23 * s]); plate(b('fore'), slab(0.082 * m, 0.016, 0.086 * m), [X(0.972), 0.972, 0.002], steel, [0, 0, 0.23 * s]); plate(b('fore'), slab(0.02, 0.07, 0.04), [X(1.08) + 0.098 * s * m, 1.085, 0.002], main, [0, 0, 0.3 * s]); }
    // Hand: a black glove under a painted plate, or a bandaged one with bare fingers.
    const g = big ? 1.36 : 1.18, hx = 0.562 * s, hy = 0.93 - 0.075 * g;
    add(b('hand'), block(0.036 * g, 0.06 * g, 0.056 * g, 3), [hx, hy, 0.006], shut ? GLOVE : TAPE); plate(b('hand'), slab(0.016 * g, shut ? 0.042 * g : 0.02 * g, 0.05 * g), [hx + 0.034 * s * g, hy + (shut ? 0.012 : -0.034) * g, 0.006], shut ? main : GLOVE);
    for (let f = 0; f < 4; f++) { const z = (-0.042 + f * 0.028) * g + 0.006; add(b('hand'), block(0.015 * g, 0.034 * g, 0.014 * g, 2.6, 0, 6), [hx - 0.004 * s, hy - 0.078 * g, z], shut ? steel : GLOVE, [0, 0, -0.3 * s]); add(b('hand'), block(0.014 * g, 0.026 * g, 0.013 * g, 2.6, 0, 6), [hx - 0.027 * s * g, hy - 0.112 * g, z], shut ? GLOVE : skin, [0, 0, -s]); }
    add(b('hand'), block(0.016 * g, 0.042 * g, 0.017 * g, 2.6, 0, 6), [hx - 0.02 * s * g, hy - 0.012 * g, 0.066 * g], shut ? GLOVE : skin, [-0.55, 0, -0.3 * s]);
    // Leg: thigh plate with its number, a bolted knee, a greave all round, and a boot in the same paint.
    const L = HIP_X * s, q = m * 0.98;
    flex(limb([[1.0, L * 0.95, 0, 0.1, 0.1], [0.93, L, 0, 0.13 * q, 0.15 * q], [0.8, L * 1.04, 0.008, 0.13 * q, 0.148 * q], [0.66, L * 1.02, 0.008, 0.108 * q, 0.12 * q], [0.56, L, 0.004, 0.088 * q, 0.096 * q], [0.5, L, 0, 0.084 * q, 0.09 * q], [0.4, L * 1.03, -0.02, 0.092 * q, 0.1 * q], [0.28, L * 1.01, -0.01, 0.076 * q, 0.084 * q], [0.09, L, 0, 0.058, 0.062]], 16, 4), UNDER, leg);
    plate(b('leg'), slab(0.122 * q, 0.135, 0.12 * q, 1.06, 0.88, 0.04), [L + 0.02 * s, 0.795, -0.026], main);
    { const at: V3 = [L + 0.014 * s, 0.785, 0.1 * q]; out.push(faceted(part(slab(0.112 * q, 0.16, 0.066, 1.02, 0.82, 0.034), { at, color: 0xffffff, rot: [-0.05, 0, 0], bone: B(b('leg')), glow: PAINT }), [{ face: [0, 0.05, 1], right: [1, 0, 0], up: [0, 1, 0], at, tall: 0.17 }], main)); }
    plate(b('shin'), slab(0.09 * q, 0.084, 0.066, 0.9, 0.8), [L, 0.535, 0.092 * q], hard); for (const o of [1, -1]) flex(tube(0.046, 0.024), steel, leg, [L + 0.094 * q * o, 0.53, 0.005], across);
    plate(b('shin'), slab(0.106 * q, 0.15, 0.116 * q, 1.05, 0.78, 0.04), [L, 0.32, -0.016], main); plate(b('shin'), slab(0.05, 0.13, 0.03, 1, 0.75), [L, 0.335, 0.11 * q], main); plate(b('shin'), slab(0.09 * q, 0.012, 0.096 * q), [L, 0.185, 0], steel);
    plate(b('foot'), slab(0.082 * q, 0.07, 0.086, 0.92), [L, 0.105, -0.036], shut ? main : BOOT); plate(b('foot'), slab(0.088 * q, 0.054, 0.125, 0.82), [L, 0.078, 0.07], shut ? main : BOOT); plate(b('foot'), slab(0.086 * q, 0.026, 0.03), [L, 0.128, 0.062], shut ? steel : main, [0.4, 0, 0]); plate(b('foot'), slab(0.086 * q, 0.042, 0.05, 0.8), [L, 0.062, 0.176], hard); add(b('foot'), block(0.098 * q, 0.024, 0.172, 4.5), [L, 0.022, 0.048], INK);
  }

  if (own) {
    // His own: an amber skull split over a dead eye and strapped shut, a steel band down the middle, a steel mask with five slits.
    const R = [0.178, 0.178, 0.21], C = [0, 2.008, -0.014], N = 2.35, on = (x: number, y: number): [THREE.Vector3, THREE.Vector3] => {
      const u = Math.abs((x - C[0]) / R[0]) ** N + Math.abs((y - C[1]) / R[1]) ** N, w = Math.max(0.001, 1 - u) ** (1 / N), g = (v: number, r: number) => Math.sign(v) * Math.abs(v) ** (N - 1) / r;
      return [new THREE.Vector3(x, y, C[2] + R[2] * w), new THREE.Vector3(g((x - C[0]) / R[0], R[0]), g((y - C[1]) / R[1], R[1]), g(w, R[2])).normalize()]; };
    add('head', block(0.178, 0.178, 0.21, N, 0, 20), [0, 2.008, -0.014], main); add('head', block(0.163, 0.115, 0.128, 2.9), [0, 1.9, -0.075], steel);
    // The band is laid in flat lengths from the brow to the nape.
    { const arc = (a: number) => { const c = Math.cos(a), n = Math.sin(a), k = 1 / (Math.abs(c) ** N + Math.abs(n) ** N) ** (1 / N); return new THREE.Vector3(0, C[1] + R[1] * n * k, C[2] + R[2] * c * k); };
      for (let i = 0; i < 9; i++) { const a = 0.12 + i * 0.35, u = arc(a), w = arc(a + 0.35), d = w.clone().sub(u), at = u.clone().add(w).multiplyScalar(0.5), n = new THREE.Vector3(0, d.z, -d.y).normalize().multiplyScalar(-1); if (n.dot(at.clone().sub(new THREE.Vector3(...C))) < 0) n.negate(); at.addScaledVector(n, 0.006);
        plate('head', slab(0.034, 0.013, d.length() * 0.54, 1, 1, 0.004), [at.x, at.y, at.z], steel, [Math.atan2(-d.y, d.z), 0, 0]); } }
    for (const y of [2.14, 2.1, 2.055]) { const [p, n] = on(0, y); p.addScaledVector(n, 0.02); add('head', bolt(0.0095), [p.x, p.y, p.z], STRAP); }
    seam('head', [[-0.082, 2.155], [-0.1, 2.12], [-0.07, 2.088], [-0.098, 2.05], [-0.085, 2.02]], [[-0.092, 2.132, -0.2], [-0.092, 2.064, 0.16]], on, 0.0065, 1.1);
    // Mask: a brow drawn to a V, wide eyes set in it, cheeks, a nose, and a grille closed to the chin.
    plate('head', slab(0.15, 0.062, 0.05, 1.02, 0.94, 0.02), [0, 1.965, 0.158], steel); plate('head', slab(0.134, 0.075, 0.08, 1.04, 0.6, 0.03), [0, 1.878, 0.125], steel);
    for (const s of [1, -1]) {
      const rot: V3 = [0, 0.16 * s, 0.24 * s]; plate('head', slab(0.074, 0.012, 0.022, 1, 1), [0.077 * s, 2.022, 0.194], steel, rot);
      plate('head', slab(0.053, 0.026, 0.012, 1.08, 0.86, 0.006), [0.077 * s, 1.982, 0.2], HOLE, rot);
      if (s > 0) out.push(part(slab(0.044, 0.018, 0.012, 1.08, 0.86, 0.005), { at: [0.077, 1.982, 0.205], rot, color: EYES, glow: 0.35, bone: B('head') }));
      plate('head', slab(0.026, 0.088, 0.08, 1, 0.66), [0.134 * s, 1.915, 0.075], steel, [0, 0.25 * s, 0]); add('head', bolt(0.008), [0.125 * s, 1.94, 0.208], STRAP);
      add('head', tube(0.066, 0.04, 16), [0.178 * s, 1.965, -0.012], steel, across); add('head', tube(0.044, 0.056, 14), [0.18 * s, 1.965, -0.012], INK, across); add('head', tube(0.036, 0.062, 14), [0.18 * s, 1.965, -0.012], steel, across); add('head', bolt(0.014), [0.212 * s, 1.965, -0.012], STRAP);
    }
    // The crack goes on below the dead eye.
    for (const [x, y, a] of [[-0.1, 1.944, 0.5], [-0.112, 1.92, -0.35]]) add('head', block(0.0045, 0.017, 0.006, 4), [x, y, 0.2], HOLE, [0, -0.16, a]);
    plate('head', slab(0.022, 0.056, 0.022, 0.72, 1.05), [0, 1.955, 0.212], STRAP); plate('head', slab(0.086, 0.054, 0.024, 1.06, 0.74, 0.012), [0, 1.862, 0.2], steel, [0.05, 0, 0]);
    for (let i = -2; i <= 2; i++) add('head', block(0.0068, 0.03 - Math.abs(i) * 0.002, 0.006, 5), [i * 0.0265, 1.86, 0.2245], HOLE, [0.05, 0, 0]);
    return weld(out);
  }
  if (!shut) {
    // Helmet of the sheet: bare steel, one painted band from the brow to the nape, a mask drawn in to the chin, two lit slits.
    const lit = (at: V3, rot: V3) => out.push(part(block(0.034, 0.0095, 0.012, 3), { at, rot, color: EYES, glow: 0.35, bone: B('head') }));
    add('head', block(0.176, 0.176, 0.208, 2.35, 0, 20), [0, 2.008, -0.014], steel); add('head', block(0.16, 0.115, 0.125, 2.9), [0, 1.9, -0.075], steel); add('head', block(0.062, 0.184, 0.216, 2.5, 0, 16), [0, 2.012, -0.016], main);
    plate('head', slab(0.146, 0.03, 0.05, 0.9, 1.02), [0, 2.022, 0.158], steel, [-0.12, 0, 0]); add('head', block(0.128, 0.022, 0.03, 3.6), [0, 1.982, 0.17], INK);
    plate('head', slab(0.13, 0.078, 0.082, 1.04, 0.68, 0.03), [0, 1.892, 0.128], steel); plate('head', slab(0.05, 0.03, 0.022, 1, 0.8), [0, 1.838, 0.196], steel); plate('head', slab(0.024, 0.052, 0.02, 0.7, 1), [0, 1.935, 0.205], steel);
    for (const s of [1, -1]) {
      lit([0.064 * s, 1.984, 0.202], [0, 0.22 * s, 0.2 * s]); add('head', block(0.005, 0.045, 0.012, 4), [0.078 * s, 1.885, 0.2], INK, [0, 0.3 * s, -0.4 * s]);
      plate('head', slab(0.026, 0.088, 0.08, 1, 0.72), [0.136 * s, 1.915, 0.075], steel, [0, 0.25 * s, 0]); add('head', tube(0.06, 0.036, 16), [0.176 * s, 1.965, -0.012], steel, across); add('head', tube(0.036, 0.048, 14), [0.178 * s, 1.965, -0.012], INK, across); add('head', tube(0.024, 0.054, 12), [0.178 * s, 1.965, -0.012], steel, across);
    }
    return weld(out);
  }
  // Helmet of the keeper: closed. A round shell with one ridge, a wide dark visor under a brow, and a breather in the jaw.
  const head = (g: THREE.BufferGeometry, at: V3, color: number, rot?: V3) => add('head', g, at, color, rot);
  head(block(0.182, 0.172, 0.212, 2.35, 0, 20), [0, 2.012, -0.014], main); head(block(0.168, 0.115, 0.13, 2.9), [0, 1.9, -0.075], main); head(block(0.036, 0.036, 0.19, 3.2), [0, 2.17, -0.022], main); for (const s of [1, -1]) head(block(0.005, 0.02, 0.16, 4), [0.042 * s, 2.166, -0.02], INK);
  head(block(0.15, 0.062, 0.07, 3, 0.1), [0, 1.982, 0.15], GLASS); head(block(0.034, 0.007, 0.006, 3), [0.062, 2.004, 0.216], SHINE, [0, 0.3, 0.5]); head(block(0.018, 0.005, 0.006, 3), [0.088, 1.982, 0.21], SHINE, [0, 0.4, 0.5]);
  plate('head', slab(0.158, 0.02, 0.06, 0.94), [0, 2.052, 0.158], main, [0.12, 0, 0]); plate('head', slab(0.104, 0.064, 0.082, 1.12, 0.84, 0.03), [0, 1.878, 0.13], main); plate('head', slab(0.052, 0.042, 0.016), [0, 1.878, 0.208], steel);
  for (const x of [-0.034, -0.017, 0, 0.017, 0.034]) head(block(0.0048, 0.03, 0.006, 4), [x, 1.878, 0.225], INK);
  for (const s of [1, -1]) { plate('head', slab(0.03, 0.082, 0.088, 1, 0.8), [0.138 * s, 1.905, 0.088], main, [0, 0.25 * s, 0]); head(tube(0.064, 0.04, 16), [0.18 * s, 1.965, -0.012], main, across); head(tube(0.042, 0.052, 14), [0.182 * s, 1.965, -0.012], steel, across); head(tube(0.02, 0.06, 10), [0.182 * s, 1.965, -0.012], INK, across); head(bolt(0.01), [0.1 * s, 2.052, 0.205], steel); }
  return weld(out);
}
