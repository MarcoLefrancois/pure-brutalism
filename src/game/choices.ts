import { chemistry, chemistryAfter } from '../core/bond';
import { bare, perks } from '../core/gear';
import { costOf, full, harvest, ready, standing, stop } from '../core/growth';
import { PLAYABLE } from '../core/invited';
import { PRICE, WINDOW, bid, brings, crew, isOpen, known, market, offer, payroll, refusal, sales, sell, shirt, wage, type Bid, type Kept, type Refusal } from '../core/purse';
import { ALL, DAYS, allowed, fixtures, locals, needed, ours, side, states, type Club, type Season } from '../core/season';
import { IMPLANTS, SECOND, STRONG, doubled, fitted, local, total, type Attributes, type Member } from '../core/squads';
import { overall } from '../core/overall';
import { ageOf } from '../core/years';
import { later, standIn, swapped } from './roster';
import type { Gap } from './parts';
import { STATS } from './versus';
import { about } from '../core/women';
import { promised } from '../core/sagas';

/** What the locker room can offer, and why not. Nothing is drawn here, and no rule is written twice: every refusal is the one the game gives. */
export const NO: Record<Refusal, string> = { money: 'Not enough credits', done: '', needless: 'Not hurt', keeper: 'The keeper stays', gone: 'Not available', hero: 'The star stays', quota: 'Too few local men', over: 'His career is over', late: 'No time before this match', watched: 'The league took his', first: 'First implant first', season: 'Next season', green: 'Not enough experience' };

/** He cannot play the next match, whatever I do with the nine. */
export const stuck = (s: Season, c: Club, n: number): boolean => ['grave', 'banned', 'kept', 'over'].includes(states(s, c)[n]);

/** A man of the other side, or another starter, and what trading places with him would do. */
export interface Change { man: Member; energy: number; /** The nine after it. */ next: number[]; /** Points of Team Chemistry. */ chem: number; /** Why it cannot be done. */ no?: string; best: boolean; /** Both start: each takes the post of the other, and nobody sits down. */ move?: true }
/** Everybody he could trade places with, the best first and those who cannot at the end. */
export function changes(s: Season, c: Club, nine: number[], n: number): Change[] {
  const all = crew(s, c), role = all.find((p) => p.number === n)?.role, starts = nine.includes(n), now = chemistry(s, c, nine), best = standIn(s, c, nine, n);
  const list = all.filter((p) => nine.includes(p.number) !== starts).map((man): Change => {
    const next = swapped(nine, n, man.number), can = allowed(s, c, next), out = stuck(s, c, man.number);
    return { man, energy: s.men[c][man.number].energy, next, chem: can ? chemistry(s, c, next) - now : 0, no: can ? undefined : out ? 'Cannot play' : all.some((p) => promised(s, c, p.name) && nine.includes(p.number) && !next.includes(p.number)) ? 'Your word: must start' : locals(s, c, next) < needed(s, c) ? 'Too few local men' : 'Cannot swap', best: man.number === best };
  });
  // A starter may also take the post of another one. Never the goal: a team has one keeper, and he is made for it.
  const posts = starts ? all.filter((p) => p.number !== n && nine.includes(p.number)).map((man): Change => {
    const next = swapped(nine, n, man.number), goal = nine[0] === n || nine[0] === man.number; return { man, energy: s.men[c][man.number].energy, next, chem: 0, no: goal ? NO.keeper : allowed(s, c, next) ? undefined : 'Cannot swap', best: false, move: true };
  }) : [];
  return [...list, ...posts].sort((a, b) => Number(!!a.no) - Number(!!b.no) || Number(b.best) - Number(a.best) || Number(!!a.move) - Number(!!b.move) || Number(b.man.role === role) - Number(a.man.role === role) || (b.energy - a.energy) * (starts ? 1 : -1));
}

