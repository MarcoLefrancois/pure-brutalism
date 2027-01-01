import { bankTo, type Bank } from './bank';
import { SHOW, SLING } from './combos';
import { skillOf } from './skill';
import { TACTICS, longFactor, onceFactor, rushOf, zonePullFactor } from './tactics';
import { GUILLOTINE, LINK, costOf, RELAY, SHOWSTOPPER, SLINGSHOT, TRAP, linkFor, linkOf } from './links';
import { LOOT, PLACES } from './loot';
import type { Squad, Style } from './squads';
import { defaultTuning } from './tuning';
import { EMPTY, calm, keeping, unkept, raging, notchOf, swinging, watchful, dueling, momentOf, roomOf, gripOf, cannon, onceFor, SYNERGY, WATCH, ARENA, KEEPER, SLIDE, BREAKERS, SPOTS, SURGE, LOCKDOWN, charged, sealed, GOAL, SHUTTER, SHUTTERS, shutterAcross, shutterIn, shutterShut, heldBy, NO_INPUT, attackDir, pylonRadius, random, paidMan, rivalOf, startOf, type Grudge, type Input, type Kick, type Match, type Player } from './match';

const len = (x: number, y: number) => Math.sqrt(x * x + y * y);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

type Plan = Required<Omit<Style, 'trailing' | 'posts' | 'door' | 'swing'>> & { /** Called back by the bench: behind the ball without it, and only the Strikers forward with it. */ fold: boolean };
/** No style at all: every number leaves the shape exactly where it was. */
const PLAIN: Plan = { pull: [0.55, 0.22], zone: false, gates: false, bank: false, strays: 0, line: 0, press: false, long: 0, once: 0, fold: false };
/** One-timers: how often a club with a style goes for one when it is on, and the ticks its man takes to see the pass. */
const WILL = 0.25, SEES = 6;
const plans = new WeakMap<Squad, [level: Plan, behind: Plan]>();
/** An order from the bench, over whatever the club does by itself. `line`: metres higher. `strays`: men on a loose ball. `behind`, `rest`: metres behind the ball, without it and with it. */
const CALLED = { line: 3, strays: 3, behind: 3, rest: 4 };
/** How this team plays right now. */
function planOf(m: Match, team: 0 | 1): Plan {
  const own = styleOf(m, team), order = m.orders?.[team]; if (!order) return own;
  return order === 'press' ? { ...own, press: true, line: own.line + CALLED.line, strays: Math.max(own.strays, CALLED.strays) } : { ...own, press: true, fold: true };
}
function styleOf(m: Match, team: 0 | 1): Plan {
  const s = m.squads[team]; if (!s.style) return PLAIN; let l = plans.get(s);
  if (!l) { const { trailing, ...style } = s.style, level = { ...PLAIN, once: WILL, ...style }; plans.set(s, (l = [level, { ...level, ...trailing }])); }
  return l[m.score[team] < m.score[1 - team] ? 1 : 0];
}

/** What the whole team sees this tick, computed once per team. */
interface View { dir: 1 | -1; plan: Plan; mates: Player[]; foes: Player[]; carrier?: Player; ours: boolean; first: number; second: number; bx: number; by: number;
  /** Close to our goal, one more player stands in the line of the shot. */
  guard: number; gx: number; gy: number;
  /** Who goes for the overload on the floor. */
  fetch: number; /** While they rage: whose man is whose, two on one at the most. */ hunts?: Map<number, Player>; /** Who goes for the coin, and for the armour. */ grab: { id: number; x: number; y: number }[]; /** Strays: who runs at a ball that is nobody's. */ pack?: Set<number> }

function look(m: Match, team: 0 | 1): View {
  const mates = m.players.filter((p) => p.team === team), foes = m.players.filter((p) => p.team !== team);
  const b = m.ball, carrier = b.owner >= 0 ? m.players[b.owner] : undefined, ours = carrier?.team === team;
  const bx = b.x + b.vx * 0.3, by = b.y + b.vy * 0.3;
  const rank = mates.filter((p) => !keeping(m, p) && p.mode !== 'down')
    .map((p) => ({ p, d: len(bx - p.x, by - p.y) - (p.role === 'Enforcer' ? 3 : p.role === 'Disruptor' && !carrier ? 1.5 : 0) + (p.role === 'Tank' ? 1.5 : 0) }))
    .sort((q, r) => q.d - r.d || q.p.id - r.p.id);
  const dir = attackDir(m, team), first = rank[0]?.p.id ?? -1, second = rank[1]?.p.id ?? -1;
  let guard = -1, gx = 0, gy = 0;
  if (carrier && !ours) {
    const dx = -dir * ARENA.halfX - carrier.x, d = len(dx, carrier.y);
    if (d < 23 && d > 5) {
      const k = Math.min(4.2, d * 0.45) / d; gx = carrier.x + dx * k + carrier.vx * 0.12; gy = carrier.y * (1 - k) + carrier.vy * 0.12;
      let near = 14; for (const p of mates) { const q = len(p.x - gx, p.y - gy); if (!keeping(m, p) && p.mode === 'free' && p.id !== first && q < near) { near = q; guard = p.id; } }
    }
  }
  // An overload is worth a short trip, for a Playmaker a longer one, never for the man on the ball.
  let fetch = -1; const o = m.overload;
  if (o.spot >= 0 && o.age > -40) {
    const y = SPOTS[o.spot].y; let near = 13;
    for (const p of mates) { const d = len(p.x, p.y - y) - (p.role === 'Playmaker' ? 6 : 0) - (p.attr.INT - 70) * 0.06; if (!keeping(m, p) && p.mode === 'free' && p !== carrier && p.id !== first && p.id !== guard && d < near) { near = d; fetch = p.id; } }
  }
  // Credits and armour: a few strides, for a man who has nothing better to do.
  const grab: View['grab'] = [];
  m.loot?.items.forEach((q, i) => {
    if (q.place < 0 || q.age < -20 || q.age > LOOT.stay - 40) return; const { x, y } = PLACES[q.place]; let near = 9, id = -1;
    for (const p of mates) { const d = len(p.x - x, p.y - y) - (p.role === 'Playmaker' ? 4 : 0) - (i && p.role === 'Tank' ? 2 : 0); if (!keeping(m, p) && p.mode === 'free' && (!i || p.piece === undefined) && p !== carrier && p.id !== first && p.id !== second && p.id !== guard && p.id !== fetch && d < near) { near = d; id = p.id; } }
    if (id >= 0) grab.push({ id, x, y });
  });
  const hunts = raging(m, team) ? share(m, mates, foes, carrier) : undefined;
  const plan = planOf(m, team), sent = b.to !== undefined && m.players[b.to].team === team && m.players[b.shooter]?.team === team;
  // My own man is mine to send. A pass on its way to one of them is nobody's bone.
  const pack = plan.strays && !carrier && !sent && m.phase === 'play' ? new Set(mates.filter((p) => !keeping(m, p) && !p.out && p.mode === 'free' && p.id !== m.active).sort((p, q) => len(bx - p.x, by - p.y) - len(bx - q.x, by - q.y) || p.id - q.id).slice(0, plan.strays).map((p) => p.id)) : undefined;
  return { hunts, pack, dir, plan, mates, foes, carrier, ours, first, second, bx, by, guard, gx, gy, fetch, grab };
}

