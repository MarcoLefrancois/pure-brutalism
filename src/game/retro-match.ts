import './retro-match.css';
import { attackDir, ARENA, breathOf, DROP, dueling, ENERGY, heldBy, KINDS, momentOf, multiplier, pressure, raging, TICK, STRIKE, type GameEvent, type Input, type Match } from '../core/match';
import { MOVES, SHOWSTOPPER, SLINGSHOT, TRAP } from '../core/links';
import { LEVELS } from '../core/skill';
import { shirtOf } from '../core/squads';
import { defaultTuning as tuning } from '../core/tuning';
import { honestBinds, honestFeel, honestPlay, LAYOUT, isSony, LABELS, namesOf, type Act } from './bindings';
import { Controls, type Setup } from './controls';
import { fate, RING } from './drop-words';
import { forceOf, NOTCH } from './force';
import { ImpactClock, type Shot } from './impact-clock';
import { Keys } from './keys';
import { drawLinks, type Paint, type Pen, type Place } from './link-marks';
import type { Setting } from './menu';
import { turned } from './overhead';
import { pads } from './pads';
import { Pause, type Page } from './retro-pause';
import type { ears as Ears } from './retro-sound';
import { calls } from './trade';
import { WayBack } from './way-back';

/** What the person holds in the flat games: the buttons, the pause, and all that a match says to the one who plays it. Both games share it; each draws its own men. */
export interface Hall {
  canvas: HTMLCanvasElement; /** Dots across, dots down, dots to a metre. */ wide: number; high: number; scale: number; ears: typeof Ears;
  match(): Match; ink(team: 0 | 1): string; say(text: string, ink?: string, lasts?: number): void;
  /** A match is on, and somebody plays it. */ playing(): boolean; /** The two clubs play alone, or the match is not there yet. */ alone(): boolean; /** The first page: Back leaves the game from there. */ home(): boolean;
  /** The same two clubs from the kick-off, or the choice of the clubs. */ again(): void; clubs(): void;
}
/** Where a place of the pitch is on the canvas, this frame. `x` along the pitch goes up, `y` across goes right. */
export interface View { g: CanvasRenderingContext2D; X(y: number): number; Y(x: number): number; at(id: number): Place }

const KEPT = 'retro-settings', SPEEDS = [{ name: 'Slow', rate: 0.8 }, { name: 'Medium', rate: 0.9 }, { name: 'Fast', rate: 1 }], SHAKES: [number, string][] = [[0, 'Off'], [0.5, 'Low'], [1, 'Full'], [1.5, 'Brutal']], AMBER = '#ffae00';
/** Seconds of play during which the buttons are told, and in how many matches. Seconds a word stays. Seconds before a result nobody reads goes back to the clubs. */
const HELP = { lasts: 10, matches: 3 }, NEWS = 2.6, WAITS = 60;
/** How much closer the picture comes under the Impact Cam. */
const CLOSER = 0.7;
const cycle = (at: number, step: number, last: number) => (at + step + last + 1) % (last + 1);
/** What the television kept. Anything that makes no sense gives way to what the full game starts with. */
export function honestSettings(o: unknown): { level: number; speed: number; volume: number; music: number; shake: number; slow: boolean; matches: number } & Setup {
  const k = (o && typeof o === 'object' ? o : {}) as Record<string, unknown>, share = (v: unknown, or: number) => (typeof v === 'number' && v >= 0 && v <= 1 ? v : or), pick = (v: unknown, n: number, or: number) => (Number.isInteger(v) && (v as number) >= 0 && (v as number) < n ? (v as number) : or);
  return { level: pick(k.level, LEVELS.length, 0), speed: pick(k.speed, SPEEDS.length, 1), volume: share(k.volume, 0.8), music: share(k.music, 0.6), shake: SHAKES.some(([v]) => v === k.shake) ? (k.shake as number) : 1, slow: k.slow !== false, matches: pick(k.matches, 1e6, 0), play: honestPlay(k.play), binds: honestBinds(k.binds, k.layout), feel: honestFeel(k.feel) };
}
const add = (id: string, html = '', cls = 'seat') => { const e = document.createElement('div'); e.id = id; e.className = cls; e.innerHTML = html; document.body.append(e); return e; };