/** One implant of a man: worn, for sale, or waiting for one reason. */
export interface Plate { deal: 'fit' | 'second'; name: string; says: string; state: 'worn' | 'open' | 'shut'; /** A word on the plate of one he wears. */ word?: string; why?: string; price: number; /** Overall without it, and with it. */ from: number; to: number; effects: [keyof Attributes, number][]; /** Who wore it before him. */ heirs?: { names: string[]; gives: [keyof Attributes, number][] } }
const pairs = (...l: Partial<Attributes>[]) => l.flatMap((d) => Object.entries(d) as [keyof Attributes, number][]);
/** What an implant is worth to him, on him already or if he had it. No season is needed, so a card in a match can tell it too. */
export type Worth = Pick<Plate, 'deal' | 'name' | 'says' | 'word' | 'from' | 'to' | 'effects' | 'heirs'>;
export function worthOf(p: Member, deal: Plate['deal']): Worth {
  const now = overall(p), without = (worn: Member) => overall({ role: p.role, attr: bare(worn) });
  if (deal === 'fit') {
    const one = IMPLANTS[p.role], w = { deal, name: one.name, says: one.says, effects: pairs(...Object.values(total(p))) };
    return p.implant ? { ...w, word: p.proto ? 'Overclocked' : p.legacy ? 'Legacy' : 'Fitted', from: without({ ...p, second: undefined }), to: now, ...(p.legacy && { heirs: { names: p.legacy, gives: pairs(perks(p.legacy, p.role, p.glory)) } }) } : { ...w, from: now, to: overall(fitted(p)) };
  }
  const two = SECOND[p.role], w = { deal, name: two.name, says: two.says, effects: pairs(two.gain, two.loss) };
  return p.second ? { ...w, word: p.heirloom ? 'Legacy' : 'Fitted', from: without({ ...p, implant: undefined }), to: now, ...(p.heirloom && { heirs: { names: p.heirloom.from, gives: pairs(perks(p.heirloom.from, p.role, p.heirloom.cups)) } }) } : { ...w, from: now, to: overall(doubled(p)) };
}
/** Both his implants, the first one first. A single match knows only the first. */
export function plates(s: Season, c: Club, p: Member, single = false): Plate[] {
  const no = refusal(s, c, 'fit', p.number), l: Plate[] = [{ ...worthOf(p, 'fit'), price: PRICE.fit, ...(p.implant ? { state: 'worn' } : { state: no ? 'shut' : 'open', why: no && about(p.name, NO[no]) }) }];
  if (single) return l;
  const next = later(s, c, p); l.push({ ...worthOf(p, 'second'), price: PRICE.second, ...(p.second ? { state: 'worn' } : { state: next?.shut ? 'shut' : 'open', why: next?.shut }) });
  return l;
}

/** One of his eight numbers. `worn`: how much of it his implants make. `cost`: points for one more, when one can go there now. */
export interface Figure { key: keyof Attributes; name: string; value: number; strong: boolean; worn: number; placed: number; cost?: 1 | 2 }
/** The two of his trade first. */
export function figures(s: Season, c: Club, p: Member, single = false): Figure[] {
  const own = bare(p), put = s.grown?.[p.name!] ?? {}, all = STATS.map(([key, name]): Figure => ({ key, name, value: p.attr[key], strong: STRONG[p.role].includes(key), worn: p.attr[key] - own[key], placed: single ? 0 : put[key] ?? 0, cost: single || stop(s, c, p.number, key) ? undefined : costOf(p.role, key) }));
  return [...STRONG[p.role].map((k) => all.find((q) => q.key === k)!), ...all.filter((q) => !q.strong)];
}

/** A change is worth a word when the other man has this much more left. */
const FRESHER = 10;
/** What is worth doing before the match. An empty list means that nothing waits. */
export type Check = { kind: 'points'; points: number; men: number } | { kind: 'heal'; man: Member; no?: string } | { kind: 'tired'; man: Member; on: Change };
export function checks(s: Season, c: Club, nine: number[], single = false): Check[] {
  if (single) return []; const l: Check[] = [], all = crew(s, c), got = harvest(s), owed = all.map((p) => ready(s, p, got)).filter((n) => n > 0);
  if (owed.length) l.push({ kind: 'points', points: owed.reduce((a, b) => a + b, 0), men: owed.length });
  // One match to miss is one the clinic can give back. A man out for longer misses the next one all the same.
  for (const man of all) { const no = refusal(s, c, 'heal', man.number); if (s.men[c][man.number].miss === 1 && (!no || no === 'money')) l.push({ kind: 'heal', man, no: no && about(man.name, NO[no]) }); }
  // The most tired of the nine, when somebody of his trade is fresher. The keeper has nobody behind him.
  for (const man of nine.map((n) => all.find((p) => p.number === n)!).filter((p) => p.role !== 'Goalkeeper' && s.men[c][p.number].energy < 70).sort((a, b) => s.men[c][a.number].energy - s.men[c][b.number].energy)) {
    const on = changes(s, c, nine, man.number).filter((q) => !q.no && q.man.role === man.role && q.energy >= s.men[c][man.number].energy + FRESHER && !s.men[c][q.man.number].miss).sort((a, b) => b.energy - a.energy)[0]; if (on) { l.push({ kind: 'tired', man, on }); break; }
  }
  return l;
}

