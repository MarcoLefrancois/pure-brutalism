import { describe, expect, it } from 'vitest';
import { NO_INPUT, SYNERGY, createMatch, gripOf, passOf, step, synergy, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { ANVIL, BOILERMEN, IRONPORT, VESPERA } from '../src/core/squads';
import { defaultTuning } from '../src/core/tuning';

/** Everybody far away and still, the ball loose at the feet of nobody. */
const calm = (squads: Parameters<typeof createMatch>[1]): Match => { const m = createMatch(3, squads); while (m.phase !== 'play') step(m, []); m.players.forEach((p, i) => { p.x = -25; p.y = i - 9; p.vx = p.vy = 0; p.mode = 'free'; }); m.ball.owner = -1; m.ball.x = 20; m.ball.y = 12; m.ball.vx = m.ball.vy = 0; return m; };

describe('Iron Grip', () => {
  it('starts with a clean save, lasts six seconds of play, and is worth a fifth', () => {
    const seen = { held: 0, other: 0 };
    for (let k = 0; k < 40 && seen.held < 5; k++) {
      const m = createMatch(k, [BOILERMEN, IRONPORT]);
      while (m.phase !== 'over') { const was = m.burst[1]; play(m); for (const e of m.events) if (e.type === 'save' && m.players[e.by].team === 1) { if (e.how === 'held') { seen.held++; expect(m.burst[1]).toBe(SYNERGY.grip); } else { seen.other++; expect(m.burst[1]).toBeLessThanOrEqual(was); } } expect(m.burst[0]).toBe(0); }
    }
    expect(seen.held).toBeGreaterThan(0); expect(seen.other).toBeGreaterThan(0);
    const m = calm([IRONPORT, ANVIL]), p = m.players[4], plain = passOf(m, p, false, defaultTuning).speed; expect(gripOf(m, 0, SYNERGY.throw)).toBe(1); m.burst[0] = SYNERGY.grip; expect(passOf(m, p, false, defaultTuning).speed / plain).toBeCloseTo(1.2, 1);
    for (let i = 0; i < SYNERGY.grip; i++) { expect(synergy(m, 0)).toBe(1); step(m, []); } expect(synergy(m, 0)).toBe(0);
  });
  it('reaches further for a pass', () => {
    const got = (on: boolean) => { const m = calm([IRONPORT, ANVIL]), p = m.players[4]; if (on) m.burst[0] = SYNERGY.grip; p.x = 0; p.y = 0; Object.assign(m.ball, { x: 0, y: 1.2, z: 0.4, owner: -1, shooter: -1 }); for (let r = 0.6; r < 2; r += 0.02) { const n = structuredClone(m); n.ball.y = r; step(n, [], defaultTuning); if (n.ball.owner !== 4) return r; } return 2; };
    expect(got(true) / got(false)).toBeCloseTo(1.2, 1);
  });
});

describe('Overdrive', () => {
  const cut = (from: number): Match => { const m = calm([VESPERA, ANVIL]), p = m.players[4]; p.x = 0; p.y = 0; Object.assign(m.ball, { x: 0.3, y: 0, z: 0.4, owner: -1, shooter: from, vx: -1, vy: 0 }); step(m, []); expect(m.ball.owner).toBe(4); return m; };
  it('starts when a pass is cut out, not when a mate throws it', () => { expect(cut(12).burst[0]).toBe(SYNERGY.run); expect(cut(6).burst[0]).toBe(0); expect(cut(-1).burst[0]).toBe(0); });
  it('makes everybody eight hundredths faster for four seconds', () => {
    const pace = (on: boolean) => { const m = calm([VESPERA, ANVIL]); if (on) m.burst[0] = SYNERGY.run; const p = m.players[7]; p.x = -10; p.y = 0; for (let i = 0; i < 60; i++) step(m, m.players.map((q) => (q === p ? { ...NO_INPUT, x: 1 } : NO_INPUT))); return Math.hypot(p.vx, p.vy); };
    expect(pace(true) / pace(false)).toBeCloseTo(1 + SYNERGY.drive, 2);
    const m = cut(12); for (let i = 0; i < SYNERGY.run; i++) { expect(synergy(m, 0)).toBe(1); step(m, []); } expect(synergy(m, 0)).toBe(0);
  });
});
