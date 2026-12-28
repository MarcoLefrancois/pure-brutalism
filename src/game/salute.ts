import { GOAL_TICKS, TICK } from '../core/match';

/** The end of a goal in the hall of the Maniacs: the picture cuts from the scorer to the colossus as it stands up (halls.ts). Elsewhere a goal stays with its scorer. */
export interface Spot { x: number; y: number; z: number }
/** Seconds after the goal: the picture cuts, and the colossus starts to stand. */
export const RISES = 1.9;
/** Seconds after the goal: the money starts to fall (studio.ts), and is heard. */
export const PAYS = 1;
/** Men this near the lens would fill the picture: they step out of it. */
export const ROOM = 5;
export interface Shot { eye: Spot; look: Spot; fov: number }

/** Nothing until the cut. Then, from the middle of the floor, the lens rises with the colossus and comes a little nearer. A cut, not a glide: on the way there are pylons. And always from the middle: from anywhere else the lamps hang in front of its head.
 *  `since`: seconds since the goal. `side`: where the scorer was, so that two goals do not look quite the same. */
export function salute(hall: string, since: number, side = 0): Shot | undefined {
  if (hall !== 'MANIACS' || since < RISES) return undefined;
  const t = Math.min(1, (since - RISES) / (GOAL_TICKS * TICK - RISES)), p = t * t * (3 - 2 * t);
  return { eye: { x: Math.max(-1, Math.min(1, side / 12)) * 2.2, y: 2.3, z: 7 - 2.4 * p }, look: { x: 0, y: 16.6 + 3.7 * p, z: -30 }, fov: 43 };
}