/** Inputs for every simulated player. The human's slot is filled by the caller. */
export function aiInputs(m: Match): Input[] {
  if (m.freeze > 0) return m.players.map(() => NO_INPUT);
  // Counted here, not in carry(): the human carrier deserves the same grace period.
  if (m.ball.owner >= 0) { const b = m.brains[m.ball.owner], p = m.players[m.ball.owner]; b.held++; b.cornered = Math.abs(p.x) > CORNER.x && Math.abs(p.y) > CORNER.y ? b.cornered + 1 : 0; }
  const views = [look(m, 0), look(m, 1)] as const;
  if (m.grudge && m.phase === 'play' && m.grudge.wait > 0) m.grudge.wait--;
  if (m.bounty && m.phase === 'play' && m.bounty.wait > 0) m.bounty.wait--;
  return m.players.map((p) => {
    if (m.ball.owner !== p.id) m.brains[p.id].held = m.brains[p.id].cornered = 0;
    return think(m, p, views[p.team]);
  });
}

/** Move toward a point, sliding around pylons instead of running into them. */
function go(m: Match, p: Player, x: number, y: number, sprint = false): Input {
  // A shutter that is up, or will be on arrival, is walked around by its nearer end.
  const wall = Math.abs(p.x) < 9 ? shutterAcross(m, p.x, p.y, x, y, Math.min(45, Math.abs(p.x) * 6), 0.7) : -1;
  if (wall >= 0) { const s = SHUTTERS[wall].y; y = s + (p.y >= s ? 1 : -1) * (SHUTTER.half + 1.5); x = p.x * (Math.abs(p.y - y) > 1.2 ? 0.6 : -1); if (Math.abs(p.x) < 1.6 && Math.abs(p.y - y) > 1.2) x = p.x; }
  let dx = x - p.x, dy = y - p.y;
  const d = len(dx, dy);
  if (d < 0.5) return NO_INPUT;
  dx /= d; dy /= d;
  for (const q of m.pylons) {
    const px = q.x - p.x, py = q.y - p.y, along = px * dx + py * dy, off = px * dy - py * dx;
    if (along <= 0 || along > Math.min(d, 4.5) || Math.abs(off) > pylonRadius(q) + 0.8) continue;
    const s = off >= 0 ? 1 : -1; dx -= dy * s * 0.9; dy += (x - p.x) / d * s * 0.9;
  }
  const n = len(dx, dy), pace = Math.min(1, d / 1.5);
  // He stops a little before the end, then rests as long as a man somebody plays: nobody sprints on the breath of one step.
  const low = p.stamina <= 0.12; if (sprint && low && m.squads[p.team].style) p.winded = true;
  return { ...NO_INPUT, x: (dx / n) * pace, y: (dy / n) * pace, sprint: sprint && !low && !p.winded };
}

function think(m: Match, p: Player, v: View): Input {
  const brain = m.brains[p.id];
  if (brain.cooldown > 0) brain.cooldown--;
  const own = linkOf(m, p.id);
  if (own) {
    if (own.kind !== SHOWSTOPPER || own.step !== 2 || own.a !== p.id || m.ball.owner !== p.id) return NO_INPUT;
    // The return of a one-two is struck at once, away from the keeper.
    const foe = v.foes.find((o) => o.role === 'Goalkeeper')!; return aimed(m, p, v.dir * ARENA.halfX, (foe.y > 0 ? -1 : 1) * (1.6 + random(m) * 1.3), 34, false);
  }
  if (p.mode !== 'free') { brain.windup = 0; return p.mode === 'tackle' && brain.legs ? { ...NO_INPUT, fire: true, strike: true } : NO_INPUT; }
  brain.legs = false;
  const d = dueling(m); if (d && d.men[p.team] === p.id) return { ...NO_INPUT, strike: momentOf(d) + 1 === Math.round(d.nerve[p.team] * skillOf(m, p).drop) };
  if (m.phase !== 'play') return go(m, p, Math.min(m.squads[p.team].style?.posts ? startOf(m, p) : p.home[0], -3) * v.dir, p.home[1] * v.dir);
  if (m.ball.owner === p.id) return carry(m, p, v);
  if (m.ball.to === p.id && first(m, p, v)) return { ...NO_INPUT, strike: true };
  if (m.geometry?.to === p.id) { const at = gather(m, p); if (at) return at; }
  if (keeping(m, p)) return keep(m, p, v);
  if (v.hunts) { const at = rage(m, p, v); if (at) return at; }
  if (m.bounty && paidMan(m, p)) { const at = stalk(m, p, v, m.bounty); if (at) return at; }
  if (m.grudge && rivalOf(m) === p) { const at = stalk(m, p, v, m.grudge); if (at) return at; }
  if (v.pack?.has(p.id)) { const t = Math.min(STRAYS.lead, len(m.ball.x - p.x, m.ball.y - p.y) / 9); return go(m, p, clamp(m.ball.x + m.ball.vx * t, -28, 28), clamp(m.ball.y + m.ball.vy * t, -16, 16), true); }
  if (p.id === v.fetch) return go(m, p, 0, SPOTS[m.overload.spot].y, true);
  const loose = v.grab.find((q) => q.id === p.id); if (loose) return go(m, p, loose.x, loose.y, true);
  if (!v.carrier) {
    if (p.id === v.first) return go(m, p, v.bx, v.by, len(v.bx - p.x, v.by - p.y) > 5);
    if (p.id === v.second && (p.role === 'Enforcer' || p.role === 'Disruptor')) return go(m, p, v.bx, v.by, true);
  } else if (!v.ours) {
    // Two men in front of him, in their own third: shut the door.
    if (brain.cooldown === 0 && (p.role === 'Disruptor' || p.role === 'Tank') && m.brains[v.carrier.id].held > 14 && linkFor(m, p)?.kind === TRAP && random(m) < p.attr.INT * LINK.wit) return { ...NO_INPUT, link: true };
    const jaws = squeeze(m, p, v); if (jaws) return jaws;
    if (p.id === v.first) return hunt(m, p, v.carrier);
    if (p.id === v.guard) return go(m, p, v.gx, v.gy, len(v.gx - p.x, v.gy - p.y) > 1.5);
    // The second man cuts the way to goal instead of piling in, unless he is a hunter by trade.
    if (p.id === v.second && (p.role === 'Enforcer' || v.plan.press)) return hunt(m, p, v.carrier);
    if (p.id === v.second && p.role !== 'Striker') return go(m, p, v.carrier.x - v.dir * 6, v.carrier.y * 0.75, true);
    const rough = bully(m, p, v); if (rough) return rough;
  }
  else { const near = support(m, p, v); if (near) return near; }
  return shape(m, p, v);
}

