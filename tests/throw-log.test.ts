import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MOST, THROWS, Throws, angle, lineOf, readThrows, thrown } from '../src/game/throw-log';

const one = (o = {}) => thrown({ kind: 'shot', aim: { x: Math.SQRT1_2, y: Math.SQRT1_2 }, ball: { vx: 30, vy: 5 }, from: { x: 12, y: 0 }, dir: 1, line: 30, speed: 30.42, ...o }, '2026-12-30T12:00:00.000Z', 'abc', 'classic');
describe('the log of what the right stick threw', () => {
  let kept: Record<string, string>; beforeEach(() => { kept = {}; vi.stubGlobal('localStorage', { getItem: (k: string) => kept[k] ?? null, setItem: (k: string, v: string) => { kept[k] = v; } }); }); afterEach(() => vi.unstubAllGlobals());
  it('measures both from the goal attacked, whichever half', () => { expect(one()).toMatchObject({ stick: 45, ball: 9, goal: 3, speed: 30.4, x: 12 }); expect(one({ dir: -1, aim: { x: -Math.SQRT1_2, y: -Math.SQRT1_2 }, ball: { vx: -30, vy: -5 }, from: { x: -12, y: 0 } })).toMatchObject({ stick: 45, ball: 9, goal: 3, x: 12 }); expect(angle(1, 0, 1)).toBe(0); });
  it('says no place in the goal for a pass, nor for a shot the other way', () => { expect(one({ kind: 'pass', to: 7 })).toMatchObject({ to: 7 }); expect(one({ kind: 'pass' }).goal).toBeUndefined(); expect(one({ ball: { vx: -30, vy: 0 } }).goal).toBeUndefined(); });
  it('writes when asked, keeps the last ones, and leaves out what makes no sense', () => {
    const t = new Throws(); t.add(one()); expect(readThrows()).toEqual([]); t.save(); t.save(); expect(readThrows()).toHaveLength(1); for (let i = 0; i < MOST + 5; i++) t.add(one()); t.save(); expect(readThrows()).toHaveLength(MOST);
    kept[THROWS] = JSON.stringify([one(), null, { kind: 'shot' }, 3]); expect(readThrows()).toHaveLength(1); kept[THROWS] = '{'; expect(readThrows()).toEqual([]);
  });
  it('tells it in a line', () => { expect(lineOf(one())).toEqual(['Shot', 'Stick +45°, ball +9°, 3 m from the middle of the goal']); expect(lineOf(one({ kind: 'pass', to: 7 }))[1]).toContain('to a mate'); });
});
