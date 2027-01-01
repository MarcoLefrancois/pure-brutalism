import { describe, expect, it } from 'vitest';
import { ACTS, CHOSEN, defaults } from '../src/game/bindings';
import { BOARD, capOf, groupsOf, lineOf, linesOf, saysOf, sharedBy } from '../src/game/commands';

const paintings = Object.keys(import.meta.glob('../public/devices/*.webp', { query: '?url' }));

describe('the page of CONTROLS', () => {
  it('has a line for every act, on every hand', () => { for (const d of ['keys', 'pad'] as const) expect(new Set(CHOSEN[d].map(lineOf))).toEqual(new Set(linesOf(d).map(sharedBy).filter((l) => d === 'keys' || (l !== 'move' && l !== 'aim')))); expect(linesOf('touch')).not.toContain('camera'); });
  it('puts the same button on the same row of ATTACK and DEFENSE', () => { for (const h of ['keys', 'pad', 'touch'] as const) { const [[, a], [, d], [, g]] = groupsOf(h); expect(d.map(sharedBy).slice(0, 2)).toEqual(a.slice(0, 2)); expect(a).toHaveLength(d.length); expect(new Set([...a, ...d, ...g]).size).toBe(linesOf(h).length); } });
  it('says what each line does, in one short text', () => { for (const h of ['keys', 'pad', 'touch'] as const) for (const l of linesOf(h)) { const t = saysOf(h, l); expect(t.length, `${h} ${l}`).toBeGreaterThan(8); expect(t.length, `${h} ${l}`).toBeLessThan(120); } });
  it('draws a keyboard whose rows are all as wide, with no key twice', () => { for (const r of BOARD) expect(r.reduce((n, [, w = 1]) => n + w, 0)).toBe(15); const all = BOARD.flat().map(([c]) => c); expect(new Set(all).size).toBe(all.length); });
  it('has a place on the drawing for every key of the defaults', () => { const there = new Set([...BOARD.flat().map(([c]) => c), 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Mouse0', 'Mouse1', 'Mouse2']); for (const a of ACTS) for (const c of defaults().keys[a]) expect(there.has(c), c).toBe(true); });
  it('writes short enough for a key cap', () => { for (const [c] of BOARD.flat()) if (/^(Key|Digit|Bracket|Minus|Equal|Backslash|Semicolon|Quote|Comma|Period|Slash)/.test(c)) expect(capOf(c), c).toHaveLength(1); expect(capOf('ArrowUp')).toBe('↑'); expect(capOf('B0', 'DualSense 054c')).toBe('Cross'); });
  it('has its five paintings', () => { for (const n of ['gamepad-offset', 'gamepad-symmetric', 'keyboard-frame', 'mouse', 'phone']) expect(paintings).toContain(`../public/devices/${n}.webp`); });
});
