import type { Input } from '../core/match';

/** Radius of the stick in pixels, and how much of it must be crossed before a player moves, then sprints. */
export const STICK = { radius: 48, dead: 0.18, sprint: 1.25 };
type Key = 'fire' | 'curve' | 'link';
export interface Round { x: number; y: number; r: number }

/** The thumb against the place where it landed: a direction, and a sprint once it is pushed past the ring. */
export function lean(dx: number, dy: number): { x: number; y: number; sprint: boolean } {
  const d = Math.hypot(dx, dy) / STICK.radius; if (d < STICK.dead) return { x: 0, y: 0, sprint: false };
  const k = Math.min(1, d) / (d * STICK.radius); return { x: dx * k, y: dy * k, sprint: d >= STICK.sprint };
}
/** Where a thumb is among the buttons. It keeps the one it holds until it is well inside another. */
export function under(at: { x: number; y: number }, keys: Partial<Record<Key, Round>>, held?: Key): Key | undefined {
  const all = Object.entries(keys) as [Key, Round][], off = ([, q]: [Key, Round]) => Math.hypot(at.x - q.x, at.y - q.y) / q.r;
  const best = all.reduce((a, b) => (off(b) < off(a) ? b : a));
  return off(best) <= (held ? 1 : 1.3) ? best[0] : held;
}

/** What a new player is told, one line at a time, until he has done it. Counted in ticks. */
export class Lessons {
  private at = 0; private done = 0; private seen = 0; private was = false;
  static readonly LINES = ['Left thumb: slide to run', 'Right thumb: tap to tackle, pass and shoot', 'Hold it longer: slide tackle or lob'];
  constructor(private known = false) {}
  get line(): string { return this.known ? '' : Lessons.LINES[this.at]; }
  /** True once, when the last one is learned. */
  step(i: { x?: number; y?: number; fire?: boolean }): boolean {
    if (this.known) return false; const press = !!i.fire && !this.was; this.was = !!i.fire; this.seen++;
    this.done += this.at === 0 ? +(!!i.x || !!i.y) : this.at === 1 ? 30 * +press : 4 * +!!i.fire;
    // Nobody is held back by a line he does not care to follow.
    if (this.done >= 60 || this.seen > 900) { this.done = this.seen = 0; if (++this.at >= Lessons.LINES.length) return (this.known = true); }
    return false;
  }
}

