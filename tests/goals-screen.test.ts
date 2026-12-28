import page from '../src/game/season.ts?raw';
import { describe, expect, it } from 'vitest';
import { ALL, close, enter, isFinal, mine, over, sheet, start, type Season, type Sheet } from '../src/core/season';
import { KINDS, PRIZE, RESULTS, STYLES, asked, take, type Goal, type Risk } from '../src/core/goals';
import { judged, prizeOf, sofar, wish } from '../src/game/roster';

const score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], ...o });
const day = (s: Season, lost = false): Season => { if (mine(s)) { enter(s, score(lost ? { score: [0, 10] } : {}), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); return s; };
const year = (s: Season, lost = false): Season => { while (!over(s)) day(s, lost); return s; };
const set = (s: Season, g: Goal): Season => { s.aims!.offers[g.risk] = g; take(s, g.risk); return s; };
/** Every goal the game may ask for, once. */
const every: Goal[] = [...RESULTS, ...STYLES.flatMap((l) => l.map((q) => q))].flatMap((_, i, all) => (i < RESULTS.length ? RESULTS[i].map(([kind, need], risk) => ({ kind, need, risk: risk as Risk })) : (all[i] as readonly (readonly [Goal['kind'], number])[]).map(([kind, need]) => ({ kind, need, risk: 1 as Risk, ...(kind === 'beat' && { foe: 3 as const }) }))));

describe('the words of a goal', () => {
  it('say each of the twelve kinds, and fit on a phone', () => {
    expect(new Set(every.map((g) => g.kind)).size).toBe(KINDS.length); expect(new Set(every.map(wish)).size).toBe(new Set(every.map((g) => `${g.kind}${g.need}`)).size);
    for (const g of every) { expect(wish(g)).not.toMatch(/undefined|NaN/); expect(wish(g).length).toBeLessThan(48); }
    expect(wish({ kind: 'wins', need: 1, risk: 0 })).toBe('Win 1 match'); expect(wish({ kind: 'place', need: 4, risk: 2 })).toBe('Finish 4th or better'); expect(wish({ kind: 'beat', need: 2, risk: 2, foe: 3 })).toMatch(/ twice$/); expect(PRIZE.map((_, risk) => prizeOf({ kind: 'title', need: 1, risk: risk as Risk }))).toEqual(['400 credits', '600 credits', '1,500 credits']);
  });
  it('say how far my club is, then reached or missed', () => {
    const s = start(5); for (const g of every) expect(sofar(s, 0, g)).not.toMatch(/undefined|NaN|Reached|Missed/); const wins: Goal = { kind: 'wins', need: 5, risk: 1 }; expect(sofar(s, 0, { kind: 'place', need: 4, risk: 2 })).toBe('Not started');
    for (let i = 0; i < 3; i++) day(s); expect(sofar(s, 0, wins)).toBe('3 of 5 wins'); expect(sofar(s, 0, { kind: 'place', need: 4, risk: 2 })).toMatch(/^\d(st|nd|rd|th) now$/); expect(sofar(s, 0, { kind: 'row', need: 3, risk: 1 })).toBe('Reached'); year(s, true); expect(sofar(s, 0, wins)).toBe('Missed');
  });
});

describe('the report of the winter', () => {
  const g: Goal = { kind: 'wins', need: 5, risk: 1 };
  it('says what mine paid, and who else reached a goal', () => { const l = judged(year(set(start(5), g)), 0); expect(l[0]).toBe('Win 5 matches: reached. The club gives you 600 credits.'); expect(l[l.length - 1]).toMatch(/reached (theirs|its own)\.$|^None of/); expect(l).toHaveLength(2); });
  it('says what a miss costs, and warns before the crowd stays home', () => {
    const told = (missed: number) => { const s = set(start(5), g); s.aims!.missed = ALL.map(() => missed); return judged(year(s, true), 0); };
    expect(told(0)[0]).toBe('Win 5 matches: missed. You lose no credits.'); expect(told(0)).toHaveLength(2); expect(told(1)[1]).toContain('One more'); expect(told(2)[1]).toContain('Crowd Hype starts at 35');
  });
  it('says nothing of a season without goals', () => { const s = start(5); delete s.aims; expect(judged(year(s), 0)).toEqual([]); });
});

describe('before the first match', () => {
  it('the table, where PLAY, WATCH and SIMULATE are, gives way to the choice', () => {
    expect(page).toMatch(/this\.view === 'table' && !waiting\(this\.s\) && !unclaimed\(this\.s\) && asked\(this\.s\)\) \{ this\.view = 'goal'/);
    const s = start(5); expect(asked(s)).toBe(true); take(s, 2); expect(asked(s)).toBe(false); expect(take(s, 0)).toBe(false);
  });
});
