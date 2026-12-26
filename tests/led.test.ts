import { describe, expect, it } from 'vitest';
import { canLeave, order } from '../src/core/coach';
import { createMatch, type Match } from '../src/core/match';
import { play } from '../src/core/session';

/** A whole match nobody plays. `tick`: what the person on the bench does. */
function run(seed: number, led: boolean, tick?: (m: Match) => void): { m: Match; swaps: [number, number] } {
  const m = createMatch(seed), swaps: [number, number] = [0, 0]; if (led) m.led = true;
  while (m.phase !== 'over') { play(m); for (const e of m.events) if (e.type === 'swap') swaps[e.team]++; tick?.(m); }
  return { m, swaps };
}

describe('a match watched from the bench', () => {
  it('leaves my changes to me, and theirs to their coach', () => {
    let mine = 0, theirs = 0, left = 0;
    for (let seed = 0; seed < 6; seed++) { const a = run(4000 + seed, true), b = run(4000 + seed, false); mine += a.swaps[0]; theirs += a.swaps[1]; left += b.swaps[0]; }
    expect(mine).toBe(0); expect(theirs).toBeGreaterThan(0); expect(left).toBeGreaterThan(0);
  });

  it('makes the change I ask for at the next stoppage, with nobody on the stick', () => {
    let asked = false, on = -1;
    const { m, swaps } = run(4000, true, (q) => {
      if (asked || q.phase !== 'play') return;
      const off = q.players.find((p) => p.team === 0 && canLeave(q, p))!; on = q.bench[0][0].number; asked = order(q, 0, { out: off.id, on });
    });
    expect(asked).toBe(true); expect(m.active).toBe(-1); expect(swaps[0]).toBe(1); expect(m.players.some((p) => p.team === 0 && p.number === on)).toBe(true);
  });
});
