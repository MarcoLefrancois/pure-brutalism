import { choose, first, type Chosen } from './retro-front';
import { Seat, type View } from './retro-match';
import { ears } from './retro-sound';
import { FLAT, SUITS } from './retro-clubs';
import { ARENA, attackDir, BREAKERS, BREAKER_HALF, createMatch, faceOff, GOAL, keeping, LOB, SHUTTER, SHUTTERS, shutterLift, SPOTS, TICK, type GameEvent, type Match, type Player } from '../core/match';
import { play } from '../core/session';
import { layoutOf, NOTICE } from './layout';

/** The finer flat game, beside retro.ts and not in its place: twice the dots, actions that move, light and a crowd that lives. Pictures made once from the 3D men (retro16-bake.ts). */
const S = 24, W = 960, H = 540, LIFT = 11.5, $ = (id: string) => document.getElementById(id)!;
const cv = $('view') as HTMLCanvasElement, g = cv.getContext('2d', { alpha: false })!; g.imageSmoothingEnabled = false;
/** Whole steps only, so that every dot keeps the same size. */
const fit = () => { const d = devicePixelRatio, k = Math.max(1, Math.floor(Math.min((innerWidth * d) / W, (innerHeight * d) / H))) / d; cv.style.width = `${W * k}px`; cv.style.height = `${H * k}px`; }; fit(); addEventListener('resize', fit);
const load = async (name: string): Promise<ImageBitmap | undefined> => { try { const r = await fetch(`./retro16/${name}.png`); return r.ok ? await createImageBitmap(await r.blob()) : undefined; } catch { return undefined; } };

let PAIR: Chosen['pair'] = [FLAT[0], FLAT[FLAT.length - 1]], INK = PAIR.map((c) => SUITS[c.short].light); const rgb = (c: string): string => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)).join();
/** For each man, each pose, each way he can face: where it is on his sheet, and how far from his middle. */
type Cut = [number, number, number, number, number, number]; type Book = Record<string, Record<string, Cut[]>>;
const book = (await (await fetch('./retro16/sheets.json')).json()) as Book, sheets = new Map<string, { im: ImageBitmap; cuts: Record<string, Cut[]> }>();
const [floor, lines, things] = await Promise.all([load('floor'), load('lines'), load('things')]);
/** A man from the bench has no sheet of his own in this trial: he borrows the one of his role. */
const sheetOf = (p: Player) => sheets.get(`${p.team}|${p.number}`) ?? sheets.get(`${p.team}|${(PAIR[p.team].members.find((m) => m.role === p.role) ?? PAIR[p.team].members[0]).number}`);
const stamp = (im: ImageBitmap, c: Cut | undefined, x: number, y: number) => { if (c) g.drawImage(im, c[0], c[1], c[2], c[3], x + c[4], y + c[5], c[2], c[3]); };

