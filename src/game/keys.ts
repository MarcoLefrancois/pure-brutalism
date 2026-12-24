import { CHOSEN, LABELS, defaults, isSony, namesOf, rebind, takes, type Act, type Device } from './bindings';
import type { Setup } from './controls';
import type { Setting } from './menu';

const PLAYS = [['auto', 'Auto'], ['pad', 'Gamepad'], ['keys', 'Keyboard and mouse']] as const;
/** Seconds the page waits for a button. */
const PATIENCE = 8;
interface Told { /** Every gamepad there is, whatever was chosen. */ pads(): Gamepad[]; /** Something changed, keep it. */ keep(): void; /** Show the list again. */ paint(): void; press(): void; tick(): void; /** A finger has nothing to choose here. */ touch(): boolean }

/** The list of CONTROLS: what to play with, then one line per act. A line waits for the next button and takes it. */
export class Keys {
  private of: Device = 'keys'; private act?: Act; private until = 0; /** Down already when the wait began, or just taken: not an answer. */ private old = new Set<string>(); private leaving = false; private no?: { act: Act; why: string };
  constructor(private readonly setup: Setup, private readonly told: Told) {
    // Before everybody else: a key being chosen moves no list and plays nothing.
    addEventListener('keydown', (e) => { if (!this.act) return; stop(e); if (e.repeat) return; if (e.code === 'Escape') this.end(); else if (this.of === 'keys') this.take(e.code); }, true);
    addEventListener('pointerdown', (e) => { if (!this.act) return; stop(e); addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => removeEventListener('click', stop, true), 600); if (this.of === 'keys' && e.pointerType === 'mouse') this.take(`Mouse${e.button}`); else this.end(); }, true);
    addEventListener('contextmenu', (e) => { if (performance.now() - this.clicked < 600) e.preventDefault(); }, true);
  }
  private clicked = -1e9;
  /** The device the list is about: the one that is locked, or the one last looked at. */
  get device(): Device { return this.setup.play === 'auto' ? this.of : this.setup.play; }
  /** Which gamepad is in hand, to write what is printed on it. */
  get pad(): string { return this.told.pads()[0]?.id ?? ''; }
  /** Opens on what the person is using. */
  open(of: Device): void { this.of = of; this.act = undefined; this.no = undefined; }

  rows(): Setting[] {
    if (this.told.touch()) return []; const { setup } = this, d = this.device, there = this.told.pads().length > 0, map = setup.binds[d], cycle = (step: number) => { const i = PLAYS.findIndex(([p]) => p === setup.play); setup.play = PLAYS[(i + step + PLAYS.length) % PLAYS.length][0]; if (setup.play !== 'auto') this.of = setup.play; this.done(); };
    return [
      { name: 'Play with', value: () => PLAYS.find(([p]) => p === setup.play)![1] + (setup.play === 'pad' && !there ? ' (none found)' : ''), change: cycle },
      ...(setup.play === 'auto' ? [{ name: 'Show', value: () => (d === 'pad' ? (isSony(this.pad) ? 'PlayStation gamepad' : 'Gamepad') : 'Keyboard and mouse'), change: () => { this.of = d === 'pad' ? 'keys' : 'pad'; this.told.paint(); } }] : []),
      ...CHOSEN[d].map((act): Setting => ({ name: LABELS[act], value: () => (this.act === act ? (d === 'pad' ? 'Press a button' : 'Press a key') : this.no?.act === act ? this.no.why : namesOf(map[act], this.pad) + (d === 'keys' && act === 'pause' ? ' or Esc' : '')), change: () => {}, ok: () => this.wait(act) })),
      { name: 'Back to the defaults', value: () => '', change: () => {}, ok: () => { setup.binds[d] = defaults()[d]; this.done(); } },
    ];
  }
  private done(): void { this.no = undefined; this.told.keep(); this.told.paint(); }
  private wait(act: Act): void { this.of = this.device; this.act = act; this.no = undefined; this.until = performance.now() + PATIENCE * 1000; this.old = this.down(); this.told.paint(); }
  private down(): Set<string> { return new Set(this.told.pads().flatMap((g) => g.buttons.flatMap((b, n) => (b.pressed ? [`B${n}`] : [])))); }
  private end(): void { this.act = undefined; this.leaving = true; this.told.paint(); }
  private take(code: string): void {
    const act = this.act!, d = this.of; if (code.startsWith('Mouse')) this.clicked = performance.now(); if (!takes(d, act, code)) { this.told.tick(); return; }
    const map = rebind(this.setup.binds[d], act, code); this.act = undefined; this.leaving = true;
    if (map) { this.setup.binds[d] = map; this.told.press(); this.done(); } else { this.no = { act, why: 'Already in use' }; this.told.tick(); this.told.paint(); }
  }
  /** Once per image. True while the gamepad belongs to this list: waiting for a button, then for that button to be let go. */
  busy(now: number): boolean {
    if (!this.act && !this.leaving) return false; const down = this.down();
    if (this.act) { for (const c of this.old) if (!down.has(c)) this.old.delete(c); const c = [...down].find((q) => !this.old.has(q)); if (now > this.until) this.end(); else if (c && this.of === 'pad') this.take(c); }
    else if (!down.size) this.leaving = false;
    return this.leaving || !!this.act;
  }
}
const stop = (e: Event) => { e.preventDefault(); e.stopImmediatePropagation(); };
