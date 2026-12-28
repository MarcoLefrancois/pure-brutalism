import { shirtOf, IMPLANTS, SECOND, total, type Attributes, type Member, type Role } from '../core/squads';
import { perks } from '../core/gear';
import { SEASONED, standing } from '../core/growth';
import { PRICE, crew, refusal } from '../core/purse';
import { fatherOf } from '../core/relief';
import { PRIZE, SAD, goalOf, met, missedAfter, reached, type Goal } from '../core/goals';
import { PLACES, SCAR, type Scar } from '../core/scars';
import { AID, CLUBS, aided, allowed, over, rivals, states, type Club, type Season } from '../core/season';
import { face, pictured } from './versus';
import { about } from '../core/women';

/** What the rooms, the card and the choices share about a man: where he plays, who can stand in for him, what he wears. */
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };
export const SLOTS = ['Neural', 'Core', 'Limbs'] as const;
export type Slot = (typeof SLOTS)[number];
/** Where the implant of each trade goes, and where the second one goes after it. The third place is for other trades. */
export const PLACE: Record<Role, Slot> = { Goalkeeper: 'Limbs', Tank: 'Core', Enforcer: 'Core', Disruptor: 'Limbs', Playmaker: 'Neural', Striker: 'Limbs' };
export const AFTER: Record<Role, Slot> = { Goalkeeper: 'Neural', Tank: 'Limbs', Enforcer: 'Limbs', Disruptor: 'Neural', Playmaker: 'Limbs', Striker: 'Neural' };
/** The nine by the place they hold, which is not always their trade. */
export const ROWS = ['DEFENSE', 'MIDFIELD', 'ATTACK'] as const;
/** The nine after two men trade places, whichever of them is on the floor. */
export function swapped(nine: number[], a: number, b: number): number[] { const [off, on] = nine.includes(a) ? [a, b] : [b, a]; return nine.map((q) => (q === off ? on : q)); }
/** Who trades places with him best: same trade first, then the freshest to come in, or the most tired to go out. Nobody when no change is allowed. */
export function standIn(s: Season, c: Club, nine: number[], n: number): number | undefined {
  const all = crew(s, c), st = states(s, c), role = all.find((p) => p.number === n)?.role, starts = nine.includes(n); if (st[n] === 'grave' || st[n] === 'banned' || st[n] === 'kept' || st[n] === 'over') return undefined;
  return all.filter((p) => nine.includes(p.number) !== starts && allowed(s, c, swapped(nine, n, p.number))).sort((p, q) => Number(q.role === role) - Number(p.role === role) || (s.men[c][q.number].energy - s.men[c][p.number].energy) * (starts ? 1 : -1))[0]?.number;
}
export const fuel = (energy: number): 'low' | 'tired' | 'fresh' => (energy < 40 ? 'low' : energy < 70 ? 'tired' : 'fresh');

/** What he wears, the first one first. */
export const worn = (p: Member): string[] => [p.implant, p.second].filter((v) => v !== undefined);
export function portrait(p: Member, club: number, s: Season | undefined): HTMLElement { const f = el('span', '', 'face'); if (pictured(p, club)) f.style.backgroundImage = `url("${face(p.name!, club, s)}")`; else { f.textContent = String(shirtOf(p)); f.dataset.club = String(club); } f.setAttribute('aria-hidden', 'true'); return f; }

