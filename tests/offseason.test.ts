import { describe, expect, it } from 'vitest';
import { SAD, KINDS, take, type Goal, type Risk } from '../src/core/goals';
import { SCAR } from '../src/core/scars';
import { crew } from '../src/core/purse';
import { boyOf, waiting } from '../src/core/relief';
import { CLUBS, DAYS, calendar, close, enter, isFinal, mine, next, over, start, type Season } from '../src/core/season';
import { overall } from '../src/core/overall';
import { sheet, type Sheet } from '../src/core/season';
import { isWoman } from '../src/core/women';
import { asking, evening, lit, marksOf, replaced, rivals, service, short, tolls } from '../src/game/offseason';

const score = (): Sheet => ({ ...sheet(), score: [40, 10] });
const after = (): Season => { const s = start(3, 0); take(s, 1); close(s, score(), score(), score()); return s; };
const goal = (kind: Goal['kind'], need: number, foe?: 1): Goal => ({ kind, need, risk: 1 as Risk, ...(foe === undefined ? {} : { foe }) });

describe('what stays after a match', () => {
  it('holds the scars of that evening, then the ends of careers and of stories, and nothing older', () => {
    const s = after(), [a, b, c, d] = crew(s, 0), day = s.day - 1; expect(marksOf(s)).toEqual([]);
    const mark = { year: 0, club: 0 as const, foe: 1 as const, by: 'X' }; s.scars = [{ ...mark, day, name: a.name!, place: 'knee' }, { ...mark, day: day - 1, name: b.name!, place: 'ribs' }, { ...mark, day, name: b.name!, place: 'ribs', ended: true }, { ...mark, club: 1, day, name: 'Y', place: 'ribs' }];
    s.tales = [{ plot: 'heir', year: 0, day: 0, name: c.name!, other: d.name!, said: 'yes', end: 'won', closed: day }, { plot: 'back', year: 0, day: 0, name: a.name!, said: 'yes' }];
    expect(marksOf(s).map((m) => [m.kind, m.name])).toEqual([['scar', a.name], ['ended', b.name], ['heir', d.name]]); expect(marksOf(s)[0].head).toBe('Bad knee. For good.');
  });
  it('gives what a scar takes and gives as it was and as it is', () => {
    const s = after(), a = crew(s, 0)[0], was = a.attr; s.scars = [{ year: 0, day: 0, club: 0, name: a.name!, foe: 1, by: 'X', place: 'knee' }];
    expect(tolls(s, s.scars[0])).toEqual([{ name: 'Speed', by: -SCAR.loss, was: was.SPD, now: was.SPD - SCAR.loss }, { name: 'Aggression', by: SCAR.gain, was: was.AGR, now: was.AGR + SCAR.gain }]);
  });
  it('speaks of a woman as a woman', () => { const s = after(), n = 'Lindqvist'; expect(isWoman(n)).toBe(true); expect(service(s, n)).toBe('She never set foot on the floor for you.'); s.scars = [{ year: 0, day: 0, club: 0, name: n, foe: 1, by: 'X', place: 'ribs', ended: true }]; expect(marksOf(s)[0].head).toBe('She will not play again.'); });
  it('knows a day from the final', () => { const s = after(); expect(evening(s)).toBe('Day 1 is over. This is not.'); s.day = DAYS + 1; expect(evening(s)).toBe('The final is over. This is not.'); });
});

describe('who takes the place of a man who leaves', () => {
  it('shows the two boys of the ledger, by their own numbers and not with what somebody left', () => {
    let s = after(); while (!over(s)) { if (mine(s)) enter(s, score(), true); close(s, ...(mine(s) && isFinal(s) ? [] : mine(s) ? [score(), score()] : [score()])); } s = next(s, 5); const r = waiting(s)!; expect(r).toBeDefined();
    expect(replaced(s, r)[0]).toContain(r.out.toUpperCase()); for (const p of rivals(s, r)) { expect([r.number, r.other]).toContain(p.number); expect(overall(p)).toBe(overall(boyOf(0, p.number)!)); expect(p.implant).toBeUndefined(); }
  });
});

describe('what the club plays for', () => {
  it('has a few words for every kind of goal', () => { for (const k of KINDS) for (const n of [1, 2]) { const [big, what] = short(goal(k, n, k === 'beat' ? 1 : undefined)); expect(what).toBeTruthy(); expect(big === '').toBe(k === 'beat'); expect(`${big} ${what}`).not.toContain('undefined'); } });
  it('says one win and two wins, and which club to beat twice', () => { expect(short(goal('wins', 1))).toEqual(['1', 'win']); expect(short(goal('home', 2))).toEqual(['2', 'wins at home']); expect(short(goal('beat', 2, 1))[1]).toBe(`Beat ${CLUBS[1].short} twice`); });
  it('lights the days that count', () => {
    const s = start(3, 0), all = calendar(s), on = (g: Goal) => lit(s, g); expect(on(goal('wins', 4))).toEqual([...all.map(() => true), false]); expect(on(goal('home', 3))).toEqual([...all.map((d) => d.home), false]);
    expect(on(goal('beat', 1, 1)).filter(Boolean)).toHaveLength(all.filter((d) => d.foe === 1).length); expect(on(goal('title', 1))).toEqual([...all.map(() => false), true]); expect(on(goal('crowd', 80)).every(Boolean)).toBe(true);
  });
  it('asks for the year that comes', () => { expect(asking(start(3, 0))[0]).toMatch(/IN 20\d\d\?$/); expect(SAD.after).toBe(3); });
});
