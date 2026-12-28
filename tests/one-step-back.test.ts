import { describe, expect, it } from 'vitest';
import { backMark } from '../src/game/bindings';
import { Stick } from '../src/game/menu';
import { longest, pushed } from '../src/game/reader';
import { DEEP, WayBack } from '../src/game/way-back';

/** A browser's history: `go` only tells of it later, as the real one does. */
function browser(deep = 0) {
  const pages: unknown[] = [null]; for (let i = 1; i <= deep; i++) pages.push({ deep: i });
  let at = pages.length - 1, out = false; const late: (() => void)[] = [];
  const past = { get state() { return pages[at]; }, pushState(s: unknown) { pages.splice(++at, Infinity, s); }, go(n = 0) { late.push(() => { at += n; way.moved(pages[at]); }); } };
  let rooms = 0, steps = 0; const way = new WayBack(past, () => rooms === 0, () => { steps++; rooms--; });
  return {
    way, enter() { rooms++; way.pressed(); }, /** By BACK, on the screen. */ leave() { rooms--; way.pressed(); way.look(); }, settle() { while (late.length) late.shift()!(); },
    back() { if (!at) { out = true; return; } at--; way.moved(pages[at]); }, get rooms() { return rooms; }, get steps() { return steps; }, get out() { return out; }, get at() { return at; },
  };
}

describe('the Back of the browser', () => {
  it('goes one step back in the game, as many times as there are steps, then leaves', () => {
    const b = browser(); b.enter(); b.enter(); b.enter();
    b.back(); expect([b.rooms, b.steps, b.out]).toEqual([2, 1, false]);
    b.back(); b.back(); expect([b.rooms, b.steps]).toEqual([0, 3]);
    b.settle(); expect(b.at).toBe(0); expect(b.steps).toBe(3); b.back(); expect(b.out).toBe(true);
  });
  it('leaves at once from the title, before and after a visit to the menus', () => {
    const a = browser(); a.way.pressed(); a.back(); expect(a.out).toBe(true);
    const b = browser(); b.enter(); b.leave(); b.settle(); expect(b.steps).toBe(0); b.back(); expect(b.out).toBe(true);
  });
  it('holds for more steps than it had pages', () => { const b = browser(); for (let i = 0; i < DEEP + 4; i++) b.enter(); for (let i = 0; i < DEEP + 4; i++) b.back(); expect([b.rooms, b.steps, b.out]).toEqual([0, DEEP + 4, false]); });
  it('starts clean after a reload deep in the menus', () => { const b = browser(5); b.way.look(); b.settle(); expect([b.at, b.steps]).toEqual([0, 0]); });
});

describe('a text longer than its panel', () => {
  const panel = (clientWidth: number, clientHeight: number, scrollHeight: number) => ({ scrollTop: 0, clientWidth, clientHeight, scrollHeight });
  it('is the largest of those that do not fit', () => { const brief = panel(500, 600, 1191), strip = panel(300, 90, 200); expect(longest([panel(1900, 900, 902), strip, brief])).toBe(brief); expect(longest([panel(1900, 900, 900)])).toBeUndefined(); });
  it('does not move under a thumb at rest', () => { expect(pushed(0.2)).toBe(0); expect(pushed(-0.8)).toBe(-0.8); expect(pushed(undefined)).toBe(0); });
});

describe('a gamepad in the menus', () => {
  const pad = (...down: number[]) => ({ axes: [0, 0], buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: down.includes(i) })) }) as unknown as Gamepad;
  it.each([[0, 'ok'], [1, 'back']] as const)('button %i held through a change of screen is one step, not two', (n, act) => {
    const s = new Stick(); s.arm(); expect(s.read(pad(n), 0)).toBeUndefined(); expect(s.read(pad(n), 5000)).toBeUndefined();
    s.read(pad(), 5100); expect(s.read(pad(n), 5200)).toBe(act); expect(s.read(pad(n), 9000)).toBeUndefined();
  });
  it('moves at once when nothing was held', () => { const s = new Stick(); s.arm(); expect(s.read(pad(13), 0)).toBe('down'); });
  it('names the button that goes back as it is printed', () => { expect(backMark('Xbox Wireless Controller')).toBe('B'); expect(backMark('DualSense Wireless Controller')).toBe('○'); });
});
