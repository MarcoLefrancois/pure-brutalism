import { showstopper, slingshot, wall } from './combos';
import { ARENA, BALL_R, TICK, attackDir, charged, pylonRadius, roomOf, shutterAcross, type Match, type Player } from './match';

export const MOVES = ['Pinball Relay', 'The Guillotine', 'Slingshot Launch', 'Iron Wall Trap', 'Showstopper Finish'] as const;
export const RELAY = 0, GUILLOTINE = 1, SLINGSHOT = 2, TRAP = 3, SHOWSTOPPER = 4;
export type Kind = 0 | 1 | 2 | 3 | 4;
/**
 * Link-Up Moves: two men, one button. `cost`: breath taken from each. The Guillotine: `wind` ticks of warning, then both
 * arrive together; `reach` is how far each may start from, `harm` the notebook's
 * context factor on damage. `nerve`, `wit`, `show`, `hurl`: how readily the simulated players go for the Guillotine, the Trap, the Showstopper and the Slingshot; `call`: from how far a partner comes to offer himself.
 */
export const LINK = { cost: 0.5, wind: 16, reach: 6.5, near: 13, pace: 23, late: 14, harm: 1.5, down: 110, speed: 38, bend: 85, lasts: 110, nerve: 0.01, wit: 0.0004, show: 0.9, hurl: 0.9, call: 20 };
/** A move under way. `a` called it, `b` is the partner. Relay: `at` is the pylon. Guillotine and Trap: `at` is the victim. Slingshot: `at` is the Tank, `x`, `y` the landing. `step`: how far it has come. */
export interface Link { kind: Kind; a: number; b: number; at: number; age: number; x: number; y: number; bounced: boolean; step: number }

const len = (x: number, y: number) => Math.sqrt(x * x + y * y);
const pair = (p: Player, q: Player, r: string, s: string) => (p.role === r && q.role === s) || (p.role === s && q.role === r);
export const linkOf = (m: Match, id: number): Link | undefined => m.links.find((l) => l && (l.a === id || l.b === id)) ?? undefined;

/** What a move takes from the breath of each of its men. */
export const costOf = (m: Match, team: 0 | 1): number => (m.mood && team === (m.mood.team ?? 0) ? LINK.cost * m.mood.link : LINK.cost);

/** The move this player could call right now, if any. */
export function linkFor(m: Match, p: Player): Link | undefined {
  if (m.phase !== 'play' || m.links[p.team] || p.mode !== 'free' || p.stamina < costOf(m, p.team)) return undefined;
  // Nobody takes the controls out of a person's hands.
  const mates = m.players.filter((q) => q.team === p.team && q !== p && q.id !== m.active && q.mode === 'free' && q.stamina >= costOf(m, p.team));
  const o = m.players[m.ball.owner];
  return !o ? undefined : o === p ? showstopper(m, p, mates) ?? relay(m, p, mates) ?? slingshot(m, p, mates) : o.team !== p.team ? wall(m, p, o, mates) ?? guillotine(m, p, o, mates) : undefined;
}

function relay(m: Match, p: Player, mates: Player[]): Link | undefined {
  const dir = attackDir(m, p.team); let best: Link | undefined, gain = 1;
  for (const q of mates) if (pair(p, q, 'Striker', 'Playmaker')) m.pylons.forEach((py, at) => {
    const ax = p.x - py.x, ay = p.y - py.y, a = len(ax, ay), d = len(q.x - py.x, q.y - py.y);
    if (a < 2.3 || a > LINK.near * roomOf(m, p.team) || d < 2.6 || d > 21) return;
    // Into the run: as far as he can get while the ball travels.
    const run = Math.min(6, ((a + d) / LINK.speed) * 9), x = Math.max(-27, Math.min(27, q.x + dir * run)), y = Math.max(-15, Math.min(15, q.y + q.vy * 0.2));
    const bx = x - py.x, by = y - py.y, b = len(bx, by), forward = (x - p.x) * dir;
    if (b < 2.6 || forward <= gain || (ax * bx + ay * by) / (a * b) < -0.8) return;
    const ux = ax / a + bx / b, uy = ay / a + by / b, u = len(ux, uy), r = pylonRadius(py) + BALL_R, cx = py.x + (ux / u) * r, cy = py.y + (uy / u) * r;
    if (shutterAcross(m, p.x, p.y, cx, cy, 10) >= 0 || shutterAcross(m, cx, cy, x, y, 25) >= 0 || shutterAcross(m, q.x, q.y, x, y, 25) >= 0) return;
    gain = forward; best = { kind: RELAY, a: p.id, b: q.id, at, age: 0, x: cx, y: cy, bounced: false, step: 0 };
  });
  return best;
}

function guillotine(m: Match, p: Player, o: Player, mates: Player[]): Link | undefined {
  // Nobody jumps on a live wire.
  if (o.role === 'Goalkeeper' || o.mode !== 'free' || charged(m) === o.team) return undefined;
  const px = p.x - o.x, py = p.y - o.y, d = len(px, py), reach = LINK.reach * roomOf(m, p.team); if (d > reach || d < 1.3) return undefined;
  let best: Link | undefined, near = reach;
  for (const q of mates) {
    const qx = q.x - o.x, qy = q.y - o.y, e = len(qx, qy);
    if (e < 1.3 || e >= near || !pair(p, q, 'Tank', 'Enforcer') || (px * qx + py * qy) / (d * e) > -0.25) continue;
    near = e; best = { kind: GUILLOTINE, a: p.id, b: q.id, at: o.id, age: 0, x: o.x, y: o.y, bounced: false, step: 0 };
  }
  return best;
}

/** Turns a ball in flight toward its man without changing its pace. */
export function bend(m: Match, l: Link): void {
  const b = m.ball, q = m.players[l.b], v = len(b.vx, b.vy); if (v < 1) return;
  const t = Math.min(0.4, len(q.x - b.x, q.y - b.y) / v), dx = q.x + q.vx * t - b.x, dy = q.y + q.vy * t - b.y, d = len(dx, dy) || 1;
  const nx = -b.vy / v, ny = b.vx / v, side = Math.max(-1, Math.min(1, ((dx * nx + dy * ny) / d) * 4));
  b.vx += nx * side * LINK.bend * TICK; b.vy += ny * side * LINK.bend * TICK; const k = v / len(b.vx, b.vy); b.vx *= k; b.vy *= k;
}
/** Where the runner of a relay is heading. */
export const runTo = (m: Match, l: Link) => { const q = m.players[l.b]; return { x: Math.max(-27, Math.min(27, q.x + attackDir(m, q.team) * 6)), y: Math.max(1 - ARENA.halfY, Math.min(ARENA.halfY - 1, q.y)) }; };
