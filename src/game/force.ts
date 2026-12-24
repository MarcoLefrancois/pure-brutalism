import { LOB, STRIKE, loftOf, onceFor, passOf, powerOf, shutterFor, type Match } from '../core/match';
import type { Tuning } from '../core/tuning';

/** The force meter over the man the person plays: what the button held down is worth right now. */
export interface Force { kind: 'pass' | 'shot'; /** 0 to 1. */ fill: number; /** Past the notch, the pass goes up. */ lob: boolean; /** A raised shutter stands in the way of this pass. */ shutter?: 'hit' | 'over' }

/** Where on the bar a pass leaves the floor. */
export const NOTCH = LOB.from / (LOB.from + LOB.time);
/** A tap shows nothing: the bar would only flicker. */
const QUIET = 4;

export function forceOf(m: Match, t: Tuning): Force | undefined {
  const p = m.players[m.active], wound = m.ball.once;
  // He waits for the pass, ready to strike it: the bar is what the shot is already worth.
  if (p && wound !== undefined && onceFor(m) === p) return { kind: 'shot', fill: powerOf(wound), lob: false };
  if (!p || m.phase !== 'play' || m.ball.owner !== p.id || p.mode !== 'free') return undefined;
  if (p.strikeHeld > STRIKE.late) return { kind: 'shot', fill: powerOf(p.strikeHeld), lob: false };
  if (p.fireHeld <= QUIET) return undefined;
  const lob = p.fireHeld >= LOB.from;
  return { kind: 'pass', fill: Math.min(1, p.fireHeld / (LOB.from + LOB.time)), lob, shutter: shutterFor(m, passOf(m, p, lob, t, loftOf(p.fireHeld)), t) };
}
