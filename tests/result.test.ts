import { describe, expect, it } from 'vitest';
import { step } from '../src/game/ask';
import { seats, ways } from '../src/game/clash';
import { climb } from '../src/game/result';

const PICTURES = Object.keys(import.meta.glob('../public/ways/*.webp'));

describe('the result of the day', () => {
  it('starts at nothing, never goes down, and ends on the real score', () => {
    const at = Array.from({ length: 10 }, (_, k) => climb([35, 14], k / 9)); expect(at[0]).toEqual([0, 0]); expect(at[9]).toEqual([35, 14]);
    for (let k = 1; k < 10; k++) for (const i of [0, 1]) expect(at[k]![i]).toBeGreaterThanOrEqual(at[k - 1]![i]!);
  });
  it('copes with a goalless night', () => expect(climb([0, 0], 0.5)).toEqual([0, 0]));
});

describe('MATCH DAY: play, watch or simulate', () => {
  it('offers the three, PLAY first, each with its own hand', () => {
    const done: string[] = [], l = ways({ play: () => done.push('play'), watch: () => done.push('watch'), simulate: () => done.push('simulate') });
    expect(l.map((w) => w.name)).toEqual(['Play', 'Watch', 'Simulate']); for (const w of l) { expect(w.text).toBeTruthy(); expect(PICTURES).toContain(`../public/ways/${w.key}.webp`); w.then(); } expect(done).toEqual(['play', 'watch', 'simulate']);
  });
  it('offers no floor in the final of two others', () => {
    const done: string[] = [], l = seats({ watch: () => done.push('watch'), simulate: () => done.push('simulate') }); expect(l.map((w) => w.name)).toEqual(['Watch', 'Simulate']); for (const w of l) { expect(PICTURES).toContain(`../public/ways/${w.key}.webp`); w.then(); } expect(done).toEqual(['watch', 'simulate']);
  });
  it('never sends the cursor out of the pop-up', () => { for (const stacked of [true, false]) for (const a of ['up', 'down', 'left', 'right'] as const) for (let at = 0; at < 4; at++) { const n = step(a, at, 3, stacked); expect(n).toBeGreaterThanOrEqual(0); expect(n).toBeLessThanOrEqual(3); } });
});
