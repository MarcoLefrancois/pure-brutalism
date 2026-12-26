import { chemistry } from '../core/bond';
import { bare, perks } from '../core/gear';
import { costOf, full, harvest, ready, standing, stop } from '../core/growth';
import { PRICE, WINDOW, crew, isOpen, market, offer, refusal, type Refusal } from '../core/purse';
import { allowed, locals, needed, states, type Club, type Season } from '../core/season';
import { IMPLANTS, SECOND, STRONG, doubled, fitted, total, type Attributes, type Member } from '../core/squads';
import { overall } from './overall';
import { later, standIn, swapped } from './roster';
import { STATS } from './versus';

/** What the locker room can offer, and why not. Nothing is drawn here, and no rule is written twice: every refusal is the one the game gives. */
export const NO: Record<Refusal, string> = { money: 'Not enough credits', done: '', needless: 'Not hurt', keeper: 'The keeper stays', gone: 'Not available', hero: 'The crowd would riot', quota: 'Too few local men', over: 'His career is over', late: 'No time before this match', watched: 'The league took his', first: 'First implant first', season: 'Next season', green: 'Not enough experience' };

/** He cannot play the next match, whatever I do with the nine. */
export const stuck = (s: Season, c: Club, n: number): boolean => ['grave', 'banned', 'over'].includes(states(s, c)[n]);

/** A man on the other side, and what trading places with him would do. */
export interface Change { man: Member; energy: number; /** The nine after it. */ next: number[]; /** Points of Team Chemistry. */ chem: number; /** Why it cannot be done. */ no?: string; best: boolean }
/** Everybody he could trade places with, the best first and those who cannot at the end. */
export function changes(s: Season, c: Club, nine: number[], n: number): Change[] {
  const all = crew(s, c), role = all.find((p) => p.number === n)?.role, starts = nine.includes(n), now = chemistry(s, c, nine), best = standIn(s, c, nine, n);
  const list = all.filter((p) => nine.includes(p.number) !== starts).map((man): Change => {
    const next = swapped(nine, n, man.number), can = allowed(s, c, next), out = stuck(s, c, man.number);
    return { man, energy: s.men[c][man.number].energy, next, chem: can ? chemistry(s, c, next) - now : 0, no: can ? undefined : out ? 'Cannot play' : locals(s, c, next) < needed(s, c) ? 'Too few local men' : 'Cannot swap', best: man.number === best };
  });
  return list.sort((a, b) => Number(!!a.no) - Number(!!b.no) || Number(b.best) - Number(a.best) || Number(b.man.role === role) - Number(a.man.role === role) || (b.energy - a.energy) * (starts ? 1 : -1));
}

/** One implant of a man: worn, for sale, or waiting for one reason. */
export interface Plate { deal: 'fit' | 'second'; name: string; says: string; state: 'worn' | 'open' | 'shut'; /** A word on the plate of one he wears. */ word?: string; why?: string; price: number; /** Overall without it, and with it. */ from: number; to: number; effects: [keyof Attributes, number][]; /** Who wore it before him. */ heirs?: { names: string[]; gives: [keyof Attributes, number][] } }
const pairs = (...l: Partial<Attributes>[]) => l.flatMap((d) => Object.entries(d) as [keyof Attributes, number][]);
/** Both his implants, the first one first. A single match knows only the first. */
export function plates(s: Season, c: Club, p: Member, single = false): Plate[] {
  const now = overall(p), without = (worn: Member) => overall({ role: p.role, attr: bare(worn) }), one = IMPLANTS[p.role], two = SECOND[p.role], no = refusal(s, c, 'fit', p.number), l: Plate[] = [];
  const first = { deal: 'fit' as const, name: one.name, says: one.says, price: PRICE.fit, effects: pairs(...Object.values(total(p))) };
  l.push(p.implant ? { ...first, state: 'worn', word: p.proto ? 'Overclocked' : p.legacy ? 'Legacy' : 'Fitted', from: without({ ...p, second: undefined }), to: now, ...(p.legacy && { heirs: { names: p.legacy, gives: pairs(perks(p.legacy, p.role, p.glory)) } }) }
    : { ...first, state: no ? 'shut' : 'open', why: no && NO[no], from: now, to: overall(fitted(p)) });
  if (single) return l;
  const next = later(s, c, p), second = { deal: 'second' as const, name: two.name, says: two.says, price: PRICE.second, effects: pairs(two.gain, two.loss) };
  l.push(p.second ? { ...second, state: 'worn', word: p.heirloom ? 'Legacy' : 'Fitted', from: without({ ...p, implant: undefined }), to: now, ...(p.heirloom && { heirs: { names: p.heirloom.from, gives: pairs(perks(p.heirloom.from, p.role, p.heirloom.cups)) } }) }
    : { ...second, state: next?.shut ? 'shut' : 'open', why: next?.shut, from: now, to: overall(doubled(p)) });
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
  for (const man of all) { const no = refusal(s, c, 'heal', man.number); if (s.men[c][man.number].miss === 1 && (!no || no === 'money')) l.push({ kind: 'heal', man, no: no && NO[no] }); }
  // The most tired of the nine, when somebody of his trade is fresher. The keeper has nobody behind him.
  for (const man of nine.map((n) => all.find((p) => p.number === n)!).filter((p) => p.role !== 'Goalkeeper' && s.men[c][p.number].energy < 70).sort((a, b) => s.men[c][a.number].energy - s.men[c][b.number].energy)) {
    const on = changes(s, c, nine, man.number).filter((q) => !q.no && q.man.role === man.role && q.energy >= s.men[c][man.number].energy + FRESHER && !s.men[c][q.man.number].miss).sort((a, b) => b.energy - a.energy)[0]; if (on) { l.push({ kind: 'tired', man, on }); break; }
  }
  return l;
}

/** Where his next point comes from, in a few words. */
export function schooling(s: Season, p: Member): string { const q = standing(s, p); return full(s, p) ? 'As good as he can be before he is 24' : q.free ? '' : `Next point in ${q.next.toLocaleString('en-US')}`; }

/** Who is for sale today. Nobody: when somebody will be. */
export function goods(s: Season, single = false): { count: number; word: string } {
  const count = (offer(s) ? 1 : 0) + (isOpen(s) ? market(s).length : 0), wait = WINDOW[0] - s.day; return { count, word: count ? '' : !single && wait > 0 ? `Opens in ${wait} ${wait === 1 ? 'day' : 'days'}` : 'Nobody today' };
}
