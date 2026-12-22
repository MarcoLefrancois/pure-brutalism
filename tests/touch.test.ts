import { describe, expect, it } from 'vitest';
import { Lessons, STICK, lean, under } from '../src/game/touch';

const R = STICK.radius, keys = { fire: { x: 300, y: 300, r: 58 }, curve: { x: 200, y: 320, r: 36 }, link: { x: 220, y: 220, r: 39 } };
describe('the left thumb', () => {
  it('rests in the middle, runs up to the ring, sprints beyond it', () => {
    expect(lean(R * 0.1, 0)).toEqual({ x: 0, y: 0, sprint: false });
    const run = lean(0, -R); expect(run.y).toBeCloseTo(-1); expect(run.sprint).toBe(false);
    const all = lean(R * 1.3, 0); expect(all.x).toBeCloseTo(1); expect(all.sprint).toBe(true);
  });
  it('never pushes harder than a stick, whatever the direction', () => { for (let a = 0; a < 7; a += 0.1) for (const d of [0.5, 1, 3]) { const q = lean(Math.cos(a) * R * d, Math.sin(a) * R * d); expect(Math.hypot(q.x, q.y)).toBeCloseTo(Math.min(1, d)); } });
});
describe('the right thumb', () => {
  it('may land a little beside a button, not in the middle of nowhere', () => { expect(under({ x: 300 + 70, y: 300 }, keys)).toBe('fire'); expect(under({ x: 420, y: 120 }, keys)).toBeUndefined(); });
  it('keeps the shot while it drifts, and lets it go once inside the small button', () => { expect(under({ x: 239, y: 300 }, keys, 'fire')).toBe('fire'); expect(under({ x: 205, y: 318 }, keys, 'fire')).toBe('curve'); expect(under({ x: 420, y: 120 }, keys, 'fire')).toBe('fire'); });
});

describe('the first match', () => {
  const go = (l: Lessons, n: number, i: object) => { let end = false; for (let k = 0; k < n; k++) end = l.step(i) || end; return end; };
  it('gives one line at a time, and the next once it is done', () => {
    const l = new Lessons(); expect(l.line).toBe(Lessons.LINES[0]); go(l, 60, { x: 1, y: 0 }); expect(l.line).toBe(Lessons.LINES[1]);
    go(l, 200, { fire: true }); expect(l.line).toBe(Lessons.LINES[1]); go(l, 1, {}); go(l, 1, { fire: true }); expect(l.line).toBe(Lessons.LINES[2]);
    expect(go(l, 15, { fire: true })).toBe(true); expect(l.line).toBe('');
  });
  it('leaves alone a player who knows, or who does not care', () => { expect(new Lessons(true).line).toBe(''); const l = new Lessons(); expect(go(l, 2800, {})).toBe(true); });
});
