import { DAYS, champion, isFinal, mine, ours, over, propose, allowed, states, table, type Club, type Season } from './season';
import { CLUBS, STRONG, local, type Attributes, type Member } from './squads';
import { crew, known, signedIn } from './purse';
import { AGES, ageOf, deeds } from './years';
import { boyOf, isBoy, leaving } from './relief';
import { gearOf, heirs } from './gear';
import { endOf } from './scars';
import { sold } from './underworld';
import { pending, snubbed } from './sagas';
import { queried } from './sequels';

/** What happens to a man of mine becomes a question with two answers, and each of them costs something. Rules only: no screen, no sound, no clock. */

/** `stand`: The Last Stand. `back`: The Return. `heir`: Mentor vs. Protege. `crown`: The Weight of the Crown. */
export const PLOTS = ['stand', 'back', 'heir', 'crown'] as const;
export type Plot = (typeof PLOTS)[number];
/** `day`: the morning it was asked, 11 once the final is over. `name`: whose story it is. `other`: the boy of a mentor, or whoever would get the implant. `said`: my answer, for good. `end`: how it turned out, on the evening of day `closed`. */
export interface Tale { plot: Plot; year: number; day: number; name: string; other?: string; said?: 'yes' | 'no'; end?: 'won' | 'lost'; closed?: number }
/** Questions in one season, at most, and never the same twice. One of them is kept for the old man who will want to stay. */
export const MOST = 2;
/** One more year: what the winter takes, times this, and the points he leaves in his implant if he gets his cup. */
export const STAND = { wear: 2, perk: 5 };
/** From this day a match may decide everything. A plain number: this file is read before the days of a season are. `hype`: the crowd, if he starts. `end`: how many times more a grave injury ends his career. */
export const BACK = { from: 8, hype: 8, end: 2 };
/** A man this old, and a boy still learning who is as good. `days`: when it is asked. `sulk`: Team Chemistry while the old man is there. */
export const HEIR = { old: 30, young: 24, days: [2, 7], learn: 1.5, slow: 0.5, head: 3, sulk: 3 } as const;
/** `played`: matches without a goal or a blow. `tries`: matches he has to answer them. `gain`: points in each of the two numbers of his trade. */
export const CROWN = { days: [5, 7], played: 3, tries: 3, boo: -8, lost: -8, won: 15, gain: 2 } as const;

const now = (s: Pick<Season, 'year'>) => s.year ?? 0;
const said = (s: Pick<Season, 'tales' | 'year'>, plot: Plot, answer: 'yes' | 'no', year = now(s)): Tale | undefined => s.tales?.find((t) => t.plot === plot && t.said === answer && t.year === year);
/** The question that waits for my word. */
export const asking = (s: Pick<Season, 'tales'>): Tale | undefined => s.tales?.find((t) => !t.said);
/** He should leave this winter, and I have asked him for one more year. */
export const staying = (s: Pick<Season, 'tales' | 'year'>, name = ''): boolean => said(s, 'stand', 'yes')?.name === name;
/** He got the cup he had stayed for. */
export const fulfilled = (s: Pick<Season, 'tales'>, name = ''): boolean => !!s.tales?.some((t) => t.plot === 'stand' && t.end === 'won' && t.name === name);
/** Broken, and walking out all the same, today. */
export const returning = (s: Season, c: Club, name = ''): boolean => { const t = c === ours(s) ? said(s, 'back', 'yes') : undefined; return !!t && t.day === s.day && t.name === name; };
/** Whether it was asked on the morning of the match he would miss: the clinic has no time left. */
export const rushed = (s: Season, c: Club, name = ''): boolean => c === ours(s) && !!s.tales?.some((t) => t.plot === 'back' && t.year === now(s) && t.day === s.day && t.name === name);
/** Points a story has put in a man: for this season, or for good. */
export function given(s: Pick<Season, 'tales' | 'year'>, p: Member): Partial<Attributes> {
  const t: Partial<Attributes> = {}; if (!s.tales) return t; if (said(s, 'heir', 'no')?.name === p.name) t.INT = HEIR.head;
  if (s.tales.some((q) => q.plot === 'crown' && q.end === 'won' && q.name === p.name)) for (const k of STRONG[p.role]) t[k] = (t[k] ?? 0) + CROWN.gain; return t;
}
/** How much faster, or slower, a boy learns this season. */
export const taught = (s: Season, name: string): number => (said(s, 'heir', 'yes')?.other === name ? HEIR.learn : said(s, 'heir', 'no')?.other === name ? HEIR.slow : 1);
/** Team Chemistry lost to an old man who was told to make room. */
export function sulks(s: Season, c: Club): number { const t = c === ours(s) ? said(s, 'heir', 'yes') : undefined; return t && crew(s, c).some((p) => p.name === t.name) ? HEIR.sulk : 0; }
/** What a story adds to my Crowd Hype on the morning of a day. */
export function swing(s: Season, c: Club, day: number): number {
  if (!s.tales || c !== ours(s)) return 0; let v = 0;
  for (const t of s.tales) if (t.year === now(s) && t.said === 'yes') {
    if (t.plot === 'crown') v += (t.day === day ? CROWN.boo : 0) + (t.end && t.closed! + 1 === day ? CROWN[t.end] : 0);
    if (t.plot === 'back' && t.day === day) { const n = numberOf(c, t.name), r = s.results.find((q) => q.day === day && q.clubs.includes(c)); if (r ? n in r.spent[r.clubs.indexOf(c) as 0 | 1] : s.nine?.includes(n)) v += BACK.hype; }
  }
  return v;
}
const numberOf = (c: Club, name: string): number => known(c).find((p) => p.name === name)?.number ?? -1;
/** Goals and men sent to the crane since a day, and matches. */
function since(s: Season, name: string, day: number): [matches: number, goals: number, blows: number] { return deeds({ ...s, results: s.results.filter((r) => r.day >= day) })[name] ?? [0, 0, 0]; }
const worth = ([m, g, b]: [number, number, number]): number => m + 3 * (g + b);
/** Seasons my club has won, this one included once its final is over. */
const crowns = (s: Season): number[] => [...(s.cups ?? []), ...(over(s) && champion(s) === ours(s) ? [now(s)] : [])];

