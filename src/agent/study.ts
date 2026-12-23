import type { Match } from '../core/match';
import type { Orders, Plan } from '../core/orders';
import { captain } from './scripts';
import type { Answer, MatchFile } from './turns';

/** One match of one arm, seen from the side under test. `lost`: its men put out. `empty`: share of the lists its outfield men were left without. */
export interface Result { seed: number; own: number; foe: number; lost: number; turns: number; /** Turns in which a change was asked for. */ changes: number; cost: number; empty: number; failed: number }
export const margin = (r: Result) => r.own - r.foe;

/** Seeds nobody has looked at: the trial and the scripts were set on the low ones. */
export const FROM = 1001;
/** The ends change from one seed to the next, the same way in every arm. */
export const end = (seed: number) => (seed % 2) as 0 | 1;

export function result(f: MatchFile, team: 0 | 1): Result {
  const mine = f.turns.filter((t) => t.team === team), told = mine.filter((t) => t.orders); let lists = 0, empty = 0;
  for (const t of told) for (let n = 2; n <= 9; n++) { const p = t.orders!.men[n]; for (const k of ['ball', 'ours', 'theirs'] as const) { lists++; if (!p?.[k]?.length) empty++; } }
  return { seed: f.seed, own: f.end.score[team], foe: f.end.score[team ? 0 : 1], lost: f.numbers['Men put out']?.[team ? 0 : 1] ?? 0, turns: mine.length, changes: told.filter((t) => t.orders!.changes?.length).length, cost: mine.reduce((s, t) => s + (t.cost ?? 0), 0), empty: lists ? empty / lists : 0, failed: mine.filter((t) => t.failed).length };
}

const RUSH: Plan = { ball: [{ do: 'shoot', within: 14 }, { do: 'go', x: 27, y: 3, sprint: true }], ours: [{ do: 'go', x: 15, y: 0 }], theirs: [{ do: 'tackle', who: 'carrier' }, { do: 'ball' }] };
/** What the free coach does differently in each arm: the same player, one habit removed. */
export const HABITS = {
  /** As in the trial. */
  full: { every: 180, orders: (o: Orders) => o },
  /** Every second man is not told what to do with the ball: GPT left 44 % of them so in the trial. */
  gaps: { every: 180, orders: (o: Orders): Orders => ({ ...o, men: Object.fromEntries(Object.entries(o.men).map(([n, p]) => [n, Number(n) % 2 || n === '1' ? p : { ours: p.ours, theirs: p.theirs }])) }) },
  /** Never takes a tired man off. */
  bench: { every: 180, orders: (o: Orders): Orders => ({ men: o.men }) },
  /** Speaks every 8 seconds instead of 3: well under half the calls. */
  rare: { every: 480, orders: (o: Orders) => o },
  /** One line for everybody, never changed, blind to the match: all run at the carrier, whoever gets the ball runs and shoots. */
  rush: { every: 480, orders: (): Orders => ({ men: Object.fromEntries([2, 3, 4, 5, 6, 7, 8, 9].map((n) => [n, RUSH])) }) },
} as const;
export type Habit = keyof typeof HABITS;
export const coach = (h: Habit) => (m: Match, team: 0 | 1): Answer => { const c = captain(m, team); return { ...c, orders: HABITS[h].orders(c.orders) }; };

const mean = (l: number[]) => l.reduce((s, v) => s + v, 0) / (l.length || 1);
const spread = (l: number[]) => { const m = mean(l); return Math.sqrt(l.reduce((s, v) => s + (v - m) ** 2, 0) / Math.max(1, l.length - 1)); };
/** A small generator of its own: the interval must come out the same each time. */
function* dice(seed = 7): Generator<number, never> { let a = seed; for (;;) { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; yield ((t ^ (t >>> 14)) >>> 0) / 4294967296; } }
/** 95 % interval of a mean, by drawing the list again 4000 times. */
export function interval(l: number[], draws = 4000): [number, number] {
  const d = dice(), all = Array.from({ length: draws }, () => { let s = 0; for (let i = 0; i < l.length; i++) s += l[Math.floor(d.next().value * l.length)]; return s / l.length; }).sort((a, b) => a - b);
  return [all[Math.floor(draws * 0.025)], all[Math.ceil(draws * 0.975) - 1]];
}

/** Fewer pairs than this say nothing, whatever the interval. */
export const FEWEST = 10;
export type Verdict = 'supported' | 'contradicted' | 'undecided';
export interface Compared { pairs: number; a: number; b: number; gain: number; low: number; high: number; /** Share of the seeds where one match alone would have pointed the wrong way, or nowhere. */ fooled: number; /** The same with the total of three matches, as in a league meeting. */ fooled3: number; /** Pairs needed to see this gain four times out of five. */ needed: number; /** How much the same seeds narrow the comparison: 1 is not at all. */ paired: number; verdict: Verdict }
const threes = (l: number[]) => Array.from({ length: Math.floor(l.length / 3) }, (_, i) => l[3 * i] + l[3 * i + 1] + l[3 * i + 2]);
/** Arm `a` against arm `b`, seed by seed. The claim is always that `a` does better. */
export function compare(a: Result[], b: Result[], of: (r: Result) => number = margin): Compared {
  const other = new Map(b.map((r) => [r.seed, r])), both = a.flatMap((r) => { const o = other.get(r.seed); return o ? [[of(r), of(o)] as const] : []; });
  const gains = both.map(([x, y]) => x - y), gain = mean(gains), [low, high] = both.length ? interval(gains) : [NaN, NaN], one = both.map((p) => p[0]), two = both.map((p) => p[1]), sd = spread(gains);
  return { pairs: both.length, a: mean(one), b: mean(two), gain, low, high, fooled: mean(gains.map((g) => (g * gain > 0 ? 0 : 1))), fooled3: mean(threes(gains).map((g) => (g * gain > 0 ? 0 : 1))), needed: gain ? Math.ceil(((2.8 * sd) / gain) ** 2) : Infinity, paired: sd / (Math.hypot(spread(one), spread(two)) || 1), verdict: both.length < FEWEST ? 'undecided' : low > 0 ? 'supported' : high < 0 ? 'contradicted' : 'undecided' };
}
