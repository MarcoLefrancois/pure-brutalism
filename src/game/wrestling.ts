import './style.css';
import * as THREE from 'three';
import { ARENA, createMatch, NO_INPUT, PLAYER_R, step, type Input, type Match } from '../core/match';
import { MASS, type Role } from '../core/squads';
import { Ball } from './ball';
import { Contact } from './contact';
import { Figure, type Motion } from './figure';
import { floored, type Floor } from './foundry';
import { Debris } from './fx';
import { lettered } from './lettering';
import { OVERHEAD } from './overhead';
import { arrival, portrait } from './sculpt';
import { Sound } from './audio';
import { Sparks } from './sparks';
import { KITS, Stage } from './stage';
import { peeled, type Move } from './wrestle';

/**
 * Three wrestling moves on trial. The blow is a real one: two men of a real match, driven by the rules as they are, so what is seen here is what a match would give.
 * ?move=spear, clothesline or crush · &cam=classic, broadcast or low · &floor=slab, plates, boards or none · &slow=1 · &today=1 the fall of today.
 */
const q = new URLSearchParams(location.search), pick = <T extends string>(name: string, all: readonly T[]): T => all.find((v) => v === q.get(name)) ?? all[0];
const MOVES = ['spear', 'clothesline', 'crush'] as const, CAMS = ['broadcast', 'classic', 'low'] as const, FLOORS = ['slab', 'plates', 'boards', 'none'] as const;
const now = { move: pick<Move>('move', MOVES), cam: pick('cam', CAMS), floor: pick<Floor | 'none'>('floor', FLOORS), slow: q.has('slow'), today: q.has('today') };
const SAYS: Record<Move, [string, string]> = { spear: ['SPEAR', 'Striker. Folded in two, legs over on the landing.'], clothesline: ['CLOTHESLINE', 'Enforcer. Three quarters of a turn, down on the chest.'], crush: ['WALL CRUSH', 'Tank. Flat on the wall, then face down.'] };
/** Who gives, who takes, where the taker stands, and which way the blow goes. Clear of the pylons and the shutters. */
const PLAN: Record<Move, { by: Role; to: Role; x: number; y: number; dx: number; dy: number; run: number }> = {
  spear: { by: 'Striker', to: 'Playmaker', x: 5, y: 1, dx: 1, dy: 0, run: 9 }, clothesline: { by: 'Enforcer', to: 'Striker', x: 5, y: 1, dx: 1, dy: 0, run: 9 }, crush: { by: 'Tank', to: 'Disruptor', x: 7, y: -13.2, dx: 0, dy: -1, run: 10 },
};
const BULK: Record<Role, number> = { Goalkeeper: 1.12, Tank: 1.24, Enforcer: 1.1, Disruptor: 1, Playmaker: 0.93, Striker: 0.93 }, TICK = 1 / 60, LASTS = 3.1, CRAWL = 0.3;

/** The sounds of the game, and the second beat of a move: the man meets the floor, or the wall. Apart from `Sound`, whose every voice has been judged. */
class Ring extends Sound {
  private readonly beds = new Map<Floor, AudioBuffer>();
  /** Cast before the first blow: doing it on the landing would hold the picture. */
  ready(kind: Floor): AudioBuffer { const c = this.ctx!; let b = this.beds.get(kind); if (!b) { const d = floored(kind, c.sampleRate); b = c.createBuffer(1, d.length, c.sampleRate); b.copyToChannel(d as Float32Array<ArrayBuffer>, 0); this.beds.set(kind, b); } return b; }
  /** `force`: 0 to 1. */
  slam(kind: Floor, force: number, wall = false): void {
    if (!this.ctx) return; const c = this.ctx, b = this.ready(kind);
    const s = c.createBufferSource(), g = c.createGain(), w = c.createGain(); s.buffer = b; s.playbackRate.value = (wall ? 1.16 : 1.04 - 0.12 * force) * (0.98 + Math.random() * 0.04); g.gain.value = (wall ? 0.6 : 0.5) + 0.25 * force; w.gain.value = 0.3; s.connect(g); g.connect(this.front); g.connect(w).connect(this.room); s.start(); this.cheer(0.14 + 0.12 * force, 0.9);
  }
}
await lettered();
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons); stage.dry();
const sparks = new Sparks(stage.scene), debris = new Debris(stage.scene), contact = new Contact(stage.scene, 2), ball = new Ball(stage.scene), sound = new Ring(); sound.prepare(); FLOORS.forEach((f) => { if (f !== 'none') sound.ready(f); });
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => sound.unlock());

