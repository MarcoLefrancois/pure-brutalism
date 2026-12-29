import { Stick, actionOf, type Action } from './menu';
import { money } from './parts';

/** Something that cannot be taken back, or that costs: asked once, over the screen it was pressed on. */
export interface Question {
  /** What is about to happen, as a question. */ head: string; /** What it leads to. */ text: string; facts?: [name: string, value: string][];
  /** The button names the act, never OK. */ go: string; /** What the way out says, when BACK is not plain enough. */ stay?: string; /** Something is lost for good: red, and the cursor waits on BACK. */ lost?: boolean; then(): void;
}
/** Or several ways on, none of them wrong: a card for each, the first one lit, and BACK under them. */
export interface Offer { head: string; ways: Way[] }
/** Its picture is `ways/<key>.webp`. */
export interface Way { key: string; name: string; text: string; then(): void }
/** The two lines of whatever is paid for. */
export const paying = (has: number, price: number, left = has - price): [string, string][] => [['Cost', money(price)], ['Credits', `${money(has)} › ${money(left)}`]];

const $ = (id: string) => document.getElementById(id)!;
/** A press this soon was meant for the button underneath. */
export const SOON = 300;

/** Where the cursor goes. A question is BACK, then the button that does it. An offer is `ways` cards, then BACK under them. */
export function step(a: Action, at: number, ways: number, stacked: boolean): number {
  if (!ways) return a === 'left' ? 0 : a === 'right' ? 1 : at;
  if (stacked) return a === 'up' ? Math.max(0, at - 1) : a === 'down' ? Math.min(ways, at + 1) : at;
  if (at === ways) return a === 'up' ? 0 : at;
  return a === 'left' ? Math.max(0, at - 1) : a === 'right' ? Math.min(ways - 1, at + 1) : a === 'down' ? ways : at;
}

/** The only pop-up of the game. BACK, B, Escape or a press beside it: nothing has happened, and the cursor is where it was. */
export class Ask {
  on = false; private then?: () => void; private ways: HTMLElement[] = []; private since = 0; private held = false; private from: HTMLElement | null = null; private readonly stick = new Stick();
  constructor(private readonly told: { tick(): void; press(): void }) {
    $('ask-back').onclick = () => this.close(); $('ask-go').onclick = () => this.close(true); $('ask').onclick = (e) => { if (e.target === $('ask')) this.close(); };
    [$('ask-back'), $('ask-go')].forEach((b) => this.wire(b));
  }
  private wire(b: HTMLElement): void { b.onfocus = () => this.mark(b, false); b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.mark(b, false); }; }
  /** What can be pressed, in the order it is read. */
  private get all(): HTMLElement[] { return this.ways.length ? [...this.ways, $('ask-back')] : [$('ask-back'), $('ask-go')]; }
  open(q: Question | Offer): void {
    const choice = 'ways' in q ? q : undefined, one = 'ways' in q ? undefined : q; this.then = one?.then; this.on = true; this.since = performance.now(); this.from = document.activeElement as HTMLElement | null; this.stick.arm();
    $('ask-head').textContent = q.head; $('ask-text').textContent = one?.text ?? ''; $('ask-text').hidden = !one; const go = $('ask-go'); go.textContent = one?.go ?? ''; go.hidden = !one; $('ask-back').textContent = one?.stay ?? 'BACK'; go.className = one?.lost ? 'btn-danger' : 'btn-primary';
    $('ask-facts').replaceChildren(...(one?.facts ?? []).map(([k, v]) => { const d = document.createElement('div'), t = document.createElement('dt'), n = document.createElement('dd'); t.textContent = k; n.textContent = v; d.append(t, n); return d; }));
    this.ways = (choice?.ways ?? []).map((w) => this.card(w)); $('ask-ways').replaceChildren(...this.ways); $('ask-ways').hidden = !choice; $('ask').dataset.kind = choice ? 'offer' : 'question';
    $('ask-facts').hidden = !one?.facts?.length; $('ask').hidden = false; this.all.forEach((b) => b.classList.remove('on')); this.mark(this.ways[0] ?? (one?.lost ? $('ask-back') : go), false);
  }
  private card(w: Way): HTMLElement {
    const b = document.createElement('button'), name = document.createElement('b'), text = document.createElement('span'); b.type = 'button'; b.dataset.key = w.key; name.textContent = w.name; text.textContent = w.text;
    const icon = new Image(); icon.src = `./ways/${w.key}.webp`; icon.alt = ''; b.append(icon, name, text); b.onclick = () => { this.then = w.then; this.close(true); }; this.wire(b); return b;
  }
  private mark(b: HTMLElement, sound = true): void { if (b.classList.contains('on')) return; this.all.forEach((o) => o.classList.toggle('on', o === b)); if (document.activeElement !== b) b.focus({ preventScroll: true }); if (sound) this.told.tick(); }
  private close(yes = false): void {
    if (!this.on || performance.now() - this.since < SOON) return; this.on = false; this.held = true; $('ask').hidden = true; this.told.press(); this.from?.focus({ preventScroll: true }); if (yes) this.then?.();
  }
  act(a: Action): void {
    const l = this.all, at = l.findIndex((b) => b.classList.contains('on')); if (a === 'back') this.close(); else if (a === 'ok') l[at]?.click(); else this.mark(l[step(a, at, this.ways.length, this.stacked)]!);
  }
  /** On a phone held upright, the ways are one under the other. */
  private get stacked(): boolean { const [a, b] = this.ways; return !!a && !!b && b.getBoundingClientRect().top > a.getBoundingClientRect().top + 8; }
  key(e: KeyboardEvent): void { if (e.code === 'Tab') { e.preventDefault(); const l = this.all, at = l.findIndex((b) => b.classList.contains('on')); this.mark(l[(at + (e.shiftKey ? l.length - 1 : 1)) % l.length]!); return; } /* Held since the button below: it must not press this one. */ if (e.repeat && (e.code === 'Enter' || e.code === 'Space')) e.preventDefault(); const a = actionOf(e); if (a) this.act(a); }
  /** True while the pad belongs to it. The button that closed it is not a second order for the screen below. */
  pad(g: Gamepad | undefined, now: number): boolean {
    if (this.on) { const a = this.stick.read(g, now); if (a) this.act(a); return true; }
    if (this.held) this.held = !!g && (g.buttons[0]?.pressed || g.buttons[1]?.pressed); return this.held;
  }
}
