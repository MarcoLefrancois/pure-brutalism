import * as THREE from 'three';
import type { Role } from '../core/squads';
import { block, limb, part, weld, type Ring } from './look';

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

export interface Kit { main: number; dark: number; trim: number; rim: number }
export interface Look { role: Role; number: number; name?: string; kit: Kit; seed: number }
const STEEL = 0x8d95a0, IRON = 0x474d57, SUIT = 0x23262e, RUBBER = 0x111317, SKIN = [0xc98f69, 0x8a5637, 0xe0ac84, 0x5d3825, 0xa96e48];
const HAIR = [0x1a1512, 0x5a2f18, 0x2a1d16, 0xb8b2a6];
type V3 = [number, number, number];
const B = (b: Bone) => BONES.indexOf(b);

/** Weights along a vertical chain: each joint blends over a short band, as skin does. */
const along = (chain: [Bone, number][], band: number) => (_: number, y: number): [number, number, number] => {
  let i = 0; while (i < chain.length - 1 && y < chain[i + 1][1] - band) i++;
  if (i === chain.length - 1) return [B(chain[i][0]), 0, 0];
  const j = chain[i + 1][1], t = Math.max(0, Math.min(1, (j + band - y) / (2 * band)));
  return [B(chain[i][0]), B(chain[i + 1][0]), t * t * (3 - 2 * t)];
};

