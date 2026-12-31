import { ALL, DAYS, fixtures, foeOf, isFinal, mine, ours, over, table, type Club, type Season } from './season';
import { CLUBS, STRONG, local, type Attributes, type Member } from './squads';
import { courted, courtship, crew, sell, worth } from './purse';
import { AGES, ageOf, deeds } from './years';
import { isBoy, leaving } from './relief';
import { endOf } from './scars';
import { seen, sold } from './underworld';
import { runners } from './awards';
import { overall } from './overall';
import { roll } from './story';
import { owed, parting, spared } from './sequels';

/** The big story of a season: drawn on the first morning, it turns once, and it ends on the floor. My club alone lives one. Rules only: no screen, no sound, no clock. */

/** `son`: The Chosen Son. `betrayal`: The Betrayal. `underdog`: Underdog Run. `snub`: The Snub. `fix`: Commissioner Interference. */
export const SAGAS = ['son', 'betrayal', 'underdog', 'snub', 'fix'] as const;
export type Plot = (typeof SAGAS)[number];
/** `turn`: the first morning it may turn. `name`: whose story it is. `foe`: the club on the other side of it, and `rival` its man. `told`: I have read how it begins. `day`: the morning it turned. `said`: my answer, for good. `end`: how it turned out, on the evening of day `closed`; void when there was nobody left to tell it about. */
export interface Saga { plot: Plot; year: number; turn: number; name?: string; foe?: Club; rival?: string; told?: true; day?: number; said?: 'yes' | 'no'; end?: 'won' | 'lost' | 'void'; closed?: number; /** I have read how it ended. */ seen?: true }
/** A boy of the country the city believes in. `days`: when it turns. `rest`: matches he misses when I protect him. `need`: goals and men on the crane, by answer: a protected boy has fewer matches left. `boo`: the crowd, when he faces it. `gain`: points in each of the two numbers of his trade. `slow`: how fast he learns the year after, when he never answered. */
export const SON = { young: 24, days: [3, 5], rest: 2, need: { yes: 2, no: 3 }, boo: -8, gain: 2, slow: 0.5 } as const;
/** A rival wants the best man I can sell. `days`: when it turns, the two mornings the clubs sell. `bond`: Team Chemistry while I hold him against his will. */
export const BETRAYAL = { days: [3, 4], bond: 3 } as const;
/** Nobody expects anything of a club that won so little. `won`: at most, the year before. `place`: where it has to finish. `crowd`: Crowd Hype on the morning of my answer, less when they rest. `energy`: what rest gives them back. */
export const UNDERDOG = { days: [3, 6], won: 3, place: 4, crowd: 8, energy: 100 } as const;
/** The best of mine in the vote, forgotten. `bond`: Team Chemistry while he waits. */
export const SNUB = { days: [3, 6], bond: 3 } as const;
/** Somebody in the league offers an evening. It leans by the crowd and the breath alone, never by the rules of a match. `energy`: what the men of one side start without. `crowd`: Crowd Hype given to one club and taken from the other. `watch`: Scrutiny. */
export const FIX = { days: [3, 6], energy: 15, crowd: 12, watch: 15 } as const;
/** Crowd Hype on the first morning of the next season, when a story of the club ends well, or less of it. */
export const ECHO = 8;

