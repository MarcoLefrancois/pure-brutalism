import { costOf, SHOWSTOPPER, SLINGSHOT, TRAP, type Link } from './links';
import { ARENA, TICK, attackDir, breathOf, charged, endLink, pylonRadius, roomOf, type Input, type Match, type Player, NO_INPUT } from './match';
import type { Tuning } from './tuning';

const len = (x: number, y: number) => Math.sqrt(x * x + y * y);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Slingshot Launch. `reach`: how far apart they may start. `far`: metres thrown, `time`: ticks in the air, `high`: top of the flight, `land`: ticks to find his feet, when he can be hit again. */
export const SLING = { reach: 7.5, middle: 11, far: 13, time: 44, high: 3.3, land: 14, grip: 10 };
/** Iron Wall Trap. `reach`: from the carrier. `wind`: warning, `close`: ticks to shut the gap, `stun`: what the robbed man loses. */
export const WALL = { reach: 7.5, wind: 9, close: 13, pace: 21, stun: 34 };
/** Showstopper Finish. `near`: metres from goal. `speed`: of the two passes. `window`: ticks to strike, `power`: on that strike. */
export const SHOW = { near: 18, speed: 30, window: 45, power: 1.25 };

const fresh = (kind: Link['kind'], a: Player, b: Player, at: number, x: number, y: number): Link => ({ kind, a: a.id, b: b.id, at, age: 0, x, y, bounced: false, step: 0 });

/** Tank and Striker, one of them on the ball, on the halfway line or along a wall. */
export function slingshot(m: Match, p: Player, mates: Player[]): Link | undefined {
  if (p.role !== 'Tank' && p.role !== 'Striker') return undefined;
  const dir = attackDir(m, p.team); let best: Link | undefined, near = SLING.reach * roomOf(m, p.team);
  for (const q of mates) {
    if (q.role === p.role || (q.role !== 'Tank' && q.role !== 'Striker')) continue;
    const tank = p.role === 'Tank' ? p : q, d = len(q.x - p.x, q.y - p.y), up = tank.x * dir;
    if (d >= near || !(Math.abs(up) < SLING.middle || (Math.abs(tank.y) > 12 && up > -14 && up < 10))) continue;
    // Over the line, to the emptiest of three landings, never on a pylon.
    const x = tank.x + dir * SLING.far; let room = -1, at = 0;
    for (const side of [0, 3.5, -3.5]) {
      const y = clamp(tank.y * 0.8 + side, -14, 14); if (m.pylons.some((k) => len(k.x - x, k.y - y) < pylonRadius(k) + 1.2)) continue;
      const free = m.players.reduce((n, o) => (o.team === p.team || o.mode === 'down' ? n : Math.min(n, len(o.x - x, o.y - y))), 9) - Math.abs(side) * 0.1;
      if (free > room) { room = free; at = y; }
    }
    if (room < 0) continue;
    near = d; best = fresh(SLINGSHOT, p, q, tank.id, x, at);
  }
  return best;
}

/** Two defenders in their own third, one a Disruptor, both between the carrier and the goal, one on each side of his way. */
export function wall(m: Match, p: Player, o: Player, mates: Player[]): Link | undefined {
  const dir = attackDir(m, p.team), guard = (q: Player) => q.role === 'Disruptor' || q.role === 'Tank';
  if (!guard(p) || o.role === 'Goalkeeper' || o.mode !== 'free' || o.x * dir > -8 || charged(m) === o.team) return undefined;
  const gx = -dir * ARENA.halfX - o.x, gy = -o.y, g = len(gx, gy) || 1, reach = WALL.reach * roomOf(m, p.team);
  /** Which side of the way to goal he stands on, 0 when he is not in front. */
  const side = (q: Player) => { const x = q.x - o.x, y = q.y - o.y, d = len(x, y); return d > reach || d < 1 || (x * gx + y * gy) / (d * g) < 0.1 ? 0 : Math.sign(gx * y - gy * x) || 1; };
  const mine = side(p); if (!mine) return undefined;
  let best: Link | undefined, near = reach;
  for (const q of mates) {
    if (!guard(q) || (p.role !== 'Disruptor' && q.role !== 'Disruptor') || side(q) !== -mine) continue;
    const d = len(q.x - o.x, q.y - o.y); if (d < near) { near = d; best = fresh(TRAP, p, q, o.id, o.x, o.y); }
  }
  return best;
}