/** An old man of the country leaves, and never won anything with me. */
function stand(s: Season): Tale | undefined {
  const me = ours(s), did = deeds(s), life = (p: Member) => (s.past?.[p.name!]?.[0] ?? 0) + (did[p.name!]?.[0] ?? 0), came = (p: Member) => s.relief?.find((r) => boyOf(r.club, r.number)?.name === p.name)?.year ?? signedIn(s, p.number) ?? 0;
  const p = crew(s, me).filter((q) => leaving(s, q) && !endOf(s, q.name) && !sold(s, q.name) && !snubbed(s, q.name) && local(q, CLUBS[me]) && !q.papers && !s.tales?.some((t) => t.plot === 'stand' && t.name === q.name) && !crowns(s).some((y) => y >= came(q))).sort((a, b) => life(b) - life(a))[0];
  return p && { plot: 'stand', year: now(s), day: s.day, name: p.name! };
}
/** One of my nine would miss one more match, and it is one that counts: the final, or a day that may still lead there. */
function back(s: Season): Tale | undefined {
  if (s.day < BACK.from) return undefined; const me = ours(s), rows = table(s), st = states(s, me); if (!isFinal(s) && rows.find((r) => r.club === me)!.points + 3 * (DAYS - s.day) < rows[1].points) return undefined;
  const p = crew(s, me).slice(0, 9).find((q) => st[q.number] === 'grave' && s.men[me][q.number].miss === 1); return p && { plot: 'back', year: now(s), day: s.day, name: p.name! };
}
/** A boy who came up in the steel of a man who left, and has done nothing in it. */
function crown(s: Season): Tale | undefined {
  if (s.day < CROWN.days[0] || s.day > CROWN.days[1]) return undefined; const me = ours(s), all = crew(s, me);
  for (const { p, to } of silent(s, all)) if (since(s, p.name!, 0)[0] >= CROWN.played) return { plot: 'crown', year: now(s), day: s.day, name: p.name!, other: to.name! };
  return undefined;
}
/** The boys of this season in somebody else's steel who have done nothing yet, and who else could wear it. */
function silent(s: Season, all: Member[]): { p: Member; to: Member }[] {
  const me = ours(s); return all.flatMap((p) => {
    const g = gearOf(s, me, p.number); if (!g || !p.implant || p.role === 'Goalkeeper' || !s.relief?.some((r) => r.club === me && r.year === now(s) && r.number === p.number)) return [];
    const [, goals, blows] = since(s, p.name!, 0), to = heirs(s, g).find((q) => q.number !== p.number && !endOf(s, q.name)); return goals + blows || !to ? [] : [{ p, to }];
  });
}
/** A boy who is worth the old man of his trade, in what the trade is made of. */
function heir(s: Season): Tale | undefined {
  if (s.day < HEIR.days[0] || s.day > HEIR.days[1]) return undefined; const all = crew(s, ours(s)).filter((p) => !endOf(s, p.name)), sum = (p: Member) => STRONG[p.role].reduce((n, k) => n + p.attr[k], 0);
  // A rarer story may be on its way: this one waits for it.
  if (silent(s, all).length) return undefined;
  for (const p of all) if (ageOf(s, p.name)! >= HEIR.old) for (const b of all) if (b.role === p.role && ageOf(s, b.name)! < HEIR.young && sum(b) >= sum(p) && !s.tales?.some((t) => t.plot === 'heir' && t.name === p.name && t.other === b.name)) return { plot: 'heir', year: now(s), day: s.day, name: p.name!, other: b.name! };
  return undefined;
}
/** The evening of day `d`: how the stories I have answered turn out. */
function settle(s: Season, d: number): void {
  const me = ours(s), here = (name: string) => crew(s, me).some((p) => p.name === name) && !endOf(s, name), end = (t: Tale, won: boolean) => { t.end = won ? 'won' : 'lost'; t.closed = d; };
  for (const t of s.tales ?? []) {
    if (!t.said || t.end) continue; const mineToday = s.results.find((r) => r.day === d && r.clubs.includes(me));
    if (t.plot === 'back' && t.said === 'yes' && t.year === now(s) && t.day === d && mineToday) { const at = mineToday.clubs.indexOf(me) as 0 | 1; if (numberOf(me, t.name) in mineToday.spent[at]) end(t, mineToday.score[at] > mineToday.score[1 - at]); else t.said = 'no'; }
    if (t.plot === 'crown' && t.said === 'yes' && t.year === now(s)) { const [, g, b] = since(s, t.name, t.day); if (g + b) end(t, true); else if (d >= t.day + CROWN.tries - 1 || !here(t.name)) end(t, false); }
    if (t.plot === 'heir' && t.year === now(s) && over(s)) { const [old, boy] = [t.name, t.other!].map((n) => worth(since(s, n, t.day))); end(t, t.said === 'yes' ? boy >= old : old >= boy); }
    if (t.plot === 'stand' && t.said === 'yes' && t.year === now(s) - 1 && over(s)) end(t, champion(s) === me && here(t.name));
  }
}
/** No more questions this season: their number, the sequels included, less the one kept for the old man. */
export const full = (s: Season): boolean => [...(s.tales ?? []), ...(s.sequels ?? [])].filter((q) => q.year === now(s)).length >= (over(s) || !stand(s) ? MOST : MOST - 1);
/** Called once a day is over: what was going on comes to its end, and something new may begin. On the morning the big story turns, or an old one comes back, nothing else does. A question nobody answered is forgotten. */
export function tell(s: Season): void {
  if (s.tales) s.tales = s.tales.filter((t) => t.said); settle(s, s.day - 1);
  const asked = (s.tales ?? []).filter((q) => q.year === now(s)), fresh = (t?: Tale) => (t && !asked.some((q) => q.plot === t.plot) ? t : undefined), t = pending(s) || queried(s) || full(s) ? undefined : over(s) ? stand(s) : mine(s) ? fresh(back(s)) ?? fresh(crown(s)) ?? fresh(heir(s)) : undefined; if (t) s.tales = [...(s.tales ?? []), t]; if (!s.tales?.length) delete s.tales;
}
/** My word, for good. */
export function answer(s: Season, word: 'yes' | 'no'): void {
  const t = asking(s), me = ours(s); if (!t) return; t.said = word; const all = crew(s, me), number = numberOf(me, t.name);
  if (t.plot === 'back' && word === 'yes') {
    // He walks out in his own place, or in the first one that leaves enough local men on the floor.
    const nine = propose(s, me), at = all.findIndex((p) => p.number === number), l = [at, ...nine.keys()].map((i) => nine.map((n, k) => (k === i ? number : n))).find((q, i) => (i ? q[0] === nine[0] : true) && allowed(s, me, q)); if (l) s.nine = l;
  }
  if (t.plot === 'crown' && word === 'no') { const g = gearOf(s, me, number), to = all.find((p) => p.name === t.other); if (g && to) { g.number = to.number; s.buys = s.buys.filter((b) => b.deal !== 'fit' || b.club !== me || b.number !== to.number); } }
}
/** What a man has lived through, the oldest first. */
export const lived = (s: Pick<Season, 'tales'>, name = ''): Tale[] => s.tales?.filter((t) => t.end && (t.name === name || t.other === name)) ?? [];

