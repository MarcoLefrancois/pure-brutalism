import * as THREE from 'three';
import type { Role } from '../core/squads';
import { block, limb, part, weld } from './look';
import { buildSuit } from './suit';

/** Twenty joints: a spine that bends, wrists and ankles, and one skin across every elbow and knee. */
export const BONES = ['hips', 'spine', 'chest', 'neck', 'head', 'clavL', 'armL', 'foreL', 'handL', 'clavR', 'armR', 'foreR', 'handR', 'legL', 'shinL', 'footL', 'legR', 'shinR', 'footR'] as const;
export type Bone = (typeof BONES)[number];
export const PARENT: Record<Bone, Bone | null> = {
  hips: null, spine: 'hips', chest: 'spine', neck: 'chest', head: 'neck',
  clavL: 'chest', armL: 'clavL', foreL: 'armL', handL: 'foreL', clavR: 'chest', armR: 'clavR', foreR: 'armR', handR: 'foreR',
  legL: 'hips', shinL: 'legL', footL: 'shinL', legR: 'hips', shinR: 'legR', footR: 'shinR',
};
export const HIP_Y = 0.98, THIGH = 0.43, SHIN = 0.41, ANKLE = 0.11, HIP_X = 0.17;
const side = (s: 1 | -1): Partial<Record<Bone, [number, number, number]>> => {
  const k = s === 1 ? 'L' : 'R';
  return { [`clav${k}`]: [0.12 * s, 1.6, 0], [`arm${k}`]: [0.41 * s, 1.6, 0], [`fore${k}`]: [0.51 * s, 1.24, 0], [`hand${k}`]: [0.555 * s, 0.93, 0], [`leg${k}`]: [HIP_X * s, 0.95, 0], [`shin${k}`]: [HIP_X * s, 0.52, 0], [`foot${k}`]: [HIP_X * s, 0.11, 0] };
};
export const AT = { hips: [0, HIP_Y, 0], spine: [0, 1.14, 0], chest: [0, 1.34, 0], neck: [0, 1.7, -0.01], head: [0, 1.8, 0.01], ...side(1), ...side(-1) } as Record<Bone, [number, number, number]>;

/** main: the paint of the plates. dark: their shadow and the stencils. trim: edges and knees. steel: helmets and cuirasses. rim: the light of the eyepieces. */
export interface Kit { main: number; dark: number; trim: number; rim: number; steel: number; /** Plate armour with a closed helmet (suit.ts): no face. */ sealed?: boolean }
export interface Look { /** The club whose logo he wears on the shoulder. */ crest?: string; role: Role; number: number; name?: string; /** Whose painting he wears, when it is not simply his name. */ paint?: string; kit: Kit; seed: number }
const SUIT = 0x24262f, LEATHER = 0x4a3427, GLOVE = 0x2e2622, BOOT = 0x46362c, TAPE = 0x94866c, INK = 0x0b0c0f, TEETH = 0xd9d0ba, SKIN = [0xb0724c, 0x9d623f, 0xb9805a, 0x6b412a, 0x8a5735];
const HAIR = [0x1a1512, 0x3a2114, 0x2a1d16, 0x4a4038];

