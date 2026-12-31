import { describe, expect, it } from 'vitest';
import { close, enter, isFinal, mine, next, over, bout, sheet, side, start, today, type Club, type Season, type Sheet } from '../src/core/season';
import { TROPHIES, VOTE, awards, legends, runners } from '../src/core/awards';
import { SAD, take } from '../src/core/goals';
import { crew } from '../src/core/purse';
import { boyOf, choose, leaving, waiting } from '../src/core/relief';
import { answer, asking } from '../src/core/tales';
import { stageOf, ageOf } from '../src/core/years';
import { HUNG, PARTS, crowning, did, life } from '../src/game/gala';
import { spoken, type Carried } from '../src/game/result';
import { aged, ledger, others, patience, told, wintered } from '../src/game/winter';

/** A whole season told from the seed, not played. */
function tell(s: Season, clubs: readonly Club[], seed: number): Sheet {
  const r = sheet(), roll = (k: number, n: number) => ((seed * 7919 + k * 104729) >>> 0) % 9973 % n, nine = clubs.map((c) => side(s, c).members.slice(0, 9)), it = (at: number, k: number) => { const p = nine[at][roll(k, 9)]; return { name: p.name!, number: p.number, role: p.role }; }, at = roll(1, 2) as 0 | 1;
  r.score = [10 + roll(2, 40), 11 + roll(3, 40)]; r.goals = [1, 2]; r.spent = nine.map((l) => Object.fromEntries(l.map((p) => [p.number, 40]))) as Sheet['spent']; r.scorers = [{ team: 0, number: it(0, 4).number, goals: 1 }, { team: 1, number: it(1, 5).number, goals: 2 }];
  if (roll(6, 3) === 0) r.hurt.push({ team: at, man: it(at, 7), by: it(1 - at, 8), starter: true, grave: false }); return r;
}
const kept = new Map<string, Season>();
const full = (seed: number, club: Club): Season => { const k = `${seed}/${club}`; let s = kept.get(k); if (!s) { s = start(seed, club); take(s, 1); const play = (i: number) => tell(s!, today(s!)[i], seed * 100 + s!.day * 3 + i); while (!over(s)) { const own = play(0); if (isFinal(s)) { if (mine(s)) { bout(s, 0); enter(s, own, false); close(s); } else close(s, own); } else { enter(s, own, false); close(s, play(1), play(2)); } } while (asking(s)) answer(s, 'no'); kept.set(k, s); } return structuredClone(s); };
/** The same club a winter later, its recruits chosen. */
const after = (was: Season): Season => { const s = next(was, was.seed + 900); for (let i = 0; i < 12 && waiting(s); i++) { const r = waiting(s)!; choose(s, r, r.number); } return s; };
const ALL = [[12, 1], [13, 2], [14, 3], [15, 4], [16, 5], [21, 0]] as [number, Club][];

describe('the evening of the trophies', () => {
  it.each(ALL)('shows a vote of a hundred, part by part, seed %i', (seed, club) => {
    const s = full(seed, club), [first] = runners(s); expect(Object.keys(PARTS).sort()).toEqual(Object.keys(VOTE).sort()); expect(Object.values(VOTE).reduce((a, b) => a + b)).toBe(100);
    for (const k of Object.keys(PARTS) as (keyof typeof VOTE)[]) { expect(first.vote[k]).toBeGreaterThanOrEqual(0); expect(first.vote[k]).toBeLessThanOrEqual(VOTE[k] + 1e-9); } expect(crowning(s)).toMatch(/^The best (man|woman) of 2075\.$/); for (const q of runners(s)) expect(did(s, q)).toBeTruthy();
    expect(awards(s).filter((m) => m.trophy).every((m) => TROPHIES[m.trophy])).toBe(true);
  });
  it('tells a whole life in a line', () => {
    const s = full(21, 0), man = crew(s, 0).find((p) => leaving(s, p))!; s.past = { ...s.past, [man.name!]: [60, 12, 41] }; const g = legends(s).find((q) => q.name === man.name)!; expect(life(g)).toContain('12 goals'); expect(life(g)).toContain('to the crane'); expect(life({ ...g, goals: 0, blows: 0, medals: [], stood: true })).toBe(`${g.matches} matches, one last cup`); expect(HUNG).toBeGreaterThan(0);
  });
});

