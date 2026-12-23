import type { Season } from './season';
import { STRONG, type Attributes, type Member, type Role } from './squads';
import { crew, known } from './purse';
import { RISE, arrivalOf, isBoy, sound } from './relief';
import { roll } from './story';
import { LEGACY } from './gear';
import { SHIELD, awards } from './awards';
import { STAND, given, staying, taught } from './tales';
import { endOf, marked, scarsOf } from './scars';
import { PROTO, tuned } from './underworld';

/** What the years do to a man, from one season to the next. Rules only: no screen, no sound, no clock. */

/** How old everybody is in the first season, 2075. */
export const AGES: Record<string, number> = {
  Stannard: 33, Garrick: 34, Thackray: 29, Boothroyd: 31, Quill: 35, Ludlam: 24, Priestley: 22, Mercer: 26, Ramsden: 28, Wragg: 21, Oakes: 34, Cinder: 23,
  Zatvorov: 30, Gromov: 27, Lisenko: 28, Volkov: 25, Sorokin: 33, Drozdov: 33, Kasatkin: 29, Morozov: 31, Ryabin: 24, Zimin: 20, Kuvaldin: 34, Medvedko: 22,
  Reid: 36, Galbraith: 32, Struthers: 29, Tulloch: 35, Penhallow: 34, Haldane: 28, Lockhart: 24, Rennick: 23, Kinnaird: 31, Muir: 33, Dunmore: 21, Balfour: 20,
  Calloway: 25, Broussard: 28, Vance: 30, Rourke: 32, Delacroix: 27, Montoya: 22, Fontaine: 33, Escarra: 21, Whitlock: 29, Ledoux: 35, Barragan: 26, Pruitt: 31,
  Halvorsen: 31, Brekke: 26, Sandvik: 35, Kowalczyk: 30, Ekstrom: 24, Thorsen: 27, Dahl: 23, Lindqvist: 25, Rask: 29, Aalto: 19, Skov: 22, Ravn: 33,
  Ferrer: 35, Cruz: 29, Bastida: 33, Olmos: 26, Serrano: 36, Vidal: 30, Navarro: 23, Ibarra: 27, Quiroga: 32, Prat: 35, Soler: 20, Carranza: 24,
  // Without a club, then the boys who come up when a man is sold.
  Corrigan: 31, Adeyemi: 23, Steenkamp: 30, Quarles: 28, Moreau: 32, Takeda: 25, Holloway: 33, Yegorov: 19, Sorley: 18, Beckett: 20, Lund: 18, Ortega: 19,
};
/** He learns until the first of these birthdays, and wears from the second. */
export const PRIME = { from: 24, to: 27 };
export type Stage = 'learning' | 'prime' | 'slowing';
export const stageOf = (age: number): Stage => (age < PRIME.from ? 'learning' : age < PRIME.to ? 'prime' : 'slowing');
/** What a season teaches: experience for each match, goal and man sent to the crane. A hundred is worth a point. */
export const LESSON = { match: 40, goal: 15, blow: 15, point: 100 };
/** The most a man can ever learn, and how many men in ten have it in them. Nobody is told. */
export const CEILINGS: readonly [points: number, men: number][] = [[6, 3], [10, 4], [15, 2], [20, 1]];
/** How hard a trade is on a body, and what goes first. The head and the arm stay. */
export const WEAR: Record<Role, number> = { Goalkeeper: 1.5, Tank: 3, Enforcer: 3, Disruptor: 2.2, Playmaker: 1, Striker: 1.5 };
export const LEGS: readonly (keyof Attributes)[] = ['SPD', 'STA', 'POW'];
/** The age at which a man plays his last season. */
export const LAST: Record<Role, number> = { Goalkeeper: 38, Tank: 34, Enforcer: 34, Disruptor: 35, Playmaker: 37, Striker: 35 };
/** A veteran of the same trade among the nine makes a boy learn faster. */
export const MENTOR = 1.15;
/** No number ever leaves these bounds, the implant aside. */
export const BOUNDS = [30, 99] as const;

/** What the years have added or taken, by name, in tenths of a point at the finest. */
export type Drift = Record<string, Partial<Attributes>>;
/** Matches, goals, and men sent to the crane in the seasons before this one. */
export type Past = Record<string, [matches: number, goals: number, blows: number]>;

