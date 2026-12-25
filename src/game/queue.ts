/** How long the chip may keep an image before it is given up for lost, in ms. */
const LOST = 250;
/** Up to this many ms an image, the chip of a phone keeps up. Past it the phone is really late, and one more image in waiting would only make the buttons older. */
const KEEPS_UP = 25;
const ease = (was: number, now: number) => (was ? was + 0.2 * (now - was) : now);

/**
 * The images the graphics chip still works on. Every image shows the buttons of the moment it was started: too early, it
 * grows old behind another one; too late, the chip has nothing to do. So the next one starts at the last refresh of the
 * screen that still keeps the chip busy, and never more than one waits.
 *
 * A phone paints an image while it already shapes the next one: two at the chip is how it works, not a sign that it is
 * late. Under the rule above a Pixel 10 lost up to one refresh in four. As long as it keeps up, one more may wait.
 *
 * And a finger that lands keeps the page from hearing the chip, for as long as 150 ms in Chrome. Waiting for its answer
 * froze the picture at every tap: meanwhile an image counts as done when it should be.
 */
export class Queue {
  /** `hand`: the chip of a phone. */
  constructor(private readonly hand = false) {}
  /** When each image was handed over, the oldest first. */
  private out: number[] = [];
  /** Since when the chip is free; what an image costs it; what an image costs the processor; the time between two refreshes. */
  private free = 0; private took = 0; private work = 0; private beat = 0;
  private from = 0; private last = 0;
  get length(): number { return this.out.length; }
  /** Asked once at every refresh: true when an image started now would only wait. */
  waits(now: number): boolean {
    // A page that comes back, or a refresh that was missed, says nothing about the screen.
    const gap = now - this.last; this.last = now; if (gap > 3 && gap < 40) this.beat = ease(this.beat, this.beat ? Math.min(gap, this.beat * 1.5) : gap);
    const oldest = this.out[0]; if (oldest !== undefined && now - oldest > LOST) this.clear();
    const n = this.out.length, left = Math.max(this.out[0], this.free) + this.took - now;
    if (this.hand && this.took < KEEPS_UP ? n > 2 : n > 1 || (n && left > this.work + this.beat)) return true;
    this.from = now; return false;
  }
  /** An image was handed to the chip. */
  sent(now: number): void { if (this.from) this.work = ease(this.work, now - this.from); this.from = 0; this.out.push(now); }
  /** The chip is done with the oldest one. `late`: it may have been for a while, so this says nothing of a longer image. */
  done(now: number, late = false): void { const at = this.out.shift(); if (at === undefined) return; const cost = now - Math.max(at, this.free); this.took = ease(this.took, late && this.took ? Math.min(cost, this.took) : cost); this.free = now; }
  /** The chip cannot be heard: true when the oldest one should be done by now, and it is counted so. */
  assume(now: number): boolean {
    const due = Math.max(this.out[0], this.free) + this.took; if (!this.out.length || !this.took || due > now) return false;
    this.out.shift(); this.free = due; return true;
  }
  clear(): void { this.out = []; this.from = 0; }
}