/** What each place of the nine wears, from the reference sheets: the number says who he is before the name does. */
interface Gear { cage?: boolean; horns?: number; spikes?: boolean; stripe?: 1 | 2; eye?: 1 | -1; fins?: boolean; arms: 'bracer' | 'tape' | 'steel'; mouth: 'roar' | 'teeth' | 'shut'; strap?: boolean; chain?: boolean; braid?: boolean; /** Pistons on the knees. */ servo?: boolean; /** The captain's band. */ band?: boolean; wrapped?: boolean }
const GEAR: Record<number, Gear> = {
  1: { cage: true, stripe: 2, arms: 'tape', mouth: 'roar', chain: true }, 2: { cage: true, horns: 0.2, stripe: 2, arms: 'tape', mouth: 'roar' }, 3: { cage: true, spikes: true, arms: 'steel', mouth: 'teeth' },
  4: { eye: -1, arms: 'bracer', mouth: 'teeth', servo: true }, 5: { stripe: 1, arms: 'bracer', mouth: 'shut', band: true }, 6: { eye: 1, arms: 'bracer', mouth: 'teeth', braid: true, strap: true, wrapped: true },
  7: { eye: -1, fins: true, arms: 'bracer', mouth: 'teeth' }, 8: { eye: -1, arms: 'bracer', mouth: 'teeth', strap: true }, 9: { arms: 'tape', mouth: 'teeth', strap: true },
  10: { arms: 'tape', mouth: 'shut', stripe: 1 }, 11: { eye: 1, arms: 'steel', mouth: 'teeth', strap: true }, 12: { cage: true, arms: 'steel', mouth: 'roar' },
};
/** The other clubs dress from the same foundry. These two carry a face people already know. */
const OWN: Record<string, Gear> = { Morozov: { cage: true, horns: 0.32, stripe: 2, arms: 'steel', mouth: 'roar', chain: true }, Drozdov: { cage: true, spikes: true, arms: 'tape', mouth: 'teeth' }, Medvedko: { cage: true, horns: 0.18, arms: 'tape', mouth: 'roar' }, Gromov: { cage: true, spikes: true, arms: 'steel', mouth: 'roar', chain: true }, Lisenko: { eye: 1, arms: 'steel', mouth: 'shut', strap: true } };
/** Surfaces, read by the paint: bare metal shines and rusts, painted plates chip. */
const METAL = -1, PAINT = -0.5;
type V3 = [number, number, number];
const B = (b: Bone) => BONES.indexOf(b);

/** Weights along a vertical chain: each joint blends over a short band, as skin does. */
export const along = (chain: [Bone, number][], band: number) => (_: number, y: number): [number, number, number] => {
  let i = 0; while (i < chain.length - 1 && y < chain[i + 1][1] - band) i++;
  if (i === chain.length - 1) return [B(chain[i][0]), 0, 0];
  const j = chain[i + 1][1], t = Math.max(0, Math.min(1, (j + band - y) / (2 * band)));
  return [B(chain[i][0]), B(chain[i + 1][0]), t * t * (3 - 2 * t)];
};

/** The same body on longer legs: they stretch, and everything above goes up with the hip. */
export function lengthen(g: THREE.BufferGeometry, legs: number): THREE.BufferGeometry {
  if (legs === 1) return g; const { position: p, skinIndex: b, skinWeight: w } = g.attributes, first = B('legL');
  for (let i = 0; i < p.count; i++) { let k = 0; for (let j = 0; j < w.itemSize; j++) if (b.getComponent(i, j) >= first) k += w.getComponent(i, j); const y = p.getY(i); p.setY(i, k * y * legs + (1 - k) * (y + HIP_Y * (legs - 1))); }
  p.needsUpdate = true; return g;
}