const cast = new Map<number, Figure>(), blank = createMatch();
/** The first man of that trade in the club. */
const find = (team: 0 | 1, role: Role) => blank.players.find((p) => p.team === team && p.role === role)!.id;
async function join(id: number): Promise<void> {
  if (cast.has(id)) return; const p = blank.players[id], club = blank.squads[p.team].short, paint = portrait(p.name, club); await arrival(paint);
  const f = new Figure({ role: p.role, number: p.number, name: p.name, paint, crest: club, kit: p.team ? KITS.anvil : KITS.boilermen, seed: p.number }, BULK[p.role], MASS[p.role]); f.root.visible = false; stage.scene.add(f.root); cast.set(id, f);
}
for (const m of MOVES) { await join(find(0, PLAN[m].by)); await join(find(1, PLAN[m].to)); }

let match: Match, by = 0, to = 0, t = 0, owed = 0, struck = -1, walled = -1, trauma = 0, power = 0, was = [0, 0, 0, 0, 0, 0, 0], wall = { x: 0, y: 0 };
const spot = () => { const a = match.players[by], b = match.players[to]; return [a.x, a.y, b.x, b.y, match.ball.x, match.ball.y, match.ball.z]; };
function begin(): void {
  const p = PLAN[now.move]; by = find(0, p.by); to = find(1, p.to); match = createMatch(); match.phase = 'play'; t = owed = trauma = power = 0; struck = walled = -1;
  for (const o of match.players) if (o.id !== by && o.id !== to) Object.assign(o, { out: true, mode: 'down', x: 0, y: -80, vx: 0, vy: 0 });
  Object.assign(match.players[by], { x: p.x - p.dx * p.run, y: p.y - p.dy * p.run, vx: 0, vy: 0, fx: p.dx, fy: p.dy, mode: 'free' }); Object.assign(match.players[to], { x: p.x, y: p.y, vx: 0, vy: 0, fx: -p.dx, fy: -p.dy, mode: 'free', noPickup: 0 });
  Object.assign(match.ball, { x: p.x, y: p.y, z: 1, vx: 0, vy: 0, vz: 0, owner: to }); match.active = by; was = spot();
  cast.forEach((f, id) => { f.root.visible = id === by || id === to; }); for (const [id, s] of [[by, 1], [to, -1]] as const) { const f = cast.get(id)!; f.root.rotation.y = Math.atan2(p.dx * s, p.dy * s); f.onLand = id === to ? landed : undefined; for (let i = 0; i < 40; i++) f.update(TICK, { pose: 'run' }); }
  stage.clean(); sparks.clear(); const [name, says] = SAYS[now.move]; note.replaceChildren(now.today ? `${name}: TODAY` : name, Object.assign(document.createElement('small'), { textContent: now.today ? 'The fall every tackle gives now.' : says }));
}
const note = document.getElementById('note')!;
/** The second beat: the floor. */
function landed(): void {
  const { x, z } = cast.get(to)!.root.position, m = match.players[to].mass; if (now.today) sound.land(m, 1); else if (now.floor !== 'none') sound.slam(now.floor, power);
  trauma = Math.max(trauma, now.today ? 0.2 + 0.16 * m : 0.62); stage.dust(x, z, now.today ? 1.5 + m : 3.4); debris.burst(x, 0.1, z, now.today ? 18 : 34, now.today ? 4.5 : 6.5, 0x77736e, 0.14); if (!now.today) stage.crack(x, z, 2.7);
}
/** One tick of the rules, and what the match would show of it. */
function tick(): void {
  const p = PLAN[now.move], a = match.players[by], b = match.players[to], gap = Math.hypot(b.x - a.x, b.y - a.y), inputs: (Input | undefined)[] = []; was = spot();
  if (struck < 0) { inputs[by] = { ...NO_INPUT, x: p.dx, y: p.dy, sprint: true, strike: gap < 3.4 }; inputs[to] = now.move === 'crush' ? NO_INPUT : { ...NO_INPUT, x: -p.dx * 0.7, y: 0 }; }
  match.events.length = 0; step(match, inputs);
  for (const e of match.events) if (e.type === 'tackle') {
    struck = 0; power = e.power; sound.tackle(e.heavy, e.power); trauma = 0.65 + 0.35 * e.power; stage.crowd.excite(0.55);
    stage.shock.strike(e.x, 1.25, e.y, KITS.boilermen.rim, 0.75 + 0.35 * e.power); sparks.burst(e.x, 1.3, e.y, 44, 11, e.dx * 7, e.dy * 7); debris.burst(e.x, 0.3, e.y, 22, 6, 0x8b94a3, 0.2, e.dx * 4, e.dy * 4);
  }
  // He has met the wall when the rules stop him there.
  if (now.move === 'crush' && struck >= 0 && walled < 0 && b.mode === 'down' && Math.abs(b.y) > ARENA.halfY - PLAYER_R - 0.02) {
    walled = 0; wall = { x: b.x, y: b.y }; if (!now.today) { if (now.floor !== 'none') sound.slam(now.floor, power, true); trauma = Math.max(trauma, 0.8); stage.scar(b.x, 1.9, b.y, 3); debris.burst(b.x, 1.9, b.y, 40, 6, 0x8b8680, 0.16, 0, 5); stage.dust(b.x, b.y, 2.6); }
  }
}
const eye = new THREE.Vector3(), look = new THREE.Vector3();
function frame(dt: number): void {
  t += dt; if (t > LASTS) begin();
  owed += dt; while (owed >= TICK) { owed -= TICK; tick(); }
  const u = owed / TICK, at = spot().map((v, i) => was[i] + (v - was[i]) * u), held = match.freeze > 0 ? 0 : dt; if (struck >= 0) struck += held; if (walled >= 0) walled += held;
  contact.begin();
  for (const [id, i] of [[by, 0], [to, 2]] as const) {
    const f = cast.get(id)!, p = match.players[id]; let x = at[i], z = at[i + 1]; if (id === to && walled >= 0 && !now.today) { const k = peeled(walled); x = wall.x + (x - wall.x) * k; z = wall.y + (z - wall.y) * k; }
    f.root.position.set(x, 0, z); const want = Math.atan2(p.fx, p.fy), d = Math.atan2(Math.sin(want - f.root.rotation.y), Math.cos(want - f.root.rotation.y)); f.root.rotation.y += d * (1 - Math.exp((-held * 17) / p.mass));
    // The one who gives it holds the gesture a moment after the rules have let him go: he has nowhere to run here.
    const gives = id === by && !now.today && now.move !== 'crush' && (p.mode === 'tackle' || (struck >= 0 && struck < 0.42)), m: Motion = { pose: gives ? 'finish' : p.mode === 'free' ? 'run' : p.mode === 'air' ? 'air' : p.mode, vx: p.vx, vz: p.vy, left: p.timer, carrying: match.ball.owner === id, tuck: match.ball.owner === id && p.mode === 'free' ? 1 : 0 };
    if (!now.today) { if (gives) { m.move = now.move; m.struck = struck; } else if (id === to) { m.move = now.move; m.walled = walled; } }
    f.update(held, m); f.hit(id === to && struck >= 0 ? Math.max(0, 1 - struck * 7) : 0); contact.add(x, 0, z, (p.mode === 'down' ? 1.2 : 0.95) * BULK[p.role]);
  }
  contact.end(); const has = match.ball.owner >= 0; if (has) cast.get(match.ball.owner)!.cradle(1, ball.mesh.position, now.cam === 'classic' ? 1 : 0); else ball.mesh.position.set(at[4], at[6], at[5]); ball.update(has, at[6], held);
  sparks.update(held); debris.update(held); trauma = Math.max(0, trauma - dt * 2.4); view(at); stage.animate(dt);
}
function view(at: number[]): void {
  const c = stage.camera, over = now.cam === 'classic', s = trauma * trauma * 0.5, j = () => (Math.random() * 2 - 1) * s, p = PLAN[now.move], x = over || now.move === 'crush' ? p.x : p.x + 1.6, z = now.move === 'crush' ? (over ? -9.5 : -13) : p.y;
  if (over) { const high = OVERHEAD.rows / 2 / Math.tan((OVERHEAD.fov * Math.PI) / 360), lean = (OVERHEAD.lean * Math.PI) / 180; eye.set(x - Math.sin(lean) * high, Math.cos(lean) * high, z); look.set(x, 0, z); }
  else if (now.cam === 'broadcast') { eye.set(x, 17.5 * 0.84, z + 22.5 * 0.84); look.set(x, 0.8, z - 0.6); }
  else { const side = now.move === 'crush', mid = Math.max(p.x - 2, at[2] * 0.75 + at[0] * 0.25); eye.set(side ? x + 6.4 : mid + 0.8, 0.55, side ? z + 0.6 : z + 6.7); look.set(side ? x : mid, 1.35, side ? z - 1.7 : z); }
  eye.x += j(); eye.y += Math.abs(j()); eye.z += j(); stage.above(over ? 1 : 0); sparks.above = stage.shock.above = over ? 1 : 0; c.up.set(over ? 1 : 0, over ? 0 : 1, 0); stage.lens(over ? OVERHEAD.fov : now.cam === 'low' ? 46 : 34, 1.5); c.position.copy(eye); c.lookAt(look); c.updateMatrixWorld();
}

