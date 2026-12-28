import { choose, first, type Chosen } from './retro-front';
import { Seat, type View } from './retro-match';
import { ears } from './retro-sound';
import { FLAT, SUITS } from './retro-clubs';
import { ARENA, attackDir, BREAKERS, BREAKER_HALF, createMatch, faceOff, GOAL, keeping, PYLON_R, SHUTTER, SHUTTERS, shutterLift, SPOTS, TICK, type GameEvent, type Match, type Player } from '../core/match';
import { play } from '../core/session';
import { layoutOf, NOTICE } from './layout';

/** The flat game, a trial for a television: the same match, drawn with small pictures made once from the 3D men (retro16-bake.ts). */
const S = 12, W = 480, H = 270, CELL = 60, DOME = 60, WAYS = 16, $ = (id: string) => document.getElementById(id)!;
const cv = $('view') as HTMLCanvasElement, g = cv.getContext('2d', { alpha: false })!; g.imageSmoothingEnabled = false;
/** Whole steps only, so that every dot keeps the same size. */
const fit = () => { const d = devicePixelRatio, k = Math.max(1, Math.floor(Math.min((innerWidth * d) / W, (innerHeight * d) / H))) / d; cv.style.width = `${W * k}px`; cv.style.height = `${H * k}px`; }; fit(); addEventListener('resize', fit);
const load = async (name: string): Promise<ImageBitmap | undefined> => { try { const r = await fetch(`./retro/${name}.png`); return r.ok ? await createImageBitmap(await r.blob()) : undefined; } catch { return undefined; } };

let PAIR: Chosen['pair'] = [FLAT[0], FLAT[FLAT.length - 1]], INK = PAIR.map((c) => SUITS[c.short].light);
const sheets = new Map<string, ImageBitmap>();
const [floor, lines, pylon] = await Promise.all([load('floor'), load('lines'), load('pylon')]);
/** A man from the bench has no sheet of his own in this trial: he borrows the one of his role. */
const sheetOf = (p: Player): ImageBitmap | undefined => sheets.get(`${p.team}|${p.number}`) ?? sheets.get(`${p.team}|${(PAIR[p.team].members.find((m) => m.role === p.role) ?? PAIR[p.team].members[0]).number}`);

