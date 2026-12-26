import type { Bone } from './body';

/**
 * A heavy tackle told as a wrestling move. `moves.ts` says which ones; /wrestling.html shows them one at a time. For the eye alone. The rules throw a man straight back from the
 * one who hits him, for about half a second, and every move below is written to fit in that flight: nothing here changes where anybody goes.
 */
export type Move = 'spear' | 'clothesline' | 'crush';
export type Turn = [x: number, z: number, y?: number];
export interface Shape {
  turns: Partial<Record<Bone, Turn>>;
  /** Height of the hips on the first skeleton, where a man stands at 0.98. */ y: number;
  /** The turn of the hips is imposed instead of sprung: a man who goes right round must not lag behind himself. */ spin?: number;
  stiff: number; damp: number; /** He is on the floor. */ down: boolean;
}
/** Seconds from the blow to the floor. For the Wall Crush, from the wall to the floor. */
export const FLIGHT: Record<Move, number> = { spear: 0.4, clothesline: 0.46, crush: 0.5 };
/** Seconds he stays flat against the wall before he peels off. */
export const STUCK = 0.17;
const STAND = 0.98, BACK = 0.21, FACE = 0.24, ROUND = -1.5 * Math.PI;
const smooth = (a: number, b: number, v: number) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); }, mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** The body gives once under its own weight. */
const bounce = (t: number, high: number) => high * Math.abs(Math.sin(t * 12)) * Math.exp(-t * 7);

/** How much of the way from the wall to where the rules have put him he has covered: they send him back at once, the eye wants him to stay there a moment. */
export const peeled = (walled: number) => (walled < 0 ? 1 : smooth(STUCK, FLIGHT.crush, walled));

/** The man who takes it, `t` seconds after the blow. `walled`: seconds since he met the wall, below zero before that. */
export function taken(move: Move, t: number, walled = -1): Shape { return move === 'spear' ? folded(t) : move === 'clothesline' ? flipped(t) : crushed(t, walled); }

/** Folded in two round the shoulder that hit him, then on his back with the legs coming over. */
function folded(t: number): Shape {
  const u = Math.min(1, t / FLIGHT.spear), s = t - FLIGHT.spear, open = smooth(0.35, 1, u);
  if (s < 0) return { y: mix(STAND + 0.06, BACK, u * u) + 0.12 * u * (1 - u), spin: undefined, stiff: 40, damp: 0.8, down: false, turns: {
    hips: [mix(-0.35, -1.3, smooth(0.1, 1, u)), 0], spine: [mix(0.85, 0.35, open), 0], chest: [mix(0.6, 0.25, open), 0], neck: [0.3, 0], head: [0.45, 0],
    armL: [-1.55, 0.3], armR: [-1.55, -0.3], foreL: [-0.25, 0], foreR: [-0.25, 0], legL: [-1.45, 0.14], legR: [-1.3, -0.14], shinL: [0.35, 0], shinR: [0.5, 0], footL: [0.5, 0], footR: [0.5, 0] } };
  // The back is down and the legs still have somewhere to go.
  const over = Math.exp(-(((s - 0.12) / 0.13) ** 2)), flat = smooth(0.1, 0.5, s);
  return { y: BACK + 0.12 * over + bounce(s, 0.05), stiff: 26, damp: 0.75, down: true, turns: {
    hips: [-1.45 - 0.45 * over, 0.08], spine: [0.3 * over, 0], chest: [0.25 * over - 0.06, 0], neck: [0.15, 0], head: [mix(0.6, 0.1, flat), 0, 0.3 * flat],
    armL: [-0.3 - 0.6 * (1 - flat), 1.15], armR: [-0.2 - 0.6 * (1 - flat), -1.25], foreL: [-0.4, 0], foreR: [-0.5, 0], legL: [mix(-1.5, -0.1, flat), 0.22], legR: [mix(-1.35, -0.45, flat), -0.2], shinL: [0.25, 0], shinR: [mix(0.4, 0.8, flat), 0], footL: [0.4, 0], footR: [0.4, 0] } };
}

/** The head stops, the feet do not: three quarters of a turn backward, and down on the chest. */
function flipped(t: number): Shape {
  const u = Math.min(1, t / FLIGHT.clothesline), s = t - FLIGHT.clothesline;
  if (s < 0) { const tuck = Math.sin(Math.PI * u); return { y: mix(STAND, FACE, u) + 3.5 * u * (1 - u), spin: ROUND * mix(u, smooth(0, 1, u), 0.35), stiff: 38, damp: 0.8, down: false, turns: {
    spine: [0.22 * tuck, 0], chest: [0.18 * tuck, 0], neck: [mix(-0.35, 0.1, smooth(0, 0.3, u)), 0], head: [mix(-0.6, 0.15, smooth(0, 0.35, u)), 0],
    armL: [mix(-1.3, -0.5, u), 0.5 + 0.7 * tuck], armR: [mix(-1.1, -0.7, u), -0.5 - 0.8 * tuck], foreL: [-0.45, 0], foreR: [-0.6, 0],
    legL: [mix(-1.1, 0, smooth(0.35, 1, u)), 0.16], legR: [mix(-0.75, 0.1, smooth(0.35, 1, u)), -0.16], shinL: [0.35 + 0.5 * tuck, 0], shinR: [0.6 + 0.4 * tuck, 0], footL: [0.6, 0], footR: [0.6, 0] } }; }
  return prone(s);
}
/** On the chest, arms thrown out, one cheek on the concrete. The heels come up once. */
function prone(s: number): Shape {
  const jolt = Math.exp(-s * 6), kick = Math.sin(Math.min(1, s / 0.3) * Math.PI);
  return { y: FACE + bounce(s, 0.09), stiff: 24, damp: 0.7, down: true, turns: {
    hips: [1.55, 0.05], spine: [-0.12 * jolt, 0], chest: [-0.05 - 0.2 * jolt, 0], neck: [-0.1, 0], head: [-0.15 - 0.3 * jolt, 0, 0.7 * (1 - jolt)],
    armL: [-0.5, 1.35], armR: [-0.35, -1.2], foreL: [-0.7, 0.2], foreR: [-0.5, -0.2], legL: [0.05, 0.2], legR: [-0.08, -0.24], shinL: [0.1 + 0.9 * kick, 0], shinR: [0.15 + 0.7 * kick, 0], footL: [0.7, 0], footR: [0.7, 0] } };
}

