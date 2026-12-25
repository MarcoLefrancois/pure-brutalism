import { describe, expect, it } from 'vitest';
import { aiInputs } from '../src/core/ai';
import { createMatch, step } from '../src/core/match';
import { rolling } from '../src/game/rolling';

describe('the ball heard rolling', () => {
  it('trails along the floor, and is silent at rest', () => { expect(rolling(6, 0)).toBeGreaterThan(0.1); expect(rolling(3, 0)).toBeLessThan(rolling(6, 0)); expect(rolling(0, 0)).toBe(0); });
  it('is silent in the air and at the speed of a throw', () => { expect(rolling(6, 0.5)).toBe(0); for (const v of [12, 21, 34, 50]) expect(rolling(v, 0)).toBe(0); });
  it('is not heard on a throw that goes straight to a man of the same club', () => {
    // Off a wall, a post, a body or a keeper the ball is loose again: that one may trail.
    let throws = 0, heard = 0;
    for (let seed = 1; seed <= 4; seed++) {
      const m = createMatch(seed); let team = -1, on = false;
      for (let i = 0; i < 60 * 200 && m.phase !== 'over'; i++) {
        step(m, aiInputs(m));
        for (const e of m.events) { if (e.type === 'shot') { team = m.players[e.by].team; on = false; } else if (['wall', 'body', 'save', 'clang', 'pylon', 'tackle'].includes(e.type)) team = -1; else if (e.type === 'pickup') { if (team === m.players[e.by].team) { throws++; heard += +on; } team = -1; } }
        if (m.phase === 'play' && m.ball.owner < 0) { const r = rolling(Math.hypot(m.ball.vx, m.ball.vy), m.ball.z); if (r > 0.02) on = true; }
      }
    }
    expect(throws).toBeGreaterThan(50); expect(heard / throws).toBeLessThan(0.05);
  });
});
