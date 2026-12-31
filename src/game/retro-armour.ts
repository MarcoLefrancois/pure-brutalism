import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Role } from '../core/squads';
import { AT, type Bone } from './body';
import { Figure } from './figure';
import { SUITS } from './retro-clubs';
import { MENDED } from './suit';

/**
 * The men of the flat games, 8 and 16 bits alike, after Marco's concept picture: closed helmets, plates in the colour of the club,
 * stencilled numbers, thick black lines and flat shadows. The plates hang on the bones of the 3D figure, which keeps every movement.
 */
const DARK = 0x2c2a2e, STEEL = 0x8f979f, IRON = 0x565b63, LEATHER = 0x6a4631, TAPE = 0xc9b48f, BOOT = 0x3d3633, SKIN = [0xc98d68, 0x8a5a3e, 0xb67a55, 0x6d4631];
type V3 = [number, number, number];
const steps = new THREE.DataTexture(new Uint8Array([80, 125, 195, 255]), 4, 1, THREE.RedFormat); steps.minFilter = steps.magFilter = THREE.NearestFilter; steps.needsUpdate = true;
const paints = new Map<number, THREE.MeshToonMaterial>(), paint = (c: number) => { let m = paints.get(c); if (!m) paints.set(c, (m = new THREE.MeshToonMaterial({ color: c, gradientMap: steps }))); return m; };
const black = new THREE.MeshBasicMaterial({ color: 0x0b0b0e, side: THREE.BackSide }), LINE = 0.017;
const digits = new Map<string, THREE.MeshBasicMaterial>();
const stencil = (n: number, ink: string) => { const key = n + ink; let m = digits.get(key); if (!m) { const c = document.createElement('canvas'), g = c.getContext('2d')!; c.width = c.height = 128; g.fillStyle = ink; g.font = "900 122px 'Pure Heavy', sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 64, 70, 120); m = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }); m.map!.colorSpace = THREE.SRGBColorSpace; digits.set(key, m); } return m; };

export function armoured(p: { role: Role; number: number; name?: string }, club: string, bulk: number, mass: number): Figure {
  const shut = !!SUITS[club].sealed && p.role === 'Goalkeeper', suit = shut ? { ...SUITS[club], helmet: 'main', eyes: 0x161a22, glow: false, ink: '#14110b' } : SUITS[club], f = new Figure({ role: p.role, number: p.number, seed: p.number, kit: { main: suit.main, dark: 0, trim: 0, rim: 0, steel: 0 } }, bulk, mass);
  // The body made in code only lends its bones.
  // A plate is stiff: it follows the arm part of the way, about the joint. (The figure's own shoulder bone only holds a correction for a soft skin.)
  const rides = { L: new THREE.Group(), R: new THREE.Group() }, update = f.update.bind(f), still = new THREE.Quaternion(), follow = () => { for (const k of ['L', 'R'] as const) { rides[k].position.copy(f.bones[`arm${k}`].position); rides[k].quaternion.copy(still).slerp(f.bones[`arm${k}`].quaternion, 0.3); } };
  f.bones.clavL.add(rides.L); f.bones.clavR.add(rides.R); f.update = (dt, m) => { update(dt, m); follow(); };
  const inner = f as unknown as { skin: THREE.Group }; inner.skin.traverse((o) => { if (o instanceof THREE.Mesh) { o.material = o.material.clone(); (o.material as THREE.Material).visible = false; } });
  const add = (bone: Bone | 'rideL' | 'rideR', g: THREE.BufferGeometry, at: V3, c: number, turn: V3 = [0, 0, 0], line = LINE): THREE.Mesh => {
    const host = bone === 'rideL' ? rides.L : bone === 'rideR' ? rides.R : f.bones[bone], from = AT[bone === 'rideL' ? 'armL' : bone === 'rideR' ? 'armR' : bone], m = new THREE.Mesh(g, paint(c)); m.position.set(at[0] - from[0], at[1] - from[1], at[2] - from[2]); m.rotation.set(...turn); host.add(m);
    if (line) { g.computeBoundingBox(); const s = g.boundingBox!.getSize(new THREE.Vector3()), o = new THREE.Mesh(g, black); o.scale.set(1 + (2 * line) / s.x, 1 + (2 * line) / s.y, 1 + (2 * line) / s.z); m.add(o); } return m;
  };
  const box = (x: number, y: number, z: number, r = 0.04) => new RoundedBoxGeometry(x, y, z, 2, Math.min(r, x / 2.1, y / 2.1, z / 2.1)), ball = (r: number) => new THREE.SphereGeometry(r, 16, 12);
  const number = (host: THREE.Object3D, size: number, at: V3, turn: V3, ink = suit.ink) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(size, size), stencil(p.number, ink)); q.position.set(...at); q.rotation.set(...turn); q.rotation.order = 'YXZ'; host.add(q); };
  const { main } = suit, big = p.role === 'Tank' || p.role === 'Goalkeeper', taped = suit.sealed ? !shut : [1, 3, 6, 9].includes(p.number) && suit.taped, skin = SKIN[p.number % 4], W = big ? 1.12 : 1, chestInk = taped ? STEEL : main, /** As suit.ts dresses him: an amber skull strapped shut, one eye left, a torn steel shoulder. */ own = p.name === MENDED;

  // Trunk: a dark suit, a breastplate, a back plate, three bands on the belly, a belt with pouches.
  add('spine', box(0.36 * W, 0.34, 0.27), [0, 1.2, 0], DARK); add('spine', box(0.3 * W, 0.08, 0.05), [0, 1.26, 0.15], chestInk); add('spine', box(0.26 * W, 0.07, 0.05), [0, 1.16, 0.15], IRON);
  const front = add('chest', box(0.56 * W, 0.4, 0.2, 0.07), [0, 1.47, 0.1], chestInk, [-0.1, 0, 0]), back = add('chest', box(0.56 * W, 0.44, 0.2, 0.07), [0, 1.46, -0.1], main, [0.1, 0, 0]);
  add('chest', box(0.3, 0.1, 0.3), [0, 1.67, 0], IRON); number(front, 0.27, [0, 0.01, 0.108], [0, 0, 0]); number(back, 0.36, [0, 0.02, -0.108], [0, Math.PI, 0]);
  add('hips', box(0.4 * W, 0.1, 0.3), [0, 1.04, 0], LEATHER); add('hips', box(0.12, 0.09, 0.05), [0, 1.04, 0.16], STEEL); add('hips', box(0.3, 0.2, 0.24), [0, 0.92, 0], DARK);
  // Helmet: a shell, a crest, a face plate, the light of the eyes, the two discs on the ears.
  const shell = suit.helmet === 'steel' && !own && (taped || p.number % 2) ? STEEL : main; add('neck', box(0.17, 0.16, 0.17), [0, 1.74, 0], DARK);
  const dome = ball(0.17); dome.scale(1, 1.08, 1.16); add('head', dome, [0, 1.95, 0.01], shell); const top = shell === STEEL ? main : suit.crest === 'ridge' ? new THREE.Color(main).multiplyScalar(0.6).getHex() : STEEL, crest = (g: THREE.BufferGeometry, at: V3, turn?: V3, c = top) => add('head', g, at, c, turn);
  if (suit.crest === 'fin' || suit.crest === 'ridge') crest(box(0.075, 0.06, 0.33, 0.03), [0, 2.115, -0.02]);
  else if (suit.crest === 'horns') for (const s of [1, -1]) crest(new THREE.ConeGeometry(0.05, 0.24, 8), [0.17 * s, 2.13, 0.02], [0, 0, -0.75 * s]);
  else if (suit.crest === 'bolts') { crest(box(0.3, 0.06, 0.3, 0.03), [0, 2.1, 0]); for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) crest(ball(0.03), [0.1 * x, 2.14, 0.1 * z], undefined, IRON); }
  else if (suit.crest === 'twins') for (const s of [1, -1]) crest(box(0.045, 0.08, 0.34, 0.02), [0.08 * s, 2.11, -0.03], [0.1, 0, 0]);
  else if (suit.crest === 'wings') for (const s of [1, -1]) crest(box(0.05, 0.2, 0.2, 0.02), [0.21 * s, 2.06, -0.08], [-0.5, 0, -0.35 * s]);
  else if (suit.crest === 'crown') { crest(box(0.36, 0.07, 0.36, 0.03), [0, 2.06, 0]); for (const [x, z] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) crest(box(0.09, 0.09, 0.09, 0.02), [0.14 * x, 2.12, 0.14 * z]); }
  else if (suit.crest === 'moon') for (const s of [1, -1]) crest(box(0.05, 0.22, 0.05, 0.02), [0.09 * s, 2.17, 0.13], [0.35, 0, -0.6 * s]);
  else if (suit.crest === 'blade') crest(box(0.035, 0.15, 0.42, 0.015), [0, 2.13, -0.06]);
  else if (suit.crest === 'band') { crest(box(own ? 0.07 : 0.15, 0.07, 0.37, 0.03), [0, own ? 2.105 : 2.12, -0.01], undefined, own ? STEEL : main); if (!own) for (const z of [0.1, -0.12]) crest(ball(0.022), [0, 2.158, z], undefined, IRON); }
  else for (const s of [1, -1]) crest(new THREE.CylinderGeometry(0.045, 0.045, 0.24, 8), [0.1 * s, 2.08, -0.17], [-0.5, 0, 0], IRON);
  add('head', box(0.2, 0.15, 0.12), [0, 1.86, 0.15], shell === STEEL || own ? IRON : main); const eyes = own ? add('head', box(0.13, 0.08, 0.08, 0.02), [0.075, 1.965, 0.16], suit.eyes) : add('head', box(0.24, 0.07, 0.08, 0.02), [0, 1.965, 0.155], suit.eyes); if (suit.glow) eyes.material = new THREE.MeshBasicMaterial({ color: suit.eyes });
  if (own) {
    // The dead eye, the strap over the crack of his skull, and those of his chest. Large: the head is four dots wide in 8 bits, eight in 16.
    add('head', box(0.12, 0.08, 0.08, 0.02), [-0.08, 1.965, 0.158], 0x0b0b0e); add('head', box(0.028, 0.03, 0.24, 0.01), [-0.108, 2.085, 0.03], 0x0b0b0e, [0, 0, 0.75], 0);
    add('head', box(0.1, 0.03, 0.05, 0.01), [-0.112, 2.095, 0.04], 0xc3c9ce, [0, 0.25, 0.75], 0.008);
    for (const y of [0.09, 0, -0.09]) add('chest', box(0.13, 0.045, 0.03, 0.01), [-0.17, 1.47 + y, 0.215 - y * 0.1], 0xc3c9ce, [-0.1, 0, 0.42], 0.01);
  }
  for (const s of [1, -1] as const) {
    const torn = own && s < 0, k = s === 1 ? 'L' : 'R', disc = new THREE.CylinderGeometry(0.065, 0.065, 0.05, 12); disc.rotateZ(Math.PI / 2); add('head', disc, [0.18 * s, 1.93, 0.01], IRON);
    // Shoulder: a big plate, its steel rim, the number where a camera above reads it.
    add(`ride${k}`, box(0.29, 0.06, 0.4, 0.03), [0.46 * s, 1.55, 0], STEEL, [0, 0, -0.3 * s]); const pad = add(`ride${k}`, box(0.27, 0.17, 0.37, 0.07), [0.44 * s, 1.63, 0], torn ? STEEL : suit.pads ?? main, [0, 0, -0.3 * s]); add(`ride${k}`, box(0.06, 0.12, 0.2, 0.02), [0.3 * s, 1.68, 0], IRON); if (!torn) number(pad, 0.23, [0, 0.0865, 0], [-Math.PI / 2, 0, 0], suit.padInk); else for (const [x, z, w, d, a] of [[-0.06, 0.1, 0.13, 0.07, 0.6], [0.02, -0.03, 0.12, 0.05, -0.7], [-0.07, -0.12, 0.09, 0.06, 0.3]]) { const hole = new THREE.Mesh(box(w, 0.012, d, 0.004), paint(0x3a2216)); hole.position.set(x, 0.084, z); hole.rotation.y = a; pad.add(hole); }
    // Arm: from the shoulder to the elbow to the wrist.
    const tube = (bone: Bone, a: V3, b: V3, r0: number, r1: number, c: number) => { const u = new THREE.Vector3(...a), v = new THREE.Vector3(...b), d = v.clone().sub(u), g = new THREE.CylinderGeometry(r0, r1, d.length(), 10); const m = add(bone, g, u.add(v).multiplyScalar(0.5).toArray() as V3, c); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.normalize()); };
    tube(`arm${k}`, [0.42 * s, 1.56, 0], [0.51 * s, 1.26, 0], 0.085, 0.075, taped ? skin : DARK); tube(`fore${k}`, [0.51 * s, 1.24, 0], [0.55 * s, 0.98, 0], 0.095, 0.075, taped ? TAPE : main); add(`fore${k}`, ball(0.075), [0.51 * s, 1.25, -0.02], taped ? TAPE : IRON); if (!taped) add(`fore${k}`, box(0.19, 0.05, 0.19), [0.545 * s, 1.0, 0], STEEL); else tube(`fore${k}`, [0.525 * s, 1.14, 0], [0.532 * s, 1.1, 0], 0.092, 0.09, 0x8f7c5c);
    add(`hand${k}`, box(0.12, 0.15, 0.14, 0.05), [0.56 * s, 0.87, 0.01], taped ? skin : DARK);
    // Leg: thigh plate with the number, knee cap, shin plate, heavy boot.
    add(`leg${k}`, box(0.2, 0.42, 0.22, 0.06), [0.17 * s, 0.76, 0], DARK); const thigh = add(`leg${k}`, box(0.23, 0.29, 0.25, 0.06), [0.185 * s, 0.77, 0.02], main); number(thigh, 0.19, [0, 0, 0.134], [0, 0, 0]);
    add(`shin${k}`, box(0.17, 0.42, 0.18, 0.05), [0.17 * s, 0.32, -0.01], DARK); add(`shin${k}`, box(0.18, 0.16, 0.12, 0.05), [0.17 * s, 0.53, 0.09], STEEL); add(`shin${k}`, box(0.2, 0.27, 0.2, 0.05), [0.17 * s, 0.31, 0.02], main); add(`foot${k}`, box(0.18, 0.15, 0.36, 0.05), [0.17 * s, 0.08, 0.05], BOOT); add(`foot${k}`, box(0.19, 0.09, 0.13, 0.04), [0.17 * s, 0.1, 0.18], STEEL);
  }
  return f;
}

/** The ball of the picture: polished steel, dark seams, and a cold light inside them. */
export function steelBall(r: number): THREE.Group {
  const o = new THREE.Group(), body = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), paint(0xb9c2ca)), hull = new THREE.Mesh(body.geometry, black); hull.scale.setScalar(1 + LINE / r); o.add(body, hull);
  const e = new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(r * 1.0)).attributes.position, seam = new THREE.MeshBasicMaterial({ color: 0x37c8dc });
  for (let i = 0; i < e.count; i += 2) { const a = new THREE.Vector3().fromBufferAttribute(e, i), b = new THREE.Vector3().fromBufferAttribute(e, i + 1), d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.06, r * 0.06, d.length(), 5), seam); m.position.copy(a.add(b).multiplyScalar(0.5)).setLength(r * 0.985); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); o.add(m); }
  return o;
}
