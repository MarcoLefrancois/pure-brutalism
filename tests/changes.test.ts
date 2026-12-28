import { describe, expect, it } from 'vitest';
import { ENERGY } from '../src/core/match';
import { tally } from '../src/core/tally';
import { energyReadout, halfSummary } from '../src/game/changes';
import { tradeDiff } from '../src/game/trade';

describe('half-time and bench helpers', () => {
  it('previews +20 rest recovery at half time and caps at full energy', () => {
    expect(energyReadout(22, true)).toEqual({ now: 22, after: 22 + ENERGY.rest, state: 'low', text: '22→42' });
    expect(energyReadout(35, true)).toEqual({ now: 35, after: 35 + ENERGY.rest, state: 'tired', text: '35→55' });
    expect(energyReadout(92, true)).toEqual({ now: 92, after: ENERGY.full, state: '', text: '92→100' });
    expect(energyReadout(100, true)).toEqual({ now: 100, after: 100, state: '', text: '100' });
    expect(energyReadout(35, false)).toEqual({ now: 35, after: 35, state: 'tired', text: '35' });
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
