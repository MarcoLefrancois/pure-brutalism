const smooth = (v: number) => { const t = Math.max(0, Math.min(1, v)); return t * t * (3 - 2 * t); };
export type Shot = 'ko' | 'injury' | 'goal';
/** Seconds on screen: the frozen frame, the slow part, the way back. The design sheet asks for 120 ms of hold. */
const HOLD = 0.12, CUT = 0.09, BACK = 0.32, LASTS: Record<Shot, number> = { ko: 1.25, injury: 1.5, goal: 1.35 }, CRAWL = 0.3;
/** Seconds between two knock-outs that earn it in open play: rare, or it stops being an event. */
const REST = 20;
/** And on a Rivalry Night: everybody is watching for it. */
const HOT = 10;

/**
 * The time of the Impact Cam, without its picture: the 3D game lays a low camera over it, the flat ones a closer look.
 * It only slows down how fast the match is fed: the rules see the same ticks as ever, so a replay is identical.
 */
export class ImpactClock {
  enabled = true; private t = 99; private shot: Shot = 'ko'; private rest = 0;
  constructor(private readonly hush: (on: boolean) => void) {}
  get on(): boolean { return this.t < LASTS[this.shot]; }
  /** False when this one is not shown. */
  begin(shot: Shot, hot = false): boolean {
    if (!this.enabled || (shot === 'ko' && (this.rest > 0 || this.on))) return false;
    this.shot = shot; this.t = 0; this.rest = hot ? HOT : REST; this.hush(true); return true;
  }
  stop(): void { if (this.t < 99) this.hush(false); this.t = 99; this.rest = 0; }
  /** Advances the shot and returns how fast the match may run, 0 to 1. */
  pace(dt: number, frozen: boolean): number {
    this.rest = Math.max(0, this.rest - dt); if (this.t >= 99) return 1;
    this.t += dt; const end = LASTS[this.shot]; if (this.t >= end) { this.t = 99; this.hush(false); return 1; }
    // The hitstop of the blow runs at full speed: slowed down too, it would hold the picture for a whole second.
    return frozen ? 1 : this.t < HOLD ? 0 : CRAWL + (1 - CRAWL) * smooth((this.t - end + BACK) / BACK);
  }
  /** Its share of the picture, 0 to 1. */
  get share(): number { return this.on ? Math.min(smooth(this.t / CUT), 1 - smooth((this.t - LASTS[this.shot] + BACK) / BACK)) : 0; }
}