/** The pass comes to him round by a wall: he goes where it will be, never where it is. Once it has turned, he steps into its path. */
function gather(m: Match, p: Player): Input | undefined {
  const g = m.geometry!, b = m.ball, v = len(b.vx, b.vy); if (b.owner >= 0 || b.shooter < 0 || m.players[b.shooter].team !== p.team || v < 4) return undefined;
  if (g.fresh) return go(m, p, g.x, g.y, len(g.x - p.x, g.y - p.y) > 2);
  const ux = b.vx / v, uy = b.vy / v, along = (p.x - b.x) * ux + (p.y - b.y) * uy; if (along < -1) return undefined;
  return go(m, p, clamp(b.x + ux * along, -28, 28), clamp(b.y + uy * along, -15.8, 15.8), true);
}

/** The pass is for him, near their goal: does he strike it as it comes? One look at each pass, once he has seen it leave. My team-mates wait for my word. */
function first(m: Match, p: Player, v: View): boolean {
  if (!v.plan.once || m.ball.once !== undefined || m.ball.aftertouch !== 40 - SEES || onceFor(m) !== p || m.players[m.active]?.team === p.team || sealed(m, v.dir)) return false;
  const gx = v.dir * ARENA.halfX, keeper = v.foes.find((o) => o.role === 'Goalkeeper');
  const sq = m.squads[p.team], onceK = sq.tactics ? onceFactor(p.attr.INT, sq.chemistry) * (calm(m, p.team) ? TACTICS.calmOnce : 1) : 1;
  return len(gx - p.x, p.y) < rangeOf(p) + 3 && lane(v.foes.filter((o) => o !== keeper || !keeping(m, o)), p.x, p.y, gx, 0) > 0.8 && random(m) < v.plan.once * onceK * skillOf(m, p).once;
}
/** From how far out he fancies a shot. */
const rangeOf = (p: Player) => 9 + 8 * (p.role === 'Striker' ? 1 : p.role === 'Playmaker' ? 0.75 : 0.6);

/** Somebody has the ball where a move is possible: the man it takes comes within reach. */
function support(m: Match, p: Player, v: View): Input | undefined {
  const o = v.carrier!, up = o.x * v.dir, d = len(p.x - o.x, p.y - o.y);
  // He has to arrive with breath left: he only sprints on what the move will not need.
  const spare = p.stamina > costOf(m, p.team) + 0.15;
  if (m.links[p.team] || p.stamina < costOf(m, p.team) || o.stamina < costOf(m, p.team) || d > LINK.call) return undefined;
  const throws = Math.abs(up) < SLING.middle + 3 && ((p.role === 'Tank' && o.role === 'Striker') || (p.role === 'Striker' && o.role === 'Tank'));
  if (throws) { const s = p.y >= o.y ? 1 : -1; return go(m, p, clamp(o.x + o.vx * 0.25, -28, 28), clamp(o.y + s * 2.6, -15.5, 15.5), spare); }
  const eye = (q: Player) => q.role === 'Striker' || q.role === 'Playmaker', gate = v.dir * ARENA.halfX;
  if (len(gate - o.x, o.y) < SHOW.near + 4 && ((p.star && eye(o)) || (o.star && eye(p)))) { const s = p.y >= o.y ? 1 : -1; return go(m, p, clamp(o.x + v.dir * 3, -24, 24), clamp(o.y + s * 7, -13, 13), spare); }
  return undefined;
}

/** Given up after this long: a chase across the whole floor is no longer a threat. */
const CHASE = 300;
/** A man with a score to settle leaves his place and charges the one the person controls, ball or no ball.
 * Same speed, same strength, same warning before the blow as anybody else. While he does, his team plays one short. */
function stalk(m: Match, p: Player, v: View, g: Grudge): Input | undefined {
  if (g.wait > 0) return undefined;
  const brain = m.brains[p.id], prey = g.on === undefined ? undefined : m.players.find((q) => q.team !== p.team && q.number === g.on && !q.out); if (g.on !== undefined && !prey) return undefined;
  const o = prey ?? m.players[m.active] ?? (v.carrier && !v.ours ? v.carrier : nearestMan(v.foes, p));
  if (!o || keeping(m, o) || o.mode === 'down' || ++g.chase > CHASE) { if (g.chase > CHASE) { g.wait = g.every; g.chase = 0; } brain.windup = 0; return undefined; }
  const d = len(o.x - p.x, o.y - p.y), lead = Math.min(0.35, d / 30), run = go(m, p, o.x + o.vx * lead, o.y + o.vy * lead, true), skill = skillOf(m, p);
  if (brain.windup > 0) {
    if (--brain.windup === 0) { g.wait = g.every; g.chase = 0; brain.cooldown = 90; return { ...run, strike: true }; }
    return { ...run, x: run.x * 0.5, y: run.y * 0.5, sprint: false };
  }
  // The carrier keeps his moment to look up, whoever is coming.
  if (d < 3.4 && p.strikeHeld === 0 && (m.ball.owner !== o.id || m.brains[o.id].held > 20 + skill.grace)) brain.windup = 13 + skill.tell;
  return run;
}
/** A whole club in a rage. `grab`: metres from which a man still picks up a ball that is nobody's. `rest`: ticks between two lunges, so one blow each in a rage.
 * Measured on 2026-12-25: with a lunge every 70 ticks they won 99 matches in a hundred and had nine men carried off in each. */
