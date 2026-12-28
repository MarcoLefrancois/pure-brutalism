import { DAYS, isFinal, mine, ours, over, type Club, type Season } from './season';
import { CLUBS, STRONG, local, type Attributes, type Member } from './squads';
import { crew } from './purse';
import { AGES, ageOf, deeds } from './years';
import { isBoy, leaving } from './relief';
import { endOf } from './scars';
import { sold } from './underworld';
import { overall } from './overall';
import { roll } from './story';

/** The big story of a season: drawn on the first morning, it turns once, and it ends on the floor. My club alone lives one. Rules only: no screen, no sound, no clock. */

/** `son`: The Chosen Son. */
export const SAGAS = ['son'] as const;
export type Plot = (typeof SAGAS)[number];
/** `turn`: the first morning it may turn. `name`: whose story it is. `told`: I have read how it begins. `day`: the morning it turned. `said`: my answer, for good. `end`: how it turned out, on the evening of day `closed`; void when there was nobody left to tell it about. */
export interface Saga { plot: Plot; year: number; turn: number; name?: string; told?: true; day?: number; said?: 'yes' | 'no'; end?: 'won' | 'lost' | 'void'; closed?: number; /** I have read how it ended. */ seen?: true }
/** A boy of the country the city believes in. `days`: when it turns. `rest`: matches he misses when I protect him. `need`: goals and men on the crane, by answer: a protected boy has fewer matches left. `boo`: the crowd, when he faces it. `gain`: points in each of the two numbers of his trade. `slow`: how fast he learns the year after, when he never answered. */
export const SON = { young: 24, days: [3, 5], rest: 2, need: { yes: 2, no: 3 }, boo: -8, gain: 2, slow: 0.5 } as const;

type Told = Pick<Season, 'sagas' | 'year'>;
const now = (s: Pick<Season, 'year'>): number => s.year ?? 0;
/** The story of this season, if it has one. */
export const sagaOf = (s: Told): Saga | undefined => s.sagas?.find((g) => g.year === now(s));
/** The turn that waits for my word. */
export const pending = (s: Told): Saga | undefined => { const g = sagaOf(s); return g && g.day !== undefined && !g.said && !g.end ? g : undefined; };
/** Have I read how it begins? */
export const heralded = (s: Told): boolean => { const g = sagaOf(s); return !g || !!g.told; };

/** It is over, and I have not read how. */
export const unread = (s: Told): boolean => { const g = sagaOf(s); return !!g?.end && !g.seen; };

/** What a story needs to be told, when it turns, and how it stands on the evening of a day: nothing while it goes on. */
interface Rules { cast: (s: Season) => Pick<Saga, 'name'> | undefined; days: readonly [number, number]; ends: (s: Season, g: Saga) => 'won' | 'lost' | undefined }
/** My club has played its last match of the season. */
const done = (s: Season): boolean => over(s) || (isFinal(s) && !mine(s));
const RULES: Record<Plot, Rules> = {
  son: { days: SON.days, ends: (s) => { const [n, need] = tally(s)!; return n >= need ? 'won' : done(s) ? 'lost' : undefined; }, cast: (s) => {
    const me = ours(s), all = crew(s, me), first = all.slice(0, 9), l = all.filter((p) => p.role !== 'Goalkeeper' && (ageOf(s, p.name) ?? 99) <= SON.young && local(p, CLUBS[me]) && here(s, p) && !leaving(s, p) && !s.relief?.some((r) => r.club === me && r.year === now(s) && r.number === p.number));
    const p = l.sort((a, b) => Number(first.includes(b)) - Number(first.includes(a)) || overall(b) - overall(a) || a.number - b.number)[0]; return p && { name: p.name! };
  } },
};
const here = (s: Season, p?: Member): boolean => !!p && !endOf(s, p.name) && !sold(s, p.name);
const manOf = (s: Season, g: Saga): Member | undefined => crew(s, ours(s)).find((p) => p.name === g.name);
/** What he has done since the turn, and what it takes. Nothing before my answer. */
export function tally(s: Season): [done: number, need: number] | undefined {
  const g = sagaOf(s); if (!g?.said) return undefined; const [, goals, blows] = deeds({ ...s, results: s.results.filter((r) => r.day >= g.day!) })[g.name!] ?? [0, 0, 0]; return [goals + blows, SON.need[g.said]];
}

