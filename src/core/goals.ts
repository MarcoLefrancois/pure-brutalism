import { ALL, DAYS, champion, isFinal, ours, over, rivals, table, type Club, type Season } from './season';
import { crew, everybody } from './purse';
import { ageOf } from './years';
import { awards } from './awards';
import { homeOf, hypeOf } from './air';
import { roll } from './story';

/** What a club asks of its season: three goals before the first match, one of them chosen, the same rule for the six. Read from the results, like the table. Rules only: no screen, no sound, no clock. */

/** What a season is judged on. The first four are the table and the cup, the others are a way of playing. */
export const KINDS = ['wins', 'place', 'final', 'title', 'row', 'home', 'beat', 'margin', 'crane', 'young', 'trophy', 'crowd'] as const;
export type Kind = (typeof KINDS)[number];
/** Careful, fair or bold. */
export type Risk = 0 | 1 | 2;
/** `need`: how many, how much, or the place to finish in. `foe`: the club to beat, for that kind alone. */
export interface Goal { kind: Kind; need: number; risk: Risk; foe?: Club }
/** Kept in the season: what was offered to me, what I took, what the five others are after, in the order of `rivals`, and how many seasons in a row each club has missed. */
export interface Aims { offers: Goal[]; mine?: Risk; others: Goal[]; missed: number[] }

/** Paid in the winter, by risk. */
export const PRIZE = [400, 600, 1500] as const;
/** So many missed in a row, and the crowd starts the season there instead of at the opening hype. One goal reached clears it. */
export const SAD = { after: 3, hype: 35 } as const;
/** 24 or less: still a boy to his club. */
export const YOUNG = 24;

/** How hard it is depends on the matches won the season before: two or fewer, three, four or more. What the men are worth on paper says much less about the season to come. */
export type Level = 0 | 1 | 2;
export const levelOf = (won: number): Level => (won <= 2 ? 0 : won === 3 ? 1 : 2);
type Ask = readonly [kind: Kind, need: number];
/** By level, then by risk. */
export const RESULTS: readonly (readonly Ask[])[] = [
  [['wins', 2], ['wins', 3], ['place', 4]],
  [['wins', 3], ['wins', 4], ['final', 1]],
  [['wins', 4], ['wins', 5], ['title', 1]],
];
/** The other kinds, by level, then by risk. Every figure was measured over simulated seasons. */
export const STYLES: readonly (readonly (readonly Ask[])[])[] = [
  [[['crane', 12], ['home', 1]], [['row', 2], ['home', 2], ['margin', 20], ['beat', 1]], [['row', 3], ['beat', 2], ['margin', 30], ['young', 4]]],
  [[['crane', 11], ['row', 2]], [['home', 3], ['row', 3], ['margin', 30], ['trophy', 1]], [['beat', 2], ['margin', 40], ['young', 5], ['crane', 16]]],
  [[['row', 2], ['margin', 20], ['beat', 1]], [['row', 3], ['home', 3], ['margin', 30], ['crane', 12], ['trophy', 1], ['crowd', 80]], [['beat', 2], ['margin', 40], ['young', 5], ['crane', 16], ['row', 4]]],
];
const boys = (s: Season, c: Club): boolean => crew(s, c).some((p) => p.role !== 'Goalkeeper' && (ageOf(s, p.name) ?? 99) <= YOUNG);
/** Three goals, one of each risk and three different kinds. One or two of them are about results. The one taken the year before does not come back as it was. */
export function offersFor(s: Season, c: Club, level: Level, last?: Goal): Goal[] {
  const next = roll(((s.root ?? s.seed) ^ 0x60a1) + (s.year ?? 0) * 6151 + c * 389), any = (n: number) => Math.floor(next() * n), green = boys(s, c);
  for (;;) {
    const table = any(3), twice = any(2) ? (table + 1 + any(2)) % 3 : table;
    const l = ([0, 1, 2] as const).map((risk): Goal => {
      const [kind, need] = risk === table || risk === twice ? RESULTS[level][risk] : ((q) => q[any(q.length)])(STYLES[level][risk].filter(([k]) => green || k !== 'young'));
      return { kind, need, risk, ...(kind === 'beat' && { foe: ALL.filter((o) => o !== c)[any(ALL.length - 1)] }) };
    });
    if (new Set(l.map((g) => g.kind)).size === l.length && !l.some((g) => g.kind === last?.kind && g.need === last.need)) return l;
  }
}
/** The goals of a new season, for the six clubs. The five others take one of their three by the luck of the career. `was`: the season before, when there was one. */
export function aims(s: Season, levels: Level[], was?: Season): Aims {
  const offers = (c: Club) => offersFor(s, c, levels[c], was && goalOf(was, c));
  return { offers: offers(ours(s)), others: rivals(s).map((c) => offers(c)[Math.floor(roll((s.root ?? s.seed) * 31 + (s.year ?? 0) * 7907 + c * 211)() * 3)]), missed: ALL.map((c) => (was ? missedAfter(was, c) : 0)) };
}
/** A season written before there were goals, still before its first match: nobody knows any more what was won the year before. */
export function begin(s: Season): void { if (!s.aims && !s.day && !s.mine) s.aims = aims(s, ALL.map(() => (s.year ? 1 : 2))); }
/** Must I choose before anything is played? */
export const asked = (s: Season): boolean => !!s.aims && s.aims.mine === undefined && !s.day && !s.mine;
/** For the whole season: a second word changes nothing. */
export function take(s: Season, risk: Risk): boolean { if (!asked(s)) return false; s.aims!.mine = risk; return true; }
/** What a club is after this season. Nothing in a season begun without goals. */
export const goalOf = (s: Season, c: Club): Goal | undefined => (!s.aims ? undefined : c === ours(s) ? (s.aims.mine === undefined ? undefined : s.aims.offers[s.aims.mine]) : s.aims.others[rivals(s).indexOf(c)]);

