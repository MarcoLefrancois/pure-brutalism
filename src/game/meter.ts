/** Frames per second and worst frame over the last second. */
export class Meter {
  private n = 0; private start = 0; private worst = 0;
  fps = 0; worstMs = 0;
  frame(now: number, dtMs: number): boolean {
    if (!this.start) this.start = now;
    this.n++; this.worst = Math.max(this.worst, dtMs);
    if (now - this.start < 1000) return false;
    this.fps = Math.round((this.n * 1000) / (now - this.start)); this.worstMs = Math.round(this.worst);
    this.n = 0; this.worst = 0; this.start = now; return true;
  }
}
