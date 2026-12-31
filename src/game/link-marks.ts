import { LINK, RELAY, SHOWSTOPPER, SLINGSHOT, TRAP, linkFor, type Link } from '../core/links';
import { attackDir, type Match } from '../core/match';

/** On the floor: `x` along the pitch, `z` across it. */
export interface Place { x: number; z: number }
/** What a mark is drawn in: the amber of an offer, or the colour of a team once the move is called. */
export type Paint = 'offer' | 0 | 1;
export interface Pen { line(ax: number, az: number, bx: number, bz: number, c: Paint): void; ring(x: number, z: number, c: Paint, size?: number): void }

function mark(pen: Pen, l: Link, at: (id: number) => Place, c: Paint, on: boolean, dir: number): void {
  const a = at(l.a), b = at(l.b);
  if (l.kind === SHOWSTOPPER) {
    // Out and back; then the ring closes on the man who has to strike.
    if (on && l.step === 2) { pen.ring(a.x, a.z, 'offer', 1.7); return; }
    pen.ring(b.x, b.z, c); if (l.step) pen.line(b.x, b.z, a.x, a.z, c); else pen.line(a.x, a.z, b.x, b.z, c); return;
  }
  pen.ring(b.x, b.z, c);
  if (l.kind === SLINGSHOT) { const t = at(l.at); pen.line(t.x, t.z, l.x, l.y, c); pen.ring(l.x, l.y, c, 1.5); return; }
  if (l.kind === TRAP) {
    const o = at(l.at), gx = -dir * 30 - o.x, g = Math.hypot(gx, o.z) || 1, x = o.x + (gx / g) * 1.3, z = o.z - (o.z / g) * 1.3;
    pen.line(a.x, a.z, x, z, c); pen.line(b.x, b.z, x, z, c); pen.ring(o.x, o.z, c, 1.25); if (on) pen.ring(a.x, a.z, c); return;
  }
  if (l.kind === RELAY) { if (!on) pen.line(a.x, a.z, l.x, l.y, c); pen.line(l.x, l.y, b.x, b.z, c); }
  else {
    // The jaws: both lines run to the victim, whose ring tightens until the blow.
    const o = at(l.at); pen.line(a.x, a.z, o.x, o.z, c); pen.line(b.x, b.z, o.x, o.z, c); if (on) pen.ring(a.x, a.z, c);
    pen.ring(o.x, o.z, c, on ? Math.max(1, 1.9 - (l.age / (LINK.wind + LINK.late)) * 0.9) : 1.25);
  }
}
/** Draws the Link-Ups that are on, and the one on offer to the person playing, which it returns. */
export function drawLinks(pen: Pen, m: Match, at: (id: number) => Place): Link | undefined {
  const me = m.players[m.active], offer = me && linkFor(m, me); if (offer) mark(pen, offer, at, 'offer', false, attackDir(m, me.team));
  m.links.forEach((l, team) => { if (l) mark(pen, l, at, team as 0 | 1, true, attackDir(m, team as 0 | 1)); });
  return offer;
}
