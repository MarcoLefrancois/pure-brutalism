import { NO_INPUT, type Input } from '../core/match';
import { pointed, tilt, type Act, type Binds, type Feel, type Play } from './bindings';
import { pads } from './pads';
import type { Touch } from './touch';

export interface Setup { play: Play; binds: Binds; feel: Feel }
/** Ticks the aim outlives the stick: a thumb often lets go of it a moment before the trigger. */
const LINGER = 6;
/** Where a click is a click, and not a tackle. */
const PAGES = 'button, input, aside, #halt, #change, #card';

/** Keyboard and mouse, one gamepad, two thumbs. Which button does what is in `setup`. */
export class Controls {
  private readonly keys = new Set<string>();
  /** Pressed since the last tick, even if already let go: it still counts for one tick. */
  private readonly tapped = new Set<string>();
  /** Buttons of the gamepad that are down, and those that were already down in a menu: they play nothing until let go. */
  private down = new Set<string>(); private spent = new Set<string>();
  /** Two thumbs on a phone, the third way to play. */
  touch?: Touch;
  private aim?: { x: number; y: number }; private aged = 0;
  private held: 'keys' | 'pad' = 'keys'; private index = -1;
  /** `onAny`: a key, a button of the mouse or one of the gamepad was just pressed. */
  constructor(private readonly onAny: () => void, readonly setup: Setup) {
    addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement && e.code !== 'KeyT') return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code) || (this.playing && !e.ctrlKey && !e.metaKey && this.bound(e.code))) e.preventDefault();
      if (!e.repeat) this.tapped.add(e.code);
      this.keys.add(e.code); this.held = 'keys'; onAny();
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('mousedown', (e) => {
      if (!this.playing || this.touch?.on || (e.target as HTMLElement).closest?.(PAGES)) return;
      const code = `Mouse${e.button}`; this.tapped.add(code); this.keys.add(code); this.held = 'keys'; onAny(); if (this.bound(code)) e.preventDefault();
    });
    addEventListener('mouseup', (e) => this.keys.delete(`Mouse${e.button}`));
    addEventListener('contextmenu', (e) => { if (this.playing && !(e.target as HTMLElement).closest?.(PAGES)) e.preventDefault(); });
    addEventListener('blur', () => { this.keys.clear(); this.tapped.clear(); });
  }
  private get playing(): boolean { return document.body.dataset.screen === 'match'; }
  /** What the person plays with, to name the right button. */
  get device(): 'keys' | 'pad' | 'touch' { const { play } = this.setup; return this.touch?.on ? 'touch' : play === 'keys' ? 'keys' : play === 'pad' && this.pad() ? 'pad' : this.held; }
  /** The gamepad in hand: with two of them, the one last pressed. None when the keyboard is chosen, or when another window is in front. */
  pad(): Gamepad | undefined {
    if (this.setup.play === 'keys') return undefined;
    const l = pads(), busy = (g?: Gamepad) => !!g?.buttons.some((b) => b.pressed), mine = l.find((g) => g.index === this.index);
    if (l.length && !busy(mine)) this.index = (l.find(busy) ?? mine ?? l[0])?.index ?? -1;
    return l.find((g) => g.index === this.index);
  }
  /** The keyboard plays, unless a gamepad was chosen and is there. */
  get typed(): boolean { return this.setup.play !== 'pad' || !this.pad(); }
  bound(code: string): boolean { return Object.values(this.setup.binds.keys).some((l) => l.includes(code)); }
  /** Does this key call for that, now? */
  is(code: string, act: Act): boolean { return this.setup.binds.keys[act].includes(code) && (act === 'pause' || this.typed); }
  /** Is this key down, whatever it plays? Let go when the window loses the keyboard: the page is never told of the release. */
  keyed(code: string): boolean { return this.keys.has(code); }
  /** Is that held on the gamepad? */
  holds(act: Act): boolean { const g = this.pad(); return this.setup.binds.pad[act].some((c) => !!g?.buttons[Number(c.slice(1))]?.pressed); }
  /** Leaves a menu: whatever is still held down there does not shoot here. */
  drop(): void { this.poll(); this.aim = undefined; this.spent = new Set(this.down); this.keys.clear(); this.tapped.clear(); this.touch?.drop(); }
  /** Once per image, even when no tick is due: a slowed-down match must not lose a tap. */
  poll(): void {
    const g = this.pad(), now = new Set<string>(); g?.buttons.forEach((b, n) => { if (b.pressed) now.add(`B${n}`); });
    let fresh = false; for (const c of now) if (!this.down.has(c)) { this.tapped.add(c); fresh = true; }
    for (const c of this.spent) if (!now.has(c)) this.spent.delete(c);
    this.down = now; this.grip();
    if (fresh) this.onAny();
  }
  /** Which hand is at work, in the menus too. */
  grip(): void { const g = this.pad(); if (g && (g.buttons.some((b) => b.pressed) || Math.hypot(g.axes[0] ?? 0, g.axes[1] ?? 0) > 0.5 || Math.hypot(g.axes[2] ?? 0, g.axes[3] ?? 0) > 0.5)) { this.held = 'pad'; this.touch?.away(); } }
  read(): Input {
    this.poll(); const g = this.pad(), { keys, pad } = this.setup.binds, typed = this.typed;
    const pressed = (c: string) => (this.down.has(c) || this.tapped.has(c)) && !this.spent.has(c), free = (c: string) => !Object.values(pad).some((l) => l.includes(c));
    const on = (a: Act) => (typed && keys[a].some((k) => this.keys.has(k) || this.tapped.has(k))) || pad[a].some(pressed), cross = (c: string) => free(c) && pressed(c);
    const i: Input = {
      ...NO_INPUT,
      x: Number(on('right') || cross('B15')) - Number(on('left') || cross('B14')),
      y: Number(on('down') || cross('B13')) - Number(on('up') || cross('B12')),
      fire: on('pass'), strike: on('shoot'), sprint: on('sprint'), link: on('link'), curve: on('switch'),
    };
    const { feel } = this.setup, lean = tilt(g?.axes[0], g?.axes[1], feel.rest), aim = g && feel.aim ? pointed(g.axes[2], g.axes[3], feel.restAim) : undefined;
    if (aim) { this.aim = aim; this.aged = 0; } else if (!g || !feel.aim || ++this.aged > LINGER) this.aim = undefined;
    if (this.aim) i.aim = { ...this.aim, ...(feel.corners && { corners: true }) };
    if (lean.x || lean.y) { i.x = lean.x; i.y = lean.y; }
    const t = this.touch?.read(); if (t) { if (t.x || t.y) { i.x = t.x!; i.y = t.y!; } i.sprint ||= !!t.sprint; i.fire ||= !!t.fire; i.strike ||= !!t.strike; i.curve ||= !!t.curve; i.link ||= !!t.link; }
    this.tapped.clear();
    return i;
  }
  rumble(strong: number, weak: number, ms: number): void {
    // A phone has one motor and no strength to choose: a harder blow lasts longer.
    if (this.touch?.on) navigator.vibrate?.(Math.round(Math.min(220, ms * Math.max(strong, weak) * 0.45)));
    const k = this.setup.feel.rumble; if (k) void this.pad()?.vibrationActuator?.playEffect('dual-rumble', { duration: ms, strongMagnitude: strong * k, weakMagnitude: weak * k }).catch(() => {});
  }
}