/** Everything that never moves, painted once: stands, walls, floor, goals. It reaches past the goals so that the picture can follow the ball. */
const FULL_H = (ARENA.halfX * 2 + 14) * S, OX = W / 2, OY = FULL_H / 2;
/** Twice, with half of the crowd on its feet in each: one after the other, they live. */
let places: ImageBitmap[] = [];
/** Kept as plain pictures, painted again for each pair of clubs. */
const paint = (): void => { places.forEach((p) => p.close()); places = [0, 1].map((beat) => {
  const place = new OffscreenCanvas(W, FULL_H), pg = place.getContext('2d', { alpha: false })!;
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), left = OX - ARENA.halfY * S, top = OY - ARENA.halfX * S, wide = ARENA.halfY * 2 * S, tall = ARENA.halfX * 2 * S;
  const slope = (x0: number, y0: number, x1: number, y1: number, ...c: string[]) => { const l = pg.createLinearGradient(x0, y0, x1, y1); c.forEach((k, i) => l.addColorStop(i / (c.length - 1), k)); return l; };
  pg.fillStyle = '#090a0d'; pg.fillRect(0, 0, W, FULL_H);
  const COATS = ['#1f272c', '#2d2724', '#22292d', '#1f5562', '#38312a', '#6a4e1c', '#26262c'], SKIN = ['#8a6450', '#5c3c2c', '#a87d62'];
  for (let y = 4; y < FULL_H; y += 16) { pg.fillStyle = '#15181d'; pg.fillRect(0, y + 11, W, 4);
    for (let x = 2 + ((y >> 4) & 1) * 6; x < W; x += 12) { const out = x < left - 40 || x > left + wide + 28 || y < top - 66 || y > top + tall + 52, there = rnd() > 0.1, coat = COATS[Math.floor(rnd() * COATS.length)], skin = SKIN[Math.floor(rnd() * 3)], up = +(rnd() > 0.5) === beat, arms = rnd() > 0.7; if (!out || !there) continue;
      const h = up ? -2 : 0; pg.fillStyle = coat; pg.fillRect(x, y + 5 + h, 9, 7 - h); pg.fillStyle = 'rgba(255,255,255,.12)'; pg.fillRect(x, y + 5 + h, 9, 1); pg.fillStyle = skin; pg.fillRect(x + 2, y + h, 5, 5); pg.fillStyle = 'rgba(0,0,0,.4)'; pg.fillRect(x + 2, y + h, 5, 2); if (up && arms) { pg.fillStyle = skin; pg.fillRect(x - 1, y - 3, 2, 7); pg.fillRect(x + 8, y - 3, 2, 7); } } }
  // It is darker up there, away from the floor.
  pg.fillStyle = slope(0, 0, left - 28, 0, 'rgba(4,5,8,.5)', 'rgba(4,5,8,0)'); pg.fillRect(0, 0, left - 28, FULL_H); pg.fillStyle = slope(W, 0, left + wide + 28, 0, 'rgba(4,5,8,.5)', 'rgba(4,5,8,0)'); pg.fillRect(left + wide + 28, 0, left, FULL_H);
  // The wall: a lit edge, a face, plates and bolts.
  pg.fillStyle = '#0b0d10'; pg.fillRect(left - 32, top - 32, wide + 64, tall + 64); pg.fillStyle = slope(left - 28, 0, left, 0, '#8b8f90', '#5b5f61', '#34373a'); pg.fillRect(left - 28, top - 28, 28, tall + 56); pg.fillStyle = slope(left + wide + 28, 0, left + wide, 0, '#8b8f90', '#5b5f61', '#34373a'); pg.fillRect(left + wide, top - 28, 28, tall + 56);
  pg.fillStyle = slope(0, top - 28, 0, top, '#8b8f90', '#5b5f61', '#34373a'); pg.fillRect(left - 28, top - 28, wide + 56, 28); pg.fillStyle = slope(0, top + tall, 0, top + tall + 28, '#9a9e9e', '#5b5f61', '#3a3d40'); pg.fillRect(left - 28, top + tall, wide + 56, 28);
  for (let y = top; y < top + tall; y += 72) for (const x of [left - 28, left + wide]) { pg.fillStyle = '#2a2d30'; pg.fillRect(x, y, 28, 2); pg.fillStyle = '#26292c'; for (const v of [8, 62]) { pg.fillRect(x + 5, y + v, 2, 2); pg.fillRect(x + 21, y + v, 2, 2); } }
  for (const x of [left - 10, left + wide + 4]) { pg.fillStyle = '#17191c'; pg.fillRect(x - 2, top, 10, tall); for (const [c, y] of [[INK[1], top], [INK[0], OY]] as const) { pg.fillStyle = c; pg.fillRect(x, y, 6, tall / 2); pg.fillStyle = 'rgba(255,255,255,.55)'; pg.fillRect(x + 2, y, 2, tall / 2); } pg.fillStyle = '#17191c'; for (let y = top; y < top + tall; y += 120) pg.fillRect(x - 2, y, 10, 10); }
  if (floor) pg.drawImage(floor, left, top);
  // The lines of the floor in the light of each club: the first below, the other above.
  if (lines) for (const [c, y] of [[INK[1], 0], [INK[0], lines.height / 2]] as const) { const o = new OffscreenCanvas(lines.width, lines.height / 2), k = o.getContext('2d')!; k.drawImage(lines, 0, -y); k.globalCompositeOperation = 'source-in'; k.fillStyle = c; k.fillRect(0, 0, o.width, o.height); pg.drawImage(o, left, top + y); }
  pg.globalCompositeOperation = 'lighter'; for (const [x, c0, c1] of [[left, rgb(INK[1]), rgb(INK[0])], [left + wide, rgb(INK[1]), rgb(INK[0])]] as const) for (const [c, y] of [[c0, top], [c1, OY]] as const) { const to = x === left ? 90 : -90; pg.fillStyle = slope(x, 0, x + to, 0, `rgba(${c},.2)`, `rgba(${c},0)`); pg.fillRect(Math.min(x, x + to), y, 90, tall / 2); } pg.globalCompositeOperation = 'source-over';
  // The wall throws a shadow on the plates.
  pg.fillStyle = slope(left, 0, left + 26, 0, 'rgba(0,0,0,.4)', 'rgba(0,0,0,0)'); pg.fillRect(left, top, 26, tall); pg.fillStyle = slope(left + wide, 0, left + wide - 26, 0, 'rgba(0,0,0,.4)', 'rgba(0,0,0,0)'); pg.fillRect(left + wide - 26, top, 26, tall); pg.fillStyle = slope(0, top, 0, top + 34, 'rgba(0,0,0,.4)', 'rgba(0,0,0,0)'); pg.fillRect(left, top, wide, 34);
  for (const up of [true, false]) { const w = GOAL.half * 2 * S, y = up ? top - 50 : top + tall, x = OX - w / 2, ink = up ? INK[1] : INK[0]; pg.fillStyle = slope(0, up ? y : y + 50, 0, up ? y + 50 : y, '#020304', '#14181d'); pg.fillRect(x, y, w, 50); pg.strokeStyle = 'rgba(170,180,190,.38)'; pg.lineWidth = 1; for (let i = -50; i <= w; i += 9) { pg.save(); pg.beginPath(); pg.rect(x, y, w, 50); pg.clip(); pg.beginPath(); pg.moveTo(x + i, y); pg.lineTo(x + i + 50, y + 50); pg.moveTo(x + i + 50, y); pg.lineTo(x + i, y + 50); pg.stroke(); pg.restore(); }
    for (const px of [x - 8, x + w]) { pg.fillStyle = slope(px, 0, px + 8, 0, '#f2eee2', '#a59f90', '#55524a'); pg.fillRect(px, y, 8, 50); } pg.fillStyle = ink; pg.fillRect(x, up ? y + 47 : y, w, 3); pg.globalAlpha = 0.25; pg.fillRect(x, up ? y + 50 : y - 8, w, 8); pg.globalAlpha = 1; }
  return place.transferToImageBitmap();
}); };
const soft = (w: number, h: number, c: string, a: number): OffscreenCanvas => { const o = new OffscreenCanvas(w, h), k = o.getContext('2d')!, l = k.createRadialGradient(0, 0, 0, 0, 0, 1); l.addColorStop(0, `rgba(${c},${a})`); l.addColorStop(0.45, `rgba(${c},${a * 0.6})`); l.addColorStop(1, `rgba(${c},0)`); k.translate(w / 2, h / 2); k.scale(w / 2, h / 2); k.fillStyle = l; k.fillRect(-1, -1, 2, 2); return o; };
const shade = soft(62, 36, '0,0,0', 0.7), glow = { amber: soft(40, 40, '90,226,250', 0.55), white: soft(90, 90, '150,240,255', 0.8), beam: soft(420, 420, '190,205,210', 0.13), sides: [] as OffscreenCanvas[] };
/** The two clubs of a match: their men, and the arena in their colours. */
async function dress(pair: Chosen['pair']): Promise<void> {
  PAIR = pair; INK = pair.map((c) => SUITS[c.short].light); glow.sides = INK.map((c) => soft(110, 110, rgb(c), 0.45)); sheets.forEach((s) => s.im.close()); sheets.clear(); paint();
  await Promise.all(PAIR.flatMap((c, t) => c.members.map(async (p) => { const id = `${c.short.toLowerCase()}-${p.number}`, im = await load(id); if (im && book[id]) sheets.set(`${t}|${p.number}`, { im, cuts: book[id] }); })));
}
const edge = new OffscreenCanvas(W, H); { const k = edge.getContext('2d')!, l = k.createRadialGradient(W / 2, H / 2, 260, W / 2, H / 2, 590); l.addColorStop(0, 'rgba(3,4,8,0)'); l.addColorStop(1, 'rgba(3,4,8,.5)'); k.fillStyle = l; k.fillRect(0, 0, W, H); }
const light = (o: OffscreenCanvas, x: number, y: number) => g.drawImage(o, Math.round(x - o.width / 2), Math.round(y - o.height / 2));

