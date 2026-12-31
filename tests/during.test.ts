import { describe, expect, it } from 'vitest';
import { DRILLS, type Keys } from '../src/core/training';
import { createMatch, ENERGY } from '../src/core/match';
import { play } from '../src/core/session';
import { count, rows, tally } from '../src/core/tally';
import { pieces } from '../src/game/lesson';
import { vitals } from '../src/game/me';
import { DUELS, SCENES, benchWord } from '../src/game/halt';

const files = Object.keys(import.meta.glob('../public/rules/*.webp'));
const KEYS: Keys = ['Space', 'Shift', 'Shift', 'Space', 'E'];

describe('the card of a drill', () => {
  it('says the same sentence, whatever is drawn', () => {
    for (const d of DRILLS) for (const t of d.tasks) for (const k of [KEYS, ['PASS', 'SHOOT', 'TACKLE', 'SLIDE', 'the lit button'] as Keys]) {
      const l = pieces(t.say, k); expect(l.map((q) => q.text + (q.end ?? '')).join('')).toBe(t.say(k));
      for (const q of l) { if (q.key) expect(k).toContain(q.text); expect(q.text).not.toMatch(/^[.,:;]/); }
    }
  });
  it('draws the buttons, and only them', () => {
    expect(pieces(DRILLS[0].tasks[0].say, KEYS).filter((q) => q.key)).toEqual([{ text: 'Space', key: true, end: '.' }]);
    expect(pieces(DRILLS[3].tasks[1].say, ['PASS', 'SHOOT', 'TACKLE', 'SLIDE', 'the lit button']).some((q) => q.key)).toBe(false);
  });
  it('has a picture for each drill', () => { expect(SCENES).toHaveLength(DRILLS.length); for (const s of SCENES) expect(files).toContain(`../public/rules/${s}.webp`); });
});

describe('the man I play', () => {
  it('never says nought while he has something left, and turns with the thresholds of the match', () => {
    expect(vitals({ energy: 0.2, stamina: 1 }).says).toBe('1'); expect(vitals({ energy: 0, stamina: 0 })).toMatchObject({ says: '0', left: 0, breath: 0, state: 'low' }); expect(vitals({ energy: 100, stamina: 1 })).toEqual({ says: '100', left: 1, breath: 1, state: '' });
    expect(vitals({ energy: ENERGY.tires, stamina: 1 }).state).toBe(''); expect(vitals({ energy: ENERGY.tires - 1, stamina: 1 }).state).toBe('tired'); expect(vitals({ energy: ENERGY.low - 1, stamina: 1 }).state).toBe('low');
  });
});

describe('the pause', () => {
  it('tells four duels the match really counts', () => { const all = rows(tally()).map((r) => r.name); for (const d of DUELS) expect(all).toContain(d); });
  it('says who has nothing left on the bench tile, then the change once it is asked for', () => {
    const m = createMatch(3), t = tally(); for (let i = 0; i < 200; i++) { play(m); count(t, m); } expect(benchWord(m)).toEqual({ text: `${m.bench[0].length} ready`, low: false });
    const p = m.players.find((q) => q.team === 0 && q.role !== 'Goalkeeper')!; p.energy = 3; expect(benchWord(m)).toEqual({ text: `${p.name} is spent`, low: true });
    m.swaps[0] = [{ out: p.id, on: m.bench[0][0].number }]; expect(benchWord(m)).toEqual({ text: '1 change asked', low: false });
  });
});
