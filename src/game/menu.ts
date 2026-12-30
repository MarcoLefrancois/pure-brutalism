import { turn } from './reader';
import { partOf, showPart } from './rules';

/** Title menu: one list at a time, driven the same way by mouse, keyboard and gamepad. */
export interface Setting { name: string; value(): string; change(step: number): void; /** What pressing it does, when that is not one step further. */ ok?(): void }
type Page = 'root' | 'rules' | 'controls' | 'settings' | 'news';
/** The button of the first list that opens each page. */
const DOOR = { rules: 'how', controls: 'keys', settings: 'setup', news: 'new' } as const;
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

export class Menu {
  private page: Page = 'root'; /** The mode last chosen: the cursor is there again on the way back. */ private left?: string; private readonly stick = new Stick();
  constructor(private readonly settings: Setting[], private readonly on: { /** The list of CONTROLS, as it stands. */ controls(): Setting[]; /** CONTROLS opens. */ keys(): void; start(): void; season(): void; watch(): void; train(): void; news: { open(): void; turn(step: number): boolean; reload(): boolean }; tick(): void; press(): void }) {
    this.lay('settings-list', settings);
    for (const [id, go] of [['go', on.start], ['season-go', on.season], ['watch', on.watch], ['train', on.train]] as const) $(id).onclick = () => { this.left = id; on.press(); go(); };
    for (const [page, id] of Object.entries(DOOR) as [keyof typeof DOOR, string][]) $(id).onclick = () => { on.press(); if (page !== 'news' || !on.news.reload()) this.open(page); };
    $('older').onclick = () => this.turn(1); $('newer').onclick = () => this.turn(-1);
    document.querySelectorAll<HTMLElement>('#rules [data-part]').forEach((b, i) => { b.onclick = () => this.part(i); });
    document.querySelectorAll<HTMLElement>('#title [data-back]').forEach((b) => { b.onclick = () => this.back(); });
    document.querySelectorAll<HTMLElement>('#title button:not([data-part])').forEach((b) => { b.onpointermove = (e) => this.hover(b, e); b.onfocus = () => this.focus(b, false); });
    // Menu handles Enter/Space on keydown; prevent a follow-up native button click on whichever button just received focus.
    $('title').addEventListener('keypress', (e) => { if (e.code === 'Enter' || e.code === 'NumpadEnter') e.preventDefault(); });
    $('title').addEventListener('keyup', (e) => { if (e.code === 'Space') e.preventDefault(); });
    this.refresh();
  }
  private lay(id: string, l: Setting[]): void {
    $(id).replaceChildren(...l.map((s, i) => {
      const b = document.createElement('button'), n = document.createElement('b'), v = document.createElement('span'); n.textContent = s.name; v.textContent = s.value(); b.append(n, v); b.dataset.setting = String(i);
      b.onclick = () => { if (s.ok) s.ok(); else this.change(b, 1); }; b.onpointermove = (e) => this.hover(b, e); b.onfocus = () => this.focus(b, false); return b;
    }));
  }
  /** The list of CONTROLS changed under the hand: the same line stays chosen. */
  paint(): void { if (this.page !== 'controls') return; const at = this.items.findIndex((b) => b.classList.contains('on')); this.lay('controls-list', this.on.controls()); const l = this.items; l.forEach((b) => b.classList.remove('on')); this.focus(l[Math.max(0, Math.min(at, l.length - 1))], false); }
  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>(`#title [data-page="${this.page}"] button:not([hidden], [data-part])`)]; }
  private get current(): HTMLElement { return this.items.find((b) => b.classList.contains('on')) ?? this.items[0]; }
  private refresh(): void { this.settings.forEach((s, i) => { document.querySelector(`#settings-list [data-setting="${i}"] span`)!.textContent = s.value(); }); }
  private change(b: HTMLElement, step: number): void { (this.page === 'controls' ? this.on.controls() : this.settings)[Number(b.dataset.setting)].change(step); this.refresh(); this.on.tick(); }
  private turn(step: number): void { if (this.on.news.turn(step)) this.on.tick(); }
  /** The parts of HOW TO PLAY. */
  private part(i: number): void { showPart($('rules'), i); this.on.tick(); }
  private focus(b: HTMLElement, sound = true): void {
    if (b.classList.contains('on')) return;
    this.items.forEach((o) => o.classList.toggle('on', o === b)); if (document.activeElement !== b) b.focus({ preventScroll: true }); if (sound) b.scrollIntoView({ block: 'nearest' });
    if (this.page === 'root') $('about').textContent = b.dataset.about ?? ''; if (sound) this.on.tick();
  }
  /** A mouse is heard going down the list, as the arrows are. A finger is already pressing. */
  private hover(b: HTMLElement, e: PointerEvent): void { if (e.pointerType === 'mouse' && !b.classList.contains('on')) this.on.tick(); this.focus(b, false); }
  open(page: Page, from?: string): void {
    this.refresh(); // The pause may have changed them.
    if (page === 'rules') showPart($('rules'), 0); if (page === 'news') this.on.news.open(); if (page === 'controls') { this.on.keys(); this.lay('controls-list', this.on.controls()); }
    this.page = page; document.querySelectorAll<HTMLElement>('#title [data-page]').forEach((p) => { p.hidden = p.dataset.page !== page; });
    this.items.forEach((b) => b.classList.remove('on')); this.focus((from && $(from)) || (this.items.find((b) => b.dataset.back === undefined) ?? this.items[0]), false);
  }
  /** On the first list: BACK has nowhere to go. */
  get home(): boolean { return this.page === 'root'; }
  back(): void { if (this.page === 'root') return; this.on.tick(); this.open('root', DOOR[this.page]); }
  act(a: Action): void {
    const l = this.items, c = this.current, i = l.indexOf(c);
    if (this.page === 'root') {
      const modes = [...document.querySelectorAll<HTMLElement>('#title .modes button:not([hidden])')];
      const util = [...document.querySelectorAll<HTMLElement>('#title .util button:not([hidden])')];
      const mi = modes.indexOf(c), ui = util.indexOf(c);
      if (mi >= 0) {
        if (a === 'up') this.focus(mi > 0 ? modes[mi - 1] : (util[0] ?? modes[modes.length - 1]));
        else if (a === 'down') this.focus(mi < modes.length - 1 ? modes[mi + 1] : (util[0] ?? modes[0]));
        else if (a === 'right' && util.length) this.focus(util[0]);
        else if (a === 'ok') c.click();
        return;
      }
      if (ui >= 0) {
        if (a === 'left' || a === 'right') this.focus(util[(ui + (a === 'left' ? util.length - 1 : 1)) % util.length]);
        else if (a === 'up' && modes.length) this.focus(modes[modes.length - 1]);
        else if (a === 'down' && modes.length) this.focus(modes[0]);
        else if (a === 'ok') c.click();
        return;
      }
    }
    // HOW TO PLAY has one button and more text than room: up and down read it, left and right turn its parts.
    if (this.page === 'rules' && (a === 'left' || a === 'right')) { this.part(partOf($('rules')) + (a === 'left' ? -1 : 1)); return; }
    if (this.page === 'rules' && a === 'ok' && document.activeElement instanceof HTMLElement && document.activeElement.dataset.part) { document.activeElement.click(); return; }
    if ((a === 'up' || a === 'down') && l.length === 1) turn($('title'), a);
    else if (a === 'up' || a === 'down') this.focus(l[(i + (a === 'up' ? l.length - 1 : 1)) % l.length]);
    else if (a === 'back') this.back(); else if (a === 'ok') c.click(); else if (c.dataset.setting) this.change(c, a === 'left' ? -1 : 1); else if (this.page === 'news') this.turn(a === 'left' ? 1 : -1);
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
  /** The button that opened the menu must be let go before it counts here. */
  arm(): void { this.stick.arm(); this.open('root', this.left); }
}