export const RAGE = { grab: 2, rest: 480 };
/** To each the nearest man on his feet, two on one at the most. Not the keeper, neither theirs nor ours, nor the one the person controls. */
function share(m: Match, mates: Player[], foes: Player[], carrier?: Player): Map<number, Player> {
  const on = new Map<number, Player>(), taken = new Map<number, number>(), up = foes.filter((q) => !keeping(m, q) && !q.out && q.mode !== 'down' && q.mode !== 'air');
  const pairs = mates.filter((p) => p.role !== 'Goalkeeper' && !p.out && p.mode === 'free' && p !== carrier && p.id !== m.active).flatMap((p) => up.map((q) => ({ p, q, d: len(q.x - p.x, q.y - p.y) }))).sort((a, b) => a.d - b.d || a.p.id - b.p.id || a.q.id - b.q.id);
  for (const { p, q } of pairs) if (!on.has(p.id) && (taken.get(q.id) ?? 0) < 2) { on.set(p.id, q); taken.set(q.id, (taken.get(q.id) ?? 0) + 1); }
  return on;
}
/** He runs at his man, ball or no ball, and gives the same warning as anybody before the blow. */
function rage(m: Match, p: Player, v: View): Input | undefined {
  const o = v.hunts!.get(p.id), brain = m.brains[p.id]; if (!v.carrier && len(m.ball.x - p.x, m.ball.y - p.y) < RAGE.grab) return go(m, p, v.bx, v.by, true); if (!o) return undefined;
  const d = len(o.x - p.x, o.y - p.y), lead = Math.min(0.35, d / 30), run = go(m, p, o.x + o.vx * lead, o.y + o.vy * lead, true), skill = skillOf(m, p);
  if (brain.windup > 0) { if (--brain.windup === 0) { brain.cooldown = RAGE.rest; return { ...run, strike: true }; } return m.active === o.id ? { ...run, x: run.x * 0.5, y: run.y * 0.5, sprint: false } : run; }
  if (d < 3.4 && brain.cooldown === 0 && p.strikeHeld === 0 && (m.ball.owner !== o.id || m.brains[o.id].held > 20 + skill.grace)) brain.windup = (m.active === o.id ? 13 : 9) + skill.tell;
  return run;
}
const nearestMan = (l: Player[], p: Player) => l.filter((q) => q.role !== 'Goalkeeper' && !q.out && q.mode === 'free').reduce<Player | undefined>((b, q) => (b && len(b.x - p.x, b.y - p.y) <= len(q.x - p.x, q.y - p.y) ? b : q), undefined);

/** Close in, telegraph, lunge. The warning is longer against a person, so the hit can be read and dodged. */
function hunt(m: Match, p: Player, o: Player): Input {
  const brain = m.brains[p.id], d = len(o.x - p.x, o.y - p.y), lead = Math.min(0.35, d / 30), skill = skillOf(m, p);
  // With the goal at their back, defenders stop waiting for a clean chance.
  const danger = len(o.x + attackDir(m, p.team) * ARENA.halfX, o.y) < 22;
  const run = go(m, p, o.x + o.vx * lead, o.y + o.vy * lead, d > 3.5 || p.role === 'Enforcer');
  if (brain.windup > 0) {
    if (--brain.windup === 0) { brain.cooldown = Math.round((200 - (p.attr.AGR - 50) * 1.8) * (danger ? 0.4 : 0.8)); return { ...run, strike: true }; }
    return m.active === o.id && !run.sprint ? { ...run, x: run.x * 0.5, y: run.y * 0.5 } : run;
  }
  // A thinking man lets the charge run out. Tanks and Enforcers find out the hard way.
  if (charged(m) === o.team && p.attr.INT > 65 && m.power[o.team][SURGE] > 25) return d < 3 ? { ...run, x: 0, y: 0, sprint: false } : run;
  // A Disruptor who is being left behind goes for the legs. It is his trade, and nobody else's habit.
  if (p.role === 'Disruptor' && d > 3.6 && d < SLIDE.far && brain.cooldown === 0 && p.strikeHeld === 0 && m.brains[o.id].held > 30 && ((o.x - p.x) * p.fx + (o.y - p.y) * p.fy) / d > 0.8) {
    // He charges, and goes down only if the charge would miss.
    brain.legs = true; brain.cooldown = danger ? 150 : 260; return { ...run, strike: true };
  }
  // The carrier gets a moment to look up before anyone may launch.
  if (d < 3.4 && brain.cooldown === 0 && p.strikeHeld === 0 && m.brains[o.id].held > 20 + skill.grace) brain.windup = (m.active === o.id ? (danger ? 10 : 13) : 9) + skill.tell;
  return run;
}

/** Tank and Enforcer look for each other around the carrier: one on each side, then both at once. */
function squeeze(m: Match, p: Player, v: View): Input | undefined {
  if (p.role !== 'Tank' && p.role !== 'Enforcer') return undefined;
  const o = v.carrier!, brain = m.brains[p.id], d = len(p.x - o.x, p.y - o.y);
  // Same courtesy as a plain tackle: the carrier gets a moment to look up. A spell without trying keeps it an event.
  if (d < LINK.reach * roomOf(m, p.team) && brain.cooldown === 0 && m.brains[o.id].held > 20 && linkFor(m, p)?.kind === GUILLOTINE) {
    if (random(m) < p.attr.AGR * LINK.nerve) return { ...NO_INPUT, link: true };
  }
  if (p.id === v.first || d > 13 || p.stamina < costOf(m, p.team) || keeping(m, o)) return undefined;
  const q = v.mates.find((r) => r !== p && r.mode === 'free' && r.role !== p.role && (r.role === 'Tank' || r.role === 'Enforcer') && len(r.x - o.x, r.y - o.y) < 6);
  if (!q) return undefined;
  const qx = o.x - q.x, qy = o.y - q.y, e = len(qx, qy) || 1;
  // As in support(): a sprint that eats the breath of the move makes him give up and turn back. A club without a style keeps the old way, that of the recorded matches.
  return go(m, p, clamp(o.x + (qx / e) * 3.6 + o.vx * 0.2, -28, 28), clamp(o.y + (qy / e) * 3.6 + o.vy * 0.2, -16, 16), !m.squads[p.team].style || p.stamina > costOf(m, p.team) + 0.15);
}

