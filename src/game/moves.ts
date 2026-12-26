import { ARENA, GOAL, PLAYER_R, type Player } from '../core/match';
import { feud, isFinal, mine, over, type Season } from '../core/season';
import type { Role } from '../core/squads';
import { shooter, target, type Tone } from '../core/story';
import { peeled, type Move } from './wrestle';

/**
 * Which heavy tackles are shown as a wrestling move. For the eye alone: the rules have already decided who falls and where, and nothing here is
 * ever written back into the match. No chance in it either, so the same blow always gives the same move.
 */
export const NEED = {
  /** How hard the blow has to be, from 0 to 1, before anything helps or hinders. Between AI clubs it gives close to four moves a match. */ power: 0.7,
  /** The one who hits is fierce or strong: 75 or more in AGR or in POW. */ built: -0.05, fierce: 75,
  /** He is clearly the bigger man, or clearly the smaller one: this much apart in mass. */ bigger: -0.05, smaller: 0.1, apart: 0.2,
  /** There is bad blood, and one of the two is the man of the grudge. */ grudge: -0.1,
  /** What I told the press. Aggressive: my men on the one I named, on top of the grudge. Cocky: my star. Respectful: everybody, both clubs. */ named: -0.15, star: -0.1, calm: 0.05,
};
/** Metres a second, along the blow: a man who was running away from it faster than this was hit from behind. */
const BEHIND = 2;

type Body = Pick<Player, 'role' | 'mass' | 'attr' | 'team' | 'number'>;
/** What a season brings into the match: my words to the press, the number of the man I named, and of my star. My club is always the first of the two. */
export interface Said { tone: Tone; named?: number; star?: number }
export function saidIn(s: Season | undefined): Said | undefined {
  if (!s?.tone || over(s) || isFinal(s) || !mine(s)) return undefined; const f = feud(s); return f && { tone: s.tone, named: target(f)?.number, star: shooter(f.squads[0])?.number };
}
export interface Blow { heavy: boolean; /** He went down. */ felled: boolean; power: number; /** How fast he was coming at the one who hit him, below zero when he was running away. */ into: number; by: Body; to: Body; /** Metres before he meets a wall, the way the blow sends him. */ wall?: number; /** The man of the grudge. */ foe?: Pick<Player, 'team' | 'number'>; said?: Said }

/** A small man brings down a much bigger one. */
export const upset = (b: Pick<Blow, 'by' | 'to'>): boolean => b.to.mass - b.by.mass > NEED.apart;
export function needed(b: Blow): number {
  const { by, to, foe, said } = b, is = (p: Body, q?: Pick<Player, 'team' | 'number'>) => !!q && p.team === q.team && p.number === q.number;
  const words = said?.tone === 'Respectful' ? NEED.calm : said?.tone === 'Aggressive' && by.team === 0 && to.team === 1 && to.number === said.named ? NEED.named : said?.tone === 'Cocky' && by.team === 0 && by.number === said.star ? NEED.star : 0;
  return NEED.power + words + (is(by, foe) || is(to, foe) ? NEED.grudge : 0) + (Math.max(by.attr.AGR, by.attr.POW) >= NEED.fierce ? NEED.built : 0) + (by.mass - to.mass > NEED.apart ? NEED.bigger : upset(b) ? NEED.smaller : 0);
}
/** The rules throw a man about five metres. Closer than this he has met the wall every single time, 92 falls out of 92. */
export const NEAR = 3;
/** Metres from `x`, `y` to the wall, the way `dx`, `dy` points. The mouth of a goal is no wall. */
export function wallward(x: number, y: number, dx: number, dy: number): number {
  const lx = ARENA.halfX - PLAYER_R, ly = ARENA.halfY - PLAYER_R, end = dx ? (Math.sign(dx) * lx - x) / dx : Infinity, side = dy ? (Math.sign(dy) * ly - y) / dy : Infinity;
  return end < side && Math.abs(y + dy * end) < GOAL.half ? Infinity : Math.max(0, Math.min(end, side));
}
/** The rules have stopped him against one. */
export const against = (p: Pick<Player, 'x' | 'y'>): boolean => Math.abs(p.x) > ARENA.halfX - PLAYER_R - 0.02 || Math.abs(p.y) > ARENA.halfY - PLAYER_R - 0.02;
const ARM: Partial<Record<Role, true>> = { Enforcer: true, Tank: true };
export function moveOf(b: Blow): Move | undefined {
  if (!b.heavy || !b.felled || b.into < -BEHIND || b.power < needed(b) - 1e-9) return undefined;
  if (b.wall !== undefined && b.wall < NEAR) return 'crush'; return ARM[b.by.role] ? 'clothesline' : 'spear';
}
/** How loud the stand is, on the scale of `Crowd.excite`: a tackle is 0.55, a goal 2.1. */
export const roar = (small: boolean): number => (small ? 1.6 : 0.95);

export interface Taken { move: Move; power: number; /** Seconds since the blow. */ t: number; /** Seconds since he met the wall, below zero before that, and where. */ walled: number; at: [x: number, y: number] }
/** Seconds after which a man on his way to a wall is not going to meet it. He has always done so within 0.2. */
const LOST = 0.3;
/** The moves under way, by place in the match: who is taking one, and who has just given one. */
export class Moves {
  private readonly to: (Taken | undefined)[] = []; private readonly by: ({ move: Move; t: number } | undefined)[] = [];
  start(by: number, to: number, move: Move, power: number): void { this.to[to] = { move, power, t: 0, walled: -1, at: [0, 0] }; this.by[by] = { move, t: 0 }; this.by[to] = this.to[by] = undefined; }
  clear(): void { this.to.length = this.by.length = 0; }
  taken(i: number): Taken | undefined { return this.to[i]; }
  /** After each tick: a man on his way to the wall has just met it. True once. */
  meets(i: number, p: Pick<Player, 'x' | 'y' | 'mode'>): boolean { const t = this.to[i]; if (t?.move !== 'crush' || t.walled >= 0 || p.mode !== 'down' || !against(p)) return false; t.walled = 0; t.at = [p.x, p.y]; return true; }
  /** Where the eye sees him: the rules send him back at once, he stays on the wall a moment, then he is where they have put him. */
  shown(i: number, x: number, y: number): [x: number, y: number] { const t = this.to[i]; if (!t || t.walled < 0) return [x, y]; const k = peeled(t.walled); return [t.at[0] + (x - t.at[0]) * k, t.at[1] + (y - t.at[1]) * k]; }
  /** Seconds since his blow landed, for as long as the rules still hold him there. */
  given(i: number): { move: Move; t: number } | undefined { return this.by[i]; }
  /** One picture later. A man who is up again, or free to run, has nothing left to show. */
  pass(i: number, mode: Player['mode'], dt: number): void {
    const t = this.to[i]; if (mode !== 'down') this.to[i] = undefined; else if (t) {
      t.t += dt; if (t.walled >= 0) t.walled += dt;
      // Something stood in the way: he would hang in the air for a wall that never comes.
      else if (t.move === 'crush' && t.t > LOST) t.move = 'spear';
    }
    const g = this.by[i];
    if (g) { if (mode === 'recover') g.t += dt; else this.by[i] = undefined; }
  }
}
