import { describe, expect, it } from 'vitest';
import { Lag } from '../src/game/lag';
import page from '../index.html?raw';
const play = (l: Lag, n: number, ms: number, pad?: (i: number) => { timestamp: number; axes: number[] }) => { for (let i = 0; i < n; i++) l.feed(ms, pad?.(i)); };
describe('where the lag comes from', () => {
  it('waits for some play before it says anything', () => { const l = new Lag(); play(l, 10, 7); expect(l.text).toBe('Play a match first'); });
  it('tells the pace of the picture, and its slow images', () => { const l = new Lag(); play(l, 190, 10); play(l, 10, 40); expect(l.text).toBe('100 images a second, 1 in 100 takes 40 ms.'); });
  it('does not blame a gamepad that rests', () => { const l = new Lag(); play(l, 100, 10, (i) => ({ timestamp: 1 + i * 300, axes: [0.02, 0] })); expect(l.holes).toBe(0); expect(l.text).toContain('no silence'); });
  it('counts the silences during which the stick moved', () => { const l = new Lag(); play(l, 100, 10, (i) => ({ timestamp: 1 + i * 10 + (i >= 50 ? 80 : 0), axes: [i >= 50 ? 1 : 0, 0] })); expect(l.holes).toBe(1); expect(l.worst).toBe(90); });
  it('does not blame it for a slow image', () => { const l = new Lag(); play(l, 100, 90, (i) => ({ timestamp: 1 + i * 90, axes: [i % 2, 0] })); expect(l.holes).toBe(0); });
  it('has a line in both tables of CONTROLS: a phone shows only the first, a computer only the second', () => { for (const kind of ['thumbs', 'desk']) expect(page.match(new RegExp(`<table class="${kind}">.*?</table>`, 's'))?.[0]).toContain('data-lag'); });
});
