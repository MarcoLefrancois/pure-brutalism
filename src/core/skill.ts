import type { Match, Player } from './match';

/**
 * How well the opponents of the person play. Habits only: same speed, same strength, same rules at every level.
 * tell: ticks of warning added before a tackle. grace: ticks a carrier is left alone after getting the ball.
 * dwell: ticks an opponent keeps the ball longer before he looks for a pass or a shot.
 */
export interface Skill { tell: number; grace: number; dwell: number }
export const FULL: Skill = { tell: 0, grace: 0, dwell: 0 };

/**
 * Tuned with a simulated person who reacts in a quarter of a second and uses the slide: wins 86 %, 42 % and 12 %.
 * A slower one, at a third of a second, wins about 60 % on Rookie.
 */
export const LEVELS = [
  { name: 'Rookie', skill: { tell: 12, grace: 32, dwell: 32 } },
  { name: 'Pro', skill: { tell: 4, grace: 11, dwell: 12 } },
  { name: 'Brutal', skill: FULL },
] as const satisfies readonly { name: string; skill: Skill }[];

/** Team-mates of the person, and matches nobody plays, are always at their best. */
export const skillOf = (m: Match, p: Player): Skill => (p.team === 1 && m.active >= 0 ? m.skill : FULL);