describe('the winter', () => {
  it.each(ALL)('shows twelve men, the youngest first, and says who is new, seed %i', (seed, club) => {
    const was = full(seed, club), s = after(was), l = aged(was, s), before = crew(was, club).map((p) => p.name); expect(l).toHaveLength(12); expect(l.map((q) => q.age)).toEqual(l.map((q) => q.age).sort((a, b) => a - b));
    for (const q of l) { expect(q.fresh).toBe(!before.includes(q.man.name)); expect(q.stage).toBe(stageOf(ageOf(s, q.man.name!)! - 1)); if (q.fresh) { expect(q.moved).toEqual([]); expect(s.relief!.some((r) => r.club === club && boyOf(club, r.number)?.name === q.man.name)).toBe(true); } if (q.stage === 'slowing') for (const [, a, b] of q.moved) expect(b).toBeLessThan(a); }
  });
  it.each(ALL)('adds up to the credits of the first day, seed %i', (seed, club) => {
    const was = full(seed, club), s = after(was), sum = (l: { sum: number }[]) => l.reduce((n, q) => n + q.sum, 0); expect(sum(ledger(was, s))).toBe(s.purse[club]); expect(ledger(was, s).some((q) => q.what === 'Since then')).toBe(false);
    s.purse[club] -= 300; const l = ledger(was, s); expect(l[l.length - 1]).toEqual({ what: 'Since then', sum: -300 }); expect(sum(l)).toBe(s.purse[club]);
  });
  it('has no line for a goal nobody took', () => { const was = full(12, 1), s = after(was); delete was.aims; expect(ledger(was, s).some((q) => q.what.startsWith('Goal'))).toBe(false); expect(patience(was)).toBe(''); });
  it('warns before the crowd has had enough, then says what it costs', () => {
    const was = ALL.map(([a, b]) => full(a, b)).find((s) => ledger(s, after(s)).some((q) => q.is === 'missed'))!; expect(was).toBeDefined(); const me = was.club!; const at = (n: number) => { was.aims!.missed[me] = n - 1; return patience(was); };
    expect(at(1)).toBe(''); expect(at(SAD.after - 1)).toContain('One more'); expect(at(SAD.after)).toBe(`${SAD.after} missed in a row. Crowd Hype starts at ${SAD.hype}.`);
  });
  it.each(ALL)('names those the five others have lost, seed %i', (seed, club) => {
    const was = full(seed, club), l = others(was, after(was)); expect(l.map((q) => q.club)).not.toContain(club); expect(l).toHaveLength(5); for (const q of l) expect([...q.gone].sort()).toEqual(crew(was, q.club).filter((p) => leaving(was, p)).map((p) => p.name).sort());
  });
  it('tells together the stats that moved as much', () => { expect(told([['SPD', 60, 59], ['POW', 70, 69], ['INT', 50, 52]])).toEqual([{ text: 'SPD POW −1', up: false }, { text: 'INT +2', up: true }]); expect(told([])).toEqual([]); expect(wintered({ year: 1 } as Season)).toBe('WINTER 2076'); });
});

describe('the men carried off', () => {
  const man: Carried = { name: 'Prat', by: 'Brekke', side: 'them', club: 5, miss: 1 };
  it('are told in a sentence, whatever the page can show', () => {
    expect(spoken(man)).toBe('Prat, theirs. Misses 1 match. Carried off by our Brekke.'); expect(spoken({ ...man, side: 'us' })).toBe('Prat, ours. Misses 1 match, or plays hurt. Carried off by Brekke.');
    expect(spoken({ ...man, side: 'us', miss: 2, bad: 'knee' })).toBe('Prat, ours. Misses 2 matches. A bad knee for good. Carried off by Brekke.'); expect(spoken({ ...man, over: true })).toContain('Career over.'); expect(spoken({ ...man, side: 'other' })).toBe('Prat, TARRAGONA. Misses 1 match. Carried off by Brekke.');
  });
});