/** A file from the shelf: stories that can have been, to men who exist. */
export function written(s: Season): boolean {
  const int = (v: unknown, hi: number) => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= hi, real = (v: unknown) => typeof v === 'string' && (Object.hasOwn(AGES, v) || isBoy(v));
  if (s.cups !== undefined && !(s.year && Array.isArray(s.cups) && s.cups.every((y, i) => int(y, s.year! - 1) && (!i || y > s.cups![i - 1])))) return false; if (s.tales === undefined) return true; if (!Array.isArray(s.tales)) return false; const many = new Map<number, number>();
  return s.tales.every((t, i) => {
    if (!t || !PLOTS.includes(t.plot) || !int(t.year, now(s)) || !int(t.day, DAYS + 1) || (t.year === now(s) && t.day > s.day) || !real(t.name) || (t.plot === 'heir' || t.plot === 'crown' ? !real(t.other) : t.other !== undefined)) return false;
    if (t.said === undefined ? i < s.tales!.length - 1 || t.year !== now(s) || t.day !== s.day : t.said !== 'yes' && t.said !== 'no') return false; if (t.end === undefined ? t.closed !== undefined : !t.said || (t.end !== 'won' && t.end !== 'lost') || !int(t.closed, DAYS)) return false;
    const n = (many.get(t.year) ?? 0) + 1; many.set(t.year, n); return n <= MOST && !s.tales!.slice(0, i).some((q) => q.year === t.year && q.plot === t.plot);
  });
}
