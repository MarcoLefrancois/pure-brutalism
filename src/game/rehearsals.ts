/** One small thing to do. It says false when it has to be asked again later. */
export type Step = () => boolean | void;

/** What can be drawn ahead of a match, one step at a time. Nothing here is owed: a match that starts first draws the rest itself. */
export class Rehearsals {
  private steps: Step[] = [];
  get left(): number { return this.steps.length; }
  add(...steps: Step[]): void { this.steps.push(...steps); }
  /** The next step, and only that one: the picture moves on between two. */
  next(): void { const s = this.steps[0]; if (s && s() !== false && this.steps[0] === s) this.steps.shift(); }
  drop(): void { this.steps = []; }
}
