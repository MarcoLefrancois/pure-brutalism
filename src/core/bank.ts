import { ARENA, BALL_R, SHUTTER, SHUTTERS, TICK, mirror, pylonRadius, shutterShut, type Match, type Player } from './match';
import type { Tuning } from './tuning';

/** A throw that goes round by a side wall. `dx`, `dy`: which way it leaves. `wx`, `wy`: where it meets the steel. `x`, `y`: where it is taken, after `time` seconds. `clear`: metres between its path and the nearest opponent. */
export interface Bank { dx: number; dy: number; wx: number; wy: number; x: number; y: number; time: number; clear: number }
const len = (x: number, y: number) => Math.sqrt(x * x + y * y);
/** A ball thrown along the floor leaves the hands a little above it: it lands after `after` seconds, and the concrete keeps a tenth of its speed. */
const LANDS = { after: 0.2, keeps: 0.9 };
/** Seconds a ball at `v` takes over `d` metres, slowed by the air, and by its landing when that is still `air` seconds ahead. `v`: how fast it gets there. Never: Infinity. */
function flight(d: number, v: number, drag: number, air: number): { time: number; v: number } {
  const free = air > 0 ? (v * (1 - Math.exp(-drag * air))) / drag : 0;
  if (air > 0 && d > free) { const on = flight(d - free, (v - free * drag) * LANDS.keeps, drag, 0); return { time: air + on.time, v: on.v }; }
  const k = 1 - (d * drag) / v; return k > 0.05 ? { time: -Math.log(k) / drag, v: v * k } : { time: Infinity, v: 0 };
}

/** How close the nearest of them stands to this stretch of the path. Whoever is behind the thrower does not count. */
function near(foes: readonly Player[], x: number, y: number, tx: number, ty: number, from: number): number {
  const dx = tx - x, dy = ty - y, l2 = dx * dx + dy * dy || 1;
  return foes.reduce((best, o) => { if (o.mode === 'down' || o.out) return best; const k = Math.max(0, Math.min(1, ((o.x - x) * dx + (o.y - y) * dy) / l2)); return k < from ? best : Math.min(best, len(o.x - x - dx * k, o.y - y - dy * k)); }, 99);
}
/** Stone or steel in the way of this stretch, `at` and `then` seconds from now. */
function blocked(m: Match, x: number, y: number, tx: number, ty: number, at: number, then: number): boolean {
  const dx = tx - x, dy = ty - y, l2 = dx * dx + dy * dy || 1;
  if (m.pylons.some((q) => { const k = Math.max(0, Math.min(1, ((q.x - x) * dx + (q.y - y) * dy) / l2)); return len(q.x - x - dx * k, q.y - y - dy * k) < pylonRadius(q) + BALL_R + 0.2; })) return true;
  if (x * tx >= 0) return false; const k = x / (x - tx), over = y + dy * k, when = Math.round((at + (then - at) * k) / TICK);
  return SHUTTERS.some((s, i) => Math.abs(over - s.y) < SHUTTER.half + BALL_R + 0.2 && shutterShut(m, i, when));
}

/**
 * The best way round to a point by a side wall, for a ball that leaves at `speed`: the point is looked for in the mirror of the wall. `vx`, `vy`: how the point moves.
 * `ok`: which ways of leaving are allowed. Only for a club whose first wall is a mirror. Undefined when no wall will do.
 */
export function bankTo(m: Match, team: 0 | 1, foes: readonly Player[], tx: number, ty: number, vx: number, vy: number, speed: number, t: Tuning, ok?: (dx: number, dy: number) => boolean): Bank | undefined {
  const b = m.ball, ly = ARENA.halfY - BALL_R; let best: Bank | undefined;
  for (const side of [-1, 1]) {
    const wy = side * ly; let time = 0.6, x = tx, y = ty, dx = 0, dy = 0, wx = 0, first = 0;
    for (let i = 0; i < 4 && time < 9; i++) {
      if (vx || vy) { x = Math.max(-28, Math.min(28, tx + vx * time)); y = Math.max(-15.5, Math.min(15.5, ty + vy * time)); }
      const far = 2 * wy - y - b.y, n = len(x - b.x, far) || 1, share = (wy - b.y) / far; dx = (x - b.x) / n; dy = far / n; wx = b.x + (x - b.x) * share;
      const go = flight(n * share, speed, t.ballDrag, LANDS.after), out = go.v > 1 ? mirror(m, team, go.v) : undefined; if (out === undefined) { time = Infinity; break; }
      first = go.time; time = first + flight(n * (1 - share), out, t.ballDrag, LANDS.after - first).time;
    }
    // Too long in the air, along the wall like a tram, or into the corner: not that one.
    if (!(time < 2.2) || Math.abs(dy) < 0.2 || Math.abs(wx) > ARENA.halfX - 1.5 || blocked(m, b.x, b.y, wx, wy, 0, first) || blocked(m, wx, wy, x, y, first, time)) continue;
    if (ok && !ok(dx, dy)) continue;
    const clear = Math.min(near(foes, b.x, b.y, wx, wy, 0.08), near(foes, wx, wy, x, y, 0));
    if (!best || clear > best.clear) best = { dx, dy, wx, wy, x, y, time, clear };
  }
  return best;
}

/** The help a person gets. `cos`: 8 degrees, the most his pass is turned to find a mate round by a wall. `speed`: m/s of that pass. */
export const HELP = { cos: Math.cos((8 * Math.PI) / 180), speed: 33 };
/** He passes at the steel, and a mate is nearly at the end of that line: it is put right. Opponents are his own business. The mate he is nearest to finding wins. */
export function helped(m: Match, p: Player, full: number, t: Tuning): (Bank & { to: number; speed: number }) | undefined {
  let best: ReturnType<typeof helped>, near = HELP.cos; const speed = Math.min(full, HELP.speed);
  for (const o of m.players) {
    if (o.team !== p.team || o === p || o.mode !== 'free' || o.out || o.role === 'Goalkeeper' || len(o.x - p.x, o.y - p.y) < 3) continue;
    const way = bankTo(m, p.team, [], o.x, o.y, o.vx * 0.6, o.vy * 0.6, speed, t, (x, y) => x * p.fx + y * p.fy >= near);
    if (way) { near = way.dx * p.fx + way.dy * p.fy; best = { ...way, to: o.id, speed }; }
  }
  return best;
}
