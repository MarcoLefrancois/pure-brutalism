import { ARENA, GOAL } from '../core/match';
import { MASS, type Role } from '../core/squads';

/** How each man throws: the heavy ones push a low breath of air, the quick ones let go of a magnet. The heavier, the lower. */
export const throwOf = (role: Role): { cast: 'sweep' | 'magnet'; rate: number } => ({ cast: role === 'Goalkeeper' || role === 'Tank' || role === 'Enforcer' ? 'sweep' : 'magnet', rate: 1.24 - 0.2 * MASS[role] });
/** A ball that has just left a hand is a shot when it flies into the goal its club attacks (`dir`), from within range. Meant for a mate, it is a pass. */
export function atGoal(b: { x: number; y: number; vx: number; vy: number; to?: number }, dir: 1 | -1): boolean {
  const left = dir * ARENA.halfX - b.x; if (b.to !== undefined || b.vx * dir <= 0 || Math.abs(left) > 27) return false;
  return Math.abs(b.y + (b.vy / b.vx) * left) < GOAL.half + 0.6;
}
/** The speed of an ordinary throw, in m/s: the median of six matches. */
export const USUAL = { pass: 30, lob: 23, shot: 37 };
/** What strength does to the sound. Harder is louder; a hard pass cuts the air higher, a hard shot is heavier, so lower. */
export function forceOf(kind: keyof typeof USUAL, speed: number): { level: number; rate: number } {
  const u = Math.max(-1, Math.min(1, (speed - USUAL[kind]) / 9)); return { level: 10 ** ((u * (u < 0 ? 5 : 3.5)) / 20), rate: 1 + u * (kind === 'shot' ? -0.1 : 0.08) };
}
