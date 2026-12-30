import * as THREE from 'three';
import { IMPLANTS } from '../core/squads';
import { BONES, HIP_Y, type Bone, type Kit } from './body';
import { block, part, weld } from './look';

/**
 * What a clinic bolts on a man: real pieces of steel, each with one thin lamp in the neon of his club. Nothing is ever placed on the face.
 * Every body is a different sculpture, so each piece is laid on the surface found under it, not at a fixed depth.
 */
type V3 = [number, number, number];
const CASE = 0x1b1e24, LAMP = 0.26, METAL = -1, PAINT = -0.5, SIDES = [1, -1] as const;
/** The forearm leans outward as it hangs. */
const forearm = (y: number): number => 0.51 + (1.24 - y) * 0.145;

/** How far the body reaches from `from` along `to`, in metres, reading only what hangs on these bones. */
function reach(g: THREE.BufferGeometry, on: Bone[], from: V3, to: V3, wide = 0.065): number {
  const p = g.getAttribute('position'), b = g.getAttribute('skinIndex'), w = g.getAttribute('skinWeight'), ids = on.map((n) => BONES.indexOf(n)); let far = 0;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) - from[0], y = p.getY(i) - from[1], z = p.getZ(i) - from[2], d = x * to[0] + y * to[1] + z * to[2]; if (d <= far) continue;
    if (Math.hypot(x - d * to[0], y - d * to[1], z - d * to[2]) > wide) continue;
    let k = 0; for (let j = 0; j < 4; j++) if (ids.includes(b.getComponent(i, j))) k += w.getComponent(i, j); if (k > 0.5) far = d;
  }
  return far;
}

