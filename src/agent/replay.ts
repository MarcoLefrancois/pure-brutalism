import type { Input, Match } from '../core/match';
import { css, SIDES } from '../game/colours';
import { Rerun, type MatchFile, type Turn } from './turns';

/** Which sentence is on the screen. One stays at least `LASTS` milliseconds; meanwhile only the latest of each side is kept, and the sides take turns. */
export class Caption {
  static readonly LASTS = 5000; now: Turn | undefined; private since = -Infinity; private readonly next: [Turn | undefined, Turn | undefined] = [undefined, undefined];
  hear(turns: Turn[]): void { for (const t of turns) if (t.say) this.next[t.team] = t; }
  /** True when the sentence has just changed. */
  tick(at: number): boolean { const other = this.now?.team === 0 ? 1 : 0, t = this.next[other] ?? this.next[other ? 0 : 1]; if (!t || at - this.since < Caption.LASTS) return false; const same = t.say === this.now?.say && t.team === this.now?.team; this.now = t; this.next[t.team] = undefined; if (!same) this.since = at; return !same; }
}

/** A match file played in the real game. Development only: nothing of this goes into the published page. */
export class Replay {
  private run: Rerun; private caption = new Caption(); private readonly el: HTMLElement; private told = false;
  constructor(private readonly file: MatchFile) {
    this.run = new Rerun(file); this.el = document.createElement('div'); this.el.id = 'agent-says'; this.el.setAttribute('role', 'status');
    this.el.style.cssText = 'position:fixed;left:50%;bottom:74px;transform:translateX(-50%);max-width:min(900px,92vw);padding:9px 16px;font:400 21px/1.25 var(--heavy);color:var(--bone);background:var(--soot);pointer-events:none;text-align:center';
    this.el.hidden = true; document.body.append(this.el);
  }
  /** From the first kickoff again. */
  start(): Match { this.run = new Rerun(this.file); this.caption = new Caption(); this.told = false; this.el.hidden = true; return this.run.g.m; }
  step(): Input[] {
    const m = this.run.g.m; if (m.phase === 'over') { this.end(); return []; }
    this.caption.hear(this.run.next());
    // Just above the banner whenever there is one: a goal, a half, an injury.
    const banner = document.getElementById('banner'), top = banner && !banner.hidden ? banner.getBoundingClientRect().top : 0;
    this.el.style.bottom = `${top > innerHeight / 2 ? innerHeight - top + 10 : 74}px`;
    if (this.caption.tick(performance.now())) this.show();
    return [];
  }
  private show(): void { const t = this.caption.now!, side = this.file.sides[t.team]; this.el.textContent = `${side.model ?? side.kind}: ${t.say}`; this.el.style.borderLeft = `6px solid ${css(SIDES[t.team])}`; this.el.hidden = false; }
  private end(): void { if (this.told) return; this.told = true; this.el.hidden = true; console.info(this.run.faithful ? 'Replay: same score, steps and draw of chance as the file.' : 'Replay: NOT the match of the file. Was it played by another build?'); }
}
export async function load(at: string): Promise<Replay> {
  if (!/^[\w-]+$/.test(at)) throw new Error('Replay: the name of a file in matches/, without .json');
  const r = await fetch(`/matches/${at}.json`); if (!r.ok) throw new Error(`Replay: matches/${at}.json not found`); return new Replay((await r.json()) as MatchFile);
}
