/** How large the picture is drawn, against the size of the window. Below the last one the men lose their faces. */
export const SCALES = [1, 0.85, 0.75, 0.65] as const;
/** Dots drawn for each pixel of the page: enough on a computer, seen from a desk. On a phone it is what every one of them held before, and where the picture stops shrinking. */
const DOTS = 1.5, /** Past three nobody sees the difference, and the chip pays for all of them. */ MOST = 3;
/** How many dots a screen gets when nothing is late: a phone, held close, gets all it can show. */
export const dots = (screen: number, hand: boolean): number => Math.min(screen, hand ? MOST : DOTS);
/** The sizes of the picture on a phone: the steps of a computer, but never softer than DOTS. */
export function handScales(screen: number): readonly number[] { const top = dots(screen, true), low = Math.min(1, DOTS / top); return [...SCALES.slice(0, -1).filter((s) => s > low + 0.02), low]; }

/** Images looked at before the size changes, those left out after a change, and the pace that is good enough, in ms. Marco, 2026-12-24: quick buttons before a sharp picture, down to three quarters. The last step costs the faces: only under 60 a second. */
export const PACE = { looks: 45, settles: 8, enough: [12, 12, 17] };
/** Back up during a match, in ms of play: the calm before a sharper picture is tried, how soon after it a fall means it was too much, and the longest calm asked once tries have failed: it doubles each time. */
export const CLIMB = { calm: 8000, held: 5000, most: 128_000 };
/** Refreshes looked at together, and which of them, from the shortest, is the pace of the screen: one odd short one proves nothing. */
const BEATS = { looks: 30, at: 3 };

/** A graphics chip that cannot keep up makes every button late. The picture gets smaller, one step at a time, until it does. */
export class Pace {
  /** `climbs`: a computer, where another program may take the chip for a while. A phone heats up: it keeps the size it found until the next match. */
  constructor(private readonly sizes: readonly number[] = SCALES, private readonly climbs = false) {}
  /** No smaller picture is left to try. */
  get spent(): boolean { return this.step === this.sizes.length - 1; }
  private step = 0; private skip = PACE.settles; private seen: number[] = []; private quick = Infinity; private beats: number[] = [];
  private calm = 0; private wait = CLIMB.calm; private since = Infinity;
  get scale(): number { return this.sizes[this.step]; }
  /** Every image of the screen, drawn or not: the short ones are the pace of the screen itself. */
  beat(ms: number): void {
    if (ms <= 3 || this.beats.push(ms) < BEATS.looks) return;
    this.quick = Math.min(this.quick, this.beats.sort((a, b) => a - b)[BEATS.at]); this.beats = [];
  }
  /** An image was drawn that long after the one before. True when the size must change. */
  drew(ms: number): boolean {
    if (this.skip > 0) { this.skip--; return false; }
    if (this.seen.push(ms) < PACE.looks) return false;
    const span = this.seen.reduce((a, b) => a + b, 0), mid = this.seen.sort((a, b) => a - b)[PACE.looks >> 1]; this.seen = []; this.since += span;
    if (mid > this.bar(this.step)) {
      this.calm = 0; if (this.spent) return false;
      this.wait = this.since < CLIMB.held ? Math.min(this.wait * 2, CLIMB.most) : CLIMB.calm; this.since = Infinity;
      this.step++; this.skip = PACE.settles; return true;
    }
    if (!this.climbs || !this.step) return false;
    // An image costs about what it has of dots. Held at the pace of the screen, it hides what it costs: only a try can tell.
    const more = (this.sizes[this.step - 1] / this.scale) ** 2, room = mid <= this.quick * 1.1 || mid * more <= this.bar(this.step - 1);
    this.calm = room ? this.calm + span : 0; if (this.calm < this.wait) return false;
    this.up(); return true;
  }
  /** The longest image that is good enough at that size. */
  private bar(step: number): number { return Math.max(PACE.enough[step], this.quick * 1.2); }
  private up(): void { this.step--; this.skip = PACE.settles; this.calm = this.since = 0; }
  /** A new match gets one more chance at a sharper picture: something else may have kept the chip busy. True when the size must change. */
  retry(): boolean { this.seen = []; this.skip = PACE.settles; this.calm = 0; if (!this.step) return false; this.up(); return true; }
}