function forge(name: string, body: THREE.BufferGeometry, kit: Kit, legs: number): THREE.BufferGeometry {
  const out: THREE.BufferGeometry[] = [], lift = HIP_Y * (legs - 1), up = (bone: Bone, y: number) => (/^(leg|shin|foot)/.test(bone) ? y * legs : y + lift);
  const put = (bone: Bone, g: THREE.BufferGeometry, at: V3, color: number, glow: number, rot?: V3) => out.push(part(g, { at, color, glow, rot, bone: BONES.indexOf(bone) }));
  const tube = (r: number, h: number, s = 10) => new THREE.CylinderGeometry(r, r, h, s), ring = (r: number, t: number) => new THREE.TorusGeometry(r, t, 6, 18), flat: V3 = [Math.PI / 2, 0, 0], across: V3 = [0, 0, Math.PI / 2];

  // Everybody: a low fin on the crown of the helmet. From above, the shoulders hide most of the rest.
  { const base = up('head', 1.95), top = (z: number) => base + 0.01 + Math.min(...SIDES.map((s) => reach(body, ['head'], [0.055 * s, base, z], [0, 1, 0], 0.022))), // Beside the crest: some helmets carry spikes along the middle.
      a = top(0.03), b = top(-0.09), y = (a + b) / 2, lean = -Math.atan2(a - b, 0.12);
    put('head', block(0.026, 0.018, 0.092, 4), [0, y + 0.002, -0.03], kit.steel, METAL, [lean, 0, 0]); put('head', block(0.0075, 0.01, 0.07, 4), [0, y + 0.016, -0.03], kit.rim, LAMP, [lean, 0, 0]); }

  if (name === IMPLANTS.Goalkeeper.name) for (const s of SIDES) {
    // Hydraulic Reach Arms: a ram along the outside of the forearm, and a plate on the back of the hand.
    const f = s === 1 ? 'foreL' : 'foreR', h = s === 1 ? 'handL' : 'handR', y = up(f, 1.08), x = forearm(1.08) * s, r = reach(body, [f], [x, y, 0], [s, 0, 0]), lean: V3 = [0, 0, 0.145 * s];
    put(f, block(0.026, 0.115, 0.05, 4), [x + (r + 0.004) * s, y, 0], CASE, PAINT, lean);
    for (const z of [0.024, -0.024]) { put(f, tube(0.017, 0.15), [x + (r + 0.026) * s, y + 0.03, z], kit.steel, METAL, lean); put(f, tube(0.009, 0.1), [x + (r + 0.034) * s, y - 0.085, z], kit.trim, METAL, lean); }
    put(f, block(0.006, 0.075, 0.006, 4), [x + (r + 0.036) * s, y + 0.03, 0], kit.rim, LAMP, lean);
    const hy = up(h, 0.86), hx = 0.562 * s, k = reach(body, [h], [hx, hy, 0], [s, 0, 0]); put(h, block(0.016, 0.042, 0.046, 4), [hx + k * s, hy, 0.005], kit.steel, METAL, lean);
  }
  if (name === IMPLANTS.Tank.name) {
    // Titanium Core: a housing sunk in the belly, and its cooler low on the back.
    const y = up('spine', 1.2), z = reach(body, ['spine', 'hips', 'chest'], [0, y, 0], [0, 0, 1]), back = reach(body, ['spine', 'hips', 'chest'], [0, y, 0], [0, 0, -1]);
    put('spine', tube(0.074, 0.03, 8), [0, y, z + 0.002], CASE, PAINT, flat); put('spine', ring(0.07, 0.014), [0, y, z + 0.016], kit.steel, METAL); put('spine', ring(0.036, 0.0065), [0, y, z + 0.021], kit.rim, LAMP);
    put('spine', block(0.017, 0.017, 0.012, 2.4), [0, y, z + 0.02], kit.steel, METAL);
    for (const s of SIDES) put('spine', block(0.038, 0.016, 0.018, 4), [0.1 * s, y, z - 0.004], kit.steel, METAL, [0, 0.35 * s, 0]);
    put('spine', block(0.085, 0.062, 0.026, 4), [0, y, -back], kit.steel, METAL); for (const d of [0.025, -0.025]) put('spine', block(0.055, 0.006, 0.006, 4), [0, y + d, -back - 0.026], kit.rim, LAMP);
  }
  if (name === IMPLANTS.Enforcer.name) for (const s of SIDES) {
    // Kinetic Pauldrons: a ram plate on the outer edge of each shoulder. The logo on top stays clear.
    const c = s === 1 ? 'clavL' : 'clavR', y = up(c, 1.61), r = reach(body, [c], [0.42 * s, y, 0], [s, 0, 0], 0.05), x = (0.42 + r) * s, lean: V3 = [0, 0, 0.42 * s];
    put(c, block(0.024, 0.06, 0.125, 4), [x, y, 0], kit.steel, METAL, lean); put(c, block(0.008, 0.0075, 0.098, 4), [x + 0.021 * s, y + 0.018, 0], kit.rim, LAMP, lean);
    for (const z of [0.085, -0.085]) put(c, tube(0.021, 0.036, 8), [x + 0.02 * s, y - 0.022, z], CASE, PAINT, [0, 0, Math.PI / 2 + 0.42 * s]);
  }
  if (name === IMPLANTS.Disruptor.name) for (const s of SIDES) {
    // Servo-Knee Slides: a motor on the outside of the knee, a rod up the thigh and a rail down the shin.
    const l = s === 1 ? 'legL' : 'legR', k = s === 1 ? 'shinL' : 'shinR', y = up(k, 0.53), x = 0.17 * s, r = reach(body, [l, k], [x, y, 0], [s, 0, 0], 0.05), o = x + (r + 0.008) * s;
    put(k, tube(0.05, 0.036, 12), [o, y, 0], kit.steel, METAL, across); put(k, ring(0.03, 0.006), [o + 0.02 * s, y, 0], kit.rim, LAMP, [0, Math.PI / 2, 0]); put(k, tube(0.016, 0.05, 8), [o, y, 0], CASE, PAINT, across);
    const hi = up(l, 0.68), a = reach(body, [l], [x, hi, 0], [s, 0, 0], 0.05); put(l, block(0.016, 0.085, 0.022, 4), [x + (a + 0.004) * s, hi - 0.03, 0], CASE, PAINT);
    const lo = up(k, 0.36), b = reach(body, [k], [x, lo, 0], [s, 0, 0], 0.05); put(k, block(0.014, 0.12, 0.024, 4), [x + (b + 0.004) * s, lo, 0], kit.steel, METAL);
  }
  if (name === IMPLANTS.Playmaker.name) {
    // Neural Predictor: a receiver over the right ear, its aerial, and a cable to the nape.
    const y = up('head', 2.03), r = reach(body, ['head'], [0, y, -0.03], [-1, 0, 0]), x = -(r + 0.006);
    put('head', block(0.022, 0.044, 0.06, 4), [x, y, -0.03], kit.steel, METAL); put('head', block(0.006, 0.0075, 0.042, 4), [x - 0.021, y + 0.012, -0.03], kit.rim, LAMP); put('head', tube(0.014, 0.016, 8), [x - 0.02, y - 0.018, -0.03], CASE, PAINT, across);
    put('head', tube(0.005, 0.15, 6), [x - 0.004, y + 0.1, -0.075], kit.steel, METAL, [-0.3, 0, 0]); put('head', block(0.01, 0.01, 0.01, 2), [x - 0.004, y + 0.172, -0.097], kit.rim, LAMP);
  }
  if (name === IMPLANTS.Striker.name) for (const s of SIDES) {
    // Reflex Boosters: two short nozzles behind each calf.
    const k = s === 1 ? 'shinL' : 'shinR', y = up(k, 0.35), x = 0.17 * s, r = reach(body, [k], [x, y, 0], [0, 0, -1], 0.05), z = -r - 0.012;
    put(k, block(0.058, 0.07, 0.024, 4), [x, y, z], kit.steel, METAL);
    for (const d of [0.028, -0.028]) { put(k, new THREE.CylinderGeometry(0.019, 0.027, 0.11, 10), [x + d, y - 0.015, z - 0.026], CASE, PAINT); put(k, new THREE.TorusGeometry(0.024, 0.0055, 6, 12), [x + d, y - 0.068, z - 0.026], kit.rim, LAMP, flat); }
    put(k, block(0.036, 0.006, 0.006, 4), [x, y + 0.052, z - 0.024], kit.rim, LAMP);
  }
  return weld(out);
}

const made = new WeakMap<THREE.BufferGeometry, Map<string, THREE.BufferGeometry>>();
/** Forged once for each body and each kit: two men may stand on the same sculpture. */
export function implantOn(name: string, body: THREE.BufferGeometry, kit: Kit, legs: number): THREE.BufferGeometry {
  let l = made.get(body); if (!l) made.set(body, (l = new Map())); const key = `${name}|${kit.main}|${legs}`; let g = l.get(key); if (!g) l.set(key, (g = forge(name, body, kit, legs))); return g;
}
/** That body is going: what was forged on it goes too. */
export function scrap(body: THREE.BufferGeometry): void { for (const g of made.get(body)?.values() ?? []) g.dispose(); made.delete(body); }