/** Where his next point comes from, in a few words. */
export function schooling(s: Season, p: Member): string { const q = standing(s, p); return full(s, p) ? about(p.name, 'As good as he can be before he is 24') : q.free ? '' : `Next point in ${q.next.toLocaleString('en-US')}`; }

/** A man from outside, as he would come: one sold by a club wears his implant already. */
export interface Ware { man: Member; /** Who sells him. Nobody, for a man without a club. */ club?: Club; deal: 'sign' | 'transfer'; price: number; energy: number; miss: number }
export function wares(s: Season): Ware[] {
  const free = offer(s); return [...(free ? [{ man: free, deal: 'sign' as const, price: PRICE.sign, energy: 100, miss: 0 }] : []), ...market(s).map((q): Ware => { const m = s.men[q.club][q.was]; return { man: fitted(q.man), club: q.club, deal: 'transfer', price: PRICE.transfer, energy: m.energy, miss: m.miss }; })];
}
/** One of my twelve, and why he cannot make room for this one. */
export interface Leaver { man: Member; no?: string }
export const leavers = (s: Season, c: Club, w: Ware): Leaver[] => crew(s, c).map((man) => { const no = refusal(s, c, w.deal, w.man.number, man.number); return { man, no: no && no !== 'money' ? about(man.name, NO[no]) : undefined }; });
/** Who should leave unless I say so: a man of the same trade, and the one worth the least. */
export const spared = (l: Leaver[], w: Ware): Leaver => [...l].sort((a, b) => Number(!!a.no) - Number(!!b.no) || Number(b.man.role === w.man.role) - Number(a.man.role === w.man.role) || overall(a.man) - overall(b.man))[0];

/** What the exchange would do, before a credit is spent. Pairs are now, then after. */
export interface Bargain { overall: [number, number]; /** Not known when the exchange breaks a rule of the league. */ chem?: [number, number]; /** What the two of them ask a match. None in a single match. */ wage?: [number, number]; /** Local men among the twelve after it. */ locals: number; left: number; /** His eight numbers, and how far they are from those of the man who leaves. */ stats: Gap[] }
/** What a year changed in him. */
export const moves = (p: Member, was: Member): [string, number, number][] => (Object.keys(p.attr) as (keyof Attributes)[]).filter((k) => p.attr[k] !== was.attr[k]).map((k) => [k, was.attr[k], p.attr[k]]);
/** The men I have sold, over one winter: who they play for, what the year changed, and who stops there. */
export interface Departed { man: Member; club: Club; age: number; moved: [string, number, number][]; done: boolean }
export const departed = (was: Season, s: Season): Departed[] => sales(was).map((b) => { const old = crew(was, b.to).find((p) => p.number === shirt(b.out))!, now = crew(s, b.to).find((p) => p.name === old.name); return { man: now ?? old, club: b.to, age: ageOf(was, old.name)! + (now ? 1 : 0), moved: now ? moves(now, old) : [], done: !now }; });
/** The man of an old line in the hall. One I sold ended in another armour, under the number he had there. */
export const legendOf = (g: { name: string; club: Club }): Member | undefined => { const there = known(g.club).find((p) => p.name === g.name), from = there ? undefined : ALL.flatMap((c) => known(c)).find((p) => p.name === g.name); return there ?? (from && { ...from, number: shirt(from.number) }); };
const gaps = (p: Member, other: Member): Gap[] => [...STRONG[p.role], ...STATS.map(([k]) => k).filter((k) => !STRONG[p.role].includes(k))].map((key) => ({ key, name: STATS.find(([k]) => k === key)![1], value: p.attr[key], by: p.attr[key] - other.attr[key] }));
export function bargain(s: Season, c: Club, w: Ware, out: Member, single = false): Bargain {
  const p = w.man, home = PLAYABLE[c], no = refusal(s, c, w.deal, p.number, out.number);
  return { overall: [overall(out), overall(p)], chem: no && no !== 'money' ? undefined : [side(s, c, s.nine).chemistry ?? 0, chemistryAfter(s, c, p.number, out.number, w.deal)], wage: single ? undefined : [wage(s, out), wage(s, p)], locals: locals(s, c) - Number(local(out, home)) + Number(local(p, home)), left: s.purse[c] - w.price + (w.deal === 'transfer' ? brings(s, c, out.number) : 0), stats: gaps(p, out) };
}

