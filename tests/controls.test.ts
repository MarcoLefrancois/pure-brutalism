import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ACTS, CHOSEN, TILT, defaults, feelOf, honestBinds, honestFeel, honestPlay, nameOf, namesOf, pointed, rebind as change, takes, tilt, type Act, type Map12 } from '../src/game/bindings';
import { Controls, type Setup } from '../src/game/controls';

const rebind = (m: Map12, a: Act, c: string): Map12 => { const r = change(m, a, c); if (typeof r === 'string') throw new Error(r); return r; };
const SONY = 'DualSense Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 0ce6)';
describe('which button does what', () => {
  it('gives every act its button, and no button two acts', () => { for (const d of ['keys', 'pad'] as const) { const map = defaults()[d], all = ACTS.flatMap((a) => map[a]); expect(new Set(all).size).toBe(all.length); for (const a of CHOSEN[d]) { if (a !== 'camera') expect(map[a].length).toBeGreaterThan(0); for (const c of map[a]) expect(takes(d, a, c)).toBe(true); } } });
  it('adds a button to those an act has, and takes it from the act that had it', () => { const m = rebind(defaults().pad, 'pass', 'B2'); expect(m.pass).toEqual(['B0', 'B5', 'B2']); expect(m.shoot).toEqual(['B7']); expect(rebind(defaults().pad, 'link', 'B11').link).toEqual(['B3', 'B11']); });
  it('keeps alone a button the act already has: the one pressed is the one that stays', () => { const m = rebind(defaults().pad, 'shoot', 'B7'); expect(m.shoot).toEqual(['B7']); expect(rebind(defaults().pad, 'shoot', 'B2').shoot).toEqual(['B2']); expect(rebind(m, 'shoot', 'B7')).toEqual(m); expect({ ...m, shoot: defaults().pad.shoot }).toEqual(defaults().pad); });
  it('swaps rather than leave an act without a button', () => { const m = rebind(defaults().pad, 'link', 'B4'); expect(m.link).toEqual(['B4']); expect(m.switch).toEqual(['B3']); const n = rebind(defaults().pad, 'pass', 'B3'); expect(n.pass).toEqual(['B5', 'B3']); expect(n.link).toEqual(['B0']); });
  it('says no when there is nothing to give back, or no room left', () => { expect(change(defaults().pad, 'camera', 'B9')).toBe('Already in use'); expect(rebind(defaults().pad, 'camera', 'B11').camera).toEqual(['B11']); let m = defaults().pad; for (const c of ['B10', 'B11']) m = rebind(m, 'pass', c); expect(m.pass).toHaveLength(4); expect(change(m, 'pass', 'B12')).toBe('4 at most'); });
  it('gives the new gamepad to whoever kept the old one untouched, and to nobody else', () => {
    const old = defaults(); Object.assign(old.pad, { pass: ['B0'], shoot: ['B2'], sprint: ['B1', 'B7'], switch: ['B4', 'B6'] }); old.keys = rebind(old.keys, 'link', 'KeyG');
    const now = honestBinds(old, undefined); expect(now.pad).toEqual(defaults().pad); expect(now.keys).toEqual(old.keys); expect(honestBinds(old, 2)).toEqual(old); const own = { ...old, pad: rebind(old.pad, 'link', 'B5') }; expect(honestBinds(own, undefined)).toEqual(own);
  });
  it('reads back ADVANCED, and only what makes sense', () => { const own = { aim: false, corners: true, rest: 0, restAim: 0.5, rumble: 0 }; expect(honestFeel(own)).toEqual(own); for (const bad of [undefined, null, 3, { aim: 1, rest: 0.9, restAim: NaN, rumble: -1 }]) expect(honestFeel(bad)).toEqual(feelOf()); });
  it('leaves Escape, Control and the browser alone, and the bench off the mouse', () => { for (const c of ['Escape', 'ControlLeft', 'MetaLeft', 'AltLeft', 'F5', 'Tab', 'B0', '']) expect(takes('keys', 'pass', c)).toBe(false); expect(takes('keys', 'pass', 'Mouse2')).toBe(true); expect(takes('keys', 'bench', 'Mouse2')).toBe(false); expect(takes('pad', 'pass', 'KeyA')).toBe(false); });
  it('reads back what it kept, and falls back on the defaults for anything broken', () => {
    const own = defaults(); own.pad = rebind(own.pad, 'shoot', 'B5'); own.keys = rebind(own.keys, 'link', 'KeyG'); expect(honestBinds(JSON.parse(JSON.stringify(own)))).toEqual(own);
    for (const bad of [undefined, null, 3, {}, { pad: { pass: 'B0' } }, { keys: { pass: [1] }, pad: [] }]) expect(honestBinds(bad)).toEqual(defaults());
    expect(honestPlay('pad')).toBe('pad'); expect(honestPlay('mouse')).toBe('auto');
  });
  it('writes what is printed on the button', () => { expect(nameOf('B0', SONY)).toBe('Cross'); expect(nameOf('B0', 'Xbox 360 Controller (XInput STANDARD GAMEPAD)')).toBe('A'); expect(nameOf('B0', 'Xbox Wireless Controller')).toBe('A'); expect(namesOf(['ShiftLeft', 'ShiftRight'])).toBe('Shift'); expect(namesOf(['KeyW', 'ArrowUp'])).toBe('W or Up arrow'); expect(nameOf('ArrowLeft')).toBe('Left arrow'); expect(namesOf(['Space', 'Mouse0'])).toBe('Space or Left click'); expect(namesOf([])).toBe('Not set'); });
});
describe('the stick', () => {
  const size = (x: number, y: number) => { const t = tilt(x, y); return Math.hypot(t.x, t.y); };
  it('stays still when nobody touches it', () => { for (let a = 0; a < 7; a += 0.3) expect(size(Math.cos(a) * 0.14, Math.sin(a) * 0.14)).toBe(0); expect(tilt(undefined, undefined)).toEqual({ x: 0, y: 0 }); expect(tilt(NaN, 0)).toEqual({ x: 0, y: 0 }); });
  it('starts at once, runs at three quarters of the way, and never goes past full speed', () => { expect(size(0.16, 0)).toBeGreaterThan(0.2); expect(size(TILT.full, 0)).toBeCloseTo(1); for (let a = 0; a < 7; a += 0.1) expect(size(Math.cos(a) * 1.2, Math.sin(a) * 1.2)).toBeCloseTo(1); let was = 0; for (let r = 0.16; r < 1; r += 0.02) { expect(size(r, 0)).toBeGreaterThanOrEqual(was - 1e-9); was = size(r, 0); } });
  it('waits as long as ADVANCED says', () => { expect(tilt(0.3, 0, 0.4)).toEqual({ x: 0, y: 0 }); expect(tilt(0.05, 0, 0).x).toBeGreaterThan(0); expect(pointed(0.25, 0)).toBeUndefined(); expect(pointed(0, -0.4)).toEqual({ x: 0, y: -1 }); });
  it('goes straight when it is pushed straight: a shot down the middle picks no corner', () => { expect(tilt(0.95, 0.08).y).toBe(0); expect(tilt(-0.05, -0.9).x).toBe(0); expect(tilt(0.8, 0.4).y).toBeGreaterThan(0); });
});
describe('one of the two, or both', () => {
  let front = true, on: Record<string, ((e: object) => void)[]>, pads: ({ index: number; connected: boolean; id: string; axes: number[]; buttons: { pressed: boolean }[] } | null)[];
  const pad = (index = 0) => ({ index, connected: true, id: SONY, axes: [0, 0, 0, 0], buttons: Array.from({ length: 18 }, () => ({ pressed: false })) });
  const press = (code: string) => on.keydown.forEach((f) => f({ code, target: null, repeat: false, preventDefault() {} })), make = (play: Setup['play']) => new Controls(() => {}, { play, binds: defaults(), feel: feelOf() });
  beforeEach(() => { front = true; on = {}; pads = [null, pad(1)]; vi.stubGlobal('addEventListener', (t: string, f: (e: object) => void) => (on[t] ??= []).push(f)); vi.stubGlobal('navigator', { getGamepads: () => pads }); vi.stubGlobal('document', { hasFocus: () => front, body: { dataset: { screen: 'match' } } }); vi.stubGlobal('HTMLInputElement', class {}); });
  afterEach(() => vi.unstubAllGlobals());
  it('keeps the keyboard out once the gamepad is chosen', () => { const c = make('pad'); press('Space'); expect(c.read().fire).toBe(false); expect(c.device).toBe('pad'); pads[1]!.buttons[0].pressed = true; expect(c.read().fire).toBe(true); });
  it('keeps the gamepad out once the keyboard is chosen', () => { const c = make('keys'); pads[1]!.buttons[0].pressed = true; pads[1]!.axes[0] = 1; expect(c.read()).toMatchObject({ fire: false, x: 0 }); expect(c.pad()).toBeUndefined(); press('Space'); expect(c.read().fire).toBe(true); });
  it('aims with the right stick, one long, apart from the left one', () => {
    const c = make('auto'), g = pads[1]!; g.axes = [-1, 0, 0.5, -0.5]; g.buttons[7].pressed = true; const i = c.read(); expect(i).toMatchObject({ x: -1, y: 0, strike: true }); expect(i.aim!.x).toBeCloseTo(Math.SQRT1_2); expect(i.aim!.y).toBeCloseTo(-Math.SQRT1_2); expect(c.device).toBe('pad');
    g.axes = [0, 0, 0.2, 0]; for (let n = 0; n < 6; n++) expect(c.read().aim).toBeDefined(); expect(c.read().aim).toBeUndefined();
    g.axes[2] = 1; c.setup.feel.corners = true; expect(c.read().aim).toEqual({ x: 1, y: 0, corners: true }); c.setup.feel.aim = false; expect(c.read().aim).toBeUndefined();
  });
  it('shakes as hard as asked, or not at all', () => { const c = make('auto'), l: { strongMagnitude: number }[] = []; Object.assign(pads[1]!, { vibrationActuator: { playEffect: (_: string, o: { strongMagnitude: number }) => { l.push(o); return Promise.resolve(); } } }); c.setup.feel.rumble = 0.5; c.rumble(0.8, 0.4, 100); c.setup.feel.rumble = 0; c.rumble(1, 1, 100); expect(l).toHaveLength(1); expect(l[0].strongMagnitude).toBeCloseTo(0.4); });
  it('takes both in Auto', () => { const c = make('auto'); press('KeyD'); expect(c.read().x).toBe(1); expect(c.device).toBe('keys'); pads[1]!.buttons[2].pressed = true; expect(c.read().strike).toBe(true); expect(c.device).toBe('pad'); });
  it('gives the match back to the keyboard when the chosen gamepad is gone', () => { const c = make('pad'); pads = [null]; press('Space'); expect(c.read().fire).toBe(true); expect(c.device).toBe('keys'); });
  it('never loses a tap that came and went between two ticks', () => { const c = make('auto'); pads[1]!.buttons[0].pressed = true; c.poll(); pads[1]!.buttons[0].pressed = false; c.poll(); expect(c.read().fire).toBe(true); expect(c.read().fire).toBe(false); });
  it('does not play the button that closed a menu until it is let go', () => { const c = make('auto'), b = pads[1]!.buttons[0]; b.pressed = true; c.poll(); c.drop(); expect(c.read().fire).toBe(false); expect(c.read().fire).toBe(false); b.pressed = false; c.poll(); b.pressed = true; expect(c.read().fire).toBe(true); });
  it('follows the gamepad that is being pressed', () => { pads.push(pad(2)); const c = make('auto'); c.poll(); expect(c.pad()!.index).toBe(1); pads[2]!.buttons[3].pressed = true; expect(c.read().link).toBe(true); expect(c.pad()!.index).toBe(2); });
  it('does not hear the gamepad while another window is in front, nor a button still held on the way back', () => {
    const c = make('auto'), g = pads[1]!, b = g.buttons[0]; b.pressed = true; expect(c.read().fire).toBe(true); front = false; g.axes[0] = 1; expect(c.pad()).toBeUndefined(); expect(c.read()).toMatchObject({ fire: false, x: 0 }); expect(c.device).toBe('pad');
    front = true; expect(c.read().fire).toBe(false); b.pressed = false; expect(c.read().x).toBe(1); b.pressed = true; expect(c.read().fire).toBe(true);
  });
  it('keeps the same gamepad in hand after a look at another window', () => { pads.push(pad(2)); const c = make('auto'); pads[2]!.buttons[3].pressed = true; c.poll(); pads[2]!.buttons[3].pressed = false; front = false; c.poll(); front = true; expect(c.pad()!.index).toBe(2); });
  it('says that a button of the gamepad was pressed, once, as it does for a key', () => { let n = 0; const c = new Controls(() => { n++; }, { play: 'auto', binds: defaults(), feel: feelOf() }), b = pads[1]!.buttons[0]; press('KeyH'); expect(n).toBe(1); b.pressed = true; c.poll(); c.poll(); c.read(); expect(n).toBe(2); b.pressed = false; c.poll(); expect(n).toBe(2); b.pressed = true; c.poll(); expect(n).toBe(3); });
  it('lets go of a key when the window loses the keyboard', () => { const c = make('auto'); press('Enter'); expect(c.keyed('Enter')).toBe(true); on.blur.forEach((f) => f({})); expect(c.keyed('Enter')).toBe(false); });
  it('moves with the cross, unless the cross was given something else', () => { const c = make('auto'); pads[1]!.buttons[15].pressed = true; expect(c.read().x).toBe(1); c.setup.binds.pad = rebind(c.setup.binds.pad, 'link', 'B15'); expect(c.read()).toMatchObject({ x: 0, link: true }); });
});