export function buildBody({ role, name, kit, seed }: Look): THREE.BufferGeometry {
  const out: THREE.BufferGeometry[] = [], { main, dark, trim } = kit, skin = SKIN[seed % SKIN.length], hair = HAIR[(seed * 3) % HAIR.length], welder = name === 'Mercer', ram = name === 'Ramsden', forged = welder || ram, vest = welder ? 0x3b2f28 : main;
  const heavy = role === 'Tank' || role === 'Enforcer' || role === 'Goalkeeper', light = !forged && (role === 'Striker' || role === 'Playmaker'), m = forged ? 1.17 : role === 'Tank' ? 1.28 : heavy ? 1.16 : light ? 1 : 1.07;
  const add = (bone: Bone, g: THREE.BufferGeometry, x: number, y: number, z: number, color: number, rot?: V3, glow = 0) => out.push(part(g, { at: [x, y, z], color, rot, glow, bone: B(bone) }));
  const flex = (g: THREE.BufferGeometry, color: number, w: (x: number, y: number, z: number) => [number, number, number], at: V3 = [0, 0, 0], rot?: V3) => out.push(part(g, { at, color, rot, skin: w }));
  const cone = (r: number, h: number, s = 6) => new THREE.ConeGeometry(r, h, s), tube = (r: number, h: number, s = 12) => new THREE.CylinderGeometry(r, r, h, s);
  const core = along([['chest', 9], ['spine', 1.33], ['hips', 1.14]], 0.07);
  // Trunk: one skin from the pelvis to the collar.
  const trunk: Ring[] = [[1.74, 0, -0.01, 0.12, 0.11], [1.66, 0, -0.01, 0.27, 0.155], [1.56, 0, 0, 0.37, 0.205], [1.44, 0, 0.005, 0.355, 0.225], [1.3, 0, 0, 0.285 * (heavy ? 1.1 : 1), 0.195 * (heavy ? 1.12 : 1)], [1.16, 0, 0, 0.255 * (heavy ? 1.14 : 1), 0.18 * (heavy ? 1.18 : 1)], [1.03, 0, -0.005, 0.285, 0.2], [0.93, 0, -0.01, 0.27, 0.195], [0.85, 0, 0, 0.16, 0.13]];
  flex(limb(trunk, 22, 4), SUIT, core);
  for (const s of [1, -1]) for (const [y, w] of [[1.29, 0.075], [1.215, 0.072], [1.145, 0.064]]) flex(block(w, 0.034, 0.03, 2.6), IRON, core, [0.078 * s, y, 0.172 * (heavy ? 1.14 : 1)]);
  for (const s of [1, -1]) flex(block(0.045, 0.12, 0.085, 2.4), IRON, core, [0.225 * s * (heavy ? 1.12 : 1), 1.21, 0.06], [0, 0, -0.14 * s]);
  // Belt, hip plates
  add('hips', block(0.3, 0.05, 0.215, 5), 0, 1.075, 0, RUBBER); add('hips', block(0.085, 0.058, 0.03, 5), 0, 1.075, 0.22, welder ? 0xffae00 : STEEL);
  add('hips', block(0.095, 0.15, 0.026, 4, 0.28), 0, 0.93, 0.205, main); add('hips', block(0.12, 0.13, 0.026, 4, 0.2), 0, 0.95, -0.205, main);
  // Cuirass: chest and back shells over the trunk, with a rolled edge
  add('chest', block(0.4, 0.21, 0.245, 3, 0.13), 0, 1.51, 0, vest); add('chest', block(0.3, 0.026, 0.212, 3.4), 0, 1.325, 0, dark);
  for (const s of [1, -1]) { add('chest', block(0.165, 0.115, 0.07, 3), 0.175 * s, 1.55, 0.205, heavy ? STEEL : vest, [0, 0.18 * s, 0.1 * s]); add('chest', block(0.13, 0.15, 0.06, 3), 0.17 * s, 1.55, -0.215, heavy ? IRON : main, [0, -0.15 * s, 0.12 * s]); }
  add('chest', block(0.15, 0.055, 0.15, 3), 0, 1.7, -0.02, dark);
  // Neck and trapezius
  flex(limb([[1.86, 0, 0, 0.085, 0.085], [1.77, 0, -0.01, 0.092 * m, 0.095], [1.69, 0, -0.02, 0.15 * m, 0.11]], 14, 3), light ? skin : SUIT, along([['head', 9], ['neck', 1.83], ['chest', 1.72]], 0.04));
  for (const [z, turn, w, h, y] of [[-0.283, Math.PI, 0.44, 0.34, 1.5], [0.288, 0, 0.28, 0.23, 1.49]] as const) { const g = new THREE.PlaneGeometry(w, h); g.rotateY(turn); out.push(part(g, { at: [0, y, z], color: 0xffffff, uv: [0.1, 0.1, 0.9, 0.9], bone: B('chest') })); }
  if (role === 'Tank') { flex(block(0.29, 0.12, 0.05, 4), STEEL, core, [0, 1.22, 0.215]); for (const s of [1, -1]) { add('chest', tube(0.055, 0.36), 0.2 * s, 1.7, -0.3, IRON); add('chest', tube(0.066, 0.05), 0.2 * s, 1.87, -0.3, STEEL); } }
  if (role === 'Disruptor') for (const s of [1, -1]) add('chest', block(0.018, 0.15, 0.02, 4), 0.27 * s, 1.5, 0.252, kit.rim, [0, 0, 0.35 * s], 0.5);

  if (forged) {
    // A plated harness over the kit: collar, breastplate, armoured waist.
    add('chest', block(0.2, 0.085, 0.175, 3.2), 0, 1.72, -0.02, IRON); add('chest', block(0.27, 0.05, 0.05, 4), 0, 1.36, 0.215, IRON);
    flex(block(0.235, 0.1, 0.045, 4), IRON, core, [0, 1.235, 0.185]); for (const x of [-0.13, 0, 0.13]) flex(block(0.022, 0.085, 0.02, 4), STEEL, core, [x, 1.235, 0.228]);
    if (welder) for (const x of [-0.12, 0.12]) { add('chest', tube(0.075, 0.42), x, 1.5, -0.33, IRON); add('chest', tube(0.081, 0.04), x, 1.62, -0.33, 0xffae00); }
  }
  const pad = forged ? 1.2 : role === 'Tank' ? 1.38 : role === 'Enforcer' ? 1.22 : role === 'Goalkeeper' ? 1.05 : light ? 0.92 : 1.05;
  for (const [s, k] of [[1, 'L'], [-1, 'R']] as const) {
    const b = (n: string) => `${n}${k}` as Bone, bare = role === 'Enforcer' || (!forged && role === 'Striker' && s === 1), flesh = bare ? skin : SUIT, big = forged && s === 1 ? 1.18 : 1;
    const arm = along([[b('arm'), 9], [b('fore'), 1.24], [b('hand'), 0.93]], 0.06), leg = along([[b('leg'), 9], [b('shin'), 0.52], [b('foot'), 0.11]], 0.07);
    // Arm: deltoid, biceps, elbow, forearm, wrist
    const a = m * (bare ? 1.06 : 1), X = (y: number) => (0.41 + (1.6 - y) * 0.235) * s;
    flex(limb([[1.7, X(1.68), 0, 0.05, 0.05], [1.65, X(1.65), 0, 0.105 * a, 0.115 * a], [1.55, X(1.55), 0, 0.122 * a, 0.13 * a], [1.42, X(1.42), 0.012, 0.1 * a, 0.122 * a], [1.31, X(1.31), 0.004, 0.078 * a, 0.09 * a], [1.24, X(1.24), -0.006, 0.075 * a, 0.08 * a], [1.15, X(1.15), 0, 0.096 * a, 0.098 * a], [1.05, X(1.05), 0, 0.08 * a, 0.082 * a], [0.95, X(0.95), 0, 0.052 * a, 0.058 * a], [0.9, X(0.92), 0, 0.045, 0.05]], 14, 4), flesh, arm);
    // Shoulder armour rides between collarbone and arm.
    const ride = (): [number, number, number] => [B(b('clav')), B(b('arm')), 0.5];
    flex(block(0.185 * pad * big, 0.13 * pad * big, 0.195 * pad * big, 2.8), main, ride, [0.47 * s, 1.665, 0], [0, 0, -0.32 * s]); flex(block(0.189 * pad, 0.018, 0.199 * pad, 3.2), trim, ride, [0.5 * s, 1.6, 0], [0, 0, -0.32 * s]);
    if (!light) flex(block(0.15 * pad, 0.05, 0.17 * pad, 3), heavy ? STEEL : main, ride, [0.455 * s, 1.665 + 0.12 * pad, 0], [0, 0, -0.32 * s]);
    if (role === 'Enforcer') for (const z of [-0.12, 0, 0.12]) flex(cone(0.045, 0.19), STEEL, ride, [0.54 * s, 1.86 - Math.abs(z) * 0.4, z], [z * 2, 0, -0.45 * s]);
    if (big > 1) { flex(block(0.2 * pad, 0.1, 0.215 * pad, 3), STEEL, ride, [0.5 * s, 1.74, 0], [0, 0, -0.32 * s]); flex(block(0.035, 0.11, 0.17, 3.4), main, ride, [0.36 * s, 1.88, 0], [0, 0, 0.12 * s]); for (const z of [-0.14, 0, 0.14]) flex(block(0.022, 0.022, 0.022, 2.2, 0, 8), trim, ride, [0.66 * s, 1.77, z]); }
    if (ram) for (const z of [-0.1, 0.1]) flex(block(0.12, 0.05, 0.05, 3), STEEL, ride, [0.56 * s, 1.79, z], [0, 0, -0.5 * s]);
    // Gauntlet, elbow cap
    add(b('fore'), block(0.105 * m, 0.125, 0.108 * m, 3, 0.16), X(1.06), 1.07, 0, light ? dark : STEEL); add(b('fore'), block(0.112 * m, 0.018, 0.115 * m, 4), X(1.17), 1.17, 0, trim); add(b('fore'), block(0.095 * m, 0.016, 0.098 * m, 4), X(0.97), 0.97, 0, trim);
    flex(block(0.06, 0.062, 0.05, 2.6), heavy ? IRON : dark, arm, [X(1.25), 1.25, -0.078 * a]);
    if (role === 'Disruptor') add(b('fore'), cone(0.045, 0.32, 4), X(1.12) + 0.05 * s, 1.18, -0.12, STEEL, [-2.5, 0, 0]);
    // Hand: palm, four fingers curled at the knuckle, thumb
    const g = role === 'Goalkeeper' ? 1.75 : heavy ? 1.22 : 1.06, tone = role === 'Goalkeeper' ? trim : RUBBER, hx = 0.562 * s, hy = 0.93 - 0.075 * g;
    add(b('hand'), block(0.036 * g, 0.06 * g, 0.056 * g, 3), hx, hy, 0.006, tone);
    for (let f = 0; f < 4; f++) { const z = (-0.042 + f * 0.028) * g + 0.006; add(b('hand'), block(0.015 * g, 0.034 * g, 0.014 * g, 2.6, 0, 8), hx - 0.004 * s, hy - 0.078 * g, z, tone, [0, 0, -0.3 * s]); add(b('hand'), block(0.014 * g, 0.026 * g, 0.013 * g, 2.6, 0, 8), hx - 0.027 * s * g, hy - 0.112 * g, z, tone, [0, 0, -1 * s]); }
    add(b('hand'), block(0.016 * g, 0.042 * g, 0.017 * g, 2.6, 0, 8), hx - 0.02 * s * g, hy - 0.012 * g, 0.066 * g, tone, [-0.55, 0, -0.3 * s]);
    if (role === 'Goalkeeper') add(b('hand'), block(0.018, 0.055, 0.075, 3), hx + 0.055 * s, hy, 0.006, main);
    // Leg: quad, knee, calf set back, ankle
    const L = HIP_X * s, q = m;
    flex(limb([[1.0, L * 0.95, 0, 0.1, 0.1], [0.93, L, 0, 0.142 * q, 0.165 * q], [0.8, L * 1.04, 0.012, 0.142 * q, 0.165 * q], [0.66, L * 1.02, 0.012, 0.112 * q, 0.128 * q], [0.56, L, 0.006, 0.086 * q, 0.096 * q], [0.5, L, 0, 0.083 * q, 0.09 * q], [0.4, L * 1.03, -0.024, 0.1 * q, 0.112 * q], [0.28, L * 1.01, -0.012, 0.078 * q, 0.086 * q], [0.16, L, 0, 0.055 * q, 0.062 * q], [0.09, L, 0, 0.055, 0.06]], 16, 4), SUIT, leg);
    add(b('leg'), block(0.036, 0.15, 0.115 * q, 3.6), L + 0.125 * s * q, 0.8, 0.006, main); add(b('leg'), block(0.09 * q, 0.12, 0.03, 3), L + 0.01 * s, 0.77, 0.155 * q, heavy ? STEEL : main);
    flex(block(0.076 * q, 0.072, 0.052, 2.6), trim, leg, [L, 0.535, 0.082 * q]);
    add(b('shin'), block(0.088 * q, 0.145, 0.06, 3, 0.18), L, 0.33, 0.06 * q, main); add(b('shin'), block(0.026, 0.13, 0.022, 4), L, 0.335, 0.118 * q, STEEL); add(b('shin'), block(0.105 * q, 0.022, 0.112 * q, 4), L, 0.19, -0.002, dark);
    // Boot: heel, instep, a toe that can press into the ground
    add(b('foot'), block(0.082 * q, 0.085, 0.092, 3), L, 0.1, -0.03, IRON); add(b('foot'), block(0.09 * q, 0.055, 0.155, 3), L, 0.066, 0.085, IRON); add(b('foot'), block(0.082 * q, 0.04, 0.055, 2.8), L, 0.066, 0.21, heavy ? STEEL : dark); add(b('foot'), block(0.1 * q, 0.026, 0.19, 4.5), L, 0.022, 0.062, RUBBER);
    add(b('foot'), block(0.06 * q, 0.018, 0.028, 4), L, 0.122, 0.085, dark);
  }

  // Head: face first, then whatever the role hides it behind
  const hy = 1.96, head = (g: THREE.BufferGeometry, x: number, y: number, z: number, color: number, rot?: V3, glow = 0) => add('head', forged ? g.scale(0.93, 0.93, 0.93) : g, forged ? x * 0.93 : x, hy + (forged ? y * 0.93 : y), forged ? z * 0.93 : z, color, rot, glow);
  head(limb([[0.19, 0, -0.02, 0.02, 0.02], [0.17, 0, -0.015, 0.08, 0.1], [0.11, 0, -0.005, 0.135, 0.165], [0.03, 0, 0.005, 0.144, 0.172], [-0.05, 0, 0.012, 0.134, 0.155], [-0.12, 0, 0.034, 0.108, 0.122], [-0.18, 0, 0.055, 0.074, 0.088], [-0.205, 0, 0.055, 0.02, 0.03]], 22, 4), 0, 0, 0, skin);
  head(limb([[0.045, 0, 0.158, 0.012, 0.016], [0, 0, 0.176, 0.017, 0.024], [-0.04, 0, 0.187, 0.029, 0.031], [-0.058, 0, 0.176, 0.02, 0.018]], 10, 3), 0, 0, 0, skin); head(block(0.112, 0.022, 0.03, 2.8), 0, 0.055, 0.152, skin);
  for (const s of [1, -1]) {
    head(block(0.045, 0.034, 0.03, 2.3), 0.082 * s, -0.045, 0.13, skin, [0, 0.5 * s, 0]);
    head(block(0.028, 0.013, 0.012, 2.2, 0, 10), 0.056 * s, 0.018, 0.163, 0xf2ede2); head(block(0.011, 0.013, 0.008, 2.1, 0, 8), 0.054 * s, 0.018, 0.174, 0x0c0c0c);
    head(block(0.044, 0.012, 0.016, 3), 0.062 * s, 0.054, 0.172, hair, [0, 0, 0.22 * s]); head(block(0.016, 0.042, 0.03, 2.4), 0.146 * s, 0, 0, skin);
  }
  if (!forged) { head(block(0.04, 0.007, 0.01, 3), 0, -0.1, 0.155, 0x4a211a); head(block(0.03, 0.011, 0.012, 2.4), 0, -0.116, 0.153, skin); }
  const shell = (c: number, n = 2.4) => { head(block(0.176, 0.125, 0.2, n), 0, 0.11, -0.015, c); head(block(0.17, 0.165, 0.1, n), 0, -0.01, -0.1, c); };
  if (welder) {
    // Welder: the mask is down and will not come up before the whistle.
    shell(dark, 2.8); head(block(0.176, 0.2, 0.075, 3.6, 0.22), 0, -0.02, 0.15, IRON); head(block(0.13, 0.055, 0.03, 4), 0, 0.045, 0.222, RUBBER); head(block(0.11, 0.021, 0.02, 4), 0, 0.045, 0.25, kit.rim, undefined, 1);
    head(block(0.184, 0.024, 0.09, 4), 0, 0.15, 0.13, main); head(block(0.022, 0.09, 0.03, 4), 0, -0.12, 0.215, STEEL); for (const s of [1, -1]) { head(block(0.03, 0.055, 0.055, 2.3), 0.185 * s, 0.07, 0.03, STEEL); for (const y of [-0.075, -0.115]) head(block(0.034, 0.01, 0.02, 4), 0.075 * s, y, 0.216, RUBBER, [0, 0, 0.2 * s]); }
  } else if (ram) {
    // Ram: a striker built to go through things. Closed helmet, heavy brow, one steel ridge.
    head(block(0.18, 0.21, 0.2, 3.2), 0, 0.01, 0, main); head(block(0.125, 0.12, 0.04, 3.4, 0.2), 0, -0.05, 0.18, RUBBER); for (const s of [1, -1]) { head(block(0.034, 0.012, 0.014, 3), 0.056 * s, 0.022, 0.216, kit.rim, [0, 0, 0.3 * s], 1); head(block(0.05, 0.12, 0.05, 3.4, 0.25), 0.115 * s, -0.09, 0.18, STEEL, [0, 0.35 * s, 0.14 * s]); }
    for (const s of [1, -1]) head(block(0.105, 0.034, 0.05, 3.6), 0.082 * s, 0.082, 0.19, STEEL, [0.15, 0.22 * s, 0.24 * s]); head(block(0.032, 0.05, 0.225, 3.4), 0, 0.215, 0.01, STEEL); head(block(0.032, 0.08, 0.04, 3.4), 0, 0.14, 0.2, STEEL, [-0.35, 0, 0]);
  } else if (role === 'Goalkeeper') {
    shell(main, 3); head(block(0.155, 0.03, 0.05, 4), 0, 0.1, 0.175, trim);
    for (const x of [-0.115, -0.058, 0, 0.058, 0.115]) head(tube(0.0095, 0.25, 6), x, -0.05, 0.212 - Math.abs(x) * 0.4, STEEL); for (const y of [-0.02, -0.12]) head(block(0.142, 0.01, 0.028, 4), 0, y, 0.195, STEEL);
  } else if (role === 'Tank') {
    head(block(0.192, 0.225, 0.208, 4.4), 0, 0, 0.005, IRON); head(block(0.162, 0.026, 0.02, 5), 0, 0.03, 0.205, 0xffae00, undefined, 0.9); head(block(0.046, 0.115, 0.03, 4), 0, -0.12, 0.207, STEEL); head(block(0.202, 0.026, 0.218, 5), 0, 0.12, 0.005, main);
    for (const s of [1, -1]) for (const y of [-0.13, 0.17]) head(block(0.014, 0.014, 0.012, 2.2, 0, 8), 0.13 * s, y, 0.2, STEEL); if (name === 'Morozov') for (const s of [1, -1]) head(cone(0.052, 0.3, 8), 0.2 * s, 0.24, 0, STEEL, [0, 0, -0.45 * s]);
  } else if (role === 'Enforcer') {
    shell(dark); for (let i = 0; i < 6; i++) head(cone(0.036, 0.17 - Math.abs(i - 2) * 0.018, 5), 0, 0.265 - (i - 1.6) ** 2 * 0.013, 0.12 - i * 0.062, trim, [-0.22 * (i - 1.8), 0, 0]);
    head(block(0.118, 0.066, 0.06, 3.4), 0, -0.13, 0.135, STEEL); for (const x of [-0.055, 0, 0.055]) head(block(0.011, 0.042, 0.012, 4), x, -0.125, 0.196, RUBBER);
  } else if (role === 'Disruptor') {
    shell(main, 2.9); head(block(0.158, 0.056, 0.06, 3.6, 0.1), 0, 0.015, 0.155, kit.rim, [0.12, 0, 0], 0.5); head(block(0.12, 0.076, 0.07, 3.4, 0.2), 0, -0.125, 0.12, dark); for (const s of [1, -1]) head(block(0.018, 0.046, 0.15, 4), 0.18 * s, 0.09, -0.08, STEEL, [0.35, 0, 0]);
  } else if (role === 'Playmaker') {
    head(block(0.156, 0.11, 0.178, 2.3), 0, 0.115, -0.03, hair); if (seed % 2) head(block(0.085, 0.085, 0.085, 2.2), 0, 0.2, -0.165, hair);
    head(block(0.16, 0.028, 0.172, 3.2), 0, 0.022, 0.012, kit.rim, undefined, 0.4); for (const s of [1, -1]) head(block(0.032, 0.06, 0.06, 2.6), 0.166 * s, 0, -0.01, IRON); head(block(0.007, 0.12, 0.007, 3), 0.18, 0.17, -0.03, STEEL);
  } else {
    shell(main); head(block(0.02, 0.085, 0.19, 2.8, 0.2), 0, 0.225, -0.09, trim, [-0.25, 0, 0]); for (const s of [1, -1]) head(block(0.017, 0.095, 0.05, 3.4), 0.146 * s, -0.085, 0.06, main, [0.3, 0, 0]); head(block(0.142, 0.02, 0.04, 4), 0, 0.078, 0.168, dark);
  }
  return weld(out);
}