/** Carried off his feet into the wall, flat against it for a moment, then face down in front of it. */
function crushed(t: number, walled: number): Shape {
  if (walled < 0) { const e = smooth(0, 0.12, t); return { y: STAND + 0.16 * e, stiff: 34, damp: 0.8, down: false, turns: {
    hips: [-0.3 * e, 0], spine: [0.35, 0], chest: [0.3, 0], neck: [0.2, 0], head: [0.4, 0], armL: [-1.3, 0.35], armR: [-1.3, -0.35], foreL: [-0.3, 0], foreR: [-0.3, 0], legL: [-0.75, 0.14], legR: [-0.5, -0.14], shinL: [0.4, 0], shinR: [0.6, 0], footL: [0.5, 0], footR: [0.5, 0] } }; }
  if (walled < STUCK) { const back = Math.exp(-walled * 14); return { y: STAND + 0.16 - 0.25 * walled, stiff: 60, damp: 0.7, down: false, turns: {
    hips: [-0.04, 0], spine: [-0.1, 0], chest: [-0.12, 0], neck: [-0.2, 0], head: [-0.35 * back + 0.1, 0, 0.35], armL: [0.15, 1.65], armR: [0.15, -1.5], foreL: [-0.35, 0.3], foreR: [-0.3, -0.5], legL: [0.08, 0.3], legR: [0.02, -0.34], shinL: [0.15, 0], shinR: [0.35, 0], footL: [0.65, 0], footR: [0.65, 0] } }; }
  const s = walled - FLIGHT.crush, u = (walled - STUCK) / (FLIGHT.crush - STUCK);
  // No hand comes up to break the fall: he is out before he starts to tip.
  if (s < 0) return { y: mix(STAND + 0.12, FACE, u * u), spin: mix(-0.04, 1.55, u ** 1.6), stiff: 26, damp: 0.75, down: false, turns: {
    spine: [0.25 * (1 - u), 0], chest: [0.2 * (1 - u), 0], neck: [0.35 * (1 - u), 0], head: [mix(0.5, -0.2, u), 0], armL: [mix(0, 0.35, u), mix(1, 0.4, u)], armR: [mix(0, 0.2, u), mix(-0.9, -0.5, u)], foreL: [-0.25, 0], foreR: [-0.3, 0],
    legL: [0, 0.16], legR: [-0.1, -0.18], shinL: [mix(0.7, 0.15, u), 0], shinR: [mix(0.9, 0.2, u), 0], footL: [0.6, 0], footR: [0.6, 0] } };
  return prone(s);
}

/** What the one who gives it does, over the lunge of a tackle. Boots as `[x, z, x, z]`, how far he sinks, and whether he has struck yet. */
export function given(move: 'spear' | 'clothesline', struck: number): { turns: Partial<Record<Bone, Turn>>; drop: number; feet: [number, number, number, number] } {
  if (move === 'spear') { const wrap = smooth(-0.08, 0.05, struck); return { drop: 0.42, feet: [0.2, 0.62, -0.2, -0.72], turns: {
    hips: [0.95, 0], spine: [0.2, 0], chest: [0.12, 0, -0.12], neck: [-0.45, 0], head: [-0.6, 0, 0.3], clavL: [0, 0, -0.2], clavR: [0, 0, 0.2],
    armL: [-1.75, mix(0.75, 0.25, wrap)], armR: [-1.75, mix(-0.75, -0.25, wrap)], foreL: [-0.35, mix(0, -0.9, wrap)], foreR: [-0.35, mix(0, 0.9, wrap)] } }; }
  // The right arm is a bar at the height of a throat. It is the trunk that swings it.
  const through = smooth(-0.05, 0.14, struck);
  return { drop: 0.12, feet: [0.24, 0.46, -0.22, -0.52], turns: {
    hips: [0.16, 0, mix(-0.3, 0.25, through)], spine: [0.06, 0, mix(-0.2, 0.2, through)], chest: [0.05, 0, mix(-0.35, 0.45, through)], neck: [0, 0, mix(0.3, -0.3, through)], head: [-0.05, 0, mix(0.4, -0.4, through)],
    armL: [0.7, 0.4], foreL: [-1.2, 0], armR: [mix(-0.25, -0.75, through), -1.5], foreR: [-0.12, 0], handR: [0.1, 0], clavR: [0, -0.08, 0] } };
}