/** Nothing for a boy who has not come up. */
export function ageOf(s: Pick<Season, 'year' | 'relief'>, name = ''): number | undefined { if (Object.hasOwn(AGES, name)) return AGES[name] + (s.year ?? 0); const r = arrivalOf(s, name); return r && greenAge(name) + (s.year ?? 0) - r.year; }
/** How old a boy is when he comes up: 18, 19 or 20. */
export const greenAge = (name: string): number => 18 + (Math.abs(mark(name)) % 3);
/** Too old by now, wherever he was, or broken in a season before this one. */
export const retired = (s: Pick<Season, 'year' | 'relief' | 'scars'>, p: Member): boolean => (ageOf(s, p.name) ?? 0) > LAST[p.role] || (endOf(s, p.name)?.year ?? Infinity) < (s.year ?? 0);
/** The man as he is today, his scars included. Before any of that, exactly as he was written. */
export function aged(s: Pick<Season, 'year' | 'drift' | 'scars' | 'tales'>, p: Member): Member {
  const d = s.drift?.[p.name ?? ''] ?? {}, more = Object.entries(given(s, p)), scars = scarsOf(s, p.name).length; if (!scars && !more.length && !s.drift?.[p.name ?? '']) return p; const attr = marked(s, p.attr, p.name);
  for (const [k, v] of [...Object.entries(d), ...more] as [keyof Attributes, number][]) attr[k] += v;
  for (const k of Object.keys(attr) as (keyof Attributes)[]) if (attr[k] !== p.attr[k]) attr[k] = Math.max(BOUNDS[0], Math.min(BOUNDS[1], Math.round(attr[k]))); return { ...p, attr };
}
export const mark = (name: string): number => [...name].reduce((n, c) => (n * 31 + c.charCodeAt(0)) | 0, 7);
/** Drawn once for a whole career: the same man goes further in one than in another. */
export function ceiling(root: number, name: string): number { let v = roll(root ^ mark(name))() * 10; for (const [points, men] of CEILINGS) if ((v -= men) < 0) return points; return CEILINGS[CEILINGS.length - 1][0]; }
/** Points lost in each of his legs, breath and strength over one season. */
export const wear = (role: Role, age: number, stamina: number): number => (age < PRIME.to ? 0 : WEAR[role] * ((age - 25) / 5) * (1 - stamina / 200));

/** What each man did this season, by name. */
export function deeds(s: Season): Past {
  const t: Past = {}, of = (name: string) => (t[name] ??= [0, 0, 0]);
  for (const r of s.results) for (const at of [0, 1] as const) {
    const name = (n: number) => known(r.clubs[at]).find((p) => p.number === n)?.name; for (const n of Object.keys(r.spent[at])) { const q = name(+n); if (q) of(q)[0]++; }
    for (const g of r.scorers) if (g.team === at) { const q = name(g.number); if (q) of(q)[1] += g.goals; }
    for (const h of r.hurt) if (h.team !== at) of(h.by.name)[2]++;
  }
  return t;
}
/** The winter after a season: the young have learned what they played, the old have paid for it, everybody is a year older. */
export function winter(s: Season): { drift: Drift; past: Past } {
  const did = deeds(s), drift: Drift = structuredClone(s.drift ?? {}), past: Past = structuredClone(s.past ?? {}), root = s.root ?? s.seed, round = (v: number) => Math.round(v * 10) / 10;
  for (const [name, d] of Object.entries(did)) { const q = (past[name] ??= [0, 0, 0]); d.forEach((v, i) => { q[i] += v; }); }
  const men = new Map<string, Member>(); for (const c of [0, 1, 2, 3, 4, 5] as const) for (const p of known(c)) if (ageOf(s, p.name) !== undefined) men.set(p.name!, p);
  const led = new Set<string>(); for (const c of [0, 1, 2, 3, 4, 5] as const) { const l = crew(s, c), old = l.slice(0, 9).filter((p) => stageOf(ageOf(s, p.name)!) === 'slowing').map((p) => p.role); for (const p of l) if (old.includes(p.role)) led.add(p.name!); }
  const best = awards(s).find((m) => !m.trophy)?.name, heir = new Set<string>(); for (const c of [0, 1, 2, 3, 4, 5] as const) for (const p of crew(s, c)) if (p.legacy) heir.add(p.name!);
  for (const [name, p] of men) {
    const age = ageOf(s, name)!, d = drift[name] ?? {}, add = (k: keyof Attributes, v: number) => { if (v) { d[k] = round((d[k] ?? 0) + v); drift[name] = d; } };
    if (stageOf(age) === 'learning') { const [m, g, b] = did[name] ?? [0, 0, 0], keys = STRONG[p.role], top = arrivalOf(s, name)?.tops[0], room = (top === undefined ? ceiling(root, name) : RISE[top]) - keys.reduce((n, k) => n + (d[k] ?? 0), 0), v = Math.min(Math.max(0, room), ((m * LESSON.match + g * LESSON.goal + b * LESSON.blow) * (led.has(name) ? MENTOR : 1) * (heir.has(name) ? LEGACY.learn : 1) * taught(s, name)) / LESSON.point); for (const k of keys) add(k, round(v / keys.length)); }
    else { const v = round(wear(p.role, age, aged(s, p).attr.STA) * (name === best ? SHIELD : 1) * (staying(s, name) ? STAND.wear : 1) * (tuned(s, name) ? PROTO.wear : 1)); for (const k of LEGS) add(k, -v); }
  }
  return { drift, past };
}
/** A file from the shelf: only men who exist, only numbers that can be. */
export function sane(s: Season): boolean {
  const book = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).every((n) => Object.hasOwn(AGES, n) || isBoy(n)); if (!s.year) return !s.relief && !s.drift && !s.past && s.root === undefined;
  return sound(s) && (s.root === undefined || Number.isInteger(s.root)) && (s.drift === undefined || (book(s.drift) && Object.values(s.drift).every((d) => !!d && typeof d === 'object' && Object.entries(d).every(([k, v]) => ['AGR', 'ATT', 'DEF', 'SPD', 'THR', 'POW', 'STA', 'INT'].includes(k) && Number.isFinite(v) && Math.abs(v) <= 200))))
    && (s.past === undefined || (book(s.past) && Object.values(s.past).every((q) => Array.isArray(q) && q.length === 3 && q.every((v) => Number.isInteger(v) && v >= 0))));
}
