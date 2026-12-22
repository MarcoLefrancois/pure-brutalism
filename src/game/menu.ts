/** Title menu: one list at a time, driven the same way by mouse, keyboard and gamepad. */
export interface Setting { name: string; value(): string; change(step: number): void }
type Page = 'root' | 'controls' | 'settings';
const $ = (id: string) => document.getElementById(id)!;

export class Menu {
  private page: Page = 'root'; private held = ''; private repeat = 0;
  constructor(private readonly settings: Setting[], private readonly on: { start(): void; watch(): void; tick(): void; press(): void }) {
    $('settings-list').replaceChildren(...settings.map((s, i) => {
      const b = document.createElement('button'), n = document.createElement('b'), v = document.createElement('span'); n.textContent = s.name; b.append(n, v); b.dataset.setting = String(i);
      b.onclick = () => this.change(b, 1); return b;
    }));
    $('go').onclick = () => { on.press(); on.start(); }; $('watch').onclick = () => { on.press(); on.watch(); };
    $('keys').onclick = () => { on.press(); this.open('controls'); }; $('setup').onclick = () => { on.press(); this.open('settings'); };
    document.querySelectorAll<HTMLElement>('#title [data-back]').forEach((b) => { b.onclick = () => this.back(); });
    document.querySelectorAll<HTMLElement>('#title button').forEach((b) => { b.onpointermove = () => this.focus(b, false); b.onfocus = () => this.focus(b, false); });
    this.refresh();
  }
  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>(`#title [data-page="${this.page}"] button`)]; }
  private get current(): HTMLElement { return this.items.find((b) => b.classList.contains('on')) ?? this.items[0]; }
  private refresh(): void { this.settings.forEach((s, i) => { document.querySelector(`[data-setting="${i}"] span`)!.textContent = s.value(); }); }
  private change(b: HTMLElement, step: number): void { this.settings[Number(b.dataset.setting)].change(step); this.refresh(); this.on.tick(); }
  private focus(b: HTMLElement, sound = true): void {
    if (b.classList.contains('on')) return;
    this.items.forEach((o) => o.classList.toggle('on', o === b)); if (document.activeElement !== b) b.focus({ preventScroll: true });
    if (this.page === 'root') $('about').textContent = b.dataset.about ?? ''; if (sound) this.on.tick();
  }
  open(page: Page, from?: string): void {
    this.page = page; document.querySelectorAll<HTMLElement>('#title [data-page]').forEach((p) => { p.hidden = p.dataset.page !== page; });
    this.items.forEach((b) => b.classList.remove('on')); this.focus((from && $(from)) || this.items[0], false);
  }
  back(): void { if (this.page === 'root') return; this.on.tick(); this.open('root', this.page === 'controls' ? 'keys' : 'setup'); }
  act(a: 'up' | 'down' | 'left' | 'right' | 'ok' | 'back'): void {
    const l = this.items, c = this.current, i = l.indexOf(c);
    if (a === 'up' || a === 'down') this.focus(l[(i + (a === 'up' ? l.length - 1 : 1)) % l.length]);
    else if (a === 'back') this.back(); else if (a === 'ok') c.click(); else if (c.dataset.setting) this.change(c, a === 'left' ? -1 : 1);
  }
  key(e: KeyboardEvent): void {
    const a = ({ ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Enter: 'ok', NumpadEnter: 'ok', Space: 'ok', Escape: 'back', Backspace: 'back' } as const)[e.code as 'Enter'];
    if (a && !(e.repeat && a === 'ok')) { e.preventDefault(); this.act(a); }
  }
  /** Once per frame: a held stick repeats, a held button does not. */
  pad(g: Gamepad | undefined, now: number): void {
    const b = (i: number) => !!g?.buttons[i]?.pressed, x = g?.axes[0] ?? 0, y = g?.axes[1] ?? 0;
    const a = b(0) ? 'ok' : b(1) ? 'back' : b(12) || y < -0.6 ? 'up' : b(13) || y > 0.6 ? 'down' : b(14) || x < -0.6 ? 'left' : b(15) || x > 0.6 ? 'right' : '';
    if (a && (a !== this.held || (a !== 'ok' && a !== 'back' && now > this.repeat))) { this.repeat = now + (a === this.held ? 130 : 380); this.held = a; this.act(a); } else if (!a) this.held = '';
  }
  /** The button that opened the menu must be let go before it counts here. */
  arm(): void { this.held = 'ok'; this.open('root'); }
}