/** No fouls: Enforcers and Tanks also hit people who do not have the ball. */
function bully(m: Match, p: Player, v: View): Input | undefined {
  if ((p.role !== 'Enforcer' && p.role !== 'Tank') || m.brains[p.id].cooldown > 0) return undefined;
  const o = v.foes.find((q) => q.mode === 'free' && len(q.x - p.x, q.y - p.y) < 2.8);
  if (!o || random(m) > p.attr.AGR * 0.0003) return undefined;
  m.brains[p.id].cooldown = 420;
  return { ...go(m, p, o.x, o.y), strike: true };
}

/** A club that lives round the shutters. `go`: ticks before one closes when those who wait at it leave; `wait`: how long before that they come. `reach`: metres to the halfway line from which a man on his way anywhere goes through one, `carry` the same with the ball, and `lean` how strongly. `far`: past this, their goal comes first. */
export const GATE = { go: 42, wait: 200, reach: 12, carry: 14, lean: 1.2, far: 8 };
/** The nearest shutter he can still make before it closes, going this way. */
function gateFor(m: Match, p: Player, way: number, reach: number): { y: number } | undefined {
  const x = p.x * way; if (x > -0.2 || x < -reach) return undefined; let best: { y: number } | undefined, near = reach + 2;
  SHUTTERS.forEach((s, i) => { const y = clamp(p.y, s.y - SHUTTER.half + 0.9, s.y + SHUTTER.half - 0.9), d = len(x, y - p.y); if (d < near && shutterIn(m, i) >= 6 + d * 7.5) { near = d; best = { y }; } });
  return best;
}
/** Our ball, and he is one of the four on the two lanes: he waits at the door, and leaves as it closes. */
function door(m: Match, p: Player, v: View): Input | undefined {
  const i = SHUTTERS.findIndex((s) => Math.abs(p.home[1] * v.dir - s.y) < 1); if (i < 0 || v.carrier!.x * v.dir > GATE.far) return undefined;
  const { y } = SHUTTERS[i], t = shutterIn(m, i), x = p.x * v.dir, off = Math.abs(p.y - y);
  if (t > 0 && t <= GATE.go && x < 0.6 && x > -5 && off < SHUTTER.half) return go(m, p, v.dir * 9, clamp(p.y, y - 2, y + 2), true);
  if (t > GATE.go && t < GATE.wait && x < 3 && x > -14) return go(m, p, -2.6 * v.dir, y + (p.home[0] > 0 ? 1.2 : -1.2), Math.abs(x + 2.6) > 5 || off > 5);
  return undefined;
}

/** `lead`: seconds ahead of the ball the strays run, at the most. */
export const STRAYS = { lead: 0.3 };
/** Where a keeper who has left his goal plays: in front of everybody. */
const FORWARD: [number, number] = [14, 0];
/** Metres higher the notch of the clock puts him. The first few of a club that keeps a guard never leave it. */
const doorOf = (m: Match, p: Player): number => { const d = m.squads[p.team].style?.door; return d && p.id % 9 > d.stay ? d.line[notchOf(m, p.team)] : 0; };
/** Metres higher while the pendulum swings. */
const swingOf = (m: Match, p: Player): number => (swinging(m, p.team) ? m.squads[p.team].style!.swing!.line : 0);
/** Formation, stretched toward the ball. Each role bends it in its own way. */
function shape(m: Match, p: Player, v: View): Input {
  if (v.plan.gates && v.ours) { const at = door(m, p, v); if (at) return at; }
  const b = m.ball, bx = b.x * v.dir, [hx, hy] = p.role === 'Goalkeeper' ? FORWARD : p.home, brain = m.brains[p.id];
  const zoneK = m.squads[p.team].tactics && v.plan.zone ? zonePullFactor(p.attr.INT) : 1;
  let x = hx * 0.8 + bx * v.plan.pull[0] * zoneK + (v.ours ? 5 : -5) + v.plan.line + doorOf(m, p) + swingOf(m, p), y = hy * v.dir * (v.ours ? 1.1 : 0.8) + b.y * v.plan.pull[1] * zoneK;
  if (v.ours && (p.role === 'Striker' || p.role === 'Playmaker')) {
    if (--brain.roam < -70) brain.roam = 40 + Math.floor(random(m) * 60);
    y += (brain.roam > 0 ? 3.2 : -3.2); if (p.role === 'Striker') x += 3;
    // Break into the space near a breaker the team does not hold yet.
    BREAKERS.forEach((q, i) => { const d = Math.abs(q.x - x * v.dir); if (m.breakers[i] !== p.team && d < 9 && q.y * y > 0) y += Math.sign(q.y) * 2.5 * (1 - d / 9); });
  }
  if (!v.plan.zone && !v.ours && v.carrier && (p.role === 'Disruptor' || p.role === 'Tank' || p.role === 'Playmaker')) {
    // Stand between the most dangerous free opponent and the ball (Disruptor) or the goal (Tank).
    let worst: Player | undefined, best = 11;
    for (const o of v.foes) { if (o === v.carrier) continue; const d = len(o.x - x * v.dir, o.y - y); if (d < best) { best = d; worst = o; } }
    if (worst) {
      const lane = p.role === 'Disruptor' ? 0.3 : 0, gx = p.role === 'Tank' ? 0.22 : 0.06;
      if (p.role === 'Disruptor' && worst.x * v.carrier.x < 0) {
        // The pass has to cross the halfway line: wait where it can, at the end of a shutter that is up.
        let at = worst.y + ((v.carrier.y - worst.y) * -worst.x) / (v.carrier.x - worst.x);
        SHUTTERS.forEach((q, i) => { if (shutterShut(m, i, 20) && Math.abs(at - q.y) < SHUTTER.half + 0.6) at = q.y + (at >= q.y ? 1 : -1) * (SHUTTER.half + 1.2); });
        return go(m, p, Math.sign(worst.x) * 1.8, clamp(at, -15.5, 15.5), true);
      }
      x = (worst.x + (v.carrier.x - worst.x) * lane) * v.dir; x += (-ARENA.halfX - x) * gx; y = worst.y + (v.carrier.y - worst.y) * lane - worst.y * gx;
    }
  }
  if (v.plan.fold && (!v.ours || p.role !== 'Striker')) x = Math.min(x, bx - (v.ours ? CALLED.rest : CALLED.behind));
  x = clamp(x, -25, 25); y = clamp(y, -15.5, 15.5);
  const far = len(x * v.dir - p.x, y - p.y);
  if (v.plan.gates && far > 4 && x * v.dir * p.x < 0) { const way = p.x < 0 ? 1 : -1, g = gateFor(m, p, way, GATE.reach); if (g) return go(m, p, way * 2, g.y, far > 6); }
  return go(m, p, x * v.dir, y, far > 8);
}

