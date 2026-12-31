/** One small thing to do. It says false when it has to be asked again later. */
export type Step = () => boolean | void;

/** What can be drawn ahead of a match, one step at a time. A match that starts first draws the rest itself, but for what it only shows later: that is kept. */
export class Rehearsals {
  private steps: Step[] = []; private readonly kept = new Set<Step>();
  get left(): number { return this.steps.length; }
  add(...steps: Step[]): void { this.steps.push(...steps); }
  /** Steps that outlive the start of a match: what they draw would otherwise be built in the middle of a goal. */
  keep(...steps: Step[]): void { for (const s of steps) this.kept.add(s); this.add(...steps); }
  /** The next step, and only that one: the picture moves on between two. */
  next(): void { const s = this.steps[0]; if (s && s() !== false && this.steps[0] === s) { this.steps.shift(); this.kept.delete(s); } }
  drop(): void { this.steps = this.steps.filter((s) => this.kept.has(s)); }
}