/** Whose son he is, in the words of a card. Nothing for the others. */
export const sonOf = (name?: string): string => { const f = fatherOf(name); return f ? `Son of ${f}` : ''; };
/** Who got the help of the league when this season ended, for the report of the winter. */
export function helped(was: Season, me: Club): string {
  const l = aided(was), at = l.indexOf(me), sum = AID.credits.toLocaleString('en-US'), [a, b] = l.map((c) => CLUBS[c].short);
  return at < 0 ? `The league gives ${sum} credits to each of its last two clubs: ${a} and ${b}.` : `You finished ${at ? '6th' : '5th'}. The league gives ${sum} credits to each of its last two clubs: you and ${at ? a : b}.`;
}
const NTH = ['1st', '2nd', '3rd', '4th', '5th', '6th'], of = (n: number, one: string, more: string) => `${n} ${n === 1 ? one : more}`;
/** What a goal asks for, in the words of the club. */
export function wish(g: Goal): string {
  switch (g.kind) {
    case 'wins': return `Win ${of(g.need, 'match', 'matches')}`;
    case 'place': return `Finish ${NTH[g.need - 1]} or better`;
    case 'final': return 'Play in the final';
    case 'title': return 'Win the cup';
    case 'row': return `Win ${g.need} matches in a row`;
    case 'home': return `Win ${of(g.need, 'match', 'matches')} at home`;
    case 'beat': return `Beat ${CLUBS[g.foe!].short}${g.need > 1 ? ' twice' : ''}`;
    case 'margin': return `Win a match by ${g.need} points or more`;
    case 'crane': return `Send ${g.need} men to the crane`;
    case 'young': return `${g.need} goals from one player of 24 or less`;
    case 'trophy': return `Bring home ${g.need > 1 ? `${g.need} of the four trophies` : 'one of the four trophies'}`;
    case 'crowd': return `End the season with a Crowd Hype of ${g.need}`;
  }
}
/** How far my club is with it, in a few words. */
export function sofar(s: Season, c: Club, g: Goal): string {
  if (met(s, c, g)) return 'Reached'; if (over(s)) return 'Missed'; const n = reached(s, c, g);
  switch (g.kind) {
    case 'place': return s.day ? `${NTH[n - 1]} now` : 'Not started'; case 'final': return s.day ? `${NTH[reached(s, c, { kind: 'place', need: 1, risk: 0 }) - 1]} now, the first 2 play it` : 'Not started'; case 'title': case 'trophy': return 'Decided after the final';
    case 'wins': case 'home': return `${n} of ${of(g.need, 'win', 'wins')}`; case 'beat': return `${n} of ${of(g.need, 'win', 'wins')}`; case 'row': return `Best run: ${n} of ${g.need}`;
    case 'margin': return `Best: ${n} of ${g.need} points`; case 'crane': return `${n} of ${g.need} men`; case 'young': return `Best: ${n} of ${g.need} goals`; case 'crowd': return `${n} now`;
  }
}
export const prizeOf = (g: Goal): string => `${PRIZE[g.risk].toLocaleString('en-US')} credits`;
/** What became of the goals when this season ended, for the report of the winter: mine, then theirs. Nothing for a season without goals. */
export function judged(was: Season, me: Club): string[] {
  if (!was.aims) return []; const g = goalOf(was, me), l = rivals(was).filter((c) => { const q = goalOf(was, c); return !!q && met(was, c, q); }).map((c) => CLUBS[c].short), n = missedAfter(was, me);
  return [
    g ? `${wish(g)}: ${met(was, me, g) ? `reached. The club gives you ${prizeOf(g)}.` : 'missed. You lose no credits.'}` : '',
    g && n >= SAD.after ? `That is ${n} in a row. The crowd has had enough: Crowd Hype starts at ${SAD.hype}.` : g && n === SAD.after - 1 ? `That is ${n} in a row. One more and the crowd starts the season at ${SAD.hype}.` : '',
    l.length ? `${l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}` : l[0]} reached ${l.length > 1 ? 'theirs' : 'its own'}.` : 'None of the other clubs reached its own.',
  ].filter(Boolean);
}
/** What a scar costs and gives, in the words of a card. */
export const toll = (q: Scar): string => `${PLACES[q.place]} −${SCAR.loss}, AGR +${SCAR.gain}`;
/** Every scar he carries: where, who, when. */
export function carved(l: Scar[]): HTMLElement[] { return l.map((q) => { const d = el('p', '', 'scar'); d.append(el('b', `BAD ${q.place.toUpperCase()}`), el('span', `${q.by}, ${CLUBS[q.foe].short}, ${2075 + q.year}. ${toll(q)}`)); return d; }); }

export interface SmallBadge { text: string; kind: 'hurt' | 'bond' | 'bad' | 'warn' | 'info' }

/** What the second place waits for. `shut`: the one reason why not yet. `price`: what it costs, once nothing else is missing, or the way to pay it. */
export interface Later { word: string; shut?: string; price?: string | HTMLElement }
/** Nothing when he wears it already. Only one reason is ever given, the first that holds. */
export function later(s: Season, c: Club, p: Member): Later | undefined {
  const no = refusal(s, c, 'second', p.number), locked = (shut: string): Later => ({ word: 'Locked', shut });
  switch (no) {
    case 'done': return undefined; case undefined: return { word: 'Open', price: `${shown(PRICE.second)} CR` }; case 'first': return locked('First implant first'); case 'season': return locked('Next season: one implant a season for each man');
    case 'green': return locked(`${shown(SEASONED - standing(s, p).total)} more experience`); case 'money': return { word: 'Open', shut: `${shown(PRICE.second - s.purse[c])} credits short of ${shown(PRICE.second)}` }; default: return locked(about(p.name, no === 'watched' ? 'The league took his first one' : 'His career is over'));
  }
}
/** The three places of a man, the same on every screen. A price is written on the place it would fill. */
export function slots(p: Member, next?: Later, price?: string | HTMLElement): { slot: Slot; state: 'lit' | 'open' | 'shut'; word: string }[] {
  const cost = (word: string, v?: string | HTMLElement) => (typeof v === 'string' ? `${word} · ${v}` : word);
  return SLOTS.map((slot) => slot === PLACE[p.role] ? { slot, state: p.implant ? 'lit' : 'open', word: !p.implant ? cost('Empty', price) : p.proto ? 'Overclocked' : p.legacy ? 'Legacy' : 'Fitted' } : slot === AFTER[p.role] ? { slot, state: p.second ? 'lit' : next?.word === 'Open' ? 'open' : 'shut', word: p.second ? (p.heirloom ? 'Legacy' : 'Fitted') : next ? cost(next.word, next.price) : 'Not fitted' } : { slot, state: 'shut', word: about(p.name, 'Not his trade') });
}
/** The three places, a way to pay on the one it opens, then what goes in the first and in the second, each under its own. The second is told only when there is something to say about it. */
export function socket(p: Member, price?: string | HTMLElement, next?: Later): HTMLElement[] {
  const list = (l: Partial<Attributes>, cls: string) => Object.entries(l).map(([k, v]) => el('span', `${v > 0 ? '+' : '−'}${Math.abs(v)} ${k}`, cls));
  const piece = (name: string, says: string, { gain, loss }: { gain: Partial<Attributes>; loss: Partial<Attributes> }, cls: string) => { const d = el('div', '', `gear ${cls}`.trim()), sum = el('p', '', 'sum'); sum.append(...list(gain, 'gain'), ...list(loss, 'loss')); d.append(el('b', name), el('p', says, 'does'), sum); return d; };
  const first = piece(IMPLANTS[p.role].name, IMPLANTS[p.role].says, total(p), p.implant ? 'lit' : ''), two = SECOND[p.role], second = p.second || next?.shut || next?.price ? piece(two.name, next?.shut ?? two.says, two, p.second ? 'lit' : next?.price ? '' : 'wait') : undefined;
  const own = (on: HTMLElement, from: string[], cups?: string[]) => { const line = el('p', `From ${from.join(', then ')}: `, 'sum'); line.append(...list(perks(from, p.role, cups), 'gain')); on.append(line); };
  if (p.implant && p.legacy) own(first, p.legacy, p.glory); if (second && p.heirloom) own(second, p.heirloom.from, p.heirloom.cups);
  const all = slots(p, next, price), pair = el('div', '', `gears${second ? ' both' : ''}`); for (const v of all) if (v.slot === PLACE[p.role]) pair.append(first); else if (v.slot === AFTER[p.role] && second) pair.append(second);
  return [...all.map((v) => { const d = el('div', '', `socket ${v.state}`); const way = v.slot === PLACE[p.role] ? price : v.slot === AFTER[p.role] ? next?.price : undefined; d.append(el('b', `[ ${v.slot} ]`), way instanceof HTMLElement ? way : el('small', v.word)); return d; }), pair];
}

const shown = (n: number) => n.toLocaleString('en-US');