type Told = Pick<Season, 'sagas' | 'sequels' | 'year'>;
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
interface Rules { /** `was`: the season before, when there was one. */ cast: (s: Season, was?: Season) => Pick<Saga, 'name' | 'foe' | 'rival'> | undefined; /** Can it still turn this morning? */ can?: (s: Season, g: Saga) => boolean; days: readonly [number, number]; ends: (s: Season, g: Saga) => 'won' | 'lost' | undefined }
/** My club has played its last match of the season. */
const done = (s: Season): boolean => over(s) || (isFinal(s) && !mine(s));
/** The last meeting with a club on the calendar. A final is another story. */
export const duelDay = (s: Pick<Season, 'club'>, foe: Club): number => { for (let d = DAYS - 1; ; d--) if (fixtures(d, ours(s))[0].includes(foe)) return d; };
/** My match of a day, seen from my side. */
const night = (s: Season, day: number) => { const me = ours(s), r = s.results.find((q) => q.day === day && q.clubs.includes(me)); if (!r) return undefined; const at = r.clubs[0] === me ? 0 : 1; return { r, at, won: r.score[at] > r.score[1 - at] }; };
/** The two marks of the duel, his first. Nothing for whoever was not on the floor long enough. */
export function duel(s: Season, g: Saga): [his: number | undefined, theirs: number | undefined] | undefined {
  const n = night(s, duelDay(s, g.foe!)); if (!n) return undefined; const of = (c: Club, name: string, at: number) => { const p = crew(s, c).find((q) => q.name === name); return p && n.r.marks?.[at][p.number]?.mark; }; return [of(ours(s), g.name!, n.at), of(g.foe!, g.rival!, 1 - n.at)];
}
const RULES: Record<Plot, Rules> = {
  betrayal: { days: BETRAYAL.days, cast: (s) => { const q = courtship(s); return q && { name: q.man.name!, foe: q.club }; }, can: (s, g) => !!courted(s, manOf(s, g)!.number, g.foe!), ends: (s, g) => { const n = night(s, duelDay(s, g.foe!)); return n && (n.won ? 'won' : 'lost'); } },
  underdog: { days: UNDERDOG.days, cast: (s, was) => (was && table(was).find((r) => r.club === ours(s))!.won <= UNDERDOG.won ? {} : undefined), ends: (s) => (s.day < DAYS ? undefined : tally(s)![0] <= UNDERDOG.place ? 'won' : 'lost') },
  snub: { days: SNUB.days, cast: (s, was) => {
    const l = was ? runners(was) : [], best = l.find((q) => q.club === ours(s)), top = l[0]; if (!best || top.club === ours(s)) return undefined;
    const p = crew(s, ours(s)).find((q) => q.name === best.name); return here(s, p) && !leaving(s, p!) && crew(s, top.club).some((q) => q.name === top.name) ? { name: best.name, foe: top.club, rival: top.name } : undefined;
  }, ends: (s, g) => { const q = duel(s, g); return q && (q[0] !== undefined && q[0] > (q[1] ?? 0) ? 'won' : 'lost'); } },
  // Nobody offers anything to a club the league does not watch.
  fix: { days: FIX.days, cast: (s) => (s.under ? {} : undefined), can: (s) => s.day < DAYS, ends: (s, g) => { const n = night(s, g.day!); return n && (n.won ? 'won' : 'lost'); } },
  son: { days: SON.days, ends: (s) => { const [n, need] = tally(s)!; return n >= need ? 'won' : done(s) ? 'lost' : undefined; }, cast: (s) => {
    const me = ours(s), all = crew(s, me), first = all.slice(0, 9), l = all.filter((p) => p.role !== 'Goalkeeper' && (ageOf(s, p.name) ?? 99) <= SON.young && local(p, CLUBS[me]) && here(s, p) && !leaving(s, p) && !s.relief?.some((r) => r.club === me && r.year === now(s) && r.number === p.number));
    const p = l.sort((a, b) => Number(first.includes(b)) - Number(first.includes(a)) || overall(b) - overall(a) || a.number - b.number)[0]; return p && { name: p.name! };
  } },
};
const here = (s: Season, p?: Member): boolean => !!p && !endOf(s, p.name) && !sold(s, p.name);
const manOf = (s: Season, g: Saga): Member | undefined => crew(s, ours(s)).find((p) => p.name === g.name);
/** What he has done since the turn, and what it takes; or my place, and the one to finish in. Nothing before my answer, nor in the stories of one evening. */
export function tally(s: Season): [done: number, need: number] | undefined {
  const g = sagaOf(s); if (!g?.said) return undefined; if (g.plot === 'underdog') return [table(s).findIndex((r) => r.club === ours(s)) + 1, UNDERDOG.place]; if (g.plot !== 'son') return undefined; const [, goals, blows] = deeds({ ...s, results: s.results.filter((r) => r.day >= g.day!) })[g.name!] ?? [0, 0, 0]; return [goals + blows, SON.need[g.said]];
}

