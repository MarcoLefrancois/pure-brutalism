import { spend } from './purse';
import { ALL, blankSeason, ours, propose, side, type Club, type Season } from './season';
import { CLUBS, type Squad } from './squads';

/** What a club may spend before a match that counts for nothing: one man and one implant, or two implants. */
export const STAKE = 1500;
/** The locker room of a single match: a season on its first morning, never kept, never played. Everybody is rested, and only my purse is open. */
export function room(seed: number, me: Club): Season { const s = blankSeason(seed, me); s.purse = ALL.map((c) => (c === me ? STAKE : 0)); return s; }
export const spent = (s: Season): number => STAKE - s.purse[ours(s)];
/** Men who start and would not have, and what was bought. */
export function changes(s: Season): number { const me = ours(s), usual = propose(s, me); return s.buys.length + (s.nine ?? usual).filter((n) => !usual.includes(n)).length; }
/** The same nine in other places is a change too: a man plays where he is put. */
const touched = (s: Season): boolean => !!s.buys.length || (!!s.nine && s.nine.some((n, i) => n !== propose(s, ours(s))[i]));
/** Both clubs as they walk out. They spend what I spent, and choose for themselves. Nothing changed: the clubs everybody knows, to the last number. */
export function dressed(s: Season, foe: Club): [Squad, Squad] {
  const me = ours(s); if (!touched(s)) return [CLUBS[me], CLUBS[foe]];
  const t = structuredClone(s); t.purse[foe] = spent(s); spend(t, foe); return [side(t, me, t.nine), side(t, foe)];
}