/** Why one of my men is not for sale. */
export const ABOUT: Record<Kept, string> = { keeper: 'The keeper stays', hero: 'The star stays', over: 'His career is over', last: 'His last season', new: 'He just came', banned: 'Suspended', asked: 'He waits for your word', shut: 'The window is closed', sold: 'One sale a season', poor: 'Nobody can pay', useless: 'Nobody needs him', nobody: 'Nobody to replace him' };
/** These are about the day, not about him. */
export const SHUT: ReadonlySet<Kept> = new Set<Kept>(['shut', 'sold']);
const HIS: ReadonlySet<Kept> = new Set<Kept>(['keeper', 'hero', 'over', 'last', 'new', 'banned', 'asked', 'nobody']);
/** One of my twelve on the market. `no`: he can never go, whoever asks. */
export interface Lot { man: Member; bid: Bid | Kept; no?: string }
export const lots = (s: Season): Lot[] => crew(s, ours(s)).map((man) => { const q = bid(s, man.number); return { man, bid: q, ...(typeof q === 'string' && HIS.has(q) && { no: about(man.name, ABOUT[q]) }) }; });
/** Who is looked at until I choose: the cheapest of those somebody would buy. */
export const cheapest = (l: Lot[]): Lot => { const can = l.filter((q) => typeof q.bid !== 'string'), all = can.length ? can : l.filter((q) => !q.no); return [...(all.length ? all : l)].sort((a, b) => overall(a.man) - overall(b.man))[0]; };
/** Somebody of mine could go today. */
export const sellable = (s: Season): boolean => isOpen(s) && !s.buys.some((b) => b.deal === 'sale' && b.day >= 0);
/** What the sale would leave me with. Nothing is sold: `s` is the season as it would be. `meet`: the day I play against him. */
export interface After { s: Season; him: Member; boy: Member; chem: [number, number]; wages: [number, number]; locals: number; credits: number; meet: number; /** The boy next to him. */ stats: Gap[] }
export function afterSale(s: Season, number: number): After | undefined {
  const t = structuredClone(s), c = ours(s), q = bid(s, number), p = crew(s, c).find((v) => v.number === number); if (!p) return undefined; if (typeof q === 'string' || !sell(t, number)) return undefined; const b = t.buys[t.buys.length - 1]; let meet = s.day; while (meet < DAYS && !fixtures(meet, c)[0].includes(q.club)) meet++;
  const boy = crew(t, c).find((v) => v.number === b.number)!; return { s: t, him: crew(t, q.club).find((v) => v.number === shirt(number))!, boy, stats: gaps(boy, p), chem: [side(s, c, s.nine).chemistry ?? 0, side(t, c, t.nine).chemistry ?? 0], wages: [payroll(s, c), payroll(t, c)], locals: locals(t, c), credits: t.purse[c], meet };
}

/** Who is for sale today. Nobody: when somebody will be. */
export function goods(s: Season, single = false): { count: number; word: string } {
  const count = (offer(s) ? 1 : 0) + (isOpen(s) ? market(s).length : 0), wait = WINDOW[0] - s.day; return { count, word: count ? '' : !single && wait > 0 ? `Opens in ${wait} ${wait === 1 ? 'day' : 'days'}` : 'Nobody today' };
}