/** Everything that never moves, painted once: stands, walls, floor, goals. It reaches past the goals so that the picture can follow the ball. */
const FULL_H = (ARENA.halfX * 2 + 14) * S, OX = W / 2, OY = FULL_H / 2;
/** Kept as a plain picture, painted again for each pair of clubs. */
let place: ImageBitmap | undefined;
function paint(): void {
  const canvas = new OffscreenCanvas(W, FULL_H), pg = canvas.getContext('2d', { alpha: false })!;
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), left = OX - ARENA.halfY * S, top = OY - ARENA.halfX * S, wide = ARENA.halfY * 2 * S, tall = ARENA.halfX * 2 * S;
  pg.fillStyle = '#0c0e11'; pg.fillRect(0, 0, W, FULL_H);
  const COATS = ['#1d2429', '#2a2422', '#20262a', '#1b4a55', '#332d24', '#5c4418'];
  for (let y = 0; y < FULL_H; y += 7) for (let x = 0; x < W; x += 7) if ((x < left - 20 || x > left + wide + 13 || y < top - 32 || y > top + tall + 26) && rnd() > 0.12) { pg.fillStyle = COATS[Math.floor(rnd() * COATS.length)]; pg.fillRect(x, y + 2, 6, 4); pg.fillStyle = rnd() > 0.5 ? '#6e5040' : '#4a3024'; pg.fillRect(x + 1, y, 3, 3); }
  pg.fillStyle = '#44484b'; pg.fillRect(left - 14, top - 14, wide + 28, tall + 28); pg.fillStyle = '#7b7f80'; pg.fillRect(left - 14, top - 14, wide + 28, 2); pg.fillRect(left - 14, top - 14, 2, tall + 28);
  for (let y = top; y < top + tall; y += 60) for (const x of [left - 14, left + wide]) { pg.fillStyle = '#26292c'; pg.fillRect(x, y, 14, 1); }
  for (const x of [left - 5, left + wide + 2]) { pg.fillStyle = '#17191c'; pg.fillRect(x - 1, top, 5, tall); pg.fillStyle = INK[1]; pg.fillRect(x, top, 3, tall / 2); pg.fillStyle = INK[0]; pg.fillRect(x, OY, 3, tall / 2); }
  if (floor) pg.drawImage(floor, left, top);
  // The lines of the floor in the light of each club: the first below, the other above.
  if (lines) for (const [c, y] of [[INK[1], 0], [INK[0], lines.height / 2]] as const) { const o = new OffscreenCanvas(lines.width, lines.height / 2), k = o.getContext('2d')!; k.drawImage(lines, 0, -y); k.globalCompositeOperation = 'source-in'; k.fillStyle = c; k.fillRect(0, 0, o.width, o.height); pg.drawImage(o, left, top + y); }
  for (const up of [true, false]) { const w = GOAL.half * 2 * S, y = up ? top - 24 : top + tall; pg.fillStyle = '#0a0b0d'; pg.fillRect(OX - w / 2, y, w, 24); pg.strokeStyle = '#6a7075'; pg.lineWidth = 1; for (let i = 0; i <= w; i += 6) { pg.beginPath(); pg.moveTo(OX - w / 2 + i + 0.5, y); pg.lineTo(OX - w / 2 + i + 0.5, y + 24); pg.stroke(); } for (let i = 0; i <= 24; i += 6) { pg.beginPath(); pg.moveTo(OX - w / 2, y + i + 0.5); pg.lineTo(OX + w / 2, y + i + 0.5); pg.stroke(); } pg.fillStyle = '#b9b3a4'; pg.fillRect(OX - w / 2 - 3, y, 3, 24); pg.fillRect(OX + w / 2, y, 3, 24); }
  place?.close(); place = canvas.transferToImageBitmap();
}
/** The two clubs of a match: their men, and the arena in their colours. */
async function dress(pair: Chosen['pair']): Promise<void> {
  PAIR = pair; INK = pair.map((c) => SUITS[c.short].light); sheets.forEach((s) => s.close()); sheets.clear(); paint();
  await Promise.all(PAIR.flatMap((c, t) => c.members.map(async (p) => { const i = await load(`${c.short.toLowerCase()}-${p.number}`); if (i) sheets.set(`${t}|${p.number}`, i); })));
}
const shade = new OffscreenCanvas(22, 12); { const c = shade.getContext('2d')!; c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.ellipse(11, 6, 11, 6, 0, 0, 7); c.fill(); }

