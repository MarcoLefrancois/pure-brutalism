import type { Bone } from './body';

/** The three ways the ball leaves a hand. The shot goes over the shoulder, as in handball; the pass from below, as a softball pitch; the lob over the head, arm long, as a grenade. */
export type Throw = 'shot' | 'pass' | 'lob';
/** Only the trunk and the arms: the legs keep their stride. */
export const THROW = {
  /** Seconds the ball stays in the hand once it has left in the rules: the whip of the arm has to be seen. */ hold: 0.05,
  /** Seconds the whole gesture lasts. */ time: 0.42,
  /** How fast the ball comes back to its true place after that, across the floor. */ catch: 24,
  /** The same in height. A shot comes down from the hand, it does not drop. A lob climbs at 9 m/s or more: any faster than this and it would dip first. */ sink: { shot: 9, pass: 14, lob: 4 },
  /** Centre of the ball, from the wrist. From below, the palm looks ahead. */ palm: { x: 0, y: -0.17, z: { shot: -0.13, pass: 0.13, lob: -0.13 } },
  /** How low he goes: drawn back, as it leaves, after. */ drop: { shot: [0.05, -0.07, 0.05], pass: [0.1, 0.15, 0.04], lob: [0.09, -0.07, 0.05] },
};
type Turn = readonly [x: number, z: number, y: number];
type Gesture = Record<'hips' | 'spine' | 'chest' | 'neck' | 'head' | 'arm' | 'fore' | 'hand' | 'off' | 'offFore', Turn>;

