import type { Player } from '../core/match';
import type { Role } from '../core/squads';
import type { Move } from './wrestle';

/**
 * Which heavy tackles are shown as a wrestling move. For the eye alone: the rules have already decided who falls and where, and nothing here is
 * ever written back into the match. No chance in it either, so the same blow always gives the same move.
 */
export const NEED = {
  /** How hard the blow has to be, from 0 to 1, before anything helps or hinders. Between AI clubs it gives close to four moves a match. */ power: 0.7,
  /** The one who hits is fierce or strong: 75 or more in AGR or in POW. */ built: -0.05, fierce: 75,
  /** He is clearly the bigger man, or clearly the smaller one: this much apart in mass. */ bigger: -0.05, smaller: 0.1, apart: 0.2,
};
/** Metres a second, along the blow: a man who was running away from it faster than this was hit from behind. */
const BEHIND = 2;

type Body = Pick<Player, 'role' | 'mass' | 'attr'>;
export interface Blow { heavy: boolean; /** He went down. */ felled: boolean; power: number; /** How fast he was coming at the one who hit him, below zero when he was running away. */ into: number; by: Body; to: Body }

/** A small man brings down a much bigger one. */
export const upset = (b: Pick<Blow, 'by' | 'to'>): boolean => b.to.mass - b.by.mass > NEED.apart;
export function needed(b: Blow): number {
  const { by, to } = b;
  return NEED.power + (Math.max(by.attr.AGR, by.attr.POW) >= NEED.fierce ? NEED.built : 0) + (by.mass - to.mass > NEED.apart ? NEED.bigger : upset(b) ? NEED.smaller : 0);
}
const ARM: Partial<Record<Role, true>> = { Enforcer: true, Tank: true };
export function moveOf(b: Blow): Move | undefined {
  if (!b.heavy || !b.felled || b.into < -BEHIND || b.power < needed(b) - 1e-9) return undefined;
  return ARM[b.by.role] ? 'clothesline' : 'spear';
}
/** How loud the stand is, on the scale of `Crowd.excite`: a tackle is 0.55, a goal 2.1. */
export const roar = (small: boolean): number => (small ? 1.6 : 0.95);

export interface Taken { move: Move; power: number }
/** The moves under way, by place in the match: who is taking one, and who has just given one. */
export class Moves {
  private readonly to: (Taken | undefined)[] = []; private readonly by: ({ move: Move; t: number } | undefined)[] = [];
  start(by: number, to: number, move: Move, power: number): void { this.to[to] = { move, power }; this.by[by] = { move, t: 0 }; this.by[to] = this.to[by] = undefined; }
  clear(): void { this.to.length = this.by.length = 0; }
  taken(i: number): Taken | undefined { return this.to[i]; }
  /** Seconds since his blow landed, for as long as the rules still hold him there. */
  given(i: number): { move: Move; t: number } | undefined { return this.by[i]; }
  /** One picture later. A man who is up again, or free to run, has nothing left to show. */
  pass(i: number, mode: Player['mode'], dt: number): void {
    if (mode !== 'down') this.to[i] = undefined; const g = this.by[i];
    if (g) { if (mode === 'recover') g.t += dt; else this.by[i] = undefined; }
  }
}