export class Seat {
  readonly controls: Controls; readonly pause: Pause; private readonly saved = honestSettings(read()); private readonly keys: Keys; private readonly impact: ImpactClock; private readonly way: WayBack;
  private readonly tag = add('tag'); private readonly mult = add('mult'); private readonly news = add('news'); private readonly vital = add('vital', '<span></span><div><i></i><i></i></div>'); private readonly helps = add('helps'); private readonly flash = add('flash', '', '');
  private held = false; private padS = true; private padV = true; private hand = ''; private clock = 0; private help = 0; private word = ''; private wordLeft = 0; private spot = { x: 0, y: 0 }; private told: { team: 0 | 1; text: string; bad: boolean; left: number }[] = []; private readonly shown = new Map<HTMLElement, string>(); private zoom = 0; private late = 0;

  constructor(private readonly hall: Hall) {
    const { saved, hall: h } = this, { sound, music } = h.ears; sound.setVolume(saved.volume); music.setVolume(saved.music);
    this.impact = new ImpactClock((on) => sound.hush(on)); this.impact.enabled = saved.slow;
    this.way = new WayBack(history, () => h.home(), () => { for (const type of ['keydown', 'keyup']) document.body.dispatchEvent(new KeyboardEvent(type, { code: 'Escape', key: 'Escape', bubbles: true, cancelable: true })); });
    addEventListener('popstate', (e) => this.way.moved(e.state)); for (const type of ['click', 'keyup']) addEventListener(type, (e) => { if (e.isTrusted) this.way.pressed(); });
    this.controls = new Controls(() => { h.ears.any(); if (h.alone()) h.clubs(); else if (h.playing()) this.way.pressed(); }, saved);
    this.keys = new Keys(saved, { pads, keep: () => this.keep(), paint: () => this.pause.paint(), press: () => sound.click(), tick: () => sound.move(), touch: () => false });
    const { controls } = this, tenth = (v: number, step: number) => cycle(Math.round(v * 10), step, 10) / 10, out = (v: number) => `${Math.round(v * 10)} / 10`;
    const settings: Setting[] = [
      { name: 'Difficulty', value: () => `${LEVELS[saved.level].name} · from the next match`, change: (d) => { saved.level = cycle(saved.level, d, LEVELS.length - 1); this.keep(); } },
      { name: 'Game speed', value: () => SPEEDS[saved.speed].name, change: (d) => { saved.speed = cycle(saved.speed, d, SPEEDS.length - 1); this.keep(); } },
      { name: 'Volume', value: () => out(saved.volume), change: (d) => { saved.volume = tenth(saved.volume, d); sound.setVolume(saved.volume); this.keep(); } },
      { name: 'Music', value: () => out(saved.music), change: (d) => { saved.music = tenth(saved.music, d); music.setVolume(saved.music); this.keep(); } },
      { name: 'Screen shake', value: () => SHAKES.find(([v]) => v === saved.shake)![1], change: (d) => { saved.shake = SHAKES[cycle(SHAKES.findIndex(([v]) => v === saved.shake), d, SHAKES.length - 1)][0]; this.keep(); } },
      { name: 'Impact Cam', value: () => (saved.slow ? 'On' : 'Off'), change: () => { this.impact.enabled = saved.slow = !saved.slow; if (!saved.slow) this.impact.stop(); this.keep(); } },
    ];
    this.pause = new Pause({ match: h.match, settings, keys: this.keys, hand: () => (controls.device === 'pad' ? 'pad' : 'keys'), pauses: (code) => controls.is(code, 'pause'), benches: (code) => controls.is(code, 'bench'), tick: () => sound.move(), press: () => sound.click(), resume: () => this.resume(), again: () => { this.resume(); h.again(); }, clubs: () => { this.resume(); h.clubs(); } });
    addEventListener('keydown', (e) => {
      if (this.pause.on) { this.pause.key(e); return; } if (e.repeat || !h.playing()) return;
      if (h.match().phase === 'over') { if (e.code === 'Escape') this.stop('final'); } else if (e.code === 'Escape' || controls.is(e.code, 'pause')) this.stop('root'); else if (controls.is(e.code, 'bench') && h.match().bench[0].length) this.stop('bench');
    });
    // Another window in front, a call, a gamepad that dies: the match waits.
    const wait = () => { if (h.playing() && h.match().phase !== 'over') this.stop('root'); };
    addEventListener('blur', () => { if (controls.device === 'pad') wait(); }); addEventListener('gamepaddisconnected', () => { if (this.hand === 'pad') wait(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) wait(); });
  }
  private keep(): void { try { localStorage.setItem(KEPT, JSON.stringify({ ...this.saved, layout: LAYOUT })); } catch { /* no room: the defaults next time */ } }
  /** What the person set for the shaking of the picture. */
  get shake(): number { return this.saved.shake; }
  /** The match waits behind a page. */
  get paused(): boolean { return this.pause.on; }
  stop(page: Page): void { if (this.pause.on) return; this.hall.ears.sound.roll(0); this.pause.open(page); }
  private resume(): void { this.pause.close(); this.controls.drop(); }

