import type { Motion } from './figure';

/** Joints of a sculpted hand, after the bones of the body in every skeleton: the knuckles, then the middle joints (tools/sculpt/plates.py). A body without fingers never names them. */
export const FINGERS = ['gripL', 'tipL', 'gripR', 'tipR'] as const;
/** On the first skeleton: how far the knuckles hang under the wrist, and the middle joints under them. Sideways and forward, they stay under it. */
export const REACH = { grip: -0.145, tip: -0.073 };
/** How far each joint turns in a closed fist (radians), and the little it keeps when the hand is flat. */
const CLOSED = { grip: 1.55, tip: 2.15 }, FLAT = { grip: 0.04, tip: 0.1 };
export const bend = (closed: number): { grip: number; tip: number } => ({ grip: FLAT.grip + (CLOSED.grip - FLAT.grip) * closed, tip: FLAT.tip + (CLOSED.tip - FLAT.tip) * closed });

/** 0 an open hand, 1 a fist. Hands open to catch, to push off and to land on; they close to hit. */
export function closed({ pose, carrying, tuck = 0, fend, kind, arm = -1, set, vx = 0, vz = 0 }: Motion, side: 1 | -1): number {
  switch (pose) {
    case 'dive': case 'wall': return 0;
    case 'slide': case 'down': case 'recover': return 0.12;
    case 'air': case 'hung': return 0.25;
    case 'grip': return 0.3;
    case 'hurl': case 'throw': return 0.5;
    case 'cock': return side === arm ? 0.34 : 0.15;
    // The hand that lets go of the ball opens wide.
    case 'release': return side === arm ? 0 : 0.3;
    case 'ball': return side < 0 ? 0.42 : 0.6;
    case 'folded': return 0.6;
    case 'run': {
      if (carrying) return tuck === 0 || side === tuck ? 0.42 : fend === undefined ? 0.75 : 0;
      if (set) return 0.5 * (1 - set);
      return Math.hypot(vx, vz) < 1.5 ? 0.55 : 0.75;
    }
    default: return kind === undefined ? 1 : 0.5;
  }
}
