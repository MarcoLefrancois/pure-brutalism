import { ALL, DAYS, feud, table, type Club, type Result, type Season } from './season';
import { FREE, STRONG, WANTED, type Attributes, type Member, type Role } from './squads';
import { crew, everybody, known } from './purse';
import { AGES, BOUNDS, MENTOR, ageOf, ceiling, greenAge, stageOf } from './years';
import { RISE, arrivalOf, isBoy } from './relief';
import { LEGACY, bare } from './gear';
import { returning, taught } from './tales';
import { doubt } from './sagas';
import { nurtured } from './sequels';
import { airOf } from './air';
import { endOf } from './scars';
import { SCALE } from './marks';
import { LINE, starOf, target } from './story';

/** What a man learns from his matches, and what he does with it. The mark gives experience, experience gives points, and a point put in one of his numbers stays there. Rules only: no screen, no sound, no clock. */

/** Experience for each point of the mark, whole from `full` hundredths of the match on. `night`: for everybody who played when a story ends well. `hero`: instead of it, for the man of that story. */
export const SCHOOL = { mark: 8, full: 50, night: 20, hero: 40 };
/** A match from before there were marks counts as an ordinary one. */
export const PLAIN = SCALE.usual * SCHOOL.mark;
/** Experience for one point, before his 24th birthday and after. */
export const COST = { young: 100, grown: 200 };
/** What a man has lived through before the league first sees him: this much for each year above that age. It gives no point. */
export const ARRIVAL = { from: 18, year: 100 };
const arrival = (name: string): number => Math.max(0, (AGES[name] ?? greenAge(name)) - ARRIVAL.from) * ARRIVAL.year;
/** What it takes, all told, to live with a second implant. */
export const SEASONED = 1200;
/** Everything he had learned when the last season ended, the points it had earned him, and what was left towards the next one. */
export type Life = [xp: number, points: number, left: number];

const learning = (s: Pick<Season, 'year' | 'relief'>, name: string): boolean => { const age = ageOf(s, name); return age !== undefined && stageOf(age) === 'learning'; };
export const costs = (s: Season, name: string): number => (learning(s, name) ? COST.young : COST.grown);
/** What one evening teaches, before any story. */
export const lesson = (mark: number, share: number, pace = 1): number => Math.round(mark * SCHOOL.mark * Math.min(1, share / SCHOOL.full) * pace);
/** A boy learns faster beside a veteran of his trade, in handed-down steel, and as the story of his mentor has it. One who never answered the crowd is slower the year after, whatever his age. `led`: the trades that have such a veteran. */
const pace = (s: Season, p: Member, led: Set<Role>): number => doubt(s, p.name!) * (learning(s, p.name!) ? (led.has(p.role) ? MENTOR : 1) * (p.legacy || p.heirloom ? LEGACY.learn : 1) * taught(s, p.name!) * nurtured(s, p.name!) : 1);