/** The club's star and any Striker or Playmaker, near the opposing goal: out, back, and a strike. */
export function showstopper(m: Match, p: Player, mates: Player[]): Link | undefined {
  const dir = attackDir(m, p.team), gate = (q: Player) => len(dir * ARENA.halfX - q.x, q.y), eye = (q: Player) => q.role === 'Striker' || q.role === 'Playmaker';
  if (gate(p) > SHOW.near) return undefined;
  let best: Link | undefined, near = 13 * roomOf(m, p.team);
  for (const q of mates) {
    if (!((p.star && eye(q)) || (q.star && eye(p))) || gate(q) > SHOW.near + 3) continue;
    const d = len(q.x - p.x, q.y - p.y); if (d < 3.5 || d >= near) continue;
    if (m.pylons.some((k) => { const u = clamp(((k.x - p.x) * (q.x - p.x) + (k.y - p.y) * (q.y - p.y)) / (d * d), 0, 1); return len(p.x + (q.x - p.x) * u - k.x, p.y + (q.y - p.y) * u - k.y) < pylonRadius(k) + 0.6; })) continue;
    near = d; best = fresh(SHOWSTOPPER, p, q, -1, q.x, q.y);
  }
  return best;
}

/** What the men of a move do with their legs. Undefined: they are free to decide. */
export function steer(m: Match, l: Link, i: number, input: Input): Input {
  if (l.kind !== SHOWSTOPPER || i !== l.a) return NO_INPUT;
  const own = { ...input, link: false }; if (l.step === 2 || own.x || own.y) return own;
  // Hands off the stick: he makes the run by himself.
  const p = m.players[i], x = attackDir(m, p.team) * 23 - p.x, y = p.y * 0.5 - p.y, d = len(x, y); return d < 1 ? own : { ...own, x: x / d, y: y / d, sprint: true };
}

const rest = (men: Player[], wait: number) => { for (const p of men) if (p.mode === 'free') { p.mode = 'recover'; p.timer = wait; p.vx *= 0.5; p.vy *= 0.5; } };
const theirs = (m: Match, l: Link) => { const o = m.players[m.ball.owner]; return !!o && o.team !== m.players[l.a].team; };

export function sling(m: Match, l: Link): void {
  const tank = m.players[l.at], man = m.players[l.a === l.at ? l.b : l.a], dir = attackDir(m, tank.team);
  if (l.step === 1) { if (man.mode !== 'air') endLink(m, l, m.ball.owner === man.id ? 'made' : 'end'); return; }
  if (tank.mode === 'down' || man.mode === 'down' || theirs(m, l)) return endLink(m, l, 'broken');
  if ((m.ball.owner !== tank.id && m.ball.owner !== man.id) || l.age > 45) return endLink(m, l, 'end');
  // The Tank plants himself, the Striker runs into his hands.
  tank.vx *= 0.75; tank.vy *= 0.75; tank.fx = dir; tank.fy = 0; m.brains[tank.id].windup = 2;
  const dx = tank.x + dir * 0.5 - man.x, dy = tank.y + (man.y >= tank.y ? 1.1 : -1.1) - man.y, d = len(dx, dy);
  if (d > 0.45) { const v = Math.min(16, d / (TICK * 4)); man.vx = (dx / d) * v; man.vy = (dy / d) * v; man.fx = dx / d; man.fy = dy / d; }
  if (d > 0.7 || l.age < SLING.grip) return;
  m.ball.owner = man.id; l.step = 1; const x = l.x - man.x, y = l.y - man.y, n = len(x, y);
  Object.assign(man, { mode: 'air', timer: SLING.time, vx: x / (SLING.time * TICK), vy: y / (SLING.time * TICK), fx: x / n, fy: y / n, buffer: 0, fireHeld: 0 });
  Object.assign(tank, { mode: 'recover', timer: 22, vx: 0, vy: 0 });
  m.events.push({ type: 'hurl', by: tank.id, id: man.id, x: man.x, y: man.y, dx: x / n, dy: y / n });
}

