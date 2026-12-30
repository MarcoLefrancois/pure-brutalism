import { describe, expect, it } from 'vitest';
import type { Legend } from '../src/core/awards';
import { CLUBS, DAYS, close, enter, isFinal, mine, next, sheet, start, type Club, type Season } from '../src/core/season';
import { NICHES, WAYS, atStake, entry, losing, nearest, vacant } from '../src/game/records';

const legend = (o: Partial<Legend>): Legend => ({ name: 'Kasatkin', club: 1, role: 'Striker', year: 2079, matches: 40, goals: 0, blows: 0, medals: [], ...o });
const day = (s: Season) => { const won = { ...sheet(), score: [30, 10] as [number, number] }; if (mine(s)) { enter(s, won, true); close(s, ...(isFinal(s) ? [] : [won, won])); } else close(s, won); };

describe('the hall of fame on its page', () => {
  it('says what opened the door to him, the rarest first', () => {
    const sphere = { trophy: 0, year: 2076 } as const, other = { trophy: 1, year: 2077 } as const;
    expect(entry(legend({ goals: 25 }))).toBe('25 goals'); expect(entry(legend({ blows: 40 }))).toBe('40 on the crane'); expect(entry(legend({ goals: 25, medals: [sphere] }))).toBe('Chrome Sphere 2076');
    expect(entry(legend({ medals: [other, other] }))).toBe('2 trophies'); expect(entry(legend({ goals: 25, medals: [sphere], stood: true }))).toBe('Last-stand cup');
  });
  it('fills the wall with the ways in, those nobody has taken first', () => {
    expect(vacant([]).map((w) => w.key)).toEqual(WAYS.map((w) => w.key)); expect(vacant([legend({ goals: 25 })]).map((w) => w.key)).toEqual(['blows', 'sphere', 'others']);
    expect(vacant([legend({ goals: 25 }), legend({ goals: 21 })])).toHaveLength(NICHES - 2); expect(vacant(Array.from({ length: 7 }, () => legend({ goals: 25 })))).toEqual([]);
  });
});

describe('who comes closest to an empty niche', () => {
  it('is nobody before the first match', () => { expect(nearest(start(4))).toEqual({ goals: undefined, blows: undefined, others: undefined }); });
  it('counts this season and the ones before it, for my men only', () => {
    const s = start(4); day(s); const name = mine(s) ? CLUBS[s.club!].members[0].name! : ''; expect(name).toBeTruthy();
    s.past = { [name]: [40, 19, 3], Nobody: [90, 90, 90] }; const near = nearest(s); expect(near.goals).toMatchObject({ name, of: 20 }); expect(near.goals!.n).toBeGreaterThanOrEqual(19); expect(near.blows!.n).toBeGreaterThanOrEqual(3);
    s.medals = [{ year: 0, trophy: 2, name, club: s.club! }, { year: 0, trophy: 1, name: 'Nobody', club: s.club! }]; expect(nearest(s).others).toEqual({ name, n: 1, of: 2 });
  });
});

describe('leaving a club', () => {
  it('asks only when there is a career to lose', () => { const s = start(4); expect(atStake(s)).toBe(false); day(s); expect(atStake(s)).toBe(true); });
  it('says what goes with it, in the season, before the final and after it', () => {
    const s = start(4, 2 as Club); day(s); day(s); expect(losing(s)).toMatch(/^IRONPORT, 2075, day 3: \d won, \d lost(, \d drawn)?, [\d,]+ credits\.$/);
    while (s.day < DAYS) day(s); expect(losing(s)).toContain('before the final'); day(s); expect(losing(s)).toMatch(/^IRONPORT: your men, their implants and [\d,]+ credits\.$/); expect(atStake(next(s, 9))).toBe(true);
  });
});
