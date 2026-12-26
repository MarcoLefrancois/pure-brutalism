import type { Match } from '../core/match';
import type { Role } from '../core/squads';
import { shooter } from '../core/story';
import { CELEBRATIONS, SIGNATURES, type Celebration, type Signature } from './celebrate';
import { SPOT } from './spotlight';

/** Who celebrates, with what, and for how long. Nothing here is drawn, and nothing is left to chance. */

/** The scene at the end of a won match, in seconds after the whistle: when the camera is on him, and when the result comes. A drawn match, and one whose hero has just had his moment, keeps the short wait. */
export const VICTORY = { cut: 0.3, result: 3.5, plain: 2.6 };
/** The lamp waits for the end of a signature. */
const SIGNED = 3.15;
export const isSigned = (act: Celebration): act is Signature => act in SIGNED_ACTS;
const SIGNED_ACTS: Record<Signature, true> = { valve: true, blows: true, anchor: true, lights: true, ice: true, gate: true, shutter: true, angle: true, stoke: true, dust: true };
export const litFor = (act: Celebration): number => (isSigned(act) ? SIGNED : SPOT.lasts);

/** What the man who scored does. `last`: the gesture before this one. `n`: goals so far. `masked`: nobody has a name tonight. */
export function gestureOf(p: { name?: string; role: Role }, last: Celebration, n: number, masked = false): Celebration {
  const own = masked ? undefined : SIGNATURES[p.name ?? '']; if (own) return own;
  // Never the same gesture twice in a row.
  const l = CELEBRATIONS[p.role].filter((a) => a !== last); return l[n % l.length];
}

/** A goal, by the shirt that scored it: his place on the floor may be somebody else's by the end. */
export interface Scored { team: 0 | 1; number: number }
type Ended = Pick<Match, 'score' | 'half' | 'squads'> & { players: Pick<Match['players'][number], 'id' | 'team' | 'number' | 'name' | 'star' | 'out'>[] };
/** The man the camera goes to when the match is won, by his place on the floor, or -1. */
export function victor(m: Ended, scored: readonly Scored[]): number {
  const [a, b] = m.score; if (a === b) return -1;
  const team = a > b ? 0 : 1, men = m.players.filter((p) => p.team === team && !p.out), wears = (n?: number) => men.find((p) => p.number === n), goals = scored.filter((g) => g.team === team);
  const star = men.find((p) => p.star && SIGNATURES[p.name ?? '']), man = star ?? goals.map((g) => wears(g.number)).filter((p) => p).pop() ?? wears(shooter(m.squads[team])?.number) ?? men[0];
  // The next point won it: he has just celebrated that one.
  const final = scored[scored.length - 1]; if (!man || (m.half === 3 && final?.team === team && final.number === man.number)) return -1;
  return man.id;
}
