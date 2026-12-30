import { describe, expect, it } from 'vitest';
import { AID, aided, bout, champion, close, enter, epilogue, isFinal, mine, next, over, sheet, side, simulate, start, table, today, type Club, type Season, type Sheet } from '../src/core/season';
import { goalOf, met, prize, take } from '../src/core/goals';
import { awards } from '../src/core/awards';
import { crew, payroll } from '../src/core/purse';
import { answer, asking } from '../src/core/tales';
import { leavers, opening, remembered, summed } from '../src/game/ending';

const cache = new Map<string, Season>();
/** A match told, not played: the scores, the scorers and one man hurt, all from the seed. */
function told(s: Season, clubs: readonly Club[], seed: number): Sheet {
  const r = sheet(), roll = (k: number, n: number) => ((seed * 7919 + k * 104729) >>> 0) % 9973 % n, nine = clubs.map((c) => side(s, c).members.slice(0, 9)), it = (at: number, k: number) => { const p = nine[at][roll(k, 9)]; return { name: p.name!, number: p.number, role: p.role }; }, at = roll(1, 2) as 0 | 1;
  r.score = [10 + roll(2, 40), 11 + roll(3, 40)]; r.goals = [1, 2]; r.spent = nine.map((l) => Object.fromEntries(l.map((p) => [p.number, 40]))) as Sheet['spent']; r.scorers = [{ team: 0, number: it(0, 4).number, goals: 1 }, { team: 1, number: it(1, 5).number, goals: 2 }];
  if (roll(6, 3) === 0) r.hurt.push({ team: at, man: it(at, 7), by: it(1 - at, 8), starter: true, grave: false }); return r;
}
/** A whole season, final included. The first is simulated in the rules of the game, the others are told. */
const full = (seed: number, club: Club = 0): Season => { const k = `${seed}/${club}`; let s = cache.get(k); if (!s) { s = start(seed, club); take(s, 1); const play = (i: number) => (seed === 11 ? simulate(bout(s!, i)) : told(s!, today(s!)[i], seed * 100 + s!.day * 3 + i)); while (!over(s)) { const own = play(0); if (isFinal(s)) { if (mine(s)) { enter(s, own, false); close(s); } else close(s, own); } else { enter(s, own, false); close(s, play(1), play(2)); } } while (asking(s)) answer(s, 'no'); cache.set(k, s); } return structuredClone(s); };
const ALL = [[11, 0], [12, 1], [13, 2], [14, 3], [15, 4], [16, 5]] as [number, Club][];

describe('the page at the end of a season', () => {
  it.each(ALL)('opens the winter with the very credits the next season starts from, seed %i', (seed, club) => {
    const s = full(seed, club); expect(over(s)).toBe(true); expect(opening(s)).toBe(s.purse[club] + prize(s, club) + (aided(s).includes(club) ? AID.credits : 0));
    // Nobody of my club spends before the first day.
    expect(next(s, seed + 900).purse[club]).toBe(opening(s));
  });
  it('counts the goal that was reached, and the help of the league', () => {
    const l = ALL.map(([a, b]) => full(a, b)); expect(l.some((s) => prize(s, s.club ?? 0) > 0) || l.some((s) => aided(s).includes(s.club ?? 0))).toBe(true);
    const s = full(11), free = structuredClone(s); delete free.aims; expect(goalOf(free, 0)).toBeUndefined(); expect(opening(free)).toBe(opening(s) - (met(s, 0, goalOf(s, 0)!) ? prize(s, 0) : 0));
  });
  it.each(ALL)('remembers nobody twice, and says every title, seed %i', (seed, club) => {
    const s = full(seed, club), l = remembered(s), e = epilogue(s), whys = l.flatMap((q) => q.for.map(([w]) => w));
    expect(new Set(l.map((q) => `${q.name}/${q.club}`)).size).toBe(l.length); expect(l.length).toBeLessThanOrEqual(3);
    expect(whys.includes('Top scorer')).toBe(!!e.scorer); expect(whys.includes('Best player')).toBe(awards(s).some((m) => !m.trophy)); expect(whys.includes('Most on the crane')).toBe(!!e.broken);
  });
  it('puts two titles on one card', () => {
    const s = full(11), best = awards(s).find((m) => !m.trophy)!; const n = crew(s, best.club).find((p) => p.name === best.name)!.number;
    for (const r of s.results) { const at = r.clubs.indexOf(best.club); if (at >= 0) r.scorers = [...r.scorers.filter((q) => q.team !== at || q.number !== n), { team: at as 0 | 1, number: n, goals: 9 }]; }
    const top = epilogue(s).scorer!, l = remembered(s), card = l.find((q) => q.name === top.man.name)!; expect(top.man.name).toBe(best.name); expect(card.for.map(([w]) => w)).toEqual(['Top scorer', 'Best player']);
  });
  it.each(ALL)('names those the winter takes, and they are gone the next year, seed %i', (seed, club) => {
    const s = full(seed, club), gone = leavers(s).map((q) => q.man.name), after = crew(next(s, seed + 900), club).map((p) => p.name); for (const q of gone) expect(after).not.toContain(q); expect(crew(s, club).filter((p) => !gone.includes(p.name)).every((p) => after.includes(p.name))).toBe(true);
  });
  it('says our season in one breath', () => {
    for (const [seed, club] of ALL) { const s = full(seed, club), f = s.results[s.results.length - 1], line = summed(s); if (champion(s) === club) expect(line).toBe('The cup is ours.'); else if (f.clubs.includes(club)) expect(line).toBe('One match short.'); else expect(line).toContain(`finish ${['1st', '2nd', '3rd', '4th', '5th', '6th'][table(s).findIndex((r) => r.club === club)]}.`); }
  });
  it('knows what the men will ask for next year', () => { const s = full(11); expect(payroll(s, 0, 1)).toBeGreaterThan(payroll(s, 0)); });
});