/** Where a club is with a goal: how many so far, or its place. The final counts for nothing but the final, the cup, the trophies and the crowd. */
export function reached(s: Season, c: Club, g: Goal): number {
  const l = s.results.filter((r) => r.day < DAYS && r.clubs.includes(c)).map((r) => { const at = r.clubs[0] === c ? 0 : 1; return { r, at, won: r.score[at] - r.score[1 - at] }; });
  switch (g.kind) {
    case 'wins': return l.filter((q) => q.won > 0).length;
    case 'place': return table(s).findIndex((r) => r.club === c) + 1;
    case 'final': return (isFinal(s) || over(s)) && table(s).slice(0, 2).some((r) => r.club === c) ? 1 : 0;
    case 'title': return over(s) && champion(s) === c ? 1 : 0;
    case 'row': return l.reduce(([best, now], q) => { const n = q.won > 0 ? now + 1 : 0; return [Math.max(best, n), n]; }, [0, 0])[0];
    case 'home': return l.filter((q) => q.won > 0 && homeOf(s, q.r.day, c) === c).length; // My club stands first in its own results, away too.
    case 'beat': return l.filter((q) => q.won > 0 && q.r.clubs.includes(g.foe!)).length;
    case 'margin': return Math.max(0, ...l.map((q) => q.won));
    case 'crane': return l.reduce((n, q) => n + q.r.hurt.filter((h) => h.team !== q.at).length, 0);
    case 'young': {
      const men = new Map(everybody(s, c, ours(s)).map((p) => [p.number, p.name])), by = new Map<string, number>();
      for (const { r, at } of l) for (const q of r.scorers) { const name = q.team === at ? men.get(q.number) : undefined; if (name && (ageOf(s, name) ?? 99) <= YOUNG) by.set(name, (by.get(name) ?? 0) + q.goals); }
      return Math.max(0, ...by.values());
    }
    case 'trophy': return awards(s).filter((m) => m.club === c).length;
    case 'crowd': return hypeOf(s, c);
  }
}
/** A place and a crowd are only what they are once everything is played. What has been won stays won. */
export const met = (s: Season, c: Club, g: Goal): boolean => { const n = reached(s, c, g); return g.kind === 'place' ? over(s) && n <= g.need : g.kind === 'crowd' ? over(s) && n >= g.need : n >= g.need; };
/** What a club is given for this season, once it is over. */
export const prize = (s: Season, c: Club): number => { const g = over(s) ? goalOf(s, c) : undefined; return g && met(s, c, g) ? PRIZE[g.risk] : 0; };
/** Seasons missed in a row once this one is over. A season without a goal says nothing. */
export const missedAfter = (s: Season, c: Club): number => { const g = goalOf(s, c), n = s.aims?.missed[c] ?? 0; return !g ? n : met(s, c, g) ? 0 : n + 1; };
export const sad = (s: Pick<Season, 'aims'>, c: Club): boolean => (s.aims?.missed[c] ?? 0) >= SAD.after;

/** One goal on file. */
export const fairGoal = (g: Goal): boolean => !!g && KINDS.includes(g.kind) && [0, 1, 2].includes(g.risk) && Number.isInteger(g.need) && g.need > 0 && g.need <= 100 && (g.kind === 'beat' ? ALL.includes(g.foe!) : g.foe === undefined);
/** The goals of a season on file. */
export function aimed(s: Season): boolean {
  const a = s.aims; if (a === undefined) return true;
  return !!a && Array.isArray(a.offers) && a.offers.length === 3 && a.offers.every((g, i) => fairGoal(g) && g.risk === i && g.foe !== ours(s)) && (a.mine === undefined || [0, 1, 2].includes(a.mine))
    && Array.isArray(a.others) && a.others.length === ALL.length - 1 && a.others.every((g, i) => fairGoal(g) && g.foe !== rivals(s)[i]) && Array.isArray(a.missed) && a.missed.length === ALL.length && a.missed.every((n) => Number.isInteger(n) && n >= 0);
}