function keep(m: Match, p: Player, v: View): Input {
  const b = m.ball, gx = -v.dir * ARENA.halfX, bx = b.x - gx, d = len(bx, b.y);
  if (!v.carrier && d < 7 && len(b.vx, b.vy) < 14) return go(m, p, b.x, b.y, true);
  // A carrier who walks into the box: the keeper comes off his line and goes down at the feet, hands on the ball.
  if (v.carrier && !v.ours && d < 8.5) {
    const o = v.carrier, near = len(o.x - p.x, o.y - p.y), run = go(m, p, o.x + o.vx * 0.12, o.y + o.vy * 0.12, true);
    if (near < 3 && m.brains[p.id].cooldown === 0 && p.strikeHeld === 0) { m.brains[p.id].cooldown = 75; return { ...run, dive: { vy: 0, z: 0, feet: true } }; }
    if (near < 6) return run;
  }
  // Eyes first: nothing moves until he has read the shot, sooner for a sharper mind. A good finish from close in beats him.
  const seen = b.aftertouch === 0 || 40 - b.aftertouch >= KEEPER.react - p.attr.INT * 0.12;
  // Dives when the ball will pass beyond a step's reach.
  if (b.owner < 0 && b.vx * v.dir < -13) {
    const time = (p.x - b.x) / b.vx;
    // Set, feet still, while the shot is being read. Then one leap: he does not run under a ball already on its way.
    if (!seen && time > 0) return NO_INPUT;
    if (time > 0.03 && time < 0.42) {
      const y = b.y + b.vy * time, z = Math.max(0.2, b.z + b.vz * time - 13 * time * time), miss = y - p.y;
      if (Math.abs(miss) > 0.85 && Math.abs(y) < GOAL.half + 0.5 && z < GOAL.height + 0.4) return { ...NO_INPUT, dive: { vy: Math.sign(miss) * clamp((Math.abs(miss) - 0.9) / time, 3, KEEPER.leap), z } };
      if (time < 0.25) return NO_INPUT;
    }
  }
  // On the line from the ball to the middle of the goal: tight to the post for a narrow angle, further out when play is far.
  const out = d > 20 ? 3.2 : 2.4; let y = (b.y / Math.max(d, 1)) * out;
  // Reads a shot by projecting it onto the goal line; a sharper mind reads it sooner.
  if (seen && b.owner < 0 && b.vx * v.dir < -8) {
    const time = (p.x - b.x) / b.vx;
    if (time > 0 && time < 0.35 + p.attr.INT * 0.006) y = b.y + b.vy * time;
  }
  return go(m, p, gx + v.dir * Math.max(1.1, (Math.abs(bx) / Math.max(d, 1)) * out), clamp(y, -GOAL.half - 0.2, GOAL.half + 0.2), true);
}

const nearest = (list: Player[], x: number, y: number) => list.reduce((best, o) => (o.mode === 'down' ? best : Math.min(best, len(o.x - x, o.y - y))), 99);
/** Distance from the closest opponent to the path of a pass. */
function lane(foes: Player[], x: number, y: number, tx: number, ty: number): number {
  const dx = tx - x, dy = ty - y, l2 = dx * dx + dy * dy || 1;
  return foes.reduce((best, o) => {
    if (o.mode === 'down') return best;
    const k = clamp(((o.x - x) * dx + (o.y - y) * dy) / l2, 0, 1);
    return k < 0.08 ? best : Math.min(best, len(o.x - x - dx * k, o.y - y - dy * k));
  }, 99);
}

function aimed(m: Match, p: Player, tx: number, ty: number, speed: number, lob: boolean, pass = false, to?: number): Input {
  const sq = m.squads[p.team], rush = pass && sq.tactics?.strategy === 'tempo' ? rushOf(sq.chemistry) * (calm(m, p.team) ? TACTICS.calmSpread : 1) : 1;
  const spread = (100 - p.attr.THR) * 0.0032 * rush, dx = tx - p.x, dy = ty - p.y, d = len(dx, dy) || 1;
  const e = (random(m) + random(m) - 1) * spread, x = dx / d - (dy / d) * e, y = dy / d + (dx / d) * e, n = len(x, y);
  const kick: Kick = { x: x / n, y: y / n, speed: speed * (1 + (p.attr.THR - 70) * 0.005) * (pass ? gripOf(m, p.team, SYNERGY.throw) * (lob ? 1 : watchful(m, p.team, WATCH.pass)) : cannon(m, p.team)), lob, to };
  return { ...NO_INPUT, kick };
}

const ROOM = 1.3;
/** As far as a dribble ever aims. */
const EDGE = { x: 29, y: 16 };
/** Past it on both sides a man is in the corner, with nowhere left to run. Wider than EDGE: three opponents hold him just short of it, at 28.7. */
const CORNER = { x: 28, y: 15.5 };
/** Ticks in the corner before he takes any pass there is. Longer than a carrier who gets out by himself ever stays: 70 in 1 800 matches. */
const TRAPPED = 90;
/** How far a carrier goes out of his way for the third breaker: with x1.5 in hand, the goal comes first. */
const CROWN = 12;
/** The closest breaker the team does not hold, with no shutter in the way. */
function breakerFor(m: Match, p: Player, range: number): { x: number; y: number } | undefined {
  let best: { x: number; y: number } | undefined, near = range;
  BREAKERS.forEach((q, i) => { const d = len(q.x - p.x, q.y - p.y); if (m.breakers[i] !== p.team && d < near && shutterAcross(m, p.x, p.y, q.x, q.y) < 0) { near = d; best = q; } });
  return best;
}