/** Why a night was more than a match for this side, if it was. Only one reason counts, whatever happened. Only my club talks to the press, and it is always written first. */
export type Night = 'final' | 'promise' | 'rivalry';
export function nightOf(s: Season, r: Result, at: 0 | 1): Night | undefined {
  const gap = r.score[at] - r.score[1 - at]; if (r.day === DAYS) return gap > 0 || (!gap && table(s)[0].club === r.clubs[at]) ? 'final' : undefined;
  if (!at && r.said?.kept) return 'promise'; return gap > 0 && airOf(s, r.clubs, r.day, r.said?.tone).heat > LINE ? 'rivalry' : undefined;
}
/** The man of that story: the one who kept my promise, the one who came back broken for this match, otherwise the best mark. By shirt number, among those who have a mark. */
function heroOf(s: Season, r: Result, at: 0 | 1, l: [number, number][]): number {
  const c = r.clubs[at], here = (n?: number) => (n !== undefined && l.some(([q]) => q === n) ? n : undefined), call = (name?: string) => here(crew(s, c).find((p) => name && p.name === name)?.number), f = !at && r.said?.kept ? feud(s) : undefined, him = f && r.said!.tone === 'Aggressive' ? target(f) : undefined;
  const kept = !at && r.said?.kept ? (r.said.tone === 'Cocky' ? call(f && starOf(f)) : r.said.tone === 'Aggressive' ? here((r.hurt.find((h) => h.team === 1 && h.man.number === him?.number) ?? r.hurt.find((h) => h.team === 1))?.by.number) : undefined) : undefined;
  return kept ?? call(crew(s, c).find((p) => returning(s, c, p.name))?.name) ?? [...l].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0][0];
}
/** Called once, on the night of the match, before anything it changes: what each man learned is written beside his mark, and never worked out again. A veteran who leaves later takes nothing back. */
export function teach(s: Season, r: Result): void {
  if (r.marks) for (const at of [0, 1] as const) {
    const all = crew(s, r.clubs[at]), led = new Set(all.slice(0, 9).filter((p) => stageOf(ageOf(s, p.name) ?? 0) === 'slowing').map((p) => p.role)), l = Object.entries(r.marks[at]).filter(([, q]) => q.mark !== undefined); if (!l.length) continue;
    const hero = nightOf(s, r, at) && heroOf(s, r, at, l.map(([n, q]) => [+n, q.mark!]));
    for (const [n, q] of l) { const p = all.find((v) => v.number === +n), extra = hero === undefined ? 0 : +n === hero ? SCHOOL.hero : SCHOOL.night; q.xp = lesson(q.mark!, q.share, p ? pace(s, p, led) : 1) + extra; if (extra) q.extra = extra; }
  }
}
/** What everybody has learned this season so far, by name. */
export function harvest(s: Season): Record<string, number> {
  const t: Record<string, number> = {}, names = ALL.map((c) => new Map(everybody(s, c).map((p) => [p.number, p.name!])));
  for (const r of s.results) for (const at of [0, 1] as const) {
    const add = (n: string, xp: number) => { const name = names[r.clubs[at]].get(+n); if (name) t[name] = (t[name] ?? 0) + xp; };
    if (r.marks) for (const [n, q] of Object.entries(r.marks[at])) add(n, q.xp ?? (q.mark === undefined ? 0 : lesson(q.mark, q.share))); else for (const n of Object.keys(r.spent[at])) add(n, PLAIN);
  }
  return t;
}
/** Before this season. A career older than the points kept its matches only: they count as experience, and give no point. */
const before = (s: Season, name: string): Life => (s.lore ? s.lore[name] ?? [0, 0, 0] : [(s.past?.[name]?.[0] ?? 0) * PLAIN, 0, 0]);
/** What the next season starts from. What was left towards a point is still there, even if a point costs more from now on. */
export function ripen(s: Season): Record<string, Life> {
  const got = harvest(s), here = new Set(ALL.flatMap((c) => crew(s, c).map((p) => p.name))), away = new Set([...FREE, ...WANTED.map((w) => w.boy)].map((p) => p.name!).filter((name) => !here.has(name) && !got[name]));
  // A year without a club is one more year he will arrive with.
  return Object.fromEntries([...new Set([...Object.keys(s.lore ?? s.past ?? {}), ...Object.keys(got), ...away])].map((name) => { const [xp, points, left] = before(s, name), bank = left + (got[name] ?? 0), cost = costs(s, name); return [name, [xp + (got[name] ?? 0) + (away.has(name) ? ARRIVAL.year : 0), points + Math.floor(bank / cost), bank % cost]]; }));
}