/** One story, of those that can be and that this career has never had. The luck is the career's own: the same one is always drawn. */
function draw(s: Season, was?: Season): Saga | undefined {
  const next = roll(((s.root ?? s.seed) ^ 0x5a6a) + now(s) * 7451), l = SAGAS.filter((k) => !s.sagas?.some((g) => g.plot === k)).flatMap((plot) => { const cast = RULES[plot].cast(s, was); return cast ? [{ plot, cast }] : []; }), a = next(), b = next(); if (!l.length) return undefined;
  const { plot, cast } = l[Math.floor(a * l.length)], [from, last] = RULES[plot].days, to = cast.foe === undefined ? last : Math.min(last, duelDay(s, cast.foe) - 1); return { plot, year: now(s), turn: from + Math.floor(b * (to - from + 1)), ...cast };
}
/** On the first morning, before I choose a goal. True when a story begins. `was`: the season before, for the stories that come from it. */
export function foretell(s: Season, was?: Season): boolean {
  if (s.day || s.mine || s.aims?.mine !== undefined || sagaOf(s)) return false; const g = draw(s, was); if (!g) return false; s.sagas = [...(s.sagas ?? []), g]; return true;
}
/** Called once a day is over: the story ends, or it turns this morning. A man who is gone takes it with him, and so does a question nobody answered. */
export function unfold(s: Season): void {
  const g = sagaOf(s), d = s.day - 1; if (!g || g.end) return; const end = (how: 'won' | 'lost' | 'void') => { g.end = how; g.closed = d; };
  if (g.said) { const how = RULES[g.plot].ends(s, g); if (how) { end(how); return; } }
  // Whoever I sold to them is over there: the story goes on without him.
  if ((g.name && !gone(g) && !here(s, manOf(s, g))) || (g.rival && !crew(s, g.foe!).some((p) => p.name === g.rival && !endOf(s, p.name))) || (g.day !== undefined && !g.said) || done(s)) { end('void'); return; }
  if (g.day === undefined && s.day >= g.turn) { if (RULES[g.plot].can?.(s, g) === false) end('void'); else g.day = s.day; }
}
/** My word, for good. */
export function decide(s: Season, word: 'yes' | 'no'): void {
  const g = pending(s); if (!g) return; const me = ours(s), yes = word === 'yes'; g.said = word;
  if (g.plot === 'son' && yes && s.nine?.includes(manOf(s, g)!.number)) delete s.nine;
  if (g.plot === 'snub' && yes && s.nine && !s.nine.includes(manOf(s, g)!.number)) delete s.nine;
  if (g.plot === 'betrayal' && yes && !sell(s, manOf(s, g)!.number, g.foe)) { g.end = 'void'; g.closed = s.day - 1; }
  if (g.plot === 'underdog' && yes) for (const p of Object.values(s.men[me])) p.energy = Math.max(p.energy, UNDERDOG.energy);
  if (g.plot === 'fix') { for (const p of Object.values(s.men[yes ? foeOf(s) : me])) p.energy = Math.max(0, p.energy - FIX.energy); if (yes) seen(s, FIX.watch); }
}

