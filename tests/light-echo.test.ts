import { describe, expect, it } from 'vitest';
import { hall, ROOMS } from '../src/game/foundry';
import { short } from '../src/game/light-echo';

const RATE = 12000, energy = (d: Float32Array) => d.reduce((a, v) => a + v * v, 0);
/** What the browser does to a stereo echo it normalises. */
const usual = (ir: Float32Array[]) => (0.00125 * 44100) / RATE / Math.sqrt((energy(ir[0]) + energy(ir[1])) / (2 * ir[0].length));

describe('the echo of a television', () => {
  for (const of of Object.keys(ROOMS)) it(`${of}: shorter, as loud, closed without a click`, () => {
    const whole = hall(RATE, of), d = short(whole, RATE), left = energy(whole[0]) * usual(whole) ** 2;
    expect(d.length).toBeLessThan(whole[0].length * 0.85);
    expect(Math.abs(10 * Math.log10(energy(d) / left))).toBeLessThan(0.1);
    expect(Math.abs(d[d.length - 1])).toBeLessThan(1e-5);
  });
  it('leaves the echo of the full game as it is', () => { const whole = hall(RATE), before = whole[0].slice(); short(whole, RATE); expect(whole[0]).toEqual(before); });
  it('survives a silent hall', () => { expect(short([new Float32Array(RATE), new Float32Array(RATE)], RATE).every((v) => v === 0)).toBe(true); });
});