/** False while two clubs play alone: the first button then leads to the choice of the clubs. */
let person = false, alone = false;
const fresh = (): Match => faceOff(createMatch((Math.random() * 1e9) | 0, [PAIR[0], PAIR[1]], undefined, layoutOf(PAIR[0].short)));
let match = fresh(), /** At the choice of the clubs, or loading them: nothing moves. */ away = true, over = 0;
interface Spot { x: number; y: number; z: number } const seen = (): { p: Spot[]; b: Spot } => ({ p: match.players.map((p) => ({ x: p.x, y: p.y, z: p.lift })), b: { x: match.ball.x, y: match.ball.y, z: match.ball.z } });
let prev = seen(), now = prev; const stride = new Float32Array(40), freed = new Float32Array(40);
interface Bit { x: number; y: number; z: number; vx: number; vy: number; vz: number; left: number; ink: string; size: number } const bits: Bit[] = []; const tail: { x: number; y: number }[] = [];
let shake = 0, said = 0; const burst = (x: number, y: number, n: number, v: number, ink: string) => { for (let i = 0; i < n && bits.length < 140; i++) { const a = Math.random() * 6.28, s = v * (0.3 + Math.random()); bits.push({ x, y, z: 0.8, vx: Math.cos(a) * s, vy: Math.sin(a) * s, vz: 2 + Math.random() * 4, left: 0.35 + Math.random() * 0.35, ink, size: Math.random() < 0.4 ? 2 : 1 }); } };
const say = (text: string, ink = '#e8e6df', lasts = 1.6) => { $('say').textContent = text; $('say').style.color = ink; said = lasts; };
const seat = new Seat({ canvas: cv, wide: W, high: H, scale: S, ears, match: () => match, ink: (team) => INK[team], say, playing: () => person && !away, alone: () => alone && !away, home: first, again: () => kick(), clubs: () => void menu() });
function onEvent(e: GameEvent): void {
  seat.event(e, cam);
  if (e.type === 'tackle') { burst(e.x, e.y, e.heavy ? 16 : 9, e.heavy ? 8 : 5, '#8ff6ff'); shake = Math.max(shake, e.heavy ? 4 : 2); }
  else if (e.type === 'trip') burst(e.x, e.y, 8, 5, '#c9c4b6');
  else if (e.type === 'pylon') { burst(e.x, e.y, 18, 8, '#ffae00'); shake = Math.max(shake, 2); if (e.scored) say(`+${e.points}`, INK[match.players[match.ball.shooter]?.team ?? 0], 0.8); }
  else if (e.type === 'wall' || e.type === 'bounce' || e.type === 'clang') { if (e.speed > 8) burst(e.x, e.y, 5, 4, '#ffd27a'); }
  else if (e.type === 'breaker') { burst(e.x, e.y, 14, 6, INK[e.team]); }
  else if (e.type === 'shot') freed[e.by] = 0.25;
  else if (e.type === 'save') { burst(e.x, e.y, 8, 5, '#ffffff'); if (e.how === 'held') say('SAVED', '#e8e6df', 0.8); }
  else if (e.type === 'goal') { say(`GOAL +${e.points}`, INK[e.team], 3); shake = 6; burst(e.x, 0, 40, 10, INK[e.team]); }
  else if (e.type === 'injury') say(`${(match.players[e.victim].name ?? match.players[e.victim].role).toUpperCase()} IS OUT`, '#ff3b30', 2.4);
}
function tick(): void {
  const { input, pressed } = seat.read();
  prev = now; const was = match.phase; play(match, person ? input : undefined, pressed); now = seen(); match.events.forEach(onEvent); ears.tick(match, cam, 0);
  seat.after(was);
  if (match.phase === 'kickoff' && was !== 'kickoff') { prev = now; tail.length = 0; }
  match.players.forEach((p, i) => { stride[i] = (stride[i] + Math.hypot(p.vx, p.vy) * TICK / (2 + Math.hypot(p.vx, p.vy) * 0.33)) % 1; freed[i] = Math.max(0, freed[i] - TICK); });
  if (match.phase === 'over') { if (!over) say('FULL TIME', '#ffae00', 7); if (++over > (person ? 200 : 420)) { if (person) seat.stop('final'); else void menu(); } }
}
/** Which picture of the sheet: 0-7 the stride, 8 standing, then tackle, down, slide, dives, arm back, thrown. */
function poseOf(p: Player, i: number): number {
  if (p.mode === 'tackle') return 9; if (p.mode === 'down' || p.mode === 'air' || match.hurt === i) return 10; if (p.mode === 'slide') return 11;
  if (p.mode === 'dive') return (p.fx > 0 ? -p.side : p.side) > 0 ? 12 : 13;
  if (p.mode === 'recover' && keeping(match, p)) return 8; if (p.strikeHeld > 0 || p.fireHeld > 0) return 14; if (freed[i] > 0) return 15;
  return Math.hypot(p.vx, p.vy) < 0.7 ? 8 : Math.floor(stride[i] * 8) & 7;
}
let cam = 0; const at = (v: number) => Math.round(v), order: number[] = [];
function draw(dt: number, a: number): void {
  const mix = (p: number, q: number) => p + (q - p) * a, b = { x: mix(prev.b.x, now.b.x), y: mix(prev.b.y, now.b.y), z: mix(prev.b.z, now.b.z) }, owner = match.players[match.ball.owner];
  const me = match.players[match.active], aimed = (me ? me.x * 0.42 + b.x * 0.58 : b.x) + (owner ? attackDir(match, owner.team) * 2.5 : 0); cam += (Math.max(-23, Math.min(23, aimed)) - cam) * (1 - Math.exp(-dt * 5));
  shake = Math.max(0, shake - dt * 14); const jx = at((Math.random() - 0.5) * shake * seat.shake), top = at(OY - cam * S - H / 2 + (Math.random() - 0.5) * shake * seat.shake), X = (y: number) => OX + y * S + jx, Y = (x: number) => OY - x * S - top;
  if (place) g.drawImage(place, jx, -top);
  for (let i = 0; i < 3; i++) { const l = BREAKERS[i], hold = match.breakers[i], s = Math.sign(l.y); g.fillStyle = hold === -1 ? '#8d9094' : INK[hold]; g.fillRect(at(X(l.y)) + (s > 0 ? 1 : -9), at(Y(l.x) - BREAKER_HALF * S), 8, at(BREAKER_HALF * 2 * S)); }
  const o = match.overload; if (o.spot >= 0) { g.strokeStyle = o.age < 0 ? '#8d9094' : ['#ff5a3c', '#7df9ff', '#b388ff'][o.kind] ?? '#ffffff'; g.lineWidth = 2; g.beginPath(); g.arc(at(X(SPOTS[o.spot].y)), at(Y(0)), 9 + (match.tick >> 3) % 3, 0, 6.29); g.stroke(); }
  if (owner) { g.strokeStyle = '#ffae00'; g.lineWidth = 1; g.beginPath(); g.ellipse(at(X(mix(prev.p[owner.id].y, now.p[owner.id].y))) + 0.5, at(Y(mix(prev.p[owner.id].x, now.p[owner.id].x))) + 0.5, 13, 11, 0, 0, 6.29); g.stroke(); }
  if (person && me) { const x = at(X(mix(prev.p[me.id].y, now.p[me.id].y))), y = at(Y(mix(prev.p[me.id].x, now.p[me.id].x))); g.strokeStyle = INK[0]; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, 15, 13, 0, 0, 6.29); g.stroke(); }
  const view: View = { g, X, Y, at: (id) => ({ x: mix(prev.p[id].x, now.p[id].x), z: mix(prev.p[id].y, now.p[id].y) }) }; seat.floor(view, dt, a);
  // The far ones first: the near ones stand in front of them.
  order.length = 0; match.players.forEach((p, i) => { if (!p.out) order.push(i); }); order.sort((i, j) => now.p[j].x - now.p[i].x);
  const spots = order.map((i) => ({ i, x: at(X(mix(prev.p[i].y, now.p[i].y))), y: at(Y(mix(prev.p[i].x, now.p[i].x))), z: mix(prev.p[i].z, now.p[i].z) }));
  for (const s of spots) g.drawImage(shade, s.x - 11, s.y - 4);
  match.pylons.forEach((p) => { if (pylon) g.drawImage(pylon, Math.min(3, p.hits) * DOME, 0, DOME, DOME, at(X(p.y)) - 30, at(Y(p.x)) - 35, DOME, DOME); else { g.fillStyle = '#6a7075'; g.beginPath(); g.arc(X(p.y), Y(p.x), PYLON_R * S, 0, 7); g.fill(); } });
  for (const s of spots) { const p = match.players[s.i], sheet = sheetOf(p), way = Math.round((Math.atan2(p.fx, p.fy) / (Math.PI * 2)) * WAYS + WAYS) % WAYS; if (sheet) g.drawImage(sheet, poseOf(p, s.i) * CELL, way * CELL, CELL, CELL, s.x - 30, s.y - 35 - at(s.z * S * 0.5), CELL, CELL); }
  SHUTTERS.forEach((s, i) => { const k = shutterLift(match, i); g.fillStyle = '#ffae00'; g.fillRect(at(X(s.y - SHUTTER.half)), at(Y(0)) - 1, SHUTTER.half * 2 * S, 1); if (k > 0) { const h = Math.max(2, at(k * 14)); g.fillStyle = '#4a4e55'; g.fillRect(at(X(s.y - SHUTTER.half)), at(Y(0)) - h, SHUTTER.half * 2 * S, h); g.fillStyle = '#ff5a3c'; g.fillRect(at(X(s.y - SHUTTER.half)), at(Y(0)) - h, SHUTTER.half * 2 * S, 2); } });
  if (match.phase !== 'goal') { let x = X(b.y), y = Y(b.x); if (owner) { x += owner.fy * 3; y -= owner.fx * 3 + 7; tail.length = 0; } else { tail.unshift({ x: b.x, y: b.y }); tail.length = Math.min(tail.length, 7); g.fillStyle = 'rgba(110,232,250,.6)'; tail.forEach((t, k) => { const r = 3 - (k >> 1); if (k && r > 0) g.fillRect(at(X(t.y)) - (r >> 1), at(Y(t.x)) - (r >> 1) - at(b.z * S * 0.6), r, r); }); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(at(x) - 3, at(y) - 1, 6, 3); y -= b.z * S * 0.6 + 3; }
    g.fillStyle = '#0c0d11'; g.fillRect(at(x) - 4, at(y) - 3, 8, 6); g.fillRect(at(x) - 3, at(y) - 4, 6, 8); g.fillStyle = '#e8e6df'; g.fillRect(at(x) - 3, at(y) - 2, 6, 4); g.fillRect(at(x) - 2, at(y) - 3, 4, 6); g.fillStyle = '#8a929a'; g.fillRect(at(x), at(y) + 1, 3, 2); g.fillStyle = '#6ee8fa'; g.fillRect(at(x) - 1, at(y) - 1, 2, 2); }
  for (let i = bits.length - 1; i >= 0; i--) { const p = bits[i]; p.left -= dt; if (p.left <= 0) { bits.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.z = Math.max(0, p.z + p.vz * dt); p.vz -= 14 * dt; g.fillStyle = p.ink; g.fillRect(at(X(p.y)), at(Y(p.x) - p.z * S * 0.6), p.size, p.size); }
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
function kick(): void { match = fresh(); over = 0; prev = now = seen(); bits.length = tail.length = 0; shake = 0; cam = 0; stride.fill(0); seat.begin(match, person); bank = 0; say(NOTICE[layoutOf(PAIR[0].short)], '#e8e6df', 3); ears.enter(match); away = false; }
let last = 0, bank = 0, count = 0, from = 0, worst = 0;
function frame(t: number): void {
  requestAnimationFrame(frame); const ms = last ? t - last : 16.7, dt = Math.min(ms / 1000, 0.1); last = t; const go = seat.pace(t, dt); if (away) { bank = 0; return; } if (seat.paused) return; bank += go; let n = 0; while (bank >= TICK && n++ < 6 && !away && !seat.paused) { tick(); bank -= TICK; } if (n > 6 || away) bank = 0;
  draw(go, bank / TICK); seat.board(dt); if (said > 0 && (said -= dt) <= 0) put('say', '');
  put('sa', String(match.score[0])); put('sb', String(match.score[1])); const c = Math.max(0, Math.ceil(match.clock * TICK)); put('clock', `${Math.floor(c / 60)}:${String(c % 60).padStart(2, '0')}`); put('hint', alone ? 'PRESS ANY BUTTON TO PLAY' : '');
  count++; worst = Math.max(worst, ms); if (t - from > 1000) { put('fps', `${Math.round((count * 1000) / (t - from))} fps · worst ${Math.round(worst)} ms`); count = worst = 0; from = t; }
}
// `?watch`: no choice, the first and the last club play alone. For the measures.
if (new URLSearchParams(location.search).has('watch')) void enter({ pair: [FLAT[0], FLAT[FLAT.length - 1]], alone: true }); else void menu();
requestAnimationFrame(frame); Object.assign(window, { __retro: { get match() { return match; }, sheets, ears, seat } });
