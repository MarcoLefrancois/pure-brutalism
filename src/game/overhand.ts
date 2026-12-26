import type { Bone } from './body';

/** The shot, thrown over the shoulder as in handball. Only the trunk and the arms: the legs keep their stride. */
export const OVERHAND = {
  /** Seconds the ball stays in the hand once the shot has left in the rules: the whip of the arm has to be seen. */ hold: 0.05,
  /** Seconds the whole gesture lasts. */ time: 0.42,
  /** How fast the ball comes back to its true place after that, across the floor and in height. Slower in height: it comes down from the hand, it does not drop. */ catch: 24, sink: 9,
  /** Centre of the ball, from the wrist. */ palm: { x: 0, y: -0.17, z: -0.13 },
};
type Turn = readonly [x: number, z: number, y: number];
type Gesture = Record<'hips' | 'spine' | 'chest' | 'neck' | 'head' | 'arm' | 'fore' | 'hand' | 'off' | 'offFore', Turn>;

/** Written for the left arm; the right one is its mirror. Elbow out at shoulder height and drawn back, ball behind the ear, the other arm at the target. */
const COCKED: Gesture = { hips: [-0.02, 0.04, 0.22], spine: [-0.08, 0.05, 0.2], chest: [-0.14, 0.06, 0.42], neck: [0.04, 0, -0.3], head: [0.06, 0, -0.5], arm: [-1.75, 1.8, -0.25], fore: [-1.3, 0, 0], hand: [0.35, 0, 0], off: [-1.4, -0.25, 0], offFore: [-0.35, 0, 0] };
/** The ball leaves: arm long, high, ahead of the helmet. The trunk leans away from it, or the shoulder would come down. */
const HIGH: Gesture = { hips: [0.06, 0.06, -0.1], spine: [0.06, 0.1, -0.1], chest: [0.08, 0.14, -0.2], neck: [-0.06, -0.1, 0.12], head: [-0.12, -0.12, 0.2], arm: [-2.75, 0.3, 0], fore: [-0.2, 0, 0], hand: [0.15, 0, 0], off: [-0.5, -0.35, 0], offFore: [-1.4, 0, 0] };
/** And goes on down across the body, the shoulder with it. */
const THROUGH: Gesture = { hips: [0.24, 0.04, -0.24], spine: [0.2, 0.05, -0.2], chest: [0.26, 0.06, -0.42], neck: [-0.2, 0, 0.26], head: [-0.26, 0, 0.44], arm: [-0.75, -0.4, 0], fore: [-0.45, 0, 0], hand: [-0.45, 0, 0], off: [0.55, -0.35, 0], offFore: [-1.5, 0, 0] };

const mix = (a: Gesture, b: Gesture, t: number): Gesture => Object.fromEntries((Object.keys(a) as (keyof Gesture)[]).map((k) => [k, a[k].map((v, i) => v + (b[k][i] - v) * t)])) as unknown as Gesture;
export type Turns = Partial<Record<Bone, [x: number, z: number, y: number]>>;
/** `side`: 1 throws with the left arm, -1 with the right. */
function turnsOf(g: Gesture, side: number): Turns {
  const s = side > 0 ? 1 : -1, near = s > 0 ? 'L' : 'R', far = s > 0 ? 'R' : 'L', t = ([x, z, y]: Turn): [number, number, number] => [x, z * s, y * s];
  return { hips: t(g.hips), spine: t(g.spine), chest: t(g.chest), neck: t(g.neck), head: t(g.head), [`arm${near}`]: t(g.arm), [`fore${near}`]: t(g.fore), [`hand${near}`]: t(g.hand), [`arm${far}`]: t(g.off), [`fore${far}`]: t(g.offFore) };
}
/** The arm drawn back. `wind`, 0 to 1: how far the shot is wound up, and the further, the more the trunk turns away. */
export function cocked(side: number, wind: number): Turns {
  const g = { ...COCKED }, k = 0.6 + 0.3 * wind; for (const n of ['hips', 'spine', 'chest', 'neck', 'head'] as const) g[n] = COCKED[n].map((v) => v * k) as unknown as Turn;
  return turnsOf(g, side);
}
/** `t`: seconds since the shot. */
export function released(side: number, t: number): Turns { return turnsOf(t < OVERHAND.hold ? HIGH : mix(HIGH, THROUGH, Math.min(1, (t - OVERHAND.hold) / 0.09)), side); }
