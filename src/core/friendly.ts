import { spend } from './purse';
import { blankSeason, ours, propose, morning, side, type Club, type Season } from './season';
import { PLAYABLE } from './invited';
import type { Squad } from './squads';
import { defaultTactics } from './tactics';

/** What a club may spend before a match that counts for nothing: two implants. */
export const STAKE = 1500;
/** The locker room of a single match: a season on its first morning, never kept, never played. Everybody is rested, and only my purse is open. The guests have a place in it, after the six. */
export function room(seed: number, me: Club): Season { const s = blankSeason(seed, me); s.men = PLAYABLE.map((_, c) => morning(c as Club)); s.purse = PLAYABLE.map((_, c) => (c === me ? STAKE : 0)); return s; }
export const spent = (s: Season): number => STAKE - s.purse[ours(s)];
/** A plan that is not the usual one of the club. */
const planned = (s: Season): boolean => { const t = s.tactics, u = defaultTactics(PLAYABLE[ours(s)].style); return !!t && (t.formation !== u.formation || t.strategy !== u.strategy || t.trailing !== u.trailing); };
/** Men who start and would not have, those who traded posts, two by two, what was bought, and the plan. */
export function changes(s: Season): number { const me = ours(s), usual = propose(s, me), nine = s.nine ?? usual; return s.buys.length + nine.filter((n) => !usual.includes(n)).length + Math.ceil(nine.filter((n, i) => n !== usual[i] && usual.includes(n)).length / 2) + Number(planned(s)); }
/** The same nine in other places is a change too: a man plays where he is put. */
const touched = (s: Season): boolean => !!s.buys.length || planned(s) || (!!s.nine && s.nine.some((n, i) => n !== propose(s, ours(s))[i]));
/** Both clubs as they walk out. They spend what I spent, and choose for themselves. Nothing changed: the clubs everybody knows, to the last number. */
export function dressed(s: Season, foe: Club): [Squad, Squad] {
  const me = ours(s); if (!touched(s)) return [PLAYABLE[me], PLAYABLE[foe]];
  const t = structuredClone(s); t.purse[foe] = spent(s); spend(t, foe); return [side(t, me, t.nine), side(t, foe)];
}