export function trap(m: Match, l: Link, t: Tuning): void {
  const o = m.players[l.at], men = [m.players[l.a], m.players[l.b]], b = m.ball, dir = attackDir(m, men[0].team);
  const over = (move: 'broken' | 'end', wait: number) => { rest(men, wait); endLink(m, l, move); };
  if (men.some((p) => p.mode === 'down')) return over('broken', 26);
  const steal = (p: Player) => {
    const out = Math.sign(p.y - o.y) || 1;
    for (const q of men) q.stamina = Math.min(breathOf(q), q.stamina + costOf(m, q.team));
    Object.assign(b, { owner: p.id, shooter: -1, aftertouch: 0, chain: 0 }); Object.assign(p, { mode: 'free', timer: 0, fx: dir * 0.8, fy: out * 0.6, vx: dir * 7, vy: out * 5, noPickup: 0 });
    Object.assign(o, { mode: 'recover', timer: WALL.stun, vx: dir * 4, vy: 0, noPickup: 40, buffer: 0, fireHeld: 0 });
    m.freeze = t.heavyHitstopTicks; m.events.push({ type: 'pickup', by: p.id, speed: 0 }); endLink(m, l, 'made');
  };
  if (b.owner !== o.id) {
    // He shot, or passed, into the wall.
    const held = men.find((p) => p.id === b.owner); if (held) return steal(held);
    const hand = b.owner < 0 && (b.shooter === o.id || b.shooter < 0) && b.z < 2.2 ? men.find((p) => len(b.x - p.x, b.y - p.y) < 1.1) : undefined; if (hand) return steal(hand);
    if (b.owner >= 0 && !theirs(m, l)) return over('end', 6);
    if (b.owner >= 0 || Math.min(...men.map((p) => len(b.x - p.x, b.y - p.y))) > 5.5 || l.age > WALL.wind + 30) return over('broken', 26);
  }
  const gx = -dir * ARENA.halfX - o.x, gy = -o.y, g = len(gx, gy) || 1, ux = gx / g, uy = gy / g, first = Math.sign(ux * (men[0].y - o.y) - uy * (men[0].x - o.x)) || 1;
  let there = 0;
  men.forEach((p, i) => {
    const s = (i ? -1 : 1) * first * 0.68, x = o.x + o.vx * TICK * 2 + ux * 1.3 - uy * s, y = o.y + o.vy * TICK * 2 + uy * 1.3 + ux * s, dx = x - p.x, dy = y - p.y, d = len(dx, dy);
    p.fx = (o.x - p.x) / (len(o.x - p.x, o.y - p.y) || 1); p.fy = (o.y - p.y) / (len(o.x - p.x, o.y - p.y) || 1); m.brains[p.id].windup = 2;
    if (l.age <= WALL.wind) { p.vx *= 0.85; p.vy *= 0.85; return; }
    const v = Math.min(WALL.pace, d / (Math.max(3, WALL.wind + WALL.close - l.age) * TICK)) + 0.7; if (d > 0.05) { p.vx = (dx / d) * v; p.vy = (dy / d) * v; }
    if (d < 0.8) there++;
  });
  if (there === 2 && b.owner === o.id) return steal(men.find((p) => p.role === 'Disruptor')!);
  if (l.age > WALL.wind + 30) over('broken', 26);
}

export function oneTwo(m: Match, l: Link): void {
  const b = m.ball, a = m.players[l.a], q = m.players[l.b];
  if (l.step === 2) {
    if (b.owner !== a.id) return endLink(m, l, a.mode === 'down' || theirs(m, l) ? 'broken' : 'end');
    if (l.age > SHOW.window) endLink(m, l, 'end'); return;
  }
  if (a.mode === 'down' || q.mode === 'down' || theirs(m, l)) return endLink(m, l, 'broken');
  if (b.owner >= 0) return endLink(m, l, 'end');
  if (b.shooter !== (l.step ? q.id : a.id)) return endLink(m, l, 'broken');
  if (l.age > 80) return endLink(m, l, 'end');
  // First time, without looking, into the run.
  if (l.step === 0 && b.z < 2.2 && len(b.x - q.x, b.y - q.y) < 1.35) {
    const time = len(a.x - b.x, a.y - b.y) / SHOW.speed, x = a.x + a.vx * time - b.x, y = a.y + a.vy * time - b.y, d = len(x, y) || 1;
    l.step = 1; Object.assign(b, { shooter: q.id, aftertouch: 0, vx: (x / d) * SHOW.speed, vy: (y / d) * SHOW.speed, vz: 2 }); q.fx = x / d; q.fy = y / d; q.noPickup = 20; a.noPickup = 0;
    m.events.push({ type: 'shot', x: b.x, y: b.y, lob: false, by: q.id, speed: SHOW.speed });
  }
}
