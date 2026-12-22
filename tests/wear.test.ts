import { describe, expect, it } from 'vitest';
import { Wear } from '../src/game/wear';

const at = (w: Wear, x: number, z: number) => w.map[Math.floor((0.5 - z / 36) * Wear.H) * Wear.W + Math.floor((x / 60 + 0.5) * Wear.W)];
describe('the floor', () => {
  it('suffers where bodies fall, and nowhere else', () => { const w = new Wear(); w.hit(10, 5, 0.3, 3); expect(at(w, 10, 5)).toBeGreaterThan(0.2); expect(at(w, -10, 5)).toBe(0); expect(at(w, 10, -5)).toBe(0); });
  it('ends a match ruined where men ran, tired elsewhere, and starts the next one fresh', () => {
    const w = new Wear(); for (let k = 0; k < 180 * 60; k++) w.tread([{ x: Math.sin(k / 90) * 20, y: 0, vx: 8, vy: 0 }]);
    expect(at(w, 0, 0)).toBeGreaterThan(at(w, 0, 14)); expect(at(w, 0, 14)).toBeGreaterThan(0.25); expect(at(w, 0, 14)).toBeLessThan(0.4); w.reset(); expect(Math.max(...w.map)).toBe(0);
  });
  it('takes a blow against the wall without leaving the map', () => { const w = new Wear(); for (const x of [-31, 31]) for (const z of [-19, 19]) w.hit(x, z, 0.5, 3); expect(w.map.every((v) => v >= 0 && v <= 1)).toBe(true); });
});