const desk = document.getElementById('desk')!, marks: (() => void)[] = [];
/** A row of buttons, one of them pressed. */
function row(title: string, all: readonly (readonly [string, () => void, () => boolean])[]): void {
  const f = document.createElement('fieldset'); f.append(Object.assign(document.createElement('legend'), { textContent: title })); desk.append(f);
  for (const [name, go, on] of all) { const b = document.createElement('button'); b.type = 'button'; b.textContent = name; b.onclick = () => { go(); marks.forEach((m) => m()); begin(); }; const mark = () => b.setAttribute('aria-pressed', String(on())); marks.push(mark); mark(); f.append(b); }
}
row('Move', MOVES.map((m) => [SAYS[m][0], () => { now.move = m; }, () => now.move === m] as const));
row('Fall', [['NEW', () => { now.today = false; }, () => !now.today], ['TODAY', () => { now.today = true; }, () => now.today]]);
row('Speed', [['REAL', () => { now.slow = false; }, () => !now.slow], ['SLOW', () => { now.slow = true; }, () => now.slow]]);
row('Camera', CAMS.map((c) => [c.toUpperCase(), () => { now.cam = c; }, () => now.cam === c] as const));
row('Floor sound', FLOORS.map((s) => [s.toUpperCase(), () => { now.floor = s; }, () => now.floor === s] as const));
begin(); let last = performance.now(), stop = false;
const loop = (time: number) => { const dt = Math.min(0.05, (time - last) / 1000); last = time; if (!stop) frame(dt * (now.slow ? CRAWL : 1)); stage.render(); requestAnimationFrame(loop); };
requestAnimationFrame(loop);
/** From the console: hold the picture `after` seconds from the blow. */
Object.assign(window, { __moves: { now, hold(after: number) { stop = true; begin(); let left = after; while (struck < 0 && t < 2.5) frame(TICK); while (left > 0) { frame(TICK); if (!match.freeze) left -= TICK; } trauma = 0; view(spot()); stage.render(); }, go() { stop = false; begin(); }, state: () => ({ t, struck, walled, power, by: match.players[by].mode, to: match.players[to].mode, at: spot().map((v) => +v.toFixed(2)) }) } });
