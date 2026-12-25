import { describe, expect, it } from 'vitest';
import { aiInputs } from '../src/core/ai';
import { createMatch, step } from '../src/core/match';
import { CLUBS, MASS, type Role } from '../src/core/squads';
import { atGoal, forceOf, throwOf, USUAL } from '../src/game/throwing';

describe('what a throw sounds like', () => {
  it('gives the heavy men the low breath and the quick ones the magnet, the lighter the higher', () => {
    for (const r of ['Goalkeeper', 'Tank', 'Enforcer'] as Role[]) expect(throwOf(r).cast).toBe('sweep'); for (const r of ['Disruptor', 'Playmaker', 'Striker'] as Role[]) expect(throwOf(r).cast).toBe('magnet');
    const by = (Object.keys(MASS) as Role[]).sort((a, b) => MASS[a] - MASS[b]); for (let i = 1; i < by.length; i++) expect(throwOf(by[i]).rate).toBeLessThanOrEqual(throwOf(by[i - 1]).rate);
  });
  it('sounds as strong as it is thrown, and an ordinary throw keeps its level', () => {
    for (const kind of ['pass', 'lob', 'shot'] as const) {
      expect(forceOf(kind, USUAL[kind]).level).toBeCloseTo(1, 5); expect(forceOf(kind, USUAL[kind]).rate).toBeCloseTo(1, 5);
      for (let v = 10; v < 60; v++) expect(forceOf(kind, v + 1).level).toBeGreaterThanOrEqual(forceOf(kind, v).level);
      const span = 20 * Math.log10(forceOf(kind, 60).level / forceOf(kind, 10).level); expect(span).toBeGreaterThan(6); expect(span).toBeLessThan(10);
    }
    expect(forceOf('pass', 36).rate).toBeGreaterThan(forceOf('pass', 22).rate); expect(forceOf('shot', 46).rate).toBeLessThan(forceOf('shot', 31).rate);
  });
  it('tells a shot from a pass by where the ball goes', () => {
    const ball = (x: number, y: number, vx: number, vy: number, to?: number) => ({ x, y, vx, vy, to });
    expect(atGoal(ball(15, 0, 34, 0), 1)).toBe(true); expect(atGoal(ball(15, 0, 34, 0), -1)).toBe(false); expect(atGoal(ball(15, 0, 20, 25), 1)).toBe(false);
    expect(atGoal(ball(-10, 0, 34, 0), 1)).toBe(false); expect(atGoal(ball(15, 0, 34, 0, 4), 1)).toBe(false);
  });
  it('hears both in a match, and rarely takes a pass that arrives for a shot', () => {
    let shots = 0, passes = 0, wrong = 0;
    for (let s = 0; s < 4; s++) {
      const m = createMatch(s + 1, [CLUBS[s], CLUBS[s + 1]]); let was: { shot: boolean; team: number } | undefined;
      for (let i = 0; i < 60 * 200 && m.phase !== 'over'; i++) { step(m, aiInputs(m)); for (const e of m.events) {
        if (e.type === 'shot') { const team = m.players[e.by].team, shot = atGoal(m.ball, (team === 0) === (m.half === 1) ? 1 : -1); if (shot) shots++; else passes++; was = { shot, team }; }
        else if (e.type === 'pickup') { if (was?.shot && was.team === m.players[e.by].team) wrong++; was = undefined; } else if (['save', 'wall', 'body', 'goal'].includes(e.type)) was = undefined;
      } }
    }
    expect(shots, `${shots} shots, ${passes} passes, ${wrong} passes heard as shots`).toBeGreaterThan(8); expect(passes).toBeGreaterThan(shots); expect(wrong / passes, `${shots} shots, ${passes} passes, ${wrong} wrong`).toBeLessThan(0.05);
  });
});
