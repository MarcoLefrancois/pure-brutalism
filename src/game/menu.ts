import { inRow } from './compass';

/** One line of SETTINGS. */
export interface Setting { name: string; value(): string; change(step: number): void; /** What pressing it does, when that is not one step further. */ ok?(): void }
const $ = (id: string) => document.getElementById(id)!;

export type Action = 'up' | 'down' | 'left' | 'right' | 'ok' | 'back';
const KEYS: Record<string, Action> = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Enter: 'ok', NumpadEnter: 'ok', Space: 'ok', Escape: 'back', Backspace: 'back' };
/** Does this key move a list? */
export const moves = (code: string): boolean => code in KEYS;
/** The same keys for every list in the game. Held, only the arrows go on: one press is one step back. */
export function actionOf(e: KeyboardEvent): Action | undefined { const a = KEYS[e.code]; if (!a || (e.repeat && (a === 'ok' || a === 'back'))) return undefined; e.preventDefault(); return a; }
/** Once per frame: a held stick repeats, a held button does not. */
export class Stick {
  private held = ''; private repeat = 0; private stale = false;
  /** Another screen: the button that led here, A or B, must be let go before it counts again. One press is one step. */
  arm(): void { this.stale = true; }
  read(g: Gamepad | undefined, now: number): Action | undefined {
    const b = (i: number) => !!g?.buttons[i]?.pressed, x = g?.axes[0] ?? 0, y = g?.axes[1] ?? 0;
    if (!b(0) && !b(1)) this.stale = false; if (this.stale) return undefined;
    const a = b(0) ? 'ok' : b(1) ? 'back' : b(12) || y < -0.6 ? 'up' : b(13) || y > 0.6 ? 'down' : b(14) || x < -0.6 ? 'left' : b(15) || x > 0.6 ? 'right' : undefined;
    if (!a) { this.held = ''; return undefined; }
    if (a === this.held && (a === 'ok' || a === 'back' || now <= this.repeat)) return undefined;
    this.repeat = now + (a === this.held ? 130 : 380); this.held = a; return a;
  }
}

/** The title screen: buttons laid out in slabs. What they open is a page of its own, over it or in its place. */
export class Menu {
  /** The way last taken: the cursor is there again on the way back. */ private left?: string; private readonly stick = new Stick();
  constructor(private readonly on: { /** HOW TO PLAY. */ how(): void; /** CONTROLS. */ keys(): void; /** SETTINGS. */ setup(): void; /** WHAT'S NEW, or the newer version. */ news(): void; start(): void; season(): void; watch(): void; train(): void; tick(): void; press(): void }) {
    // TRY IT leaves HOW TO PLAY for the arena: the way back leads to the same button.
    for (const [id, go] of [['go', on.start], ['season-go', on.season], ['watch', on.watch], ['train', on.train], ['how', on.how]] as const) $(id).onclick = () => { this.left = id; on.press(); go(); };
    for (const [id, go] of [['keys', on.keys], ['setup', on.setup], ['new', on.news]] as const) $(id).onclick = () => { on.press(); go(); };
    document.querySelectorAll<HTMLElement>('#title button').forEach((b) => { b.onpointermove = (e) => this.hover(b, e); b.onfocus = () => this.focus(b, false); });
    // Menu handles Enter/Space on keydown; prevent a follow-up native button click on whichever button just received focus.
    $('title').addEventListener('keypress', (e) => { if (e.code === 'Enter' || e.code === 'NumpadEnter') e.preventDefault(); });
    $('title').addEventListener('keyup', (e) => { if (e.code === 'Space') e.preventDefault(); });
  }
  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#title button:not([hidden])')]; }
  private get current(): HTMLElement { return this.items.find((b) => b.classList.contains('on')) ?? this.items[0]; }
  private focus(b: HTMLElement, sound = true): void {
    if (b.classList.contains('on')) return;
    this.items.forEach((o) => o.classList.toggle('on', o === b)); if (document.activeElement !== b) b.focus({ preventScroll: true }); if (sound) b.scrollIntoView({ block: 'nearest' });
    this.about(b.dataset.about); if (sound) this.on.tick();
  }
  /** A word on the button in hand, for the few that need one. */
  about(text = ''): void { $('about').textContent = text; }
  /** A mouse is heard going down the list, as the arrows are. A finger is already pressing. */
  private hover(b: HTMLElement, e: PointerEvent): void { if (e.pointerType === 'mouse' && !b.classList.contains('on')) this.on.tick(); this.focus(b, false); }
  /** The arrows go where they point. BACK has nowhere to go. */
  act(a: Action): void {
    const c = this.current; if (a === 'ok') { c.click(); return; } if (a === 'back') return;
    const to = this.items.filter((b) => b !== c), n = inRow(c.getBoundingClientRect(), to.map((b) => b.getBoundingClientRect()), a); if (n >= 0) this.focus(to[n]);
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
  /** Another page was over this one: the button that closed it must be let go. */
  hold(): void { this.stick.arm(); }
  /** The button that opened the menu must be let go before it counts here. */
  arm(): void { this.stick.arm(); this.items.forEach((b) => b.classList.remove('on')); this.focus((this.left && $(this.left)) || this.items[0], false); }
}