  /** A new match, with or without somebody to play it. */
  begin(m: Match, person: boolean): void {
    m.skill = LEVELS[this.saved.level].skill; this.impact.stop(); this.held = false; this.word = ''; this.wordLeft = 0; this.told = []; this.hand = ''; this.tag.hidden = true; document.body.classList.toggle('seated', person); this.controls.drop();
    this.help = person && this.saved.matches < HELP.matches ? HELP.lasts : 0; if (person) { this.saved.matches++; this.keep(); }
  }
  /** A button, on the page of the clubs: once it has done its work, Back has somewhere to go. */
  touched(): void { this.hall.ears.any(); setTimeout(() => this.way.pressed()); }
  /** Back to the choice of the clubs. */
  leave(): void { this.impact.stop(); document.body.classList.remove('seated'); }
  /** What is pressed for this tick, turned to the picture. */
  read(): { input: Input; pressed: boolean } {
    const m = this.hall.match(), input = turned(this.controls.read()), pressed = input.curve && !this.held; this.held = input.curve;
    // A remote has one button: at the drop and close to the goal it shoots, elsewhere it passes.
    if (this.controls.keyed('Enter')) { const p = m.players[m.active]; if (dueling(m) || (p && m.ball.owner === p.id && attackDir(m, 0) * p.x > ARENA.halfX - 13)) input.strike = true; else input.fire = true; }
    return { input, pressed };
  }
  /** After each tick somebody plays. `was`: the phase before it. */
  after(was: Match['phase']): void {
    const m = this.hall.match(); if (m.phase === 'kickoff' && was === 'half') this.hall.say(m.half === 3 ? 'OVERTIME: NEXT POINT WINS' : 'SECOND HALF');
    if (this.hall.playing() && m.phase === 'half' && m.half === 1 && m.timer === 130) this.stop('half');
  }
  /** Once per picture, before the match goes on: the pages, then how much of `dt` the match gets. */
  pace(t: number, dt: number): number {
    const { controls, pause } = this; this.way.look();
    if (!this.hall.playing() && !pause.on) { /* The hand that chooses the clubs is the one that plays. */ if (!this.hall.alone()) controls.grip(); return dt * this.impact.pace(dt, this.hall.match().freeze > 0); }
    controls.poll();
    if (this.keys.busy(t)) this.padS = this.padV = true;
    else {
      const g = controls.pad(), on = (a: Act) => this.saved.binds.pad[a].some((c) => !!g?.buttons[Number(c.slice(1))]?.pressed), s = on('pause'), v = on('bench'), over = this.hall.match().phase === 'over';
      if (pause.on) { if (s && !this.padS) pause.again(); else if (v && !this.padV && pause.page === 'bench') pause.again(); else pause.pad(g, t); if (pause.on && pause.page === 'final' && pause.age > WAITS) { this.resume(); this.hall.clubs(); } }
      else if (s && !this.padS) this.stop(over ? 'final' : 'root'); else if (v && !this.padV && !over && this.hall.match().bench[0].length) this.stop('bench');
      this.padS = s; this.padV = v;
    }
    return pause.on ? 0 : dt * this.impact.pace(dt, this.hall.match().freeze > 0) * SPEEDS[this.saved.speed].rate;
  }