const $ = (id: string) => document.getElementById(id)!;
/** Two thumbs: a stick that appears under the left one, three buttons under the right one. */
export class Touch {
  /** The last thing used was a finger: the buttons show, the keys of the keyboard do not. */
  on = false;
  private readonly tapped = new Set<Key>(); private readonly thumbs = new Map<number, Key>();
  private readonly lessons = new Lessons((() => { try { return !!localStorage.getItem('pure-brutalism-taught'); } catch { return false; } })());
  private stick = -1; private from = { x: 0, y: 0 }; private to = { x: 0, y: 0 }; private shown = '';
  constructor(private readonly told: { mode(): void; any(): void }) {
    this.set(matchMedia('(pointer: coarse)').matches);
    addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') this.set(true); }, true); addEventListener('keydown', () => this.set(false), true);
    const left = $('thumb-left'), right = $('thumb-right');
    left.addEventListener('pointerdown', (e) => {
      if (this.stick >= 0) return; e.preventDefault(); left.setPointerCapture(e.pointerId); told.any();
      this.stick = e.pointerId; this.from = this.to = { x: e.clientX, y: e.clientY }; this.show();
    });
    left.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.stick) return; this.to = { x: e.clientX, y: e.clientY };
      // A thumb that travels drags the stick along: turning back answers at once.
      const dx = this.to.x - this.from.x, dy = this.to.y - this.from.y, d = Math.hypot(dx, dy), far = STICK.radius * 1.5; if (d > far) this.from = { x: this.to.x - (dx / d) * far, y: this.to.y - (dy / d) * far };
      this.show();
    });
    const lift = (e: PointerEvent) => { if (e.pointerId === this.stick) { this.stick = -1; this.show(); } };
    left.addEventListener('pointerup', lift); left.addEventListener('pointercancel', lift);
    right.addEventListener('pointerdown', (e) => { e.preventDefault(); right.setPointerCapture(e.pointerId); told.any(); this.press(e, under({ x: e.clientX, y: e.clientY }, this.keys()) ?? 'fire'); }); // Nobody looks at his thumb: the whole right side is the big button.
    // Sliding from the shot to the curve lets the shot go and bends it: one gesture.
    right.addEventListener('pointermove', (e) => { const h = this.thumbs.get(e.pointerId); if (h) this.press(e, under({ x: e.clientX, y: e.clientY }, this.keys(), h)); });
    const free = (e: PointerEvent) => { this.thumbs.delete(e.pointerId); this.light(); };
    right.addEventListener('pointerup', free); right.addEventListener('pointercancel', free);
    for (const el of [left, right]) el.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('blur', () => this.drop());
  }
  private set(on: boolean): void { if (this.on === on) return; this.on = on; document.body.classList.toggle('touch', on); if (!on) this.drop(); this.told.mode(); }
  private keys(): Partial<Record<Key, Round>> { return Object.fromEntries((['fire', 'curve', 'link'] as Key[]).filter((k) => k !== 'link' || $('t-link').classList.contains('lit')).map((k) => { const b = $(`t-${k}`).getBoundingClientRect(); return [k, { x: b.x + b.width / 2, y: b.y + b.height / 2, r: b.width / 2 }]; })); }
  private press(e: PointerEvent, k: Key | undefined): void { if (!k || this.thumbs.get(e.pointerId) === k) return; this.thumbs.set(e.pointerId, k); this.tapped.add(k); this.light(); }
  private light(): void { const l = [...this.thumbs.values()]; for (const k of ['fire', 'curve', 'link'] as Key[]) $(`t-${k}`).classList.toggle('down', l.includes(k)); }
  private show(): void {
    const s = $('stick'), live = this.stick >= 0, r = STICK.radius, dx = this.to.x - this.from.x, dy = this.to.y - this.from.y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, (r * STICK.sprint) / d);
    s.classList.toggle('live', live); s.classList.toggle('sprint', live && lean(dx, dy).sprint);
    s.style.transform = live ? `translate(${this.from.x}px, ${this.from.y}px)` : ''; s.style.left = live ? '0' : ''; s.style.top = live ? '0' : ''; s.style.bottom = live ? 'auto' : '';
    (s.firstElementChild as HTMLElement).style.transform = live ? `translate(${dx * k}px, ${dy * k}px)` : '';
  }
  /** What the thumbs ask for. A tap shorter than a tick still counts for one. */
  read(): Partial<Input> | undefined {
    if (!this.on) return undefined; const held = new Set([...this.thumbs.values(), ...this.tapped]); this.tapped.clear();
    const i = { ...(this.stick >= 0 ? lean(this.to.x - this.from.x, this.to.y - this.from.y) : {}), fire: held.has('fire'), curve: held.has('curve'), link: held.has('link') };
    if (!$('teach').hidden && this.lessons.step(i)) { try { localStorage.setItem('pure-brutalism-taught', '1'); } catch { /* private window */ } }
    return i;
  }
  /** Whatever is held down now belongs to the screen before. */
  drop(): void { this.tapped.clear(); this.thumbs.clear(); this.stick = -1; this.light(); this.show(); }
  /** The line of the moment, only while the ball is in play. */
  teach(live: boolean): void { const el = $('teach'), s = live ? this.lessons.line : ''; if (el.textContent !== s) el.textContent = s; el.hidden = !s; }
  /** Each button says what it does right now; the Link-Up lights only when the floor offers one. */
  label(fire: string, curve: string, link: string): void {
    const all = `${fire}|${curve}|${link}`; if (all === this.shown) return; this.shown = all;
    $('t-fire').textContent = fire; $('t-curve').textContent = curve; $('t-link').textContent = link || 'Link-Up'; $('t-link').classList.toggle('lit', !!link);
  }
}
