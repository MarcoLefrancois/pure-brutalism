import { NO_INPUT, type Input } from '../core/match';
import type { Touch } from './touch';

/** Keyboard by physical position (event.code), plus the first gamepad found. */
export class Controls {
  private readonly keys = new Set<string>();
  /** Keys tapped between two ticks still count for one tick. */
  private readonly tapped = new Set<string>();
  /** Two thumbs on a phone, the third way to play. */
  touch?: Touch;
  private held: 'keys' | 'pad' = 'keys';
  /** What the person plays with, to name the right button. */
  get device(): 'keys' | 'pad' | 'touch' { return this.touch?.on ? 'touch' : this.held; }
  constructor(onAny: () => void) {
    addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement && e.code !== 'KeyT') return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      if (!e.repeat) this.tapped.add(e.code);
      this.keys.add(e.code); this.held = 'keys'; onAny();
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => { this.keys.clear(); this.tapped.clear(); });
  }
  /** Leaves a menu: whatever is still held down there does not shoot here. */
  drop(): void { this.keys.clear(); this.tapped.clear(); this.let = true; this.touch?.drop(); }
  private let = false;
  private pad(): Gamepad | undefined { return [...navigator.getGamepads()].find((g) => g?.connected) ?? undefined; }
  read(): Input {
    const on = (...c: string[]) => c.some((k) => this.keys.has(k) || this.tapped.has(k)), g = this.pad(); if (!g?.buttons[0]?.pressed) this.let = false; if (g && (g.buttons.some((b) => b.pressed) || Math.hypot(g.axes[0], g.axes[1]) > 0.5)) this.held = 'pad';
    const i: Input = {
      ...NO_INPUT,
      x: Number(on('KeyD', 'ArrowRight')) - Number(on('KeyA', 'ArrowLeft')),
      y: Number(on('KeyS', 'ArrowDown')) - Number(on('KeyW', 'ArrowUp')),
      fire: on('Space') || (!!g?.buttons[0]?.pressed && !this.let),
      strike: on('KeyJ', 'KeyF') || !!g?.buttons[2]?.pressed,
      sprint: on('ShiftLeft', 'ShiftRight') || !!g?.buttons[1]?.pressed || !!g?.buttons[7]?.pressed,
      link: on('KeyE') || !!g?.buttons[3]?.pressed,
      curve: on('KeyQ') || !!g?.buttons[4]?.pressed || !!g?.buttons[6]?.pressed,
    };
    if (g && Math.hypot(g.axes[0], g.axes[1]) > 0.2) { i.x = g.axes[0]; i.y = g.axes[1]; }
    const t = this.touch?.read(); if (t) { if (t.x || t.y) { i.x = t.x!; i.y = t.y!; } i.sprint ||= !!t.sprint; i.fire ||= !!t.fire; i.strike ||= !!t.strike; i.curve ||= !!t.curve; i.link ||= !!t.link; }
    this.tapped.clear();
    return i;
  }
  rumble(strong: number, weak: number, ms: number): void {
    // A phone has one motor and no strength to choose: a harder blow lasts longer.
    if (this.touch?.on) navigator.vibrate?.(Math.round(Math.min(220, ms * Math.max(strong, weak) * 0.45)));
    void this.pad()?.vibrationActuator?.playEffect('dual-rumble', { duration: ms, strongMagnitude: strong, weakMagnitude: weak }).catch(() => {});
  }
}