  private cut(shot: Shot, x: number, y: number): void { if (!this.impact.begin(shot)) return; this.spot = { x, y }; this.flash.classList.add('on'); requestAnimationFrame(() => requestAnimationFrame(() => this.flash.classList.remove('on'))); }
  private tell(team: 0 | 1, text: string, bad = false): void { this.told = [...this.told.slice(-2), { team, text, bad, left: NEWS }]; }
  /** What the person feels and reads of an event. `cam`: where the picture looks along the pitch. The same moments as in the full game. */
  event(e: GameEvent, cam: number): void {
    const m = this.hall.match(), me = m.active, felt = this.hall.playing(), rumble = (a: number, b: number, ms: number) => { if (felt) this.controls.rumble(a, b, ms); };
    switch (e.type) {
      case 'tackle': {
        const jaws = m.events.some((q) => q.type === 'link' && q.kind === 1 && q.move === 'made'); if (m.players[e.victim].mode === 'down' && (jaws || (e.stripped && e.power >= 0.9)) && Math.abs(e.x - cam) < 16) this.cut('ko', e.x, e.y);
        if (e.by === me || e.victim === me) rumble(e.heavy ? 0.7 + 0.3 * e.power : 0.4 + 0.3 * e.power, 0.4, e.heavy ? 260 + 400 * e.power : 130); break;
      }
      case 'goal': if (e.points > tuning.goalPoints) this.cut('goal', e.x, m.ball.y); break;
      case 'injury': this.cut('injury', e.x, e.y); rumble(1, 1, 700); break;
      case 'breaker': if (e.team === 0) rumble(0.1, 0.9, 80); break;
      case 'link': {
        const mine = e.a === me || e.b === me; if (e.move === 'start' && mine) rumble(0.1, 0.6, 90);
        if (e.move === 'made') { this.tell(e.team, MOVES[e.kind]); if (mine && (e.kind === SLINGSHOT || e.kind === TRAP || e.kind === SHOWSTOPPER)) rumble(0.8, 0.5, 240); }
        if (e.move === 'broken') { this.tell(e.team, 'Broken Link', true); if (mine) rumble(0.7, 0.2, 260); } break;
      }
      case 'slide': if (e.by === me) rumble(0.25, 0.5, 300); break;
      case 'trip': if (e.by === me || e.victim === me) rumble(0.6, 0.5, 170); break;
      case 'dash': if (e.by === me) rumble(e.late ? 0.4 : 0.1, e.late ? 0.8 : 0.35, e.late ? 260 : 110); break;
      case 'rally': if (e.team === 0) rumble(0.5, 0.2, 380); break;
      case 'notch': if (e.to) rumble(0.4, 0.2, 120); break;
      case 'meltdown': if (e.move !== 'end') rumble(0.8, 0.4, 420); break;
      case 'spent': if (e.victim === me) rumble(1, 0.5, 420); break;
      case 'overload': if (e.move === 'taken' && e.by === me) rumble(0.3, 0.7, 120); break;
      case 'shock': if (e.victim === me) rumble(1, 1, 320); break;
      case 'body': if (e.by === me) rumble(0.5, 0.5, 120); break;
      case 'bank': if (e.by === me) rumble(0.2, 0.6, 90); break;
      case 'shot': { const hard = e.by === me ? Math.min(1, Math.max(e.once ? 0.45 : 0, (e.speed / tuning.shotSpeed - 1) / (STRIKE.full - 1))) : 0; if (hard > 0.3) rumble(0.7 * hard, 0.5, 110); break; }
      case 'call': if (e.by === me) rumble(0.1, 0.4, 60); break;
      case 'swap': this.tell(e.team, `${shirtOf(e.on)} ${e.on.name ?? e.on.role} on`); break;
      case 'whistle': if (e.phase === 'half') this.hall.say(m.half === 1 ? 'HALF TIME' : 'ALL LEVEL', undefined, 2.5); break;
      case 'drop': if (e.move !== 'swing' && me >= 0) { this.word = fate(e, m.drop?.press[0]); this.wordLeft = 1; if (e.move === 'won' && e.by === me) rumble(0.4, 0.7, 110); } break;
    }
  }

