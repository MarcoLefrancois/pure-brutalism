import { Stick, actionOf, type Action } from './menu';
import { money } from './parts';

/** Something that cannot be taken back, or that costs: asked once, over the screen it was pressed on. */
export interface Question {
  /** What is about to happen, as a question. */ head: string; /** What it leads to. */ text: string; facts?: [name: string, value: string][];
  /** The button names the act, never OK. */ go: string; /** Something is lost for good: red, and the cursor waits on BACK. */ lost?: boolean; then(): void;
}
/** The two lines of whatever is paid for. */
export const paying = (has: number, price: number, left = has - price): [string, string][] => [['Cost', money(price)], ['Credits', `${money(has)} › ${money(left)}`]];

const $ = (id: string) => document.getElementById(id)!;
/** A press this soon was meant for the button underneath. */
export const SOON = 300;

/** The only pop-up of the game. BACK, B, Escape or a press beside it: nothing has happened, and the cursor is where it was. */
export class Ask {
  on = false; private q!: Question; private since = 0; private held = false; private from: HTMLElement | null = null; private readonly stick = new Stick();
  constructor(private readonly told: { tick(): void; press(): void }) {
    $('ask-back').onclick = () => this.close(); $('ask-go').onclick = () => this.close(true); $('ask').onclick = (e) => { if (e.target === $('ask')) this.close(); };
    for (const b of this.pair) { b.onfocus = () => this.mark(b, false); b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.mark(b, false); }; }
  }
  private get pair(): HTMLElement[] { return [$('ask-back'), $('ask-go')]; }
  open(q: Question): void {
    this.q = q; this.on = true; this.since = performance.now(); this.from = document.activeElement as HTMLElement | null; this.stick.arm();
    $('ask-head').textContent = q.head; $('ask-text').textContent = q.text; const go = $('ask-go'); go.textContent = q.go; go.className = q.lost ? 'btn-danger' : 'btn-primary';
    $('ask-facts').replaceChildren(...(q.facts ?? []).map(([k, v]) => { const d = document.createElement('div'), t = document.createElement('dt'), n = document.createElement('dd'); t.textContent = k; n.textContent = v; d.append(t, n); return d; }));
    $('ask-facts').hidden = !q.facts?.length; $('ask').hidden = false; this.pair.forEach((b) => b.classList.remove('on')); this.mark(q.lost ? $('ask-back') : go, false);
  }
  private mark(b: HTMLElement, sound = true): void { if (b.classList.contains('on')) return; this.pair.forEach((o) => o.classList.toggle('on', o === b)); if (document.activeElement !== b) b.focus({ preventScroll: true }); if (sound) this.told.tick(); }
  private close(yes = false): void {
    if (!this.on || performance.now() - this.since < SOON) return; this.on = false; this.held = true; $('ask').hidden = true; this.told.press(); this.from?.focus({ preventScroll: true }); if (yes) this.q.then();
  }
  act(a: Action): void { if (a === 'back') this.close(); else if (a === 'ok') this.pair.find((b) => b.classList.contains('on'))?.click(); else if (a === 'left' || a === 'right') this.mark(this.pair[a === 'left' ? 0 : 1]); }
  key(e: KeyboardEvent): void { if (e.code === 'Tab') { e.preventDefault(); this.mark(this.pair.find((b) => !b.classList.contains('on'))!); return; } /* Held since the button below: it must not press this one. */ if (e.repeat && (e.code === 'Enter' || e.code === 'Space')) e.preventDefault(); const a = actionOf(e); if (a) this.act(a); }
  /** True while the pad belongs to it. The button that closed it is not a second order for the screen below. */
  pad(g: Gamepad | undefined, now: number): boolean {
    if (this.on) { const a = this.stick.read(g, now); if (a) this.act(a); return true; }
    if (this.held) this.held = !!g && (g.buttons[0]?.pressed || g.buttons[1]?.pressed); return this.held;
  }
}
