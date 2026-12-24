import { expect, it } from 'vitest';
import { LOB, NO_INPUT, STRIKE, createMatch, step, type Input } from '../src/core/match';
import { defaultTuning } from '../src/core/tuning';
import { NOTCH, forceOf } from '../src/game/force';

const held = (input: Partial<Input>, ticks: number) => {
  const m = createMatch(3); m.phase = 'play'; m.active = 6; m.ball.owner = 6; m.players.forEach((p) => { if (p.id !== 6) Object.assign(p, { x: p.team ? 25 : -25, y: 14 }); });
  for (let i = 0; i < ticks; i++) step(m, m.players.map((p) => (p.id === 6 ? { ...NO_INPUT, ...input } : NO_INPUT))); return { m, force: forceOf(m, defaultTuning) };
};

it('fills with a pass, and crosses the notch when the ball will go up', () => {
  expect(held({ fire: true }, 3).force).toBeUndefined();
  const low = held({ fire: true }, LOB.from - 1).force!, up = held({ fire: true }, LOB.from).force!, full = held({ fire: true }, LOB.from + LOB.time + 20).force!;
  expect(low).toMatchObject({ kind: 'pass', lob: false }); expect(low.fill).toBeLessThan(NOTCH); expect(up.lob).toBe(true); expect(up.fill).toBeCloseTo(NOTCH, 5); expect(full.fill).toBe(1);
});
it('fills with a shot', () => {
  expect(held({ strike: true }, STRIKE.late).force).toBeUndefined(); expect(held({ strike: true }, STRIKE.late + STRIKE.time / 2).force).toMatchObject({ kind: 'shot', fill: 0.5 }); expect(held({ strike: true }, 90).force!.fill).toBe(1);
});
it('fills while he waits to strike a pass', () => {
  const m = createMatch(3); m.phase = 'play'; m.active = 6; m.players.forEach((p) => { if (p.id !== 6) Object.assign(p, { x: p.team ? 25 : -25, y: 14 }); }); Object.assign(m.players[6], { x: 18, y: 6 });
  Object.assign(m.ball, { x: 18, y: -6, z: 0.6, vy: 26, owner: -1, shooter: 5, to: 6, once: STRIKE.late + STRIKE.time / 2 }); expect(forceOf(m, defaultTuning)).toMatchObject({ kind: 'shot', fill: 0.5 });
  m.ball.once = undefined; expect(forceOf(m, defaultTuning)).toBeUndefined();
});
it('says nothing without the ball', () => { const { m } = held({ fire: true }, 20); m.ball.owner = 7; expect(forceOf(m, defaultTuning)).toBeUndefined(); });
