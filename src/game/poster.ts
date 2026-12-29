import { lookOf } from '../core/faces';
import { PLAYABLE } from '../core/invited';
import { crew } from '../core/purse';
import type { Club, Season } from '../core/season';
import type { Member } from '../core/squads';
import { bodyOf, portrait } from './sculpt';
import { LINES, byHand, pictured, starOf } from './versus';

/** Who stands for a club on the plate of the day, and how two clubs avoid showing the same face. */

/** Bodies whose portraits cannot be told apart once the colours are set aside: measured on the pictures of public/portraits, more than 0.9 alike. */
const ALIKE: Record<string, string> = { anvil_two: 'two', anvil_one: 'one', anvil_four: 'twelve', anvil_five: 'eleven', anvil_nine: 'nine', anvil_ten: 'nine', seven: 'four' };
/** The first Boilermen are painted one by one (tools/portraits/portraits.py), like the stars. */
const PAINTED = new Set([...PLAYABLE[0].members, ...PLAYABLE[0].bench!].map((p) => p.name!));

/** What his portrait was drawn from: two men with the same answer have the same face, in the colours of their clubs. A man painted by hand is like nobody else. */
export function drawnFrom(s: Season, name: string, c: Club): string {
  const look = lookOf(s, name); if (look) return look.replace('-old', '');
  if (name in LINES || PAINTED.has(name)) return name;
  const body = bodyOf(portrait(name, PLAYABLE[c].short) || name) ?? name; return ALIKE[body] ?? body;
}
/** Always a painting: the star of a club while he plays, else the best of its nine who has been painted, those of the first day before the recruits. Else the star again, who watches; and once he has left, nobody: the logo stands for the club. `foe`: the man across the plate and his club, whose face is left to him unless there is no other. */
export function poster(s: Season, c: Club, nine: number[], foe?: { man?: Member; club: Club }): Member | undefined {
  const star = starOf(c).name, worth = (p: Member) => Object.values(p.attr).reduce((n, v) => n + v, 0), all = crew(s, c).filter((p) => pictured(p, c) && byHand(p.name!, c, s));
  const l = all.filter((p) => nine.includes(p.number)).sort((a, b) => Number(b.name === star) - Number(a.name === star) || Number(!!lookOf(s, a.name)) - Number(!!lookOf(s, b.name)) || worth(b) - worth(a));
  const taken = foe?.man && drawnFrom(s, foe.man.name!, foe.club); return l.find((p) => drawnFrom(s, p.name!, c) !== taken) ?? l[0] ?? all.find((p) => p.name === star);
}