/** Drawn back, the ball leaves, the arm goes on. Written for the left arm; the right one is its mirror. */
const GESTURES: Record<Throw, readonly [back: Gesture, leaves: Gesture, through: Gesture]> = {
  shot: [
    // Elbow out at shoulder height, ball behind the ear, the other arm at the target.
    { hips: [-0.02, 0.04, 0.22], spine: [-0.08, 0.05, 0.2], chest: [-0.14, 0.06, 0.42], neck: [0.04, 0, -0.3], head: [0.06, 0, -0.5], arm: [-1.75, 1.8, -0.25], fore: [-1.3, 0, 0], hand: [0.35, 0, 0], off: [-1.4, -0.25, 0], offFore: [-0.35, 0, 0] },
    // Arm long, high, ahead of the helmet. The trunk leans away from it, or the shoulder would come down.
    { hips: [0.06, 0.06, -0.1], spine: [0.06, 0.1, -0.1], chest: [0.08, 0.14, -0.2], neck: [-0.06, -0.1, 0.12], head: [-0.12, -0.12, 0.2], arm: [-2.75, 0.3, 0], fore: [-0.2, 0, 0], hand: [0.15, 0, 0], off: [-0.5, -0.35, 0], offFore: [-1.4, 0, 0] },
    // Down across the body, the shoulder with it.
    { hips: [0.24, 0.04, -0.24], spine: [0.2, 0.05, -0.2], chest: [0.26, 0.06, -0.42], neck: [-0.2, 0, 0.26], head: [-0.26, 0, 0.44], arm: [-0.75, -0.4, 0], fore: [-0.45, 0, 0], hand: [-0.45, 0, 0], off: [0.55, -0.35, 0], offFore: [-1.5, 0, 0] },
  ],
  pass: [
    // Arm straight, swung back past the hip, the other one ahead.
    { hips: [0.2, 0, 0.14], spine: [0.14, 0, 0.14], chest: [0.16, 0, 0.34], neck: [-0.14, 0, -0.2], head: [-0.24, 0, -0.42], arm: [0.95, 0.2, 0], fore: [-0.12, 0, 0], hand: [0.1, 0, 0], off: [-1.25, -0.15, 0], offFore: [-0.5, 0, 0] },
    // It leaves beside the knee, the shoulder dipped toward it.
    { hips: [0.2, -0.05, -0.04], spine: [0.14, -0.07, -0.05], chest: [0.14, -0.1, -0.12], neck: [-0.14, 0.06, 0.06], head: [-0.24, 0.1, 0.12], arm: [-0.95, 0.12, 0], fore: [-0.12, 0, 0], hand: [-0.1, 0, 0], off: [0.1, -0.4, 0], offFore: [-0.8, 0, 0] },
    // And the hand goes on up, in front of the face.
    { hips: [0.06, 0, -0.12], spine: [0.04, 0, -0.1], chest: [0.02, 0.04, -0.26], neck: [-0.04, 0, 0.14], head: [-0.06, 0, 0.3], arm: [-2.0, 0, 0], fore: [-0.6, 0, 0], hand: [-0.3, 0, 0], off: [0.45, -0.35, 0], offFore: [-0.7, 0, 0] },
  ],
  lob: [
    // Leaning back, arm long behind him, the other one up at the sky. Past -3.14 it is behind the head: written so, it gets there over the top.
    { hips: [-0.1, 0.05, 0.26], spine: [-0.16, 0.06, 0.2], chest: [-0.2, 0.08, 0.4], neck: [0, 0, -0.28], head: [-0.02, 0, -0.5], arm: [-3.75, 0.5, 0], fore: [-0.45, 0, 0], hand: [0.2, 0, 0], off: [-2.2, -0.1, 0], offFore: [-0.12, 0, 0] },
    // Straight up over the head.
    { hips: [0, 0.07, -0.04], spine: [0, 0.1, -0.05], chest: [0.02, 0.14, -0.1], neck: [-0.08, -0.1, 0.08], head: [-0.16, -0.14, 0.1], arm: [-3.08, 0.18, 0], fore: [-0.08, 0, 0], hand: [0.1, 0, 0], off: [-0.9, -0.3, 0], offFore: [-0.9, 0, 0] },
    // Down in front, the whole back behind it.
    { hips: [0.24, 0.02, -0.18], spine: [0.2, 0.03, -0.14], chest: [0.24, 0.04, -0.3], neck: [-0.22, 0, 0.2], head: [-0.32, 0, 0.3], arm: [-1.15, -0.2, 0], fore: [-0.25, 0, 0], hand: [-0.4, 0, 0], off: [0.55, -0.35, 0], offFore: [-1.0, 0, 0] },
  ],
};
const mix = (a: Gesture, b: Gesture, t: number): Gesture => Object.fromEntries((Object.keys(a) as (keyof Gesture)[]).map((k) => [k, a[k].map((v, i) => v + (b[k][i] - v) * t)])) as unknown as Gesture;
export type Turns = Partial<Record<Bone, [x: number, z: number, y: number]>>;
/** `side`: 1 throws with the left arm, -1 with the right. */
function turnsOf(g: Gesture, side: number): Turns {
  const s = side > 0 ? 1 : -1, near = s > 0 ? 'L' : 'R', far = s > 0 ? 'R' : 'L', t = ([x, z, y]: Turn): [number, number, number] => [x, z * s, y * s];
  return { hips: t(g.hips), spine: t(g.spine), chest: t(g.chest), neck: t(g.neck), head: t(g.head), [`arm${near}`]: t(g.arm), [`fore${near}`]: t(g.fore), [`hand${near}`]: t(g.hand), [`arm${far}`]: t(g.off), [`fore${far}`]: t(g.offFore) };
}
/** The arm drawn back. `wind`, 0 to 1: how far the throw is wound up, and the further, the more the trunk goes with it. */
export function cocked(kind: Throw, side: number, wind: number): Turns {
  const back = GESTURES[kind][0], g = { ...back }, k = 0.6 + 0.3 * wind; for (const n of ['hips', 'spine', 'chest', 'neck', 'head'] as const) g[n] = back[n].map((v) => v * k) as unknown as Turn;
  return turnsOf(g, side);
}
/** `t`: seconds since the ball left in the rules. */
export function released(kind: Throw, side: number, t: number): Turns { const [, leaves, through] = GESTURES[kind]; return turnsOf(t < THROW.hold ? leaves : mix(leaves, through, Math.min(1, (t - THROW.hold) / 0.09)), side); }
