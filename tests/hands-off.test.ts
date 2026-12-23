import { describe, expect, it } from 'vitest';
import { createMatch, NO_INPUT } from '../src/core/match';
import { play } from '../src/core/session';

describe('a person who touches nothing', () => {
  it('finds his man where he stopped, never running off by himself', () => {
    let seen = 0;
    for (let seed = 0; seed < 6; seed++) {
      const m = createMatch(3000 + seed);
      while (m.phase !== 'over') {
        const inputs = play(m, NO_INPUT); if (m.phase !== 'play' || m.active < 0) continue; expect(inputs[m.active]).toBe(NO_INPUT);
        const p = m.players[m.active]; if (m.activeFor > 40 && p.mode === 'free' && m.players.every((o) => o === p || Math.hypot(o.x - p.x, o.y - p.y) > 3)) { seen++; expect(Math.hypot(p.vx, p.vy), `seed ${seed}, tick ${m.tick}`).toBeLessThan(1); }
      }
    }
    expect(seen).toBeGreaterThan(500);
  });
});
