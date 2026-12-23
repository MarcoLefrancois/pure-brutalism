import { describe, expect, it } from 'vitest';
import { CARRIED, HYPE, airOf, heatOf, homeOf, hypeOf, moodIn } from '../src/core/air';
import { LINK, costOf } from '../src/core/links';
import { createMatch, roomOf } from '../src/core/match';
import { GATE, bill, paid } from '../src/core/purse';
import { ALL, CLUBS, DAYS, RETURN, bout, close, enter, feud, fixtures, foeOf, isFinal, mine, revive, sheet, simulate, start, table, today, type Club, type Season, type Sheet } from '../src/core/season';
import { START, TONES, afterFirst, spoken } from '../src/core/story';

const who = (c: Club, n: number) => { const p = CLUBS[c].members.find((q) => q.number === n)!; return { name: p.name!, number: n, role: p.role }; };
const blow = (s: Season, team: 0 | 1, n = 5) => { const foe = foeOf(s); return { team, man: who(team ? foe : 0, n), by: who(team ? 0 : foe, 3), starter: true, grave: false }; };
const score = (a: number, b: number, o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [a, b], ...o });
const day = (s: Season, first: Sheet, other = score(0, 0)) => { if (!mine(s)) return close(s, first); const last = isFinal(s); enter(s, first, true); close(s, ...(last ? [] : [other, score(0, 0)])); };

describe('Crowd Hype', () => {
  it('opens at 50 everywhere, goes up with a show and down with a defeat', () => {
    const s = start(1); expect(ALL.map((c) => hypeOf(s, c))).toEqual(ALL.map(() => START.hype));
    day(s, score(30, 10, { goals: [3, 1], moves: [2, 0] }), score(0, 0)); expect(hypeOf(s, 0)).toBe(50 + HYPE.win + 3 * HYPE.goal + 2 * HYPE.move); expect(hypeOf(s, 1)).toBe(50 + HYPE.loss + HYPE.goal); expect(hypeOf(s, 0, 0)).toBe(50);
  });
  it('counts only so many goals and Link-Ups, fades, and stays between 0 and 100', () => {
    const s = start(1); day(s, score(99, 0, { goals: [30, 0], moves: [30, 0] })); const top = 50 + HYPE.win + HYPE.goals * HYPE.goal + HYPE.moves * HYPE.move; expect(hypeOf(s, 0)).toBe(top);
    day(s, score(0, 0)); expect(hypeOf(s, 0)).toBe(Math.round(50 + (top - 50) * HYPE.keep)); const q = start(1); while (!isFinal(q)) day(q, score(99, 0, { goals: [9, 0], moves: [9, 0] })); expect(hypeOf(q, 0)).toBeLessThanOrEqual(100); expect(Math.min(...ALL.map((c) => hypeOf(q, c)))).toBeGreaterThanOrEqual(0);
  });
  it('reads a season from before it was counted', () => { const s = start(2); day(s, score(10, 0, { goals: [1, 0] })); for (const r of s.results) delete r.moves; const b = revive(JSON.stringify(s))!; expect(b).toBeDefined(); expect(hypeOf(b, 0)).toBe(50 + HYPE.win + HYPE.goal); s.results[0].moves = [-1, 0]; expect(revive(JSON.stringify(s))).toBeUndefined(); });
});

describe('Heat', () => {
  it('lies between two clubs, whichever is named first, and only they feel it', () => {
    const s = start(1), foe = foeOf(s); day(s, score(10, 0, { hurt: [blow(s, 0), blow(s, 1)] })); expect(heatOf(s, 0, foe)).toBe(START.heat + 30); expect(heatOf(s, foe, 0)).toBe(heatOf(s, 0, foe)); for (const c of ALL) if (c && c !== foe) expect(heatOf(s, 0, c)).toBe(START.heat);
  });
  it('comes from the last meeting, and takes my words with it', () => {
    const s = start(1), foe = foeOf(s); day(s, score(10, 0, { hurt: [blow(s, 0), blow(s, 1), blow(s, 1, 4)] })); while (foeOf(s) !== foe) day(s, score(0, 0)); const before = heatOf(s, 0, foe); expect(before).toBe(START.heat + 40);
    expect(airOf(s, [0, foe], s.day, 'Aggressive').heat).toBe(before + TONES.Aggressive.now[1]); s.tone = 'Respectful'; const f = feud(s)!; expect(afterFirst(f).heat).toBe(before); expect(spoken(f).heat).toBe(airOf(s, [0, foe], s.day, s.tone).heat);
  });
});

