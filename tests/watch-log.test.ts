import { describe, expect, it } from 'vitest';
import { createMatch, faceOff, NO_INPUT, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { CLUBS } from '../src/core/squads';
import { defaultTuning } from '../src/core/tuning';
import { LIMITS, rerun, totals, Watcher, type Entry } from '../src/core/watch-log';

const AT = '2026-12-23T12:00:00.000Z';
const watch = (seed: number, a = 0, b = 1, t = defaultTuning) => { const m = faceOff(createMatch(seed, [CLUBS[a], CLUBS[b]])), w = new Watcher(m); while (m.phase !== 'over') w.see(play(m, undefined, false, t)); return w.entry(AT, 'abc', seed, t); };
/** A match frozen in play, where only what `each` does happens. */
const broken = (ticks: number, each: (m: Match) => void, push = false) => {
  const m = createMatch(3); m.phase = 'play'; const w = new Watcher(m); let i = 0;
  for (; i < ticks; i++) { m.events = []; m.ball.x = Math.sin(i / 20) * 9; m.ball.owner = i % 200 < 100 ? 3 : 4; each(m); w.see(m.players.map((p) => (push && p.id === 5 ? { ...NO_INPUT, x: 1 } : NO_INPUT))); } return w.faults;
};

describe('the log of the matches nobody plays', () => {
  it('finds nothing wrong in a healthy match, for every pair of clubs', () => {
    let seed = 40; for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) if (a !== b) { const e = watch(seed++, a, b); expect(e.faults, `${e.clubs}`).toEqual([]); expect(e.over).toBe(true); expect(e.numbers.Possession[0] + e.numbers.Possession[1]).toBe(100); }
  });
  it('changes nothing in the match it follows', () => {
    const a = createMatch(7), b = createMatch(7), w = new Watcher(b); for (let i = 0; i < 4000; i++) { play(a); w.see(play(b)); } expect(b).toEqual(a);
  });
  it('gives the same match back once written and read, even with a rule changed', () => {
    for (const t of [defaultTuning, { ...defaultTuning, shotSpeed: defaultTuning.shotSpeed * 1.2 }]) { const e = JSON.parse(JSON.stringify(watch(11, 4, 2, t))) as Entry; expect(!!e.tuning).toBe(t !== defaultTuning); expect(JSON.parse(JSON.stringify(rerun(e)))).toEqual(e); }
    expect(rerun({ ...watch(11, 4, 2), seed: 12 }).numbers).not.toEqual(watch(11, 4, 2).numbers);
  });
  it('sees each thing a healthy match never does, once', () => {
    const kinds = (f: { kind: string }[]) => f.map((q) => q.kind);
    expect(broken(700, () => {})).toEqual([]);
    expect(broken(50, (m) => { m.players[2].x = NaN; })).toMatchObject([{ kind: 'lost', who: expect.stringContaining('BOILERMEN'), step: 1 }]);
    expect(kinds(broken(50, (m) => { m.players[2].y = LIMITS.y + 1; }))).toEqual(['outside']);
    expect(kinds(broken(50, (m) => { m.ball.z = LIMITS.high + 1; }))).toEqual(['ballOutside']);
    expect(kinds(broken(50, (m) => { m.ball.x = NaN; }))).toEqual(['lost']);
    expect(kinds(broken(250, (m) => { m.ball.x = 4; }))).toEqual(['ballStill']);
    expect(kinds(broken(400, (m) => { m.ball.owner = 3; }))).toEqual(['held']);
    expect(kinds(broken(600, (m) => { m.ball.owner = -1; }))).toEqual(['loose']);
    expect(broken(700, () => {}, true)).toMatchObject([{ kind: 'stuck', step: LIMITS.stuck }]);
    expect(kinds(broken(700, (m) => { m.players[6].mode = 'down'; }))).toEqual(['down']);
    expect(kinds(broken(600, (m) => { m.phase = 'goal'; }))).toEqual(['stopped']);
    expect(kinds(broken(LIMITS.whole + 10, () => {}))).toEqual(['endless']);
    const w = new Watcher(createMatch(1)); for (let i = 0; i < 60; i++) w.error('x is undefined'); expect(w.faults).toMatchObject([{ kind: 'error', note: 'x is undefined' }]);
  });
  it('adds up by club and by pair, whichever stood first', () => {
    const e = (clubs: [string, string], score: [number, number], over = true) => ({ at: AT, build: 'a', seed: 1, clubs, score, over, steps: 1, half: 2, faults: [], numbers: { Hits: [10, 20] } }) as Entry;
    const { clubs, fixtures } = totals([e(['ANVIL', 'VESPERA'], [30, 10]), e(['VESPERA', 'ANVIL'], [20, 20]), e(['VESPERA', 'ANVIL'], [40, 0], false)]), c = Object.fromEntries(clubs);
    expect(c.ANVIL).toMatchObject({ played: 2, won: 1, drawn: 1, lost: 0, points: 25, against: 15, numbers: { Hits: 15 } }); expect(c.VESPERA).toMatchObject({ played: 2, won: 0, drawn: 1, lost: 1 });
    expect(fixtures).toEqual([{ clubs: ['ANVIL', 'VESPERA'], played: 2, won: [1, 0], drawn: 1, points: [25, 15] }]); expect(totals([])).toEqual({ clubs: [], fixtures: [] });
  });
});