export function buildBody(look: Look): THREE.BufferGeometry {
  if (look.kit.sealed) return buildSuit(look);
  const { role, number, name, kit, seed } = look;
  const out: THREE.BufferGeometry[] = [], { main, dark, trim, steel } = kit, gear = OWN[name ?? ''] ?? GEAR[number] ?? GEAR[9], her = !!gear.braid, skin = SKIN[(seed * 7 + 2) % SKIN.length], hair = HAIR[(seed * 3) % HAIR.length];
  const heavy = !!gear.cage, edge = heavy ? steel : trim, m = role === 'Tank' ? 1.3 : heavy ? 1.2 : role === 'Enforcer' ? 1.14 : her ? 0.98 : 1.08, W = heavy ? 1.12 : her ? 0.94 : 1.03;
  const tone = (c: number) => (c === steel ? METAL : c === main || c === trim ? PAINT : 0);
  const add = (bone: Bone, g: THREE.BufferGeometry, x: number, y: number, z: number, color: number, rot?: V3, glow = tone(color)) => out.push(part(g, { at: [x, y, z], color, rot, glow, bone: B(bone) }));
  const flex = (g: THREE.BufferGeometry, color: number, w: (x: number, y: number, z: number) => [number, number, number], at: V3 = [0, 0, 0], rot?: V3) => out.push(part(g, { at, color, rot, skin: w, glow: tone(color) }));
  const cone = (r: number, h: number, s = 7) => new THREE.ConeGeometry(r, h, s), tube = (r: number, h: number, s = 12) => new THREE.CylinderGeometry(r, r, h, s), stud = (r = 0.013) => block(r, r, r, 2.1, 0, 5);
  const core = along([['chest', 9], ['spine', 1.33], ['hips', 1.14]], 0.07);

  // Trunk: a shirt from the pelvis to the collar, abdominals of steel on the heavy ones.
  flex(limb([[1.74, 0, -0.01, 0.12, 0.11], [1.66, 0, -0.01, 0.27, 0.155], [1.56, 0, 0, 0.36, 0.2], [1.44, 0, 0.005, 0.34, 0.21], [1.3, 0, 0, 0.275 * W, 0.19 * W], [1.16, 0, 0, 0.245 * W, 0.178 * W], [1.03, 0, -0.005, 0.28, 0.2], [0.93, 0, -0.01, 0.27, 0.195], [0.85, 0, 0, 0.16, 0.13]], 22, 4), SUIT, core);
  if (heavy) { for (const s of [1, -1]) { for (const [y, w] of [[1.26, 0.083], [1.175, 0.076]]) flex(block(w, 0.041, 0.036, 2.6), steel, core, [0.082 * s, y, 0.186]); flex(block(0.05, 0.1, 0.12, 2.6), main, core, [0.235 * s, 1.2, 0.02]); } }
  else for (const s of [1, -1]) flex(block(0.012, 0.1, 0.014, 3), INK, core, [0.13 * s, 1.2, 0.16 * W], [0, 0, 0.1 * s]);

  // Cuirass: the painted number is on the metal itself, front and back.
  const shell = (g: THREE.BufferGeometry, y: number) => out.push(part(g, { at: [0, y, 0], color: 0xffffff, bone: B('chest'), glow: PAINT, wrap: (x, yy, z) => [(z >= 0 ? 0.34 : 0.79) + (z >= 0 ? x : -x) * 0.5, 0.5 + (yy - 1.49) * 1.02] }));
  {
    // Wide at the shoulders, drawn in to the ribs, with two pectorals beaten out of the sheet.
    const g = limb([[0.235, 0, -0.01, 0.16 * W, 0.12], [0.2, 0, -0.005, 0.3 * W, 0.185 * W], [0.12, 0, 0, 0.392 * W, 0.24 * W], [0.02, 0, 0.004, 0.4 * W, 0.258 * W], [-0.07, 0, 0.004, 0.368 * W, 0.246 * W], [-0.13, 0, 0, 0.33 * W, 0.226 * W], [-0.15, 0, 0, 0.25 * W, 0.17 * W]], 26, 3), q = g.attributes.position;
    for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i); if (z > 0) q.setZ(i, z + 0.034 * Math.exp(-(((Math.abs(x) - 0.17) / 0.13) ** 2) - ((y - 0.03) / 0.085) ** 2)); }
    shell(g, 1.49);
  }
  add('chest', block(0.318 * W, 0.062, 0.224 * W, 3.2, 0.12), 0, 1.325, 0, steel);
  for (const s of [1, -1]) { add('chest', stud(0.016), 0.27 * s * W, 1.335, 0.2 * W, steel); add('chest', block(0.022, 0.05, 0.12, 4), 0.335 * s * W, 1.36, 0, LEATHER); }
  if (heavy) { const ring = new THREE.TorusGeometry(0.19, 0.036, 6, 16); ring.rotateX(Math.PI / 2 - 0.2); ring.scale(1.08, 1, 0.98); add('chest', ring, 0, 1.735, 0.015, steel); for (const s of [1, -1]) for (const z of [0.12, 0.19]) add('chest', stud(0.014), (z > 0.15 ? 0.09 : 0.17) * s, 1.75, z + 0.02, trim); }
  else for (const s of [1, -1]) { add('chest', block(0.042, 0.1, 0.2, 4), 0.185 * s, 1.675, 0.02, LEATHER, [0, 0, -0.12 * s]); add('chest', block(0.045, 0.045, 0.02, 4), 0.19 * s, 1.655, 0.236, steel, [-0.35, 0, 0]); add('chest', stud(0.011), 0.19 * s, 1.665, 0.258, trim); }

  // Belt, buckle, and the plate below it
  add('hips', block(0.292 * W, 0.042, 0.212 * W, 5), 0, 1.075, 0, LEATHER); add('hips', block(0.082, 0.052, 0.03, 5), 0, 1.075, 0.215 * W, edge);
  if (gear.chain) for (let i = 0; i < 9; i++) { const t = (i / 8 - 0.5) * 2.5; if (Math.abs(t) > 0.35) add('hips', block(0.034, 0.024, 0.016, 2.4, 0, 8), Math.sin(t) * 0.3 * W, 1.08, Math.cos(t) * 0.225 * W, steel, [i % 2 ? 0.9 : 0, t, 0]); }
  else for (const s of [1, -1]) for (const x of [0.15, 0.235]) add('hips', block(0.015, 0.054, 0.03, 4), x * s * W, 1.075, (x > 0.2 ? 0.14 : 0.19) * W, heavy ? GLOVE : main, [0, 0.5 * s, 0]);
  add('hips', block(0.092, 0.115, 0.034, 3.4, 0.34), 0, 0.945, 0.2, main); add('hips', block(0.13, 0.11, 0.03, 4, 0.2), 0, 0.96, -0.2, main); for (const s of [1, -1]) add('hips', stud(), 0.082 * s, 1.0, 0.228, edge);
  // Neck
  flex(limb([[1.86, 0, 0, 0.082, 0.085], [1.77, 0, -0.01, 0.094 * m, 0.095], [1.69, 0, -0.02, 0.17 * m, 0.115]], 14, 3), skin, along([['head', 9], ['neck', 1.83], ['chest', 1.72]], 0.04)); if (!heavy) add('chest', block(0.17, 0.035, 0.135, 3), 0, 1.71, -0.015, SUIT);

  const pad = role === 'Tank' ? 1.3 : heavy ? 1.2 : her ? 0.96 : 1.06;
  for (const [s, k] of [[1, 'L'], [-1, 'R']] as const) {
    const b = (n: string) => `${n}${k}` as Bone, spiked = !!gear.spikes && s === 1, big = spiked ? 1.1 : 1;
    const arm = along([[b('arm'), 9], [b('fore'), 1.24], [b('hand'), 0.93]], 0.06), leg = along([[b('leg'), 9], [b('shin'), 0.52], [b('foot'), 0.11]], 0.07);
    // Arm: bare from the sleeve to the wrist. Deltoid, biceps, elbow, forearm.
    const a = m * (heavy ? 1.08 : 1), X = (y: number) => (0.41 + (1.6 - y) * 0.235) * s;
    flex(limb([[1.7, X(1.68), 0, 0.05, 0.05], [1.65, X(1.65), 0, 0.1 * a, 0.11 * a], [1.55, X(1.55), 0, 0.118 * a, 0.126 * a], [1.42, X(1.42), 0.014, 0.106 * a, 0.126 * a], [1.31, X(1.31), 0.004, 0.077 * a, 0.09 * a], [1.24, X(1.24), -0.006, 0.075 * a, 0.08 * a], [1.15, X(1.15), 0, 0.096 * a, 0.098 * a], [1.05, X(1.05), 0, 0.08 * a, 0.082 * a], [0.95, X(0.95), 0, 0.052 * a, 0.058 * a], [0.9, X(0.92), 0, 0.045, 0.05]], 14, 4), skin, arm);
    if (role !== 'Tank') flex(limb([[1.7, X(1.68), 0, 0.06, 0.06], [1.64, X(1.64), 0, 0.115 * a, 0.125 * a], [1.54, X(1.54), 0, 0.131 * a, 0.139 * a], [1.45, X(1.45), 0.01, 0.124 * a, 0.139 * a], [1.42, X(1.42), 0.012, 0.09 * a, 0.1 * a]], 14, 3), SUIT, arm);
    // Shoulder: a dome with a rolled edge, a second plate under it. Both ride between collarbone and arm.
    const ride = (): [number, number, number] => [B(b('clav')), B(b('arm')), 0.5], P = pad * big, tilt = -0.36 * s;
    flex(block(0.142 * P, 0.085 * P, 0.176 * P, 3, 0.1), main, ride, [0.568 * s, 1.53, 0], [0, 0, tilt * 1.4]); flex(block(0.15 * P, 0.018, 0.185 * P, 3.4), edge, ride, [0.545 * s, 1.462, 0], [0, 0, tilt * 1.4]);
    flex(block(0.19 * P, 0.172 * P, 0.212 * P, 2.5), main, ride, [0.47 * s, 1.662, 0], [0, 0, tilt]); flex(block(0.196 * P, 0.024, 0.22 * P, 3.1), edge, ride, [0.5 * s, 1.582, 0], [0, 0, tilt]);
    { const lip = new THREE.TorusGeometry(0.172 * P, 0.022, 5, 14, Math.PI); lip.rotateY(Math.PI / 2); flex(lip, edge, ride, [0.345 * s, 1.665, 0], [0, 0, 0.12 * s]); }
    if (gear.stripe === 2 || (gear.stripe === 1 && s === 1)) flex(block(0.052 * P, 0.176 * P, 0.216 * P, 2.5), trim, ride, [0.495 * s, 1.662, 0], [0, 0, tilt]);
    for (const z of [0.13, -0.13]) flex(stud(0.018), edge, ride, [0.55 * s, 1.665, z * P * 1.2]);
    if (spiked) { flex(block(0.078, 0.18 * P, 0.22 * P, 2.5), steel, ride, [0.485 * s, 1.68, 0], [0, 0, tilt]); for (const [x, y, z, r] of [[0.52, 1.88, 0, 0], [0.5, 1.83, 0.14, 0.6], [0.5, 1.83, -0.14, -0.6], [0.65, 1.77, 0.06, 0.25], [0.65, 1.77, -0.08, -0.25]]) flex(cone(0.034, 0.13), steel, ride, [x * s, y, z], [r, 0, (x > 0.6 ? -1 : -0.3) * s]); }
    if (gear.fins) flex(block(0.022, 0.1, 0.12, 2.6, -0.5), main, ride, [0.52 * s, 1.845, -0.05], [-0.45, 0, -0.3 * s]);
    // Forearm: a plate, steel, or tape
    if (gear.arms === 'tape') { for (let i = 0; i < 5; i++) { const y = 1.17 - i * 0.045, r = (0.116 - Math.abs(i - 0.6) * 0.0095) * a; add(b('fore'), block(r, 0.029, r * 1.03, 3.2), X(y), y, 0, heavy ? LEATHER : TAPE, [0.12 * (i % 2 ? 1 : -1), 0, 0.16 * s]); } add(b('fore'), block(0.071 * m, 0.03, 0.074 * m, 4), X(0.965), 0.965, 0, heavy ? steel : main); }
    else { const c = gear.arms === 'steel' ? steel : main, e = gear.arms === 'steel' ? LEATHER : trim; add(b('fore'), block(0.094 * m, 0.09, 0.096 * m, 3.4, 0.12), X(1.07), 1.07, 0, gear.arms === 'steel' ? LEATHER : gear.wrapped ? TAPE : SUIT); add(b('fore'), block(0.05 * m, 0.13, 0.096 * m, 3.8, 0.22), X(1.08) + 0.066 * s * m, 1.085, 0.012, c, [0, 0, 0.22 * s]); add(b('fore'), block(0.054 * m, 0.016, 0.12 * m, 4), X(1.2) + 0.056 * s * m, 1.21, 0.012, e, [0, 0, 0.22 * s]); add(b('fore'), block(0.047 * m, 0.014, 0.088 * m, 4), X(0.96) + 0.05 * s * m, 0.962, 0.012, e, [0, 0, 0.22 * s]); }
    if (gear.band && s === -1) flex(block(0.128 * a, 0.034, 0.142 * a, 3), trim, arm, [X(1.42), 1.42, 0.012], [0, 0, 0.2 * s]);
    if (spiked) for (const z of [-0.05, 0.05]) for (const y of [1.14, 1.05]) add(b('fore'), cone(0.02, 0.075, 5), X(y) + 0.14 * s * m, y, z, steel, [0, 0, -1.4 * s]);
    // Hand: a fingerless glove with a plate and four studs. The keeper's is all plate.
    const keeper = role === 'Goalkeeper', g = keeper ? 1.7 : heavy ? 1.26 : her ? 1.02 : 1.12, tip = keeper ? steel : skin, hx = 0.562 * s, hy = 0.93 - 0.075 * g;
    add(b('hand'), block(0.036 * g, 0.06 * g, 0.056 * g, 3), hx, hy, 0.006, GLOVE); add(b('hand'), block(0.014 * g, 0.036 * g, 0.044 * g, 4), hx + 0.036 * s * g, hy + 0.018 * g, 0.006, heavy ? steel : main);
    for (let f = 0; f < 4; f++) { const z = (-0.042 + f * 0.028) * g + 0.006; add(b('hand'), block(0.015 * g, 0.034 * g, 0.014 * g, 2.6, 0, 6), hx - 0.004 * s, hy - 0.078 * g, z, keeper ? steel : GLOVE, [0, 0, -0.3 * s]); add(b('hand'), block(0.014 * g, 0.026 * g, 0.013 * g, 2.6, 0, 6), hx - 0.027 * s * g, hy - 0.112 * g, z, tip, [0, 0, -1 * s]); if (!keeper) add(b('hand'), stud(0.0095 * g), hx + 0.02 * s * g, hy - 0.056 * g, z, steel); }
    add(b('hand'), block(0.016 * g, 0.042 * g, 0.017 * g, 2.6, 0, 6), hx - 0.02 * s * g, hy - 0.012 * g, 0.066 * g, tip, [-0.55, 0, -0.3 * s]);
    // Leg: quad, knee, calf set back, ankle
    const L = HIP_X * s, q = m * 0.98;
    flex(limb([[1.0, L * 0.95, 0, 0.1, 0.1], [0.93, L, 0, 0.138 * q, 0.16 * q], [0.8, L * 1.04, 0.012, 0.138 * q, 0.16 * q], [0.66, L * 1.02, 0.012, 0.11 * q, 0.126 * q], [0.56, L, 0.006, 0.086 * q, 0.096 * q], [0.5, L, 0, 0.083 * q, 0.09 * q], [0.4, L * 1.03, -0.024, 0.098 * q, 0.11 * q], [0.28, L * 1.01, -0.012, 0.078 * q, 0.086 * q], [0.16, L, 0, 0.055 * q, 0.062 * q], [0.09, L, 0, 0.055, 0.06]], 16, 4), heavy ? 0x2f2824 : SUIT, leg);
    add(b('leg'), block(0.094 * q, 0.135, 0.036, 4.4, 0.1), L + 0.028 * s, 0.81, 0.152 * q, main, [-0.05, 0.22 * s, 0]); add(b('leg'), block(0.034, 0.15, 0.092 * q, 4.4, 0.08), L + 0.138 * s * q, 0.83, 0.0, main, [0, 0, 0.06 * s]);
    add(b('leg'), block(0.122 * q, 0.024, 0.138 * q, 4), L * 1.02, 0.665, 0.012, LEATHER); add(b('leg'), stud(), L + 0.085 * s, 0.74, 0.17 * q, edge);
    flex(block(0.086 * q, 0.086, 0.056, 2.7), edge, leg, [L, 0.535, 0.076 * q]); flex(tube(0.03, 0.02, 10), dark, leg, [L, 0.53, 0.126 * q], [Math.PI / 2, 0, 0]); flex(stud(0.017), edge, leg, [L, 0.53, 0.137 * q]);
    if (heavy || gear.servo) for (const o of gear.servo ? [1, -1] : [1]) { flex(tube(0.05, 0.03, 12), steel, leg, [L + 0.1 * q * s * o, 0.535, 0.01], [0, 0, Math.PI / 2]); if (gear.servo) for (const y of [0.66, 0.42]) flex(tube(0.014, 0.2, 6), steel, leg, [L + 0.118 * q * s * o, y, 0.01]); }
    // Shin: a keeled plate with its pale band, a strap behind, a flap on the instep
    add(b('shin'), block(0.096 * q, 0.158, 0.066, 3.4, 0.2), L, 0.33, 0.056 * q, main); add(b('shin'), block(0.03, 0.15, 0.03, 3.6, 0.2), L, 0.332, 0.113 * q, trim); for (const y of [0.4, 0.25]) add(b('shin'), block(0.1 * q, 0.02, 0.108 * q, 4), L, y, -0.014, LEATHER);
    add(b('foot'), block(0.076 * q, 0.036, 0.06, 3.4), L, 0.158, 0.072, main, [0.5, 0, 0]);
    const boot = heavy ? steel : BOOT; add(b('foot'), block(0.084 * q, 0.085, 0.094, 3), L, 0.1, -0.03, BOOT); add(b('foot'), block(0.092 * q, 0.055, 0.155, 3), L, 0.068, 0.085, BOOT); add(b('foot'), block(0.09 * q, 0.05, 0.075, 2.6), L, 0.068, 0.198, boot); add(b('foot'), block(0.102 * q, 0.026, 0.192, 4.5), L, 0.022, 0.062, INK);
  }

  // Head. The face is the point: nothing hides it but bars.
  const hy = 1.96, head = (g: THREE.BufferGeometry, x: number, y: number, z: number, color: number, rot?: V3, glow = tone(color)) => add('head', g, x, hy + y, z, color, rot, glow), jaw = her ? 0.9 : heavy ? 1.1 : 1.03;
  head(limb([[0.19, 0, -0.02, 0.02, 0.02], [0.17, 0, -0.015, 0.08, 0.1], [0.11, 0, -0.005, 0.135, 0.165], [0.03, 0, 0.005, 0.142, 0.17], [-0.05, 0, 0.012, 0.134 * jaw, 0.155], [-0.12, 0, 0.034, 0.112 * jaw, 0.124], [-0.18, 0, 0.055, 0.08 * jaw, 0.09], [-0.205, 0, 0.055, 0.02, 0.03]], 22, 4), 0, 0, 0, skin);
  head(limb([[0.045, 0, 0.158, 0.014, 0.016], [0, 0, 0.178, 0.019, 0.024], [-0.036, 0, 0.19, 0.03, 0.031], [-0.054, 0, 0.176, 0.021, 0.018]], 10, 3), 0, 0, 0, skin);
  for (const s of [1, -1]) {
    // The brow drops to the nose and shades the eye.
    head(block(0.052, 0.02, 0.03, 2.8), 0.056 * s, 0.05, 0.156, skin, [0.1, 0.2 * s, 0.3 * s]); head(block(0.048, 0.0125, 0.014, 3), 0.06 * s, 0.05, 0.184, hair, [0, 0.2 * s, 0.36 * s]);
    head(block(0.047, 0.03, 0.03, 2.3), 0.084 * s, -0.045, 0.13, skin, [0, 0.5 * s, -0.25 * s]); head(block(0.036, 0.019, 0.012, 2.4), 0.058 * s, 0.014, 0.156, INK);
    head(block(0.026, 0.0115, 0.012, 2.2, 0, 10), 0.058 * s, 0.012, 0.164, 0xf2ede2); head(block(0.0095, 0.0115, 0.008, 2.1, 0, 8), 0.055 * s, 0.013, 0.1755, INK);
    head(block(0.0045, 0.036, 0.008, 3), 0.066 * s, -0.082, 0.156, INK, [0.1, 0, 0.5 * s]); head(block(0.004, 0.017, 0.008, 3), 0.012 * s, 0.056, 0.181, INK, [0, 0, 0.15 * s]);
  }
  if (gear.mouth === 'roar') { head(block(0.054, 0.047, 0.03, 2.7), 0, -0.118, 0.145, INK); head(block(0.043, 0.011, 0.014, 4), 0, -0.088, 0.17, TEETH); head(block(0.037, 0.01, 0.014, 4), 0, -0.146, 0.164, TEETH); head(block(0.028, 0.012, 0.014, 2.3), 0, -0.127, 0.166, 0x8a2f2a); }
  else if (gear.mouth === 'teeth') { head(block(0.05, 0.026, 0.02, 3), 0, -0.108, 0.151, INK); head(block(0.043, 0.0165, 0.014, 4), 0, -0.107, 0.163, TEETH); head(block(0.044, 0.0022, 0.005, 4), 0, -0.107, 0.177, INK); for (const x of [-0.024, -0.008, 0.008, 0.024]) head(block(0.0014, 0.015, 0.004, 4), x, -0.107, 0.1765, INK); }
  else { head(block(0.044, 0.006, 0.01, 3), 0, -0.1, 0.16, INK); head(block(0.034, 0.012, 0.014, 2.4), 0, -0.117, 0.156, skin); }

  // Helmet: a dented steel dome, open on the face
  head(block(0.186, 0.142, 0.212, 2.3, 0, 20), 0, 0.112, -0.018, steel); head(block(0.18, 0.17, 0.105, 2.6), 0, -0.01, -0.105, steel); head(block(0.163, 0.013, 0.05, 3.2), 0, 0.083, 0.148, dark);
  for (const s of [1, -1]) { head(block(0.021, 0.105, 0.078, 3.4), 0.163 * s, -0.045, 0.034, steel, [0.1, 0, 0]); head(tube(0.052, 0.03, 14), 0.187 * s, -0.005, -0.03, steel, [0, 0, Math.PI / 2]); head(tube(0.027, 0.036, 10), 0.19 * s, -0.005, -0.03, dark, [0, 0, Math.PI / 2]); head(stud(0.011), 0.105 * s, 0.112, 0.168, trim); }
  if (gear.strap) { head(block(0.055, 0.03, 0.045, 3), 0, -0.192, 0.1, dark); for (const s of [1, -1]) head(block(0.01, 0.06, 0.014, 3), 0.105 * s, -0.155, 0.075, dark, [0.2, 0, -0.75 * s]); }
  if (heavy) {
    head(block(0.034, 0.05, 0.215, 3.4), 0, 0.212, -0.012, steel); head(block(0.055, 0.03, 0.03, 4), 0, 0.118, 0.198, steel);
    for (const [y, r] of [[0.062, 0.19], [-0.062, 0.186], [-0.108, 0.18], [-0.172, 0.155]]) { const t = new THREE.TorusGeometry(r, 0.0105, 4, 9, Math.PI); t.rotateX(Math.PI / 2); head(t, 0, y, 0.045, steel); }
    for (const x of [-0.066, 0.066]) head(tube(0.0095, 0.125, 6), x, -0.115, 0.214, steel, [0.14, 0, 0]);
    head(cone(0.02, 0.07), 0, 0.29, 0, steel); for (const s of [1, -1]) head(cone(0.015, 0.05), 0.09 * s, 0.24, 0, steel, [0, 0, -0.5 * s]);
    if (gear.horns) for (const s of [1, -1]) head(cone(gear.horns * 0.22, gear.horns, 9), (0.17 + gear.horns * 0.25) * s, 0.17 + gear.horns * 0.33, 0.01, steel, [0, 0, -0.72 * s]);
  } else for (const x of [-0.07, 0, 0.07]) head(block(0.005, 0.006, 0.13, 3), x, 0.24 - Math.abs(x) * 0.32, 0.02, dark, [0.08, 0, 0]);
  if (gear.eye) { const x = 0.06 * gear.eye; head(tube(0.043, 0.055, 14), x, 0.014, 0.19, steel, [Math.PI / 2, 0, 0]); head(tube(0.032, 0.012, 14), x, 0.014, 0.219, dark, [Math.PI / 2, 0, 0]); head(block(0.024, 0.024, 0.014, 2.1), x, 0.014, 0.222, kit.rim, undefined, 0.35); head(block(0.05, 0.017, 0.024, 4), x * 2.05, 0.014, 0.15, steel, [0, 0.8 * gear.eye, 0]); }
  if (her) for (let i = 0; i < 6; i++) head(block(0.036 - i * 0.003, 0.034, 0.036 - i * 0.003, 2.2, 0, 8), 0.03 * (i % 2 ? 1 : -1) * 0.3, -0.15 - i * 0.048, -0.165 - i * 0.012, hair);
  return weld(out);
}

/** Half the width of a heavy man's ribs, in metres, and how far a shoulder may draw in. */
const RIBS = 0.348, DRAW = 0.1, drawn = new WeakMap<THREE.BufferGeometry, number>();
/**
 * How far the joint of a raised arm comes in toward the neck, in metres. The skeleton puts everybody's shoulder at the same place: right for a heavy man,
 * a hand too far out for a runner, whose arm would lie on the end of his plate. Read once from the ribs of each body, under the arm. A heavy man gets none: his arm already touches his helmet.
 */
export function drawIn(g: THREE.BufferGeometry, lift: number): number {
  let d = drawn.get(g); if (d !== undefined) return d;
  const p = g.getAttribute('position'), b = g.getAttribute('skinIndex'), w = g.getAttribute('skinWeight'), chest = BONES.indexOf('chest'); let wide = 0;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) - lift; if (y > 1.34 && y < 1.46 && b.getX(i) === chest && w.getX(i) > 0.5) wide = Math.max(wide, p.getX(i)); }
  drawn.set(g, (d = wide ? Math.min(DRAW, Math.max(0, (RIBS - wide) * 1.35)) : 0)); return d;
}
