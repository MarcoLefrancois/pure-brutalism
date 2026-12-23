import { describe, expect, it } from 'vitest';
import { NO_INPUT, SYNERGY, cannon, createMatch, gripOf, shotOf, passOf, step, synergy, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { ANVIL, BOILERMEN, IRONPORT, TARRAGONA, VALKYRION, VESPERA } from '../src/core/squads';
import { defaultTuning } from '../src/core/tuning';

/** Everybody far away and still, the ball loose at the feet of nobody. */
const calm = (squads: Parameters<typeof createMatch>[1]): Match => { const m = createMatch(3, squads); while (m.phase !== 'play') step(m, []); m.players.forEach((p, i) => { p.x = -25; p.y = i - 9; p.vx = p.vy = 0; p.mode = 'free'; }); m.ball.owner = -1; m.ball.x = 20; m.ball.y = 12; m.ball.vx = m.ball.vy = 0; return m; };

describe('Iron Grip', () => {
  it('starts with a clean save, lasts six seconds of play, and throws harder', () => {
    const seen = { held: 0, other: 0 };
    for (let k = 0; k < 40 && seen.held < 5; k++) {
      const m = createMatch(k, [BOILERMEN, IRONPORT]);
      while (m.phase !== 'over') { const was = m.burst[1]; play(m); for (const e of m.events) if (e.type === 'save' && m.players[e.by].team === 1) { if (e.how === 'held') { seen.held++; expect(m.burst[1]).toBe(SYNERGY.grip); } else { seen.other++; expect(m.burst[1]).toBeLessThanOrEqual(was); } } expect(m.burst[0]).toBe(0); }
    }
    expect(seen.held).toBeGreaterThan(0); expect(seen.other).toBeGreaterThan(0);
    const m = calm([IRONPORT, ANVIL]), p = m.players[4], plain = passOf(m, p, false, defaultTuning).speed; expect(gripOf(m, 0, SYNERGY.throw)).toBe(1); m.burst[0] = SYNERGY.grip; expect(passOf(m, p, false, defaultTuning).speed / plain).toBeCloseTo(1 + SYNERGY.throw, 1);
    for (let i = 0; i < SYNERGY.grip; i++) { expect(synergy(m, 0)).toBe(1); step(m, []); } expect(synergy(m, 0)).toBe(0);
  });
  it('reaches further for a pass', () => {
    const got = (on: boolean) => { const m = calm([IRONPORT, ANVIL]), p = m.players[4]; if (on) m.burst[0] = SYNERGY.grip; p.x = 0; p.y = 0; Object.assign(m.ball, { x: 0, y: 1.2, z: 0.4, owner: -1, shooter: -1 }); for (let r = 0.6; r < 2; r += 0.02) { const n = structuredClone(m); n.ball.y = r; step(n, [], defaultTuning); if (n.ball.owner !== 4) return r; } return 2; };
    expect(got(true) / got(false)).toBeCloseTo(1 + SYNERGY.hands, 1);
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

describe('Glass Cannon', () => {
  const at = (half: 1 | 2 | 3, score: [number, number]) => { const m = calm([VALKYRION, ANVIL]); m.half = half; m.score = score; return m; };
  it('waits for the second half, level or behind', () => expect([at(1, [0, 9]), at(2, [0, 9]), at(2, [5, 5]), at(2, [9, 0]), at(3, [5, 5])].map((m) => synergy(m, 0))).toEqual([0, 1, 1, 0, 1]));
  it('makes them run and shoot faster, and tells it once', () => {
    const shot = (m: Match) => shotOf(m, m.players[7], NO_INPUT, defaultTuning, 1).speed; expect(shot(at(2, [0, 5])) / shot(at(1, [0, 5]))).toBeCloseTo(1 + SYNERGY.shot); expect(cannon(at(2, [0, 5]), 1)).toBe(1);
    const pace = (m: Match) => { const p = m.players[7]; p.x = -10; p.y = 0; for (let i = 0; i < 60; i++) step(m, m.players.map((q) => (q === p ? { ...NO_INPUT, x: 1 } : NO_INPUT))); return Math.hypot(p.vx, p.vy); }; expect(pace(at(2, [0, 5])) / pace(at(2, [5, 0]))).toBeCloseTo(1 + SYNERGY.dash, 2);
    const m = at(2, [0, 5]); let told = 0; for (let i = 0; i < 100; i++) { step(m, []); told += m.events.filter((e) => e.type === 'rally').length; } expect(told).toBe(1);
  });
});

describe('Bunker Down', () => {
  it('holds while the ball is in their half, and tackles cost them less', () => {
    const cost = (x: number) => { const m = calm([TARRAGONA, ANVIL]), o = m.players[4], p = m.players.find((q) => q.team === 1 && q.role === 'Tank')!; m.ball.x = x; m.ball.y = 14; Object.assign(o, { x: 0, y: 0 }); Object.assign(p, { x: 0.9, y: 0, fx: -1, fy: 0, mode: 'tackle', timer: 12, vx: -9, vy: 0 }); expect(synergy(m, 0)).toBe(x < 0 ? 1 : 0); const had = o.energy; for (let i = 0; i < 10; i++) step(m, []); return had - o.energy; };
    expect(cost(20)).toBeGreaterThan(5); expect(cost(20) / cost(-20)).toBeCloseTo(1 + SYNERGY.wall);
  });
});