function carry(m: Match, p: Player, v: View): Input {
  const brain = m.brains[p.id];
  const gx = v.dir * ARENA.halfX, gd = len(gx - p.x, p.y), press = nearest(v.foes, p.x, p.y), keeper = keeping(m, p), empty = unkept(m, p.team ? 0 : 1);
  // Steel in front of their goal: keep the ball, turn a breaker, come back when it drops.
  const shut = sealed(m, v.dir) && m.power[p.team ? 0 : 1][LOCKDOWN] > 20;
  // Simulated players let a carrier look up before they launch; a person does not. So a person closing in is
  // answered sooner, more often by a sharper mind, and never every time: hits must keep landing.
  const boss = m.players[m.active], hot = !keeper && !!boss && boss.team !== p.team && boss.mode === 'free' && len(boss.x - p.x, boss.y - p.y) < 4.5;
  if (brain.held === 1) brain.alert = random(m) < 0.38 + (p.attr.INT - 50) * 0.008;
  const think = keeper ? 34 : skillOf(m, p).dwell + (hot && brain.alert ? 9 + Math.round((90 - p.attr.INT) * 0.25) : 24 + Math.round((90 - p.attr.INT) * 0.5));
  // Two men closing at once: a sharp carrier sees it and gets rid of the ball. One look, one chance.
  const jaws = m.links[p.team ? 0 : 1], blind = (jaws?.kind === GUILLOTINE || jaws?.kind === TRAP) && jaws.at === p.id;
  if (blind && jaws.age === (jaws.kind === TRAP ? 6 : LINK.wind - 5) && random(m) < 0.25 + (p.attr.INT - 50) * 0.01) {
    const out = bestPass(m, p, v); return out ? aimed(m, p, out.x, out.y, out.lob ? 23 : 32, out.lob, true) : aimed(m, p, p.x + v.dir * 14, p.y > 0 ? 13 : -13, 23, true);
  }
  if (!blind && brain.held >= think && (brain.held - think) % (hot && brain.alert ? 6 : 10) === 0) {
    if (!keeper && !shut) {
      // Near goal the star and his partner look for each other before anyone shoots.
      const l = linkFor(m, p), q = l && m.players[l.b];
      if (l && q && l.kind === SHOWSTOPPER && lane(v.foes, p.x, p.y, q.x, q.y) > 1.1 && lane(v.foes, q.x, q.y, p.x + v.dir * 3, p.y) > 1.1 && random(m) < LINK.show) return { ...NO_INPUT, link: true };
    }
    if (!keeper && !shut && gd < (empty ? EMPTY.shot : rangeOf(p) + (charged(m) === p.team ? 4 : 0))) {
      const foe = v.foes.find((o) => o.role === 'Goalkeeper')!;
      // How far from the keeper each corner would pass. No room on either side: go closer rather than shoot at his chest.
      const room = (ty: number) => { const k = (foe.x - p.x) / (gx - p.x); return k > 0 && k < 1 ? Math.abs(p.y + (ty - p.y) * k - foe.y) : 9; };
      const looks = random(m) < skillOf(m, p).eye, side = looks ? (room(2.7) >= room(-2.7) ? 1 : -1) : foe.y > 0 ? -1 : 1, ty = side * (empty ? random(m) * 1.4 : looks ? 1.9 + random(m) * 1.2 : 1.4 + random(m) * 1.5);
      if ((!looks || room(ty) > ROOM || press < 2 || random(m) < 0.15) && lane(v.foes.filter((o) => o !== foe || !keeping(m, o)), p.x, p.y, gx, ty) > 0.8 && random(m) < 0.75) return aimed(m, p, gx, ty, 34, gd > 9 && random(m) < 0.2);
    }
    if (!keeper && !shut) {
      const l = linkFor(m, p), q = l && m.players[l.b];
      if (l && q && l.kind === RELAY && lane(v.foes, p.x, p.y, l.x, l.y) > 1 && lane(v.foes, l.x, l.y, q.x + v.dir * 4, q.y) > 1.1 && random(m) < 0.7) return { ...NO_INPUT, link: true };
      if (l && l.kind === SLINGSHOT && press > 2 && nearest(v.foes, l.x, l.y) > 3 && random(m) < LINK.hurl) return { ...NO_INPUT, link: true };
    }
    // Pinball specialists take a free bank shot when nobody is on them.
    if ((p.role === 'Striker' || p.role === 'Playmaker') && press > 4 && random(m) < 0.4) {
      const q = m.pylons.find((k) => k.hits < 3 && (k.x - p.x) * v.dir > 0 && len(k.x - p.x, k.y - p.y) < 9);
      if (q) return aimed(m, p, q.x, q.y, 28, false, true);
    }
    // Two or three breakers change what every goal is worth. The bank shot gives the ball up, so it needs room.
    // One already thrown is a clock running: the second has to follow before it springs back.
    const chain = heldBy(m, p.team) >= 1;
    if (!keeper && press > (chain ? 1.8 : 2.5) && gd > (chain ? 11 : 15)) {
      const mine = heldBy(m, p.team), foes = heldBy(m, p.team ? 0 : 1);
      const will = (p.role === 'Playmaker' ? 0.8 : p.role === 'Striker' ? 0.5 : 0.4) + (foes >= 2 ? 0.6 : mine === 1 ? 0.5 : 0) - (mine === 2 && foes === 0 && gd < 14 ? 0.25 : 0);
      const q = breakerFor(m, p, foes >= 2 || mine === 1 ? 21 : 16);
      if (q && lane(v.foes, p.x, p.y, q.x, q.y) > 0.9 && random(m) < will) return aimed(m, p, q.x, q.y, 32, false, true);
    }
    const pass = bestPass(m, p, v), round = v.plan.bank && !keeper ? bestBank(m, p, v) : undefined;
    // From the corner every pass goes backward and rates too low: any of them beats standing there.
    const need = keeper || brain.cornered > TRAPPED ? -99 : hot && brain.alert ? 0 : press < 3 ? 1 : p.role === 'Playmaker' ? 5.5 : 7.5;
    if (v.plan.bank && !keeper && !shut && gd < BANK.shot && press < 5) { const at = bankShot(m, p, v, gx); if (at) return at; }
    if (round && round.value > need + BANK.need && (!pass || pass.lob || round.value > pass.value + BANK.over)) return banked(m, p, round);
    if (pass && pass.value > need) return aimed(m, p, pass.x, pass.y, pass.lob ? 23 : Math.min(34, 21 + pass.d * 0.6), pass.lob, true, v.plan.once ? pass.to : undefined);
    if (keeper && brain.held > 90) return aimed(m, p, p.x + v.dir * 20, p.y > 0 ? 12 : -12, 23, true);
  }
  if (keeper) return go(m, p, gx * -0.86, 0);
  // Dribble: toward goal, pushed away from whoever stands in front. Tanks barely care.
  let x = gx * (shut ? 0.55 : 1) - p.x, y = -p.y * 0.7; const n = len(x, y) || 1; x /= n; y /= n;
  const got = heldBy(m, p.team), want = gd > (got ? 13 : 18) && (p.role === 'Playmaker' || got || heldBy(m, p.team ? 0 : 1) >= 2) ? breakerFor(m, p, got === 2 ? CROWN : 20) : undefined;
  if (want) { const d = len(want.x - p.x, want.y - p.y); x = x * 0.7 + ((want.x - p.x) / d) * 0.4; y = y * 0.7 + ((want.y - p.y) / d) * 0.4; }
  if (v.plan.gates) { const g = gateFor(m, p, v.dir, GATE.carry); if (g) { const qx = v.dir * 2 - p.x, qy = g.y - p.y, d = len(qx, qy) || 1; x = (qx / d) * GATE.lean; y = (qy / d) * GATE.lean; } }
  // An overload within a few strides is picked up on the way.
  const o = m.overload; if (o.spot >= 0 && o.age > -25 && gd > 14) { const qx = -p.x, qy = SPOTS[o.spot].y - p.y, d = len(qx, qy); if (d < 7 && d > 0) { x += (qx / d) * 1.3; y += (qy / d) * 1.3; } }
  const fear = p.role === 'Tank' ? 0.5 : p.role === 'Striker' ? 2 : 1.4;
  for (const o of v.foes) {
    const dx = p.x - o.x, dy = p.y - o.y, d = len(dx, dy);
    if (o.mode === 'down' || d > 6 || d === 0 || -dx * v.dir < -1.5) continue;
    x += (dx / d) * (fear / (d + 0.6)) * 0.6; y += ((dy === 0 ? 1 : dy) / d) * (fear / (d + 0.6)) * 1.5;
  }
  return go(m, p, clamp(p.x + x * 6, -EDGE.x, EDGE.x), clamp(p.y + y * 6, -EDGE.y, EDGE.y), press > 2.5 || gd < 12);
}

