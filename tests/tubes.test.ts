import { describe, expect, it } from 'vitest';
import { ARENA } from '../src/core/match';
import { HOUSES } from '../src/game/houses';
import { glowing, lines } from '../src/game/tubes';

/** A canvas that only remembers: every point a path goes through, and what each stroke is drawn with. */
function paper() {
  const points: [number, number][] = [], strokes: { color: string; width: number; alpha: number }[] = [], asked = new Set<string>(), own: Record<string, unknown> = {
    moveTo: (x: number, y: number) => points.push([x, y]), lineTo: (x: number, y: number) => points.push([x, y]), arc: (x: number, y: number, r: number) => points.push([x - r, y], [x + r, y]), beginPath() {}, fillRect() {},
    stroke() { strokes.push({ color: String(own.strokeStyle), width: Number(own.lineWidth), alpha: Number(own.globalAlpha) }); },
  };
  return { points, strokes, asked, own, g: new Proxy(own, { set: (o, k, v) => { asked.add(String(k)); o[String(k)] = v; return true; } }) as unknown as CanvasRenderingContext2D };
}
const S = 20, TUBES = { club: '#00ffff', yard: '#ff9900' };

describe('The light of the floor', () => {
  it('is on trial at the Iron Boiler, and nowhere else', () => { expect(Object.values(HOUSES).filter((h) => h.air.tubes).map((h) => h.club)).toEqual(['BOILERMEN']); });
  it('stays on the floor', () => {
    const p = paper(); glowing(p.g, S, TUBES); expect(p.points.length).toBeGreaterThan(0);
    for (const [x, y] of p.points) { expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThanOrEqual(ARENA.halfX * 2 * S); expect(y).toBeGreaterThanOrEqual(0); expect(y).toBeLessThanOrEqual(ARENA.halfY * 2 * S); }
  });
  it('favours neither side: both cages and all four corners are lit alike', () => {
    const of = (draw: (l: ReturnType<typeof lines>) => void) => { const p = paper(); draw(lines(p.g, S)); return p.points; }, W = ARENA.halfX * 2 * S, H = ARENA.halfY * 2 * S, near = (a: [number, number][], b: [number, number][]) => a.forEach(([x, y], i) => { expect(x).toBeCloseTo(b[i][0]); expect(y).toBeCloseTo(b[i][1]); });
    near(of((l) => l.box(1)), of((l) => l.box(-1)).map(([x, y]) => [W - x, y])); for (const k of [-1, 1]) for (const q of [-1, 1]) near(of((l) => l.corner(k, q)), of((l) => l.corner(-1, -1)).map(([x, y]) => [k < 0 ? x : W - x, q < 0 ? y : H - y]));
  });
  it('does without the blur of a canvas, which some browsers do not have', () => { const p = paper(); glowing(p.g, S, TUBES); expect(p.asked.has('filter')).toBe(false); });
  it('keeps the wide circle weaker than the ring round the emblem: the man on the ball wears its colour', () => {
    const p = paper(); glowing(p.g, S, TUBES); const [ring, yard] = [TUBES.club, TUBES.yard].map((c) => p.strokes.filter((s) => s.color === c)[0]); expect(yard.alpha).toBeLessThan(ring.alpha * 0.7);
  });
  it('leaves the canvas as it found it', () => { const p = paper(); glowing(p.g, S, TUBES); expect(p.own.globalAlpha).toBe(1); expect(p.own.globalCompositeOperation).toBe('source-over'); });
});