describe('the air of a match', () => {
  const loud = (c: Club): Season => { const s = start(3); while (homeOf(s, s.day, 0) !== c || hypeOf(s, c) < 75) { const [a, ...rest] = today(s); const l = (f: [Club, Club]) => (f.includes(c) ? score(f[0] === c || (f.includes(0) && !c) ? 40 : 0, 20, { goals: [5, 5], moves: [4, 4] }) : score(0, 0)); const my: [Club, Club] = a[0] ? [0, a[0]] : a; enter(s, my[0] === c ? score(40, 0, { goals: [5, 0], moves: [4, 0] }) : my[1] === c ? score(0, 40, { goals: [0, 5], moves: [0, 4] }) : score(0, 0), true); close(s, ...rest.map(l)); if (s.day >= DAYS) throw new Error('never loud'); } return s; };
  it('belongs to whoever opens the doors: the calendar, then the leader for the final', () => { const s = start(1); for (let d = 0; d < DAYS; d++) for (const [h, a] of fixtures(d)) { expect(homeOf(s, d, h)).toBe(h); expect(homeOf(s, d, a)).toBe(h); } while (!isFinal(s)) day(s, score(0, 9), score(0, 3)); expect(homeOf(s, DAYS, today(s)[0][1])).toBe(table(s)[0].club); });
  it('changes nothing on an ordinary evening', () => { const s = start(1); expect(moodIn(s, [0, foeOf(s)])).toBeUndefined(); expect(bout(s, 0).mood).toBeUndefined(); });
  it('carries the home nine, mine or theirs, and nobody else', () => {
    for (const c of ALL) { const s = loud(c), b = bout(s, 0), team = c ? 1 : 0; expect(b.mood).toMatchObject({ ...CARRIED, team }); const m = createMatch(1, b.squads); m.mood = b.mood; const plain = createMatch(1, b.squads), other = (1 - team) as 0 | 1;
      expect(costOf(m, team)).toBeCloseTo(LINK.cost * CARRIED.link); expect(costOf(m, other)).toBe(LINK.cost); expect(roomOf(m, team)).toBeCloseTo(roomOf(plain, team) * CARRIED.room); expect(roomOf(m, other)).toBe(roomOf(plain, other)); }
  });
  it('is heard at the gate, by both clubs alike', () => {
    const l = score(0, 0), at = (hype: number, heat: number) => bill(l, 0, { hype, heat }); expect(paid(at(50, 40))).toBe(GATE.door); expect(paid(at(80, 40))).toBe(GATE.door + 30 * GATE.seat); expect(paid(at(0, 40))).toBeGreaterThan(0); expect(at(50, 76)).toContainEqual(['rivalry', 1, GATE.rivalry]); expect(at(50, 75).some((q) => q[0] === 'rivalry')).toBe(false); expect(bill(l, 1, { hype: 80, heat: 90 })).toEqual(at(80, 90));
    const s = loud(0), was = [...s.purse], d = s.day, foe = foeOf(s), air = airOf(s, [0, foe]); day(s, score(0, 0)); expect(s.purse[0] - was[0]).toBe(paid(bill(s.results.find((r) => r.day === d)!, 0, air)));
  });
  it('never weighs on a rival match with my words', () => { const s = start(5); while (s.day < RETURN) day(s, score(0, 0)); s.tone = 'Aggressive'; const [, b] = today(s); expect(airOf(s, b, s.day, s.tone)).toEqual(airOf(s, b)); });
  it('comes back the same from the shelf', { timeout: 60_000 }, () => { const s = loud(0); expect(simulate(bout(revive(JSON.stringify(s))!, 0))).toEqual(simulate(bout(s, 0))); });
});