/** Clubs that play off the walls. `speed`: m/s of the throw. `shot`: metres from goal within which he tries one round by a wall. `clear`: metres an opponent has to be from its path. `shut`: under this, the straight line to a mate counts as closed. `need`, `over`: how much better than nothing, and than the straight pass, it has to be. */
export const BANK = { speed: 33, shot: 20, clear: 1.2, shut: 2.6, need: -4, over: -2.5 };
/** Close enough, and the straight way to goal is closed: round by the steel, into the side the keeper leaves. */
function bankShot(m: Match, p: Player, v: View, gx: number): Input | undefined {
  const keeper = v.foes.find((o) => o.role === 'Goalkeeper')!, rest = v.foes.filter((o) => o !== keeper); if (lane(rest, p.x, p.y, gx, 0) > 0.8) return undefined;
  const speed = paceOf(p, 34), way = bankTo(m, p.team, rest, gx, (keeper.y > 0 ? -1 : 1) * 1.9, 0, 0, speed, defaultTuning);
  return way && way.clear > 0.9 && random(m) < 0.6 ? thrown(m, p, way, speed) : undefined;
}
/** The mate best reached round by a wall, among those the straight line does not reach. */
function bestBank(m: Match, p: Player, v: View): (Bank & { value: number; to: number }) | undefined {
  let best: ReturnType<typeof bestBank>; const speed = paceOf(p, BANK.speed);
  for (const o of v.mates) {
    if (o === p || o.mode !== 'free' || keeping(m, o)) continue;
    const d = len(o.x - p.x, o.y - p.y); if (d < 6 || d > 30 || (lane(v.foes, p.x, p.y, o.x, o.y) >= BANK.shut && shutterAcross(m, p.x, p.y, o.x, o.y, 30) < 0)) continue;
    const way = bankTo(m, p.team, v.foes, o.x + v.dir * 1.5, o.y, o.vx * 0.6, o.vy * 0.6, speed, defaultTuning); if (!way || way.clear < BANK.clear) continue;
    const value = (way.x - p.x) * v.dir * 0.35 + Math.min(6, nearest(v.foes, way.x, way.y)) * 0.9 + Math.min(way.clear, 3) * 0.6 + (o.role === 'Striker' ? 1 : 0) - 3;
    if (!best || value > best.value) best = { ...way, value, to: o.id };
  }
  return best;
}
const paceOf = (p: Player, speed: number) => speed * (1 + (p.attr.THR - 70) * 0.005);
const banked = (m: Match, p: Player, w: Bank & { to: number }): Input => thrown(m, p, w, paceOf(p, BANK.speed), w.to);
function thrown(m: Match, p: Player, w: Bank, speed: number, to?: number): Input {
  const e = (random(m) + random(m) - 1) * (100 - p.attr.THR) * 0.002, x = w.dx - w.dy * e, y = w.dy + w.dx * e, n = len(x, y);
  return { ...NO_INPUT, kick: { x: x / n, y: y / n, speed, lob: false, ...(to !== undefined && { bank: { to, x: w.x, y: w.y } }) } };
}

function bestPass(m: Match, p: Player, v: View): { x: number; y: number; d: number; lob: boolean; value: number; to: number } | undefined {
  let best: ReturnType<typeof bestPass>;
  for (const o of v.mates) {
    if (o === p || o.mode !== 'free' || keeping(m, o)) continue;
    const d0 = len(o.x - p.x, o.y - p.y); if (d0 < 4 || d0 > 30) continue;
    const time = d0 / (20 + d0 * 0.5), x = clamp(o.x + o.vx * time, -28, 28), y = clamp(o.y + o.vy * time, -15.5, 15.5), d = len(x - p.x, y - p.y);
    const clear = lane(v.foes, p.x, p.y, x, y), lob = (clear < 1.3 || shutterAcross(m, p.x, p.y, x, y, Math.round(time * 45)) >= 0) && d > 12;
    if ((clear < 1.3 || shutterAcross(m, p.x, p.y, x, y, Math.round(time * 45)) >= 0) && !lob) continue;
    if (m.pylons.some((q) => { const l2 = d * d, k = clamp(((q.x - p.x) * (x - p.x) + (q.y - p.y) * (y - p.y)) / l2, 0, 1); return len(q.x - p.x - (x - p.x) * k, q.y - p.y - (y - p.y) * k) < pylonRadius(q) + 0.7; })) continue;
    const forward = (x - p.x) * v.dir, open = Math.min(6, nearest(v.foes, x, y));
    const longK = m.squads[p.team].tactics ? longFactor(p.attr.INT) : 1;
    const value = forward * (0.35 + v.plan.long * longK) + open * 0.9 + Math.min(clear, 3) * 0.6 - (lob ? 3 : 0) + (o.role === 'Striker' ? 1 : 0) + random(m) * 1.5 - 3;
    if (!best || value > best.value) best = { x, y, d, lob, value, to: o.id };
  }
  return best;
}
