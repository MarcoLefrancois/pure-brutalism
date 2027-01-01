import type { Input } from '../core/match';

/** Radius of the stick in pixels, and how much of it must be crossed before a player moves, then sprints. */
export const STICK = { radius: 48, dead: 0.18, sprint: 1.25 };
type Key = 'fire' | 'strike' | 'curve' | 'link';
const KEYS: Key[] = ['fire', 'strike', 'curve', 'link'];
export interface Round { x: number; y: number; r: number }

/** The thumb against the place where it landed: a direction, and a sprint once it is pushed past the ring. */
export function lean(dx: number, dy: number): { x: number; y: number; sprint: boolean } {
  const d = Math.hypot(dx, dy) / STICK.radius; if (d < STICK.dead) return { x: 0, y: 0, sprint: false };
  const k = Math.min(1, d) / (d * STICK.radius); return { x: dx * k, y: dy * k, sprint: d >= STICK.sprint };
}
/** Which button a thumb means. Nobody looks at it: the nearest one always answers, the small ones only when touched. */
export function under(at: { x: number; y: number }, keys: Partial<Record<Key, Round>>): Key {
  const all = Object.entries(keys) as [Key, Round][], off = ([, q]: [Key, Round]) => Math.hypot(at.x - q.x, at.y - q.y) / q.r;
  return all.filter((k) => k[0] === 'fire' || k[0] === 'strike' || off(k) <= 1.2).reduce((a, b) => (off(b) < off(a) ? b : a))[0];
}

/** What a new player is told, one line at a time, until he has done it. Counted in ticks. */
export class Lessons {
  private at = 0; private done = 0; private seen = 0; private was = false;
  static readonly LINES = ['Left thumb: slide to run', 'Right thumb: PASS with the ball, SLIDE without', 'Hold SHOOT for power. Without the ball, it tackles'];
  constructor(private known = false) {}
  get line(): string { return this.known ? '' : Lessons.LINES[this.at]; }
  /** True once, when the last one is learned. */
  step(i: { x?: number; y?: number; fire?: boolean; strike?: boolean }): boolean {
    if (this.known) return false; const press = !!i.fire && !this.was; this.was = !!i.fire; this.seen++;
    this.done += this.at === 0 ? +(!!i.x || !!i.y) : this.at === 1 ? 30 * +press : 4 * +!!i.strike;
    // Nobody is held back by a line he does not care to follow.
    if (this.done >= 60 || this.seen > 900) { this.done = this.seen = 0; if (++this.at >= Lessons.LINES.length) return (this.known = true); }
    return false;
  }
}

/** The finger that holds the stick. Safari on an iPhone gives its fingers any number, huge or below zero: only the absence of one says that nobody holds it. */
export class Hold {
  private id?: number; from = { x: 0, y: 0 }; to = { x: 0, y: 0 };
  get live(): boolean { return this.id !== undefined; }
  /** False when another finger already holds it. */
  land(id: number, x: number, y: number): boolean { if (this.live) return false; this.id = id; this.from = this.to = { x, y }; return true; }
  move(id: number, x: number, y: number): boolean {
    if (!this.live || id !== this.id) return false; this.to = { x, y };
    // A thumb that travels drags the stick along: turning back answers at once.
    const dx = x - this.from.x, dy = y - this.from.y, d = Math.hypot(dx, dy), far = STICK.radius * 1.5; if (d > far) this.from = { x: x - (dx / d) * far, y: y - (dy / d) * far };
    return true;
  }
  lift(id: number): boolean { if (!this.live || id !== this.id) return false; this.id = undefined; return true; }
  drop(): void { this.id = undefined; }
}