/** False while two clubs play alone: the first button then leads to the choice of the clubs. */
let person = false, alone = false;
const fresh = (): Match => faceOff(createMatch((Math.random() * 1e9) | 0, [PAIR[0], PAIR[1]], undefined, layoutOf(PAIR[0].short)));
let match = fresh(), /** At the choice of the clubs, or loading them: nothing moves. */ away = true, over = 0;
interface Spot { x: number; y: number; z: number } const seen = (): { p: Spot[]; b: Spot } => ({ p: match.players.map((p) => ({ x: p.x, y: p.y, z: p.lift })), b: { x: match.ball.x, y: match.ball.y, z: match.ball.z } });
let prev = seen(), now = prev; const stride = new Float32Array(40), /** Ticks since he let go of the ball, and how he threw it. */ freed = new Float32Array(40).fill(99), threw: ('throw' | 'pass')[] = [], /** Ticks in the same action. */ since = new Float32Array(40), doing: string[] = [], flash: { x: number; y: number; left: number; team: 0 | 1 | -1; bolt: number }[] = [];
interface Bit { x: number; y: number; z: number; vx: number; vy: number; vz: number; left: number; ink: string; size: number } const bits: Bit[] = []; const tail: { x: number; y: number }[] = [];
let shake = 0, said = 0, scored: 0 | 1 = 0, wound: 'throw' | 'pass' = 'pass', loud = 0; const pop = (x: number, y: number, team: 0 | 1 | -1 = -1) => { if (flash.length < 12) flash.push({ x, y, left: 0.22, team, bolt: Math.random() * 6 }); }; const burst = (x: number, y: number, n: number, v: number, ink: string) => { for (let i = 0; i < n && bits.length < 220; i++) { const a = Math.random() * 6.28, s = v * (0.3 + Math.random()); bits.push({ x, y, z: 0.8, vx: Math.cos(a) * s, vy: Math.sin(a) * s, vz: 2 + Math.random() * 4, left: 0.35 + Math.random() * 0.35, ink, size: Math.random() < 0.4 ? 4 : 2 }); } };
const say = (text: string, ink = '#e8e6df', lasts = 1.6) => { $('say').textContent = text; $('say').style.color = ink; said = lasts; };
const seat = new Seat({ canvas: cv, wide: W, high: H, scale: S, ears, match: () => match, ink: (team) => INK[team], say, playing: () => person && !away, alone: () => alone && !away, home: first, again: () => kick(), clubs: () => void menu() });
function onEvent(e: GameEvent): void {
  seat.event(e, cam);
  if (e.type === 'tackle') { burst(e.x, e.y, e.heavy ? 26 : 14, e.heavy ? 8 : 5, '#8ff6ff'); shake = Math.max(shake, e.heavy ? 8 : 4); if (e.heavy) pop(e.x, e.y); loud = Math.max(loud, 0.5); }
  else if (e.type === 'trip') burst(e.x, e.y, 8, 5, '#c9c4b6');
  else if (e.type === 'pylon') { burst(e.x, e.y, 30, 8, '#ffae00'); pop(e.x, e.y); shake = Math.max(shake, 4); if (e.scored) say(`+${e.points}`, INK[match.players[match.ball.shooter]?.team ?? 0], 0.8); }
  else if (e.type === 'wall' || e.type === 'bounce' || e.type === 'clang') { if (e.speed > 8) burst(e.x, e.y, 5, 4, '#ffd27a'); }
  else if (e.type === 'breaker') { burst(e.x, e.y, 22, 6, INK[e.team]); pop(e.x, e.y, e.team); }
  else if (e.type === 'shot') { freed[e.by] = 0; threw[e.by] = wound; }
  else if (e.type === 'save') { burst(e.x, e.y, 8, 5, '#ffffff'); if (e.how === 'held') say('SAVED', '#e8e6df', 0.8); }
  else if (e.type === 'goal') { say(`GOAL +${e.points}`, INK[e.team], 3); shake = 12; burst(e.x, 0, 70, 10, INK[e.team]); pop(e.x, 0, e.team); scored = e.team; loud = 3; }
  else if (e.type === 'injury') say(`${(match.players[e.victim].name ?? match.players[e.victim].role).toUpperCase()} IS OUT`, '#ff3b30', 2.4);
}
function tick(): void {
  const { input, pressed } = seat.read();
  { const o = match.players[match.ball.owner]; if (o && (o.strikeHeld > 0 || o.fireHeld > 0)) wound = o.strikeHeld > 0 || o.fireHeld >= LOB.from ? 'throw' : 'pass'; }
  prev = now; const was = match.phase; play(match, person ? input : undefined, pressed); now = seen(); match.events.forEach(onEvent); ears.tick(match, cam, 0);
  seat.after(was);
  if (match.phase === 'kickoff' && was !== 'kickoff') { prev = now; tail.length = 0; }
  match.players.forEach((p, i) => { stride[i] = (stride[i] + Math.hypot(p.vx, p.vy) * TICK / (2 + Math.hypot(p.vx, p.vy) * 0.33)) % 1; freed[i]++; since[i] = doing[i] === p.mode ? since[i] + 1 : 0; doing[i] = p.mode; });
  if (match.phase === 'over') { if (!over) say('FULL TIME', '#ffae00', 7); if (++over > (person ? 200 : 420)) { if (person) seat.stop('final'); else void menu(); } }
}
/** The first of these ticks he has not reached yet: which picture of an action. */
const step = (t: number, ...ends: number[]): number => { const i = ends.findIndex((e) => t < e); return i < 0 ? ends.length : i; };
function poseOf(p: Player, i: number): string {
  const t = since[i], has = match.ball.owner === i, still = Math.hypot(p.vx, p.vy) < 0.7;
  if (match.hurt === i) return 'down4'; if (p.mode === 'air') return 'down1'; if (p.mode === 'tackle') return `tackle${step(t, 4, 7, 12)}`; if (p.mode === 'slide') return `slide${step(t, 6, 12)}`;
  if (p.mode === 'down') { /* Up again in half the time (Reboot): he climbs faster too, as in figure.ts. */ const whole = p.timer + t, rise = whole < 40 ? whole / 2 : 26; return `down${p.timer < rise && (rise < 26 || t > 20) ? 5 + step(26 - (p.timer * 26) / rise, 8, 17) : step(t, 4, 8, 14, 26)}`; }
  if (p.mode === 'dive') return `${(p.fx > 0 ? -p.side : p.side) > 0 ? 'left' : 'right'}${step(t, 6, 11, 18, 31)}`;
  if (p.mode === 'recover' && !has && !keeping(match, p)) return `recover${step(t, 8)}`;
  if (match.phase === 'goal' && p.team === scored && still) return `cheer${Math.floor(match.tick / 11 + i) & 3}`;
  if (has && p.strikeHeld > 0) return `cock${step(p.strikeHeld, 8, 20)}`; if (has && p.fireHeld > 0) return p.fireHeld >= LOB.from ? 'cock2' : 'under0';
  if (!has && freed[i] < 20) return threw[i] === 'throw' ? `throw${step(freed[i], 3, 6, 12)}` : `pass${step(freed[i], 4, 10)}`;
  return still ? (has ? 'hold0' : `stand${(match.tick >> 5) + i & 1}`) : `${has ? 'carry' : 'run'}${Math.floor(stride[i] * 8) & 7}`;
}
let cam = 0, clock = 0; const HELD = /^(carry|hold|cock|under)/; const at = (v: number) => Math.round(v), order: number[] = [];
function draw(dt: number, a: number): void {
  clock += dt; const mix = (p: number, q: number) => p + (q - p) * a, b = { x: mix(prev.b.x, now.b.x), y: mix(prev.b.y, now.b.y), z: mix(prev.b.z, now.b.z) }, owner = match.players[match.ball.owner];
  const me = match.players[match.active], aimed = (me ? me.x * 0.42 + b.x * 0.58 : b.x) + (owner ? attackDir(match, owner.team) * 2.5 : 0); cam += (Math.max(-23, Math.min(23, aimed)) - cam) * (1 - Math.exp(-dt * 5));
  shake = Math.max(0, shake - dt * 14); const jx = at((Math.random() - 0.5) * shake * seat.shake), top = at(OY - cam * S - H / 2 + (Math.random() - 0.5) * shake * seat.shake), X = (y: number) => OX + y * S + jx, Y = (x: number) => OY - x * S - top;
  loud = Math.max(0, loud - dt); g.drawImage(places[Math.floor(clock * (loud > 0 ? 7 : 1.6)) & 1], jx, -top);
  g.globalCompositeOperation = 'lighter'; light(glow.beam, OX + Math.sin(clock * 0.37) * 300 + jx, OY + Math.sin(clock * 0.23) * 560 - top); light(glow.beam, OX + Math.cos(clock * 0.31) * 300 + jx, OY + Math.cos(clock * 0.19) * 560 - top); g.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 3; i++) { const l = BREAKERS[i], hold = match.breakers[i], s = Math.sign(l.y); const x = at(X(l.y)) + (s > 0 ? 0 : -18), y = at(Y(l.x) - BREAKER_HALF * S), h = at(BREAKER_HALF * 2 * S); g.fillStyle = '#0c0e11'; g.fillRect(x, y - 2, 18, h + 4); g.fillStyle = '#7d838b'; g.fillRect(x + 2, y, 14, h); g.fillStyle = '#b6bbc1'; g.fillRect(x + 2, y, 14, 2); g.fillStyle = hold === -1 ? '#3c4148' : INK[hold]; for (let k = 6; k < h - 8; k += 12) g.fillRect(x + 5, y + k, 8, 7); if (hold !== -1) { g.globalCompositeOperation = 'lighter'; light(glow.sides[hold], x + 9, y + h / 2); g.globalCompositeOperation = 'source-over'; } }
  const o = match.overload; if (o.spot >= 0) { g.strokeStyle = o.age < 0 ? '#8d9094' : ['#ff5a3c', '#7df9ff', '#b388ff'][o.kind] ?? '#ffffff'; g.lineWidth = 2; g.beginPath(); g.arc(at(X(SPOTS[o.spot].y)), at(Y(0)), 18 + (match.tick >> 2) % 6, 0, 6.29); g.stroke(); }
  if (owner) { g.strokeStyle = '#ffae00'; g.lineWidth = 2; g.beginPath(); g.ellipse(at(X(mix(prev.p[owner.id].y, now.p[owner.id].y))) + 0.5, at(Y(mix(prev.p[owner.id].x, now.p[owner.id].x))) + 0.5, 25, 21, 0, 0, 6.29); g.stroke(); }
  if (person && me) { const x = at(X(mix(prev.p[me.id].y, now.p[me.id].y))), y = at(Y(mix(prev.p[me.id].x, now.p[me.id].x))); g.strokeStyle = INK[0]; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, 29, 25, 0, 0, 6.29); g.stroke(); }
  const view: View = { g, X, Y, at: (id) => ({ x: mix(prev.p[id].x, now.p[id].x), z: mix(prev.p[id].y, now.p[id].y) }) }; seat.floor(view, dt, a);
  // The far ones first: the near ones stand in front of them.
  order.length = 0; match.players.forEach((p, i) => { if (!p.out) order.push(i); }); order.sort((i, j) => now.p[j].x - now.p[i].x);
  const spots = order.map((i) => ({ i, x: at(X(mix(prev.p[i].y, now.p[i].y))), y: at(Y(mix(prev.p[i].x, now.p[i].x))), z: mix(prev.p[i].z, now.p[i].z) }));
  for (const s of spots) g.drawImage(shade, s.x - 26, s.y - 14);
  match.pylons.forEach((p) => { const x = at(X(p.y)), y = at(Y(p.x)); g.drawImage(shade, 0, 0, 62, 36, x - 50, y - 30, 116, 70); if (things) stamp(things, book.things.pylon[Math.min(3, p.hits)], x, y - 10); if (p.hits && p.hits < 3) { g.globalCompositeOperation = 'lighter'; light(glow.white, x, y); g.globalCompositeOperation = 'source-over'; } });
  let inHand = false; for (const s of spots) { const p = match.players[s.i], sheet = sheetOf(p), pose = poseOf(p, s.i), cuts = sheet?.cuts[pose]; if (!sheet || !cuts) continue; const ways = cuts.length, way = Math.round((Math.atan2(p.fx, p.fy) / (Math.PI * 2)) * ways + ways) % ways; if (match.ball.owner === s.i && HELD.test(pose)) inHand = true; stamp(sheet.im, cuts[way], s.x, s.y - 10 - at(s.z * LIFT)); }
  SHUTTERS.forEach((s, i) => { const k = shutterLift(match, i); g.fillStyle = '#ffae00'; g.fillRect(at(X(s.y - SHUTTER.half)), at(Y(0)) - 1, SHUTTER.half * 2 * S, 2); if (k > 0) { const h = Math.max(3, at(k * 26)); g.fillStyle = '#14171b'; g.fillRect(at(X(s.y - SHUTTER.half)) - 2, at(Y(0)) - h - 2, SHUTTER.half * 2 * S + 4, h + 4); g.fillStyle = '#5b616a'; g.fillRect(at(X(s.y - SHUTTER.half)), at(Y(0)) - h, SHUTTER.half * 2 * S, h); g.fillStyle = '#ff5a3c'; g.fillRect(at(X(s.y - SHUTTER.half)), at(Y(0)) - h, SHUTTER.half * 2 * S, 3); g.fillStyle = '#343940'; for (let q = 12; q < SHUTTER.half * 2 * S; q += 24) g.fillRect(at(X(s.y - SHUTTER.half)) + q, at(Y(0)) - h + 5, 2, Math.max(0, h - 7)); } });
  if (match.phase !== 'goal' && !inHand) { let x = X(b.y), y = Y(b.x); if (owner) { x += owner.fy * 8; y -= owner.fx * 8 + 12; tail.length = 0; } else { tail.unshift({ x: b.x, y: b.y }); tail.length = Math.min(tail.length, 9); g.globalCompositeOperation = 'lighter'; tail.forEach((t, k) => { g.globalAlpha = 0.5 * (1 - k / 9); light(glow.amber, X(t.y), Y(t.x) - (b.z + 0.35) * LIFT); }); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.drawImage(shade, at(x) - 12, at(y) - 6, 26, 15); y -= (b.z + 0.35) * LIFT; }
    if (things) stamp(things, book.things.ball[Math.floor((b.x + b.y) * 1.8 + 800) & 7], at(x), at(y)); } else tail.length = 0;
  g.globalCompositeOperation = 'lighter'; for (let i = flash.length - 1; i >= 0; i--) { const f = flash[i]; f.left -= dt; if (f.left <= 0) { flash.splice(i, 1); continue; } g.globalAlpha = f.left / 0.22; const x = X(f.y), y = Y(f.x) - 14; light(f.team === -1 ? glow.white : glow.sides[f.team], x, y); g.strokeStyle = f.team === -1 ? '#b8f8ff' : INK[f.team]; g.lineWidth = 2; g.beginPath();
    for (let k = 0; k < 6; k++) { const a = f.bolt + k * 1.05 + Math.sin(k * 7 + f.bolt) * 0.3; let px = x + Math.cos(a) * 9, py = y + Math.sin(a) * 9; g.moveTo(px, py); for (let q = 1; q < 4; q++) { const w = a + Math.sin(k * 5 + q * 9 + f.bolt * 3) * 0.55; px += Math.cos(w) * 11; py += Math.sin(w) * 11; g.lineTo(px, py); } } g.stroke(); g.strokeStyle = 'rgba(230,240,242,.55)'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 20 + (1 - f.left / 0.22) * 34, f.bolt, f.bolt + 3.6); g.stroke(); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  for (let i = bits.length - 1; i >= 0; i--) { const p = bits[i]; p.left -= dt; if (p.left <= 0) { bits.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.z = Math.max(0, p.z + p.vz * dt); p.vz -= 14 * dt; g.fillStyle = p.ink; g.fillRect(at(X(p.y)), at(Y(p.x) - p.z * LIFT), p.size, p.size); }
  g.drawImage(edge, 0, 0);
  seat.over(view); seat.closer(view);
}
const put = (id: string, v: string) => { const e = $(id); if (e.textContent !== v) e.textContent = v; };
/** The clubs, then their match. It comes back here at the end, or from the pause. */
async function menu(): Promise<void> { away = true; seat.leave(); ears.menu(); await enter(await choose({ any: () => seat.touched(), moved: ears.moved, taken: ears.taken })); }
async function enter(c: Chosen): Promise<void> {
  away = true; put('say', 'LOADING'); $('say').style.color = '#e8e6df'; await Promise.all([dress(c.pair), ears.ready()]); alone = c.alone; person = !alone; kick();
  PAIR.forEach((p, t) => { const e = $(t ? 'b' : 'a'); e.textContent = p.short; e.style.borderColor = INK[t]; });
}
/** From the kick-off, with the two clubs that are there. */
function kick(): void { match = fresh(); over = 0; prev = now = seen(); bits.length = tail.length = 0; shake = 0; cam = 0; stride.fill(0); seat.begin(match, person); freed.fill(99); since.fill(0); doing.length = threw.length = flash.length = 0; loud = 0; bank = 0; say(NOTICE[layoutOf(PAIR[0].short)], '#e8e6df', 3); ears.enter(match); away = false; }
let last = 0, bank = 0, count = 0, from = 0, worst = 0;
function frame(t: number): void {
  requestAnimationFrame(frame); const ms = last ? t - last : 16.7, dt = Math.min(ms / 1000, 0.1); last = t; const go = seat.pace(t, dt); if (away) { bank = 0; return; } if (seat.paused) return; bank += go; let n = 0; while (bank >= TICK && n++ < 6 && !away && !seat.paused) { tick(); bank -= TICK; } if (n > 6 || away) bank = 0;
  draw(go, bank / TICK); seat.board(dt); if (said > 0 && (said -= dt) <= 0) put('say', '');
  put('sa', String(match.score[0])); put('sb', String(match.score[1])); const c = Math.max(0, Math.ceil(match.clock * TICK)); put('clock', `${Math.floor(c / 60)}:${String(c % 60).padStart(2, '0')}`); { const o = match.players[match.ball.owner]; put('who', o?.name ? `${o.number}  ${o.name.toUpperCase()}` : ''); } put('hint', alone ? 'PRESS ANY BUTTON TO PLAY' : '');
  count++; worst = Math.max(worst, ms); if (t - from > 1000) { put('fps', `${Math.round((count * 1000) / (t - from))} fps · worst ${Math.round(worst)} ms`); count = worst = 0; from = t; }
}
// `?watch`: no choice, the first and the last club play alone. For the measures.
if (new URLSearchParams(location.search).has('watch')) void enter({ pair: [FLAT[0], FLAT[FLAT.length - 1]], alone: true }); else void menu();
requestAnimationFrame(frame); Object.assign(window, { __retro: { get match() { return match; }, sheets, ears, seat } });