/** One story, of those that can be and that this career has never had. The luck is the career's own: the same one is always drawn. */
function draw(s: Season): Saga | undefined {
  const next = roll(((s.root ?? s.seed) ^ 0x5a6a) + now(s) * 7451), l = SAGAS.filter((k) => !s.sagas?.some((g) => g.plot === k)).flatMap((plot) => { const cast = RULES[plot].cast(s); return cast ? [{ plot, cast }] : []; }), a = next(), b = next(); if (!l.length) return undefined;
  const { plot, cast } = l[Math.floor(a * l.length)], [from, to] = RULES[plot].days; return { plot, year: now(s), turn: from + Math.floor(b * (to - from + 1)), ...cast };
}
/** On the first morning, before I choose a goal. True when a story begins. */
export function foretell(s: Season): boolean {
  if (s.day || s.mine || s.aims?.mine !== undefined || sagaOf(s)) return false; const g = draw(s); if (!g) return false; s.sagas = [...(s.sagas ?? []), g]; return true;
}
/** Called once a day is over: the story ends, or it turns this morning. A man who is gone takes it with him, and so does a question nobody answered. */
export function unfold(s: Season): void {
  const g = sagaOf(s), d = s.day - 1; if (!g || g.end) return; const end = (how: 'won' | 'lost' | 'void') => { g.end = how; g.closed = d; };
  if (g.said) { const how = RULES[g.plot].ends(s, g); if (how) { end(how); return; } }
  if ((g.name && !here(s, manOf(s, g))) || (g.day !== undefined && !g.said) || done(s)) { end('void'); return; }
  if (g.day === undefined && s.day >= g.turn) g.day = s.day;
}
/** My word, for good. */
export function decide(s: Season, word: 'yes' | 'no'): void {
  const g = pending(s); if (!g) return; g.said = word; if (g.plot === 'son' && word === 'yes' && s.nine?.includes(manOf(s, g)!.number)) delete s.nine;
}

/** I promised him two quiet matches: he does not play. */
export const resting = (s: Season, c: Club, name = ''): boolean => { const g = c === ours(s) ? sagaOf(s) : undefined; return g?.plot === 'son' && g.said === 'yes' && g.name === name && s.day < g.day! + SON.rest; };
/** What the story adds to my Crowd Hype on the morning of a day. */
export const stir = (s: Season, c: Club, day: number): number => { const g = c === ours(s) ? sagaOf(s) : undefined; return g?.plot === 'son' && g.said === 'no' && g.day === day ? SON.boo : 0; };
/** Points a story has put in a man, for good. */
export function raisedBy(s: Pick<Season, 'sagas'>, p: Member): Partial<Attributes> { return s.sagas?.some((g) => g.plot === 'son' && g.end === 'won' && g.name === p.name) ? Object.fromEntries(STRONG[p.role].map((k) => [k, SON.gain])) : {}; }
/** What a good end puts in him, in the figures he has today, or had before it. */
export function stakes(s: Season): { stat: keyof Attributes; from: number; to: number }[] {
  const g = sagaOf(s)!, as = (end: 'won' | 'void') => manOf({ ...s, sagas: s.sagas!.map((q) => (q === g ? { ...q, end } : q)) }, g), a = as('void'), b = as('won'); return a && b ? STRONG[a.role].map((k) => ({ stat: k, from: a.attr[k], to: b.attr[k] })) : [];
}
/** How fast he learns: a boy who never answered the crowd doubts for a year. */
export const doubt = (s: Told, name: string): number => (s.sagas?.some((g) => g.plot === 'son' && g.end === 'lost' && g.name === name && g.year === now(s) - 1) ? SON.slow : 1);

/** One line of the honours. */
export interface Ended { plot: Plot; end: 'won' | 'lost'; name?: string }
export const ended = (s: Told): Ended | undefined => { const g = sagaOf(s); return g && (g.end === 'won' || g.end === 'lost') ? { plot: g.plot, end: g.end, ...(g.name && { name: g.name }) } : undefined; };
export const fairEnd = (e: Ended): boolean => !!e && SAGAS.includes(e.plot) && (e.end === 'won' || e.end === 'lost') && (e.name === undefined || typeof e.name === 'string');
/** The story a man has lived through here. */
export const livedBig = (s: Pick<Season, 'sagas'>, name = ''): Saga[] => s.sagas?.filter((g) => (g.end === 'won' || g.end === 'lost') && g.name === name) ?? [];
/** A file from the shelf: stories that can have been, one a year at most and never the same twice. */
export function chronicled(s: Season): boolean {
  const l = s.sagas, int = (v: unknown, lo: number, hi: number) => Number.isInteger(v) && (v as number) >= lo && (v as number) <= hi, real = (v: unknown) => typeof v === 'string' && (Object.hasOwn(AGES, v) || isBoy(v)); if (l === undefined) return true;
  return Array.isArray(l) && l.length > 0 && l.every((g, i) => {
    if (!g || !SAGAS.includes(g.plot) || !int(g.year, 0, now(s)) || !real(g.name) || !int(g.turn, ...RULES[g.plot].days) || (g.told !== undefined && g.told !== true) || (g.seen !== undefined && (g.seen !== true || !g.end)) || l.slice(0, i).some((q) => q.plot === g.plot || q.year >= g.year)) return false;
    const last = g.year === now(s) ? s.day : DAYS + 1; if (g.day !== undefined && !int(g.day, g.turn, last)) return false; if (g.said !== undefined && (g.day === undefined || (g.said !== 'yes' && g.said !== 'no'))) return false;
    if (g.end === undefined ? g.closed !== undefined || g.year !== now(s) : !['won', 'lost', 'void'].includes(g.end) || !int(g.closed, g.day ?? 0, last - 1) || (g.end !== 'void' && !g.said)) return false; return g.day === undefined || !!g.said || !!g.end || g.day === s.day;
  });
}