/** How long a click that follows a second finger is still the same press, in ms. */
const SAME = 400;
/** A button used while a thumb holds the stick. A browser only makes a click of the first finger down: the second one is read here, on its way up. */
export function fingered(el: Pick<HTMLElement, 'getBoundingClientRect'> & EventTarget, act: () => void, now = () => performance.now()): void {
  const down = new Set<number>(); let last = -Infinity; const on = (type: string, go: (e: PointerEvent) => void) => el.addEventListener(type, (e) => go(e as PointerEvent));
  on('pointerdown', (e) => { if (e.pointerType === 'touch' && !e.isPrimary) down.add(e.pointerId); }); on('pointercancel', (e) => { down.delete(e.pointerId); });
  on('pointerup', (e) => { if (!down.delete(e.pointerId)) return; const r = el.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return; last = now(); act(); });
  on('click', () => { if (now() - last > SAME) act(); });
}
const $ = (id: string) => document.getElementById(id)!;
/** Two thumbs: a stick that appears under the left one, two big buttons under the right one. */
export class Touch {
  /** The last thing used was a finger: the buttons show, the keys of the keyboard do not. */
  on = false;
  private readonly tapped = new Set<Key>(); private readonly thumbs = new Map<number, Key>();
  private readonly lessons = new Lessons((() => { try { return !!localStorage.getItem('pure-brutalism-taught-2'); } catch { return false; } })());
  private readonly stick = new Hold(); private shown = '';
  constructor(private readonly told: { mode(): void; any(): void }) {
    this.set(matchMedia('(pointer: coarse)').matches);
    addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') this.set(true); }, true); addEventListener('keydown', () => this.set(false), true);
    const left = $('thumb-left'), right = $('thumb-right');
    left.addEventListener('pointerdown', (e) => {
      if (!this.stick.land(e.pointerId, e.clientX, e.clientY)) return; e.preventDefault(); left.setPointerCapture(e.pointerId); told.any(); this.show();
    });
    left.addEventListener('pointermove', (e) => { if (this.stick.move(e.pointerId, e.clientX, e.clientY)) this.show(); });
    const lift = (e: PointerEvent) => { if (this.stick.lift(e.pointerId)) this.show(); };
    left.addEventListener('pointerup', lift); left.addEventListener('pointercancel', lift);
    right.addEventListener('pointerdown', (e) => { e.preventDefault(); right.setPointerCapture(e.pointerId); told.any(); this.press(e, under({ x: e.clientX, y: e.clientY }, this.keys())); });
    // A thumb keeps the button it landed on: drifting while a shot builds must not let it go.
    const free = (e: PointerEvent) => { this.thumbs.delete(e.pointerId); this.light(); };
    right.addEventListener('pointerup', free); right.addEventListener('pointercancel', free);
    for (const el of [left, right]) el.addEventListener('contextmenu', (e) => e.preventDefault());
    // Safari zooms on two quick taps whatever `touch-action` says of a placed element, and the picture stays zoomed: only a refused touch stops it.
    for (const el of [left, right, $('view')]) el.addEventListener('touchstart', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    addEventListener('blur', () => this.drop());
  }
  /** Something else is being played with. */
  away(): void { this.set(false); }
  private set(on: boolean): void { if (this.on === on) return; this.on = on; document.body.classList.toggle('touch', on); if (!on) this.drop(); this.told.mode(); }
  private keys(): Partial<Record<Key, Round>> { return Object.fromEntries(KEYS.filter((k) => k === 'fire' || k === 'strike' || $(`t-${k}`).classList.contains('lit')).map((k) => { const b = $(`t-${k}`).getBoundingClientRect(); return [k, { x: b.x + b.width / 2, y: b.y + b.height / 2, r: b.width / 2 }]; })); }
  private press(e: PointerEvent, k: Key): void { this.thumbs.set(e.pointerId, k); this.tapped.add(k); this.light(); }
  private light(): void { const l = [...this.thumbs.values()]; for (const k of KEYS) $(`t-${k}`).classList.toggle('down', l.includes(k)); }
  private show(): void {
    const s = $('stick'), { live, from, to } = this.stick, r = STICK.radius, dx = to.x - from.x, dy = to.y - from.y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, (r * STICK.sprint) / d);
    s.classList.toggle('live', live); s.classList.toggle('sprint', live && lean(dx, dy).sprint);
    s.style.transform = live ? `translate(${from.x}px, ${from.y}px)` : ''; s.style.left = live ? '0' : ''; s.style.top = live ? '0' : ''; s.style.bottom = live ? 'auto' : '';
    (s.firstElementChild as HTMLElement).style.transform = live ? `translate(${dx * k}px, ${dy * k}px)` : '';
  }
  /** What the thumbs ask for. A tap shorter than a tick still counts for one. */
  read(): Partial<Input> | undefined {
    if (!this.on) return undefined; const held = new Set([...this.thumbs.values(), ...this.tapped]); this.tapped.clear();
    const i = { ...(this.stick.live ? lean(this.stick.to.x - this.stick.from.x, this.stick.to.y - this.stick.from.y) : {}), fire: held.has('fire'), strike: held.has('strike'), curve: held.has('curve'), link: held.has('link') };
    if (!$('teach').hidden && this.lessons.step(i)) { try { localStorage.setItem('pure-brutalism-taught-2', '1'); } catch { /* private window */ } }
    return i;
  }
  /** Whatever is held down now belongs to the screen before. */
  drop(): void { this.tapped.clear(); this.thumbs.clear(); this.stick.drop(); this.light(); this.show(); }
  /** The line of the moment, only while the ball is in play. */
  teach(live: boolean): void { const el = $('teach'), s = live ? this.lessons.line : ''; if (el.textContent !== s) el.textContent = s; el.hidden = !s; }
  /** Each button says what it does right now; the Link-Up lights only when the floor offers one. */
  label(fire: string, strike: string, swap: boolean, link: string): void {
    const all = `${fire}|${strike}|${swap}|${link}`; if (all === this.shown) return; this.shown = all;
    $('t-fire').textContent = fire; $('t-strike').textContent = strike; $('t-curve').classList.toggle('lit', swap); $('t-link').textContent = link || 'Link-Up'; $('t-link').classList.toggle('lit', !!link);
  }
}
