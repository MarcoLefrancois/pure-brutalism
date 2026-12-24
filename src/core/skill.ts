import type { Match, Player } from './match';

/**
 * How well the opponents of the person play. Habits only: same speed, same strength, same rules at every level.
 * tell: ticks of warning added before a tackle. grace: ticks a carrier is left alone after getting the ball.
 * dwell: ticks an opponent keeps the ball longer before he looks for a pass or a shot.
 * once: how often he strikes a pass as it comes when he could, next to what his club does.
 * eye: how often a shooter looks where the keeper stands before he picks his corner.
 */
export interface Skill { tell: number; grace: number; dwell: number; eye: number; once: number }
export const FULL: Skill = { tell: 0, grace: 0, dwell: 0, eye: 0.8, once: 1 };

/**
 * Tuned with a simulated person who reacts in a quarter of a second and uses the slide: wins 83 %, 41 % and 5 %.
 */
export const LEVELS = [
  { name: 'Rookie', skill: { tell: 12, grace: 32, dwell: 32, eye: 0.15, once: 0.2 } },
  { name: 'Pro', skill: { tell: 5, grace: 14, dwell: 15, eye: 0.4, once: 0.6 } },
  { name: 'Brutal', skill: FULL },
] as const satisfies readonly { name: string; skill: Skill }[];

/** Team-mates of the person, and matches nobody plays, are always at their best. */
export const skillOf = (m: Match, p: Player): Skill => (p.team === 1 && m.active >= 0 ? m.skill : FULL);
