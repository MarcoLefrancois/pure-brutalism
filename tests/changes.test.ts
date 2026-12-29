import { describe, expect, it } from 'vitest';
import { canLeave, order } from '../src/core/coach';
import { PLAYABLE } from '../src/core/invited';
import { ENERGY, createMatch } from '../src/core/match';
import { tally } from '../src/core/tally';
import { energyReadout, halfSummary, mostWorn, partner, ready, spare } from '../src/game/changes';
import { tradeDiff } from '../src/game/trade';

describe('half-time and bench helpers', () => {
  it('previews +20 rest recovery at half time and caps at full energy', () => {
    expect(energyReadout(22, true)).toEqual({ now: 22, after: 22 + ENERGY.rest, state: 'low' });
    expect(energyReadout(35, true)).toEqual({ now: 35, after: 35 + ENERGY.rest, state: 'tired' });
    expect(energyReadout(92, true)).toEqual({ now: 92, after: ENERGY.full, state: '' });
    expect(energyReadout(100, true)).toEqual({ now: 100, after: 100, state: '' });
    expect(energyReadout(35, false)).toEqual({ now: 35, after: 35, state: 'tired' });
  });

  it('picks the two largest attribute gains and two largest drops', () => {
    const base = { AGR: 50, ATT: 50, DEF: 50, SPD: 50, THR: 50, POW: 50, STA: 50, INT: 50 };
    const sub = { AGR: 50, ATT: 62, DEF: 38, SPD: 58, THR: 52, POW: 44, STA: 49, INT: 50 };
    expect(tradeDiff({ attr: base }, { attr: sub })).toEqual([
      { key: 'ATT', value: 12 },
      { key: 'SPD', value: 8 },
      { key: 'DEF', value: -12 },
      { key: 'POW', value: -6 },
    ]);
    expect(tradeDiff({ attr: base }, { attr: base })).toEqual([]);
  });

  it('extracts the four compact first-half summary rows', () => {
    const t = tally();
    t.ticks = [60, 40];
    t.goals.push({ team: 0, number: 8, name: 'Mercer', half: 1, left: 45, points: 2 });
    t.lines.push(
      { team: 0, number: 8, name: 'Mercer', role: 'Striker', goals: 1, saves: 0, hits: 5, won: 2, broke: 1, moves: 0 },
      { team: 1, number: 1, name: 'Keep', role: 'Goalkeeper', goals: 0, saves: 3, hits: 2, won: 1, broke: 0, moves: 0 },
    );
    expect(halfSummary(t)).toEqual([
      { name: 'Possession', of: [60, 40], percent: true },
      { name: 'Shots', of: [4, 0], percent: undefined },
      { name: 'Hits', of: [5, 2], percent: undefined },
      { name: 'Men out', of: [1, 0], percent: undefined },
    ]);
  });
});

describe('the man the bench would rest', () => {
  const game = (...energy: number[]) => { const m = createMatch(7, [PLAYABLE[0], PLAYABLE[2]]); m.players.filter((p) => p.team === 0).forEach((p, i) => { p.energy = energy[i] ?? 90; }); return m; };
  it('is the most worn one, never the keeper', () => {
    const m = game(3, 54, 31, 77, 12); expect(mostWorn(m)).toEqual({ man: m.players[4], rest: true });
  });
  it('is nobody as long as they are all fresh enough', () => { const m = game(90, 88, ENERGY.tires); expect(mostWorn(m)).toEqual({ man: m.players[2], rest: false }); });
  it('leaves out the men already going off, and stops when the bench is empty', () => {
    const m = game(90, 54, 31, 77, 12, 63, 45, 70, 24), bench = m.bench[0]; expect(spare(m)).toBe(bench.length);
    order(m, 0, { out: 4, on: bench[0].number }); expect(mostWorn(m)!.man.id).toBe(8); expect(spare(m)).toBe(bench.length - 1);
    bench.slice(1).forEach((q, i) => order(m, 0, { out: [8, 2][i], on: q.number })); expect(spare(m)).toBe(0); expect(mostWorn(m)!.rest).toBe(false);
  });
  it('does not count the reserve already walking on for the injured', () => {
    const m = game(90, 54, 31), n = m.bench[0].length; m.hurt = 5; expect(ready(m)).toHaveLength(n - 1); expect(spare(m)).toBe(n - 1); expect(canLeave(m, m.players[5])).toBe(false);
    for (const q of m.bench[0]) expect(order(m, 0, { out: 1, on: q.number }), String(q.number)).toBe(ready(m).includes(q));
    for (const p of m.players.filter((q) => canLeave(m, q))) if (p.team === 0) expect(ready(m)).toContain(partner(m, p));
    m.hurt = 14; expect(ready(m)).toHaveLength(n);
  });
});
