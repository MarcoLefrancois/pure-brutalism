/** How large the picture is drawn, against the size of the window. Below the last one the men lose their faces. */
export const SCALES = [1, 0.85, 0.75, 0.65] as const;
/** Images looked at before the size changes, those left out after a change, and the pace that is good enough, in ms. Marco, 2026-12-24: quick buttons before a sharp picture, down to three quarters. The last step costs the faces: only under 60 a second. */
export const PACE = { looks: 45, settles: 8, enough: [12, 12, 17] };

/** A graphics chip that cannot keep up makes every button late. The picture gets smaller, one step at a time, until it does. */
export class Pace {
  private step = 0; private skip = PACE.settles; private seen: number[] = []; private quick = Infinity;
  get scale(): number { return SCALES[this.step]; }
  /** Every image of the screen, drawn or not: the shortest is the pace of the screen itself. */
  beat(ms: number): void { if (ms > 3) this.quick = Math.min(this.quick, ms); }
  /** An image was drawn that long after the one before. True when the size must change. */
  drew(ms: number): boolean {
    if (this.skip > 0) { this.skip--; return false; }
    if (this.seen.push(ms) < PACE.looks) return false;
    const mid = this.seen.sort((a, b) => a - b)[PACE.looks >> 1]; this.seen = [];
    if (this.step === SCALES.length - 1 || mid <= Math.max(PACE.enough[this.step], this.quick * 1.2)) return false;
    this.step++; this.skip = PACE.settles; return true;
  }
  /** A new match gets one more chance at a sharper picture: something else may have kept the chip busy. True when the size must change. */
  retry(): boolean { this.seen = []; this.skip = PACE.settles; if (!this.step) return false; this.step--; return true; }
}
