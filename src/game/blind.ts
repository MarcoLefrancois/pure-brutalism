import { CLUBS, type Member, type Squad } from '../core/squads';

/** The two sides of a blind test. */
export const HOODS = ['YELLOW', 'PURPLE'] as const;
export type Hood = (typeof HOODS)[number];
/** `star` stays: the rules read it for the Showstopper, and it says a number, never a name. */
const bare = ({ role, number, home, attr, star }: Member): Member => ({ role, number, home, attr, star });
/**
 * A club nobody can name but by the way it plays: no names, no colours, and no strength of its own, which would show on the board and in the dust.
 * The rules get the same men, the same ratings and the same style. Everything the page writes comes from the squad, so nothing else has to be hidden one by one.
 */
export function hooded(club: number, side: 0 | 1): Squad {
  const { style, members, bench } = CLUBS[club], short = HOODS[side];
  return { club: `The ${short.toLowerCase()} side`, short, style, members: members.map(bare), bench: bench?.map(bare) };
}

/** What it was, then what was said. */
export type Call = [truth: number, said: number];
export const KEPT = 200;
/** What a store may hold, without whatever is not a call. */
export const honestCalls = (v: unknown): Call[] => (Array.isArray(v) ? v.filter((c): c is Call => Array.isArray(c) && c.length === 2 && c.every((n) => Number.isInteger(n) && n >= 0 && n < CLUBS.length)).slice(-KEPT) : []);
const right = (l: readonly Call[]) => l.filter(([a, b]) => a === b).length;
/** The answer, and how it has gone so far. `all` holds these two calls already. */
export function verdict(two: readonly [Call, Call], all: readonly Call[]): { title: string; note: string } {
  const was = ([truth, said]: Call, side: number) => `${side ? 'Purple' : 'Yellow'}: ${CLUBS[truth].short}${truth === said ? '' : `, not ${CLUBS[said].short}`}.`;
  return { title: ['BOTH WRONG', 'ONE OF TWO', 'BOTH RIGHT'][right(two)], note: `${two.map(was).join(' ')} So far ${right(all)} of ${all.length}. Luck alone names one in six.` };
}