  private paint = (c: Paint) => (c === 'offer' ? AMBER : this.hall.ink(c));
  /** On the floor, under the men: the Link-Ups, the ring that closes at the drop, and the way he faces. `a`: how far this picture is between two ticks. */
  floor(v: View, dt: number, a: number): void {
    const { g } = v, m = this.hall.match(), S = this.hall.scale, u = S / 12; this.clock += dt;
    const ring = (x: number, z: number, r: number, ink: string, w = 1.5) => { g.strokeStyle = ink; g.lineWidth = w * u; g.beginPath(); g.ellipse(Math.round(v.X(z)), Math.round(v.Y(x)), r * S, r * S * 0.88, 0, 0, 6.29); g.stroke(); };
    const pen: Pen = {
      line: (ax, az, bx, bz, c) => { g.strokeStyle = this.paint(c); g.lineWidth = 2 * u; g.setLineDash([5 * u, 3 * u]); g.lineDashOffset = -((this.clock * 5 * S) % (8 * u)); g.beginPath(); g.moveTo(v.X(az), v.Y(ax)); g.lineTo(v.X(bz), v.Y(bx)); g.stroke(); g.setLineDash([]); },
      ring: (x, z, c, size = 1) => ring(x, z, 1.35 * size * (1 + Math.sin(this.clock * 9) * 0.06), this.paint(c), 2),
    };
    const offer = drawLinks(pen, m, v.at), d = dueling(m), own = d && m.active >= 0 ? d.press[0] : undefined;
    if (d) { ring(0, 0, RING.mark, '#e8e6df', 1); if (d.at >= DROP.wait) ring(0, 0, RING.mark + (RING.from - RING.mark) * Math.max(0, -(own ?? Math.min(0, momentOf(d) + a)) / DROP.up), own === undefined ? AMBER : this.hall.ink(0), 2); }
    const p = m.players[m.active]; if (!this.hall.playing() || !p) { this.hush(); return; }
    // The way he faces, longer while a shot winds up.
    const at = v.at(p.id), x = v.X(at.z), y = v.Y(at.x), l = Math.hypot(p.fx, p.fy) || 1, dx = p.fy / l, dy = -p.fx / l, f = forceOf(m, tuning), from = 17 * u, to = (23 + 10 * (f?.kind === 'shot' ? f.fill : 0)) * u;
    g.fillStyle = this.hall.ink(0); g.beginPath(); g.moveTo(x + dx * to, y + dy * to); g.lineTo(x + dx * from - dy * 5 * u, y + dy * from + dx * 5 * u); g.lineTo(x + dx * from + dy * 5 * u, y + dy * from - dx * 5 * u); g.fill();
    this.speak(m, x, y - 36 * u, offer && MOVES[offer.kind]);
  }
  /** Over the men: what the button held down is worth. */
  over(v: View): void {
    const m = this.hall.match(), p = m.players[m.active], f = this.hall.playing() && p ? forceOf(m, tuning) : undefined; if (!f) return;
    const { g } = v, u = this.hall.scale / 12, at = v.at(p.id), w = 34 * u, h = 5 * u, x = Math.round(v.X(at.z) - w / 2), y = Math.round(v.Y(at.x) - 32 * u);
    g.fillStyle = '#e8e6df'; g.fillRect(x - u, y - u, w + 2 * u, h + 2 * u); g.fillStyle = '#07080a'; g.fillRect(x, y, w, h); g.fillStyle = f.shutter === 'hit' || (f.kind === 'shot' && f.fill === 1) ? '#ff3b30' : f.shutter === 'over' ? '#e8e6df' : AMBER; g.fillRect(x, y, Math.round(w * f.fill), h);
    if (f.kind === 'pass') { g.fillStyle = '#e8e6df'; g.fillRect(Math.round(x + w * NOTCH), y - 2 * u, u, h + 4 * u); }
  }
  /** Where the picture comes closer, and by how much. The canvas is only shown larger: it costs the television nothing. */
  closer(v: View): void {
    const share = this.impact.share; if (!share && !this.zoom) return; this.zoom = share; const { canvas: c, wide, high } = this.hall, pc = (n: number, of: number) => `${Math.max(0, Math.min(100, (n / of) * 100)).toFixed(1)}%`;
    if (share) { const m = this.hall.match(), h = m.players[m.hurt]; if (h && m.phase !== 'goal') this.spot = { x: h.x, y: h.y }; c.style.transformOrigin = `${pc(v.X(this.spot.y), wide)} ${pc(v.Y(this.spot.x), high)}`; }
    c.style.transform = share ? `translate(-50%,-50%) scale(${(1 + CLOSER * share).toFixed(3)})` : ''; if (!share) c.style.transformOrigin = '';
  }

