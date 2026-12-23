import { aimed, go } from './ai';
import { order } from './coach';
import { linkFor } from './links';
import { ARENA, attackDir, NO_INPUT, SLIDE, type Input, type Match, type Player } from './match';

/**
 * What a team is told to do from outside, a few seconds at a time. The one who gives the orders decides; the game only
 * carries them out: walking around obstacles, the instant of a tackle, the keeper's dive.
 * Every place is given in the frame of the team: own goal at x = -30, the goal to attack at x = +30, in both halves.
 */
export type Act =
  /** Runs there, with the ball or without. */
  | { do: 'go'; x: number; y: number; sprint?: boolean }
  /** Stands between that opponent and the goal to defend. */
  | { do: 'mark'; who: number }
  | { do: 'ball' }
  /** Runs at that opponent, or at whoever has the ball, and hits him. */
  | { do: 'tackle' | 'slide'; who: number | 'carrier' }
  /** `free`: only once nobody stands in the way or on the mate. Until then, the next act of the list counts. */
  | { do: 'pass'; to: number; lob?: boolean; free?: boolean }
  /** `within`: metres from goal. Farther out, the next act of the list counts. `side`: a corner; the open one when absent. */
  | { do: 'shoot'; within?: number; side?: -1 | 1 }
  /** Throws the ball at a point: a breaker, a pylon, a wall. */
  | { do: 'throw'; x: number; y: number; within?: number }
  /** Calls the Link-Up Move that is possible right now, if there is one. */
  | { do: 'link' };
/** In each list, the first act that is possible is the one that is done. `ball`: he has it himself. `ours`: a mate has it. `theirs`: anything else. */
export interface Plan { ball?: Act[]; ours?: Act[]; theirs?: Act[] }
/** By shirt number. Changes: number `out` for number `on`, at the next stoppage. */
export interface Orders { men: Record<number, Plan>; changes?: { out: number; on: number }[] }

/** `close`: metres from which an ordered tackle leaves. `low`: the same for a slide. `gap`: how far from his man a marker stands. `hold`: ticks before a keeper without orders lets go of the ball. `near`: metres of the ball within which a keeper follows his reflexes rather than his orders. `arm`: closer than this, there is nobody to pass to and nothing to aim at. */
export const REFLEX = { close: 2.6, low: 4.2, gap: 1.8, hold: 180, near: 14, lane: 1.2, room: 2.5, arm: 3 };

const len = (x: number, y: number) => Math.sqrt(x * x + y * y);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** The ball is with the team, or on its way from one of its men. */
export const holds = (m: Match, team: 0 | 1): boolean => { const p = m.players[m.ball.owner >= 0 ? m.ball.owner : m.ball.shooter]; return p?.team === team; };

/** Distance from the closest standing opponent to the way of a ball, the last step of the way included. */
function lane(m: Match, p: Player, x: number, y: number): number {
  const dx = x - p.x, dy = y - p.y, l2 = dx * dx + dy * dy || 1;
  return m.players.reduce((best, o) => {
    if (o.team === p.team || o.mode === 'down' || o.out) return best;
    const k = clamp(((o.x - p.x) * dx + (o.y - p.y) * dy) / l2, 0, 1); return k < 0.08 ? best : Math.min(best, len(o.x - p.x - dx * k, o.y - p.y - dy * k));
  }, 99);
}

/** Into the run of the mate, with the hands he has: no better than a pass of the game's own players. */
function pass(m: Match, p: Player, o: Player, lob: boolean): { x: number; y: number; throw: () => Input } {
  const d0 = len(o.x - p.x, o.y - p.y), time = d0 / (20 + d0 * 0.5), x = clamp(o.x + o.vx * time, -28, 28), y = clamp(o.y + o.vy * time, -15.5, 15.5);
  return { x, y, throw: () => aimed(m, p, x, y, lob ? 23 : Math.min(34, 21 + len(x - p.x, y - p.y) * 0.6), lob, true) };
}

