/** A hole: the gamepad said nothing for this long, in ms, and the stick had moved that far when it spoke again. Silence alone proves nothing: at rest it has nothing to say. */
export const HOLE = { ms: 40, moved: 0.12 };
/** Frames kept: about the last half minute of play. */
const KEPT = 4000;
type Pad = Pick<Gamepad, 'timestamp' | 'axes'>;

/** Where a late answer comes from: the picture, or the gamepad on its way to the page. Fed once per image of play. */
export class Lag {
  private frames: number[] = []; private at = 0; private x = 0; private y = 0; private seen = 0;
  holes = 0; worst = 0;
  clear(): void { this.frames = []; this.at = this.seen = this.holes = this.worst = 0; }
  feed(ms: number, g?: Pad): void {
    if (ms < 250) { this.frames.push(ms); if (this.frames.length > KEPT) this.frames.shift(); }
    if (!g) { this.at = 0; return; } if (g.timestamp === this.at) return;
    const [x = 0, y = 0] = g.axes, gap = g.timestamp - this.at, far = Math.hypot(x - this.x, y - this.y); this.seen++;
    // A pause of the page is not one of the gamepad: a second at most.
    if (this.at && gap > HOLE.ms && gap < 1000 && far > HOLE.moved && ms < HOLE.ms) { this.holes++; this.worst = Math.max(this.worst, gap); }
    this.at = g.timestamp; this.x = x; this.y = y;
  }
  /** Enough was played to say something. */
  get told(): boolean { return this.frames.length >= 60; }
  /** One line for CONTROLS. */
  get text(): string {
    if (!this.told) return 'Play a match first';
    const l = [...this.frames].sort((a, b) => a - b), at = (k: number) => l[Math.floor((l.length - 1) * k)];
    return `${Math.round(1000 / at(0.5))} images a second, 1 in 100 takes ${Math.round(at(0.99))} ms.${this.seen > 1 ? ` Stick: ${this.holes ? `silent ${this.holes} ${this.holes > 1 ? 'times' : 'time'} while moving, up to ${Math.round(this.worst)} ms` : 'no silence'}.` : ''}`;
  }
}