/** One in the two numbers his trade is made of, two anywhere else. */
export const costOf = (role: Role, k: keyof Attributes): 1 | 2 => (STRONG[role].includes(k) ? 1 : 2);
const spent = (role: Role, d: Partial<Attributes> = {}): number => (Object.entries(d) as [keyof Attributes, number][]).reduce((n, [k, v]) => n + v * costOf(role, k), 0);
/** `total`: with what he had when he arrived. `free`: points he has not placed. `next`: experience still missing for another one. */
export interface Standing { xp: number; total: number; earned: number; spent: number; free: number; next: number }
export function standing(s: Season, p: Pick<Member, 'name' | 'role'>, got = harvest(s)): Standing {
  const name = p.name!, now = got[name] ?? 0, [xp, points, left] = before(s, name), cost = costs(s, name), earned = points + Math.floor((left + now) / cost), out = spent(p.role, s.grown?.[name]); return { xp: xp + now, total: arrival(name) + xp + now, earned, spent: out, free: earned - out, next: cost - ((left + now) % cost) };
}
/** How many points further a boy can go: what he has in him, less what the winters taught him when they still did, less what was placed. A boy who came up has what the scout spoke of. Nobody holds a grown man back. */
function room(s: Season, p: Member): number {
  const name = p.name!; if (!learning(s, name)) return Infinity; const top = arrivalOf(s, name)?.tops[0];
  return (top === undefined ? ceiling(s.root ?? s.seed, name) : RISE[top]) - STRONG[p.role].reduce((n, k) => n + (s.drift?.[name]?.[k] ?? 0), 0) - Object.values(s.grown?.[name] ?? {}).reduce((n, v) => n + v!, 0) + 1e-9;
}
/** He is as good as he can be before he is 24. The only thing anybody is told about what a boy has in him. */
export const full = (s: Season, p: Member): boolean => room(s, p) < 1;
/** Why a point cannot go there, or nothing when it can. */
export type Stop = 'gone' | 'ceiling' | 'best' | 'points';
export function stop(s: Season, c: Club, number: number, k: keyof Attributes): Stop | undefined {
  const p = crew(s, c).find((q) => q.number === number); if (!p || endOf(s, p.name)) return 'gone'; return full(s, p) ? 'ceiling' : bare(p)[k] >= BOUNDS[1] ? 'best' : standing(s, p).free < costOf(p.role, k) ? 'points' : undefined;
}
const put = (s: Season, name: string, k: keyof Attributes): void => { const d = ((s.grown ??= {})[name] ??= {}); d[k] = (d[k] ?? 0) + 1; };
/** One point more in this number, for good. Nothing happens when it cannot be. */
export function place(s: Season, c: Club, number: number, k: keyof Attributes): boolean { if (stop(s, c, number, k)) return false; put(s, crew(s, c).find((q) => q.number === number)!.name!, k); return true; }
/** Everything a man of this club has, or everybody has, in the two numbers of his trade: the lower one first. How many were placed. */
export function drill(s: Season, c: Club, number?: number): number {
  const got = harvest(s); let n = 0;
  for (const p of crew(s, c)) if ((number === undefined || p.number === number) && !endOf(s, p.name)) {
    const own = bare(p); for (let left = Math.min(standing(s, p, got).free, Math.floor(room(s, p))); left > 0; left--, n++) { const k = STRONG[p.role].reduce((a, b) => (own[b] < own[a] ? b : a)); if (own[k] >= BOUNDS[1]) break; own[k]++; put(s, p.name!, k); }
  }
  return n;
}
/** His mark in the last match of his club, when he has one, and his average this season. */
export function form(s: Season, c: Club, number: number): { last?: number; season?: number } {
  const l = s.results.filter((r) => r.clubs.includes(c)).map((r) => r.marks?.[r.clubs[0] === c ? 0 : 1][number]?.mark), all = l.filter((v) => v !== undefined); return { last: l[l.length - 1], season: all.length ? Math.round((all.reduce((a, b) => a + b, 0) / all.length) * 10) / 10 : undefined };
}
/** Points this man could place this very moment. */
export function ready(s: Season, p: Member, got = harvest(s)): number {
  const { free } = standing(s, p, got); if (free < 1 || endOf(s, p.name) || full(s, p)) return 0; const own = bare(p); return (Object.keys(own) as (keyof Attributes)[]).some((k) => own[k] < BOUNDS[1] && costOf(p.role, k) <= free) ? free : 0;
}
/** The same for a whole club: the one number the locker room has to say. */
export const owed = (s: Season, c: Club): number => { const got = harvest(s); return crew(s, c).reduce((n, p) => n + ready(s, p, got), 0); };

/** A file from the shelf: men who exist, whole numbers, and not one point more than was earned. What a boy has in him is not looked at: a later version may draw it otherwise. */
export function schooled(s: Season): boolean {
  const book = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v), int = (v: unknown, lo: number, hi = 1e6): v is number => Number.isInteger(v) && (v as number) >= lo && (v as number) <= hi, real = (n: string) => Object.hasOwn(AGES, n) || isBoy(n);
  if (s.lore !== undefined && !(s.year && book(s.lore) && Object.entries(s.lore).every(([n, l]) => real(n) && Array.isArray(l) && l.length === 3 && int(l[0], 0) && int(l[1], 0, l[0] / COST.young) && int(l[2], 0, COST.grown - 1)))) return false;
  if (s.grown === undefined) return true; if (!book(s.grown)) return false; const got = harvest(s), roles = new Map(ALL.flatMap((c) => known(c).map((p) => [p.name!, p.role] as const)));
  return Object.entries(s.grown).every(([name, d]) => { const role = roles.get(name); return role !== undefined && ageOf(s, name) !== undefined && book(d) && Object.entries(d).every(([k, v]) => ['AGR', 'ATT', 'DEF', 'SPD', 'THR', 'POW', 'STA', 'INT'].includes(k) && int(v, 1, BOUNDS[1])) && standing(s, { name, role }, got).free >= 0; });
}
