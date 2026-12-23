import type { Club, Season } from './season';
import { CLUBS, type Member } from './squads';

/** Everybody who may be named in the results of a club, whether he is still there or not. */
export const known = (c: Club): Member[] => [...CLUBS[c].members, ...CLUBS[c].bench!];
/** The twelve of a club today: nine who start, then three on the bench. */
export function crew(_s: Season, c: Club): Member[] { return known(c); }