/** One act, or nothing when it is not possible now. */
function perform(m: Match, p: Player, a: Act, dir: 1 | -1): Input | undefined {
  const b = m.ball, mine = b.owner === p.id, foe = (who: number | 'carrier') => (who === 'carrier' ? m.players[b.owner] : m.players.find((o) => o.team !== p.team && o.number === who));
  switch (a.do) {
    case 'go': return go(m, p, clamp(a.x, -29, 29) * dir, clamp(a.y, -16, 16), !!a.sprint);
    case 'ball': return mine ? undefined : go(m, p, b.x + b.vx * 0.2, b.y + b.vy * 0.2, true);
    case 'mark': {
      const o = foe(a.who); if (!o || o.out) return undefined;
      const gx = -dir * ARENA.halfX - o.x, d = len(gx, o.y) || 1, x = o.x + (gx / d) * REFLEX.gap, y = o.y - (o.y / d) * REFLEX.gap;
      return go(m, p, x, y, len(x - p.x, y - p.y) > 3);
    }
    case 'tackle': case 'slide': {
      const o = foe(a.who); if (mine || !o || o.team === p.team || o.out) return undefined;
      const d = len(o.x - p.x, o.y - p.y), lead = Math.min(0.35, d / 30), run = go(m, p, o.x + o.vx * lead, o.y + o.vy * lead, true);
      if (o.mode === 'down' || o.mode === 'air' || p.fireHeld || p.strikeHeld) return run;
      const ahead = ((o.x - p.x) * p.fx + (o.y - p.y) * p.fy) / (d || 1);
      if (a.do === 'tackle') return d < REFLEX.close && ahead > 0.6 ? { ...run, fire: true } : run;
      return d < Math.min(REFLEX.low, SLIDE.far) && ahead > 0.8 ? { ...run, strike: true } : run;
    }
    case 'pass': {
      const o = m.players.find((q) => q.team === p.team && q.number === a.to); if (!mine || !o || o === p || o.out || o.mode === 'down' || len(o.x - p.x, o.y - p.y) < REFLEX.arm) return undefined;
      const out = pass(m, p, o, !!a.lob);
      if (a.free && ((!a.lob && lane(m, p, out.x, out.y) < REFLEX.lane) || m.players.some((q) => q.team !== p.team && q.mode !== 'down' && !q.out && len(q.x - out.x, q.y - out.y) < REFLEX.room))) return undefined;
      return out.throw();
    }
    case 'shoot': {
      const gx = dir * ARENA.halfX; if (!mine || len(gx - p.x, p.y) > (a.within ?? 99)) return undefined;
      const k = m.players.find((o) => o.team !== p.team && o.role === 'Goalkeeper'), at = k ? (k.x - p.x) / (gx - p.x) : 0;
      const room = (y: number) => (k && at > 0 && at < 1 ? Math.abs(p.y + (y - p.y) * at - k.y) : 9), side = a.side ?? (room(2.4) >= room(-2.4) ? 1 : -1);
      return aimed(m, p, gx, side * 2.4, 34, false);
    }
    case 'throw': { const x = a.x * dir, d = len(x - p.x, a.y - p.y); return mine && d > 0.5 && d <= (a.within ?? 99) ? aimed(m, p, x, a.y, 32, false, true) : undefined; }
    case 'link': return linkFor(m, p) && !p.linkHeld ? { ...NO_INPUT, link: true } : undefined;
  }
}

/** Without a word from anybody: he goes back to his place and waits there. With the ball, he stands still. */
const wait = (m: Match, p: Player, dir: 1 | -1): Input => (m.ball.owner === p.id ? NO_INPUT : go(m, p, p.home[0] * dir, p.home[1]));

/** A keeper nobody told anything lets go of the ball in the end: to the closest mate who is free, or far up the floor. */
function release(m: Match, p: Player, dir: 1 | -1): Input {
  if (m.brains[p.id].held < REFLEX.hold) return NO_INPUT;
  const mates = m.players.filter((o) => o.team === p.team && o !== p && o.mode === 'free' && !o.out && len(o.x - p.x, o.y - p.y) >= REFLEX.arm).sort((q, r) => len(q.x - p.x, q.y - p.y) - len(r.x - p.x, r.y - p.y) || q.id - r.id);
  for (const o of mates) { const out = pass(m, p, o, false); if (lane(m, p, out.x, out.y) > REFLEX.lane) return out.throw(); }
  return aimed(m, p, p.x + dir * 20, p.y > 0 ? 12 : -12, 23, true);
}

/** Puts what the team was told in the place of what the game's AI decided for it. `inputs` comes from aiInputs, and is changed. */
export function obey(m: Match, team: 0 | 1, orders: Orders, inputs: Input[]): void {
  if (m.phase !== 'play' || m.freeze > 0) return;
  const dir = attackDir(m, team), ours = holds(m, team);
  for (const p of m.players) {
    if (p.team !== team) continue;
    const mine = m.ball.owner === p.id, keeper = p.role === 'Goalkeeper', plan = orders.men[p.number];
    // His reflexes are the ones he has in every match: between the posts, and at the feet of who walks in.
    if (keeper && !mine && (!plan || inputs[p.id].dive || len(m.ball.x + dir * ARENA.halfX, m.ball.y) < REFLEX.near)) continue;
    if (p.mode !== 'free') { inputs[p.id] = NO_INPUT; continue; }
    const list = (mine ? plan?.ball : ours ? plan?.ours : plan?.theirs) ?? []; let done: Input | undefined;
    for (const a of list) if ((done = perform(m, p, a, dir))) break;
    if (keeper && !done && !mine) continue;
    if (keeper && mine && m.brains[p.id].held >= REFLEX.hold && !done?.kick) done = undefined;
    inputs[p.id] = done ?? (keeper && mine ? release(m, p, dir) : wait(m, p, dir));
    // Two men on the very same spot, told the same thing, would stay one inside the other for good: one of them steps aside.
    if (!inputs[p.id].kick && m.players.some((o) => o.id < p.id && o.mode === 'free' && !o.out && len(o.x - p.x, o.y - p.y) < 0.05)) inputs[p.id] = { ...NO_INPUT, y: p.y > 0 ? -1 : 1 };
  }
}

/** The bench: asked for now, done at the next stoppage. Returns the ones that were refused. */
export function change(m: Match, team: 0 | 1, orders: Orders): { out: number; on: number }[] {
  return (orders.changes ?? []).filter((c) => { const p = m.players.find((q) => q.team === team && q.number === c.out); return !p || !order(m, team, { out: p.id, on: c.on }); });
}
