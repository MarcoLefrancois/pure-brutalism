import { CLOSE, FIRST, lookOf } from '../core/faces';
import { crew } from '../core/purse';
import type { Club, Season } from '../core/season';
import type { Member } from '../core/squads';
import { byHand, pictured, starOf } from './versus';

/** Who stands for a club on the plate of the day, and how two clubs avoid showing the same face. */

/** What his portrait was drawn from: two men with the same answer have the same face, in the colours of their clubs. A man painted by hand is like nobody else. */
export const drawnFrom = (s: Season, name: string): string => lookOf(s, name)?.replace('-old', '') ?? CLOSE[name] ?? FIRST[name] ?? name;
/** Always a painting: the star of a club while he plays, else the best of its nine who has been painted, those of the first day before the recruits. Else the star again, who watches; and once he has left, nobody: the logo stands for the club. `foe`: the man across the plate and his club, whose face is left to him unless there is no other. */
export function poster(s: Season, c: Club, nine: number[], foe?: { man?: Member; club: Club }): Member | undefined {
  const star = starOf(c).name, worth = (p: Member) => Object.values(p.attr).reduce((n, v) => n + v, 0), all = crew(s, c).filter((p) => pictured(p, c) && byHand(p.name!, c, s));
  const l = all.filter((p) => nine.includes(p.number)).sort((a, b) => Number(b.name === star) - Number(a.name === star) || Number(!!lookOf(s, a.name)) - Number(!!lookOf(s, b.name)) || worth(b) - worth(a));
  const taken = foe?.man && drawnFrom(s, foe.man.name!); return l.find((p) => drawnFrom(s, p.name!) !== taken) ?? l[0] ?? all.find((p) => p.name === star);
}