  private written(a: Act): string { const pad = this.controls.device === 'pad'; return namesOf(this.saved.binds[pad ? 'pad' : 'keys'][a].slice(0, 1), pad ? this.keys.pad : ''); }
  private put(e: HTMLElement, v: string): boolean { if (this.shown.get(e) === v) return false; this.shown.set(e, v); return true; }
  private hush(): void { if (!this.tag.hidden) this.tag.hidden = true; }
  /** Over his head, only when there is something to press or to know. */
  private speak(m: Match, x: number, y: number, offer?: string): void {
    const mine = m.links[0], d = dueling(m), far = remote() && this.controls.device !== 'pad';
    const text = d && d.press[0] === undefined ? `${far ? 'OK' : this.written('shoot')} · when the ring closes` : this.wordLeft > 0 ? this.word : mine?.kind === SHOWSTOPPER && mine.a === m.active ? `${this.written('shoot')} · Strike it!` : offer && !far ? `${this.written('link')} · ${offer}` : '';
    if (!text || this.impact.on) { this.hush(); return; } if (this.tag.hidden) this.tag.hidden = false; if (this.put(this.tag, text)) this.tag.textContent = text;
    const { wide, high, canvas } = this.hall, k = parseFloat(canvas.style.width) / wide; this.tag.style.transform = `translate(${Math.round(innerWidth / 2 + (x - wide / 2) * k)}px,${Math.round(innerHeight / 2 + (y - high / 2) * k)}px) translate(-50%,-100%)`;
  }
  /** The numbers and the words around the picture, once per picture. The page is only touched when one of them changes. */
  board(passed: number): void {
    // Fifteen times a second is enough to read, and a television has no time to spare.
    this.late += passed; if (!this.hall.playing() || this.late < 0.06) return; const dt = this.late; this.late = 0; const m = this.hall.match(), { ink } = this.hall; this.wordLeft = Math.max(0, this.wordLeft - dt);
    const lead = ([0, 1] as const).find((t) => heldBy(m, t) > 1), mult = lead === undefined ? '' : `Goals ×${multiplier(m, lead)}`; if (this.put(this.mult, `${mult}${lead}`)) { this.mult.textContent = mult; this.mult.style.color = lead === undefined ? '' : ink(lead); }
    this.told.forEach((n) => { n.left -= dt; }); this.told = this.told.filter((n) => n.left > 0); const lines: { team: 0 | 1; text: string; bad?: boolean }[] = [];
    for (const team of [0, 1] as const) {
      m.power[team].forEach((left, kind) => { if (left > 0) lines.push({ team, text: `${KINDS[kind]} ${Math.ceil(left * TICK)}` }); });
      if (raging(m, team)) lines.push({ team, text: `Meltdown ${Math.ceil(pressure(m, team) * 100)}%` }); if (m.gamble?.out[team]) lines.push({ team, text: 'Empty net' });
    }
    if (calls(m) && !(remote() && this.controls.device !== 'pad')) lines.push({ team: 0, text: `${this.written('bench')} · Bench`, bad: true }); lines.push(...this.told);
    if (this.put(this.news, lines.map((l) => `${l.team}${l.text}`).join('|'))) this.news.replaceChildren(...lines.map((l) => { const e = document.createElement('div'); e.textContent = l.text; e.style.setProperty('--c', ink(l.team)); if (l.bad) e.className = 'bad'; return e; }));
    const p = m.players[m.active]; if (p) {
      const left = p.energy / ENERGY.full, breath = left * Math.min(1, p.stamina / breathOf(p)), [span, bar] = this.vital.children as unknown as HTMLElement[], [one, two] = bar.children as unknown as HTMLElement[];
      if (this.put(span, String(p.id) + p.number)) span.textContent = `${shirtOf(p)} ${(p.name ?? p.role).toUpperCase()}`; if (this.put(one, left.toFixed(2))) one.style.transform = `scaleX(${left.toFixed(2)})`; if (this.put(two, breath.toFixed(2))) two.style.transform = `scaleX(${breath.toFixed(2)})`;
      const state = p.energy < ENERGY.low ? 'low' : p.energy < ENERGY.tires ? 'tired' : ''; if (this.put(this.vital, state)) this.vital.dataset.state = state;
    }
    if (this.help > 0 && m.phase === 'play') this.help -= dt; this.hand = this.controls.device; const far = remote() && this.hand !== 'pad', off = this.help <= 0;
    if (this.put(this.helps, off ? '' : `${this.hand}${isSony(this.keys.pad)}`)) { this.helps.hidden = off; const line = (k: string, says: string) => `<span><b>${k}</b>${says}</span>`; if (!off) this.helps.innerHTML = far ? line('Arrows', 'Move') + line('OK', 'Pass, slide, shoot near the goal') + line('Back', 'Pause') : line(this.hand === 'pad' ? 'Left stick' : 'WASD', 'Move') + (['pass', 'shoot', 'sprint', 'link', 'switch', 'bench', 'pause'] as const).map((a) => line(this.written(a), LABELS[a])).join(''); }
  }
}
/** The app says so when it runs on a television (GameActivity). There, whoever holds no gamepad holds a remote. */
const remote = (): boolean => /[?&]tv\b/.test(location.search);
function read(): unknown { try { return JSON.parse(localStorage.getItem(KEPT) ?? '{}'); } catch { return {}; } }
