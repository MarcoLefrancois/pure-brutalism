import { describe, expect, it } from 'vitest';
import { Hold, Lessons, STICK, lean, under } from '../src/game/touch';

const R = STICK.radius, keys = { fire: { x: 300, y: 300, r: 49 }, strike: { x: 400, y: 270, r: 49 }, curve: { x: 200, y: 320, r: 36 }, link: { x: 220, y: 220, r: 39 } };
describe('the left thumb', () => {
  it('rests in the middle, runs up to the ring, sprints beyond it', () => {
    expect(lean(R * 0.1, 0)).toEqual({ x: 0, y: 0, sprint: false });
    const run = lean(0, -R); expect(run.y).toBeCloseTo(-1); expect(run.sprint).toBe(false);
    const all = lean(R * 1.3, 0); expect(all.x).toBeCloseTo(1); expect(all.sprint).toBe(true);
  });
  it('never pushes harder than a stick, whatever the direction', () => { for (let a = 0; a < 7; a += 0.1) for (const d of [0.5, 1, 3]) { const q = lean(Math.cos(a) * R * d, Math.sin(a) * R * d); expect(Math.hypot(q.x, q.y)).toBeCloseTo(Math.min(1, d)); } });
});
describe('the finger on the stick', () => {
  it('holds it whatever its number: Safari on an iPhone counts below zero', () => {
    for (const id of [0, 1, -1, -1680234511, 1738299283]) {
      const h = new Hold(); expect(h.live).toBe(false); expect(h.land(id, 100, 100)).toBe(true); expect(h.live).toBe(true);
      expect(h.move(id, 100, 60)).toBe(true); expect([h.to.x - h.from.x, h.to.y - h.from.y]).toEqual([0, -40]);
      expect(h.lift(id)).toBe(true); expect(h.live).toBe(false);
    }
  });
  it('keeps to one finger', () => {
    const h = new Hold(); h.land(-7, 10, 10); expect(h.land(4, 50, 50)).toBe(false); expect(h.move(4, 50, 50)).toBe(false); expect(h.lift(4)).toBe(false); expect(h.live).toBe(true);
    h.drop(); expect(h.move(-7, 0, 0)).toBe(false); expect(h.land(4, 50, 50)).toBe(true);
  });
  it('drags the stick along when it travels', () => { const h = new Hold(); h.land(-7, 0, 0); h.move(-7, 200, 0); expect(h.to.x - h.from.x).toBeCloseTo(R * 1.5); });
});
describe('the right thumb', () => {
  it('always finds a big button, the nearest one', () => { expect(under({ x: 420, y: 120 }, keys)).toBe('strike'); expect(under({ x: 150, y: 400 }, keys)).toBe('fire'); });
  it('takes a small button only when it is on it', () => { expect(under({ x: 205, y: 318 }, keys)).toBe('curve'); expect(under({ x: 255, y: 310 }, keys)).toBe('fire'); });
});

describe('the first match', () => {
  const go = (l: Lessons, n: number, i: object) => { let end = false; for (let k = 0; k < n; k++) end = l.step(i) || end; return end; };
  it('gives one line at a time, and the next once it is done', () => {
    const l = new Lessons(); expect(l.line).toBe(Lessons.LINES[0]); go(l, 60, { x: 1, y: 0 }); expect(l.line).toBe(Lessons.LINES[1]);
    go(l, 200, { fire: true }); expect(l.line).toBe(Lessons.LINES[1]); go(l, 1, {}); go(l, 1, { fire: true }); expect(l.line).toBe(Lessons.LINES[2]);
    expect(go(l, 15, { strike: true })).toBe(true); expect(l.line).toBe('');
  });
  it('leaves alone a player who knows, or who does not care', () => { expect(new Lessons(true).line).toBe(''); const l = new Lessons(); expect(go(l, 2800, {})).toBe(true); });
});