/** I promised him two quiet matches, or I spare his old wound tonight: he does not play. */
export const resting = (s: Season, c: Club, name = ''): boolean => { const g = c === ours(s) ? sagaOf(s) : undefined; return g?.plot === 'son' && g.said === 'yes' && g.name === name && s.day < g.day! + SON.rest || spared(s, c, name); };
/** What the story adds to my Crowd Hype on the morning of a day. */
export function stir(s: Season, c: Club, day: number): number {
  const g = sagaOf(s), me = c === ours(s); if (!g?.said || g.day !== day) return 0; const yes = g.said === 'yes';
  if (g.plot === 'fix') return !me && !fixtures(day, ours(s))[0].includes(c) ? 0 : me === yes ? FIX.crowd : -FIX.crowd;
  return !me ? 0 : g.plot === 'son' ? (yes ? 0 : SON.boo) : g.plot === 'underdog' ? (yes ? -UNDERDOG.crowd : UNDERDOG.crowd) : 0;
}
/** What last year's story of the club left in the stands. A man I held and who stayed is worth more than that: see raisedBy. */
export function echo(s: Pick<Season, 'club' | 'sagas' | 'year'>, c: Club): number {
  const g = c === ours(s) ? s.sagas?.find((q) => q.year === now(s) - 1 && ['betrayal', 'underdog', 'fix'].includes(q.plot)) : undefined; return g?.end === 'lost' ? -ECHO : g?.end === 'won' && !(g.plot === 'betrayal' && g.said === 'no') ? ECHO : 0;
}
/** I sold him to the club that wanted him. */
const gone = (g: Saga): boolean => g.plot === 'betrayal' && g.said === 'yes';
/** Team Chemistry lost to a man who is here against his will, or who waits for his day. */
export const grudging = (s: Season, c: Club): number => { const g = c === ours(s) ? sagaOf(s) : undefined; return !g || g.end || g.said !== 'no' ? 0 : g.plot === 'betrayal' ? BETRAYAL.bond : g.plot === 'snub' ? SNUB.bond : 0; };
/** I gave him my word: he starts every match he can, until the duel, or for as long as a sequel says. */
export const promised = (s: Season, c: Club, name = ''): boolean => { const g = c === ours(s) ? sagaOf(s) : undefined; return g?.plot === 'snub' && g.said === 'yes' && !g.end && g.name === name || owed(s, c, name); };
/** He lost his duel, or I let him go, and he leaves this winter. */
export const snubbed = (s: Told, name = ''): boolean => { const g = sagaOf(s); return g?.plot === 'snub' && g.end === 'lost' && g.name === name || parting(s, name); };
/** What the club that came for my man has put aside for him, from the first morning to my answer: it buys nothing with it. */
export function heldBy(s: Season, c: Club): number { const g = sagaOf(s); if (g?.plot !== 'betrayal' || g.foe !== c || g.said || g.end) return 0; const p = manOf(s, g); return p ? worth(p) : 0; }
/** Points a story has put in a man, for good: one who answered, one who had his revenge, one who stayed and won. */
export function raisedBy(s: Pick<Season, 'sagas'>, p: Member): Partial<Attributes> { const n = s.sagas?.filter((g) => g.end === 'won' && g.name === p.name && !gone(g)).length; return n ? Object.fromEntries(STRONG[p.role].map((k) => [k, SON.gain * n])) : {}; }
/** What a good end puts in him, in the figures he has today, or had before it. Nothing in a story without a man, nor in one I sold. */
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
  const peopled = (g: Saga) => (['son', 'betrayal', 'snub'].includes(g.plot) ? real(g.name) : g.name === undefined) && (['betrayal', 'snub'].includes(g.plot) ? ALL.includes(g.foe!) && g.foe !== ours(s) : g.foe === undefined) && (g.plot === 'snub' ? real(g.rival) : g.rival === undefined);
  return Array.isArray(l) && l.length > 0 && l.every((g, i) => {
    if (!g || !SAGAS.includes(g.plot) || !int(g.year, 0, now(s)) || !peopled(g) || !int(g.turn, ...RULES[g.plot].days) || (g.foe !== undefined && g.turn >= duelDay(s, g.foe)) || (g.told !== undefined && g.told !== true) || (g.seen !== undefined && (g.seen !== true || !g.end)) || l.slice(0, i).some((q) => q.plot === g.plot || q.year >= g.year)) return false;
    const last = g.year === now(s) ? s.day : DAYS + 1; if (g.day !== undefined && !int(g.day, g.turn, last)) return false; if (g.said !== undefined && (g.day === undefined || (g.said !== 'yes' && g.said !== 'no'))) return false;
    if (g.end === undefined ? g.closed !== undefined || g.year !== now(s) : !['won', 'lost', 'void'].includes(g.end) || !int(g.closed, g.day ?? 0, last - 1) || (g.end !== 'void' && !g.said)) return false; return g.day === undefined || !!g.said || !!g.end || g.day === s.day;
  });
}
