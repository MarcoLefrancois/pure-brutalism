import { describe, expect, it } from 'vitest';
import { NO_INPUT, SPRINT, TICK, breathOf, createMatch, step, type Match } from '../src/core/match';
import { PLAYABLE } from '../src/core/invited';
import { defaultTuning } from '../src/core/tuning';

/** One man alone in the middle, who never gets anywhere: only his legs count. */
function lane(energy = 100): { m: Match; run: (seconds: number, sprint: boolean) => number[] } {
  const m = createMatch(5); for (let k = 0; k < 400 && m.phase !== 'play'; k++) step(m, []); const i = m.players.findIndex((p) => p.role === 'Striker'), p = m.players[i]; p.energy = energy; p.stamina = breathOf(p);
  return { m, run: (seconds, sprint) => Array.from({ length: Math.round(seconds / TICK) }, () => { m.players.forEach((q, j) => { if (j !== i) Object.assign(q, { x: -25 + j, y: -14 }); }); Object.assign(p, { x: 0, y: 0, energy }); Object.assign(m.ball, { x: -28, y: 14 }); step(m, m.players.map((_, j) => (j === i ? { ...NO_INPUT, x: 1, sprint } : NO_INPUT))); return Math.hypot(p.vx, p.vy); }) };
}
const mean = (l: number[]) => l.reduce((a, b) => a + b, 0) / l.length;

describe('a man out of breath', () => {
  it('is the rule of every club one can play', () => { for (const c of PLAYABLE) expect(c.style, c.short).toBeTruthy(); });
  for (const energy of [100, 30]) it(`does not sprint for ever with the button held, energy ${energy}`, () => {
    const a = lane(energy), held = a.run(12, true), b = lane(energy), plain = b.run(3, false).at(-1)!, top = Math.max(...held.slice(0, Math.round(2 / TICK))), late = held.slice(Math.round(4 / TICK));
    expect(Math.min(...late)).toBeCloseTo(plain, 1); expect(mean(late)).toBeLessThan(plain + (top - plain) * 0.6); expect(Math.max(...late)).toBeGreaterThan(plain + (top - plain) * 0.8);
  });
  it('sprints again once he has his share back, and not before', () => {
    const { m, run } = lane(), p = m.players.find((q) => q.role === 'Striker')!; run(3, true); while (!p.winded) run(TICK, true); let most = 0; while (p.winded) { expect(p.stamina).toBeLessThan(SPRINT.back); most = Math.max(most, p.stamina); run(TICK, true); }
    expect(most).toBeGreaterThan(SPRINT.back - 0.01); const was = p.stamina; run(TICK, true); expect(p.stamina).toBeLessThan(was); expect(defaultTuning.sprintSpeed).toBeGreaterThan(defaultTuning.runSpeed);
  });
  it('can let go before the end, and start again at once', () => { const { m, run } = lane(), p = m.players.find((q) => q.role === 'Striker')!; run(1, true); run(0.2, false); const was = p.stamina; expect(p.winded).toBeFalsy(); run(TICK, true); expect(p.stamina).toBeLessThan(was); });
});
