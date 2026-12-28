import type { Question } from './ask';
import { WINDOW, everybody, worth, type Sale } from '../core/purse';
import { PLAYABLE } from '../core/invited';
import { QUOTA, type Club, type Season } from '../core/season';
import type { Member } from '../core/squads';
import { shirtOf } from '../core/squads';
import { ageOf } from '../core/years';
import { overall } from '../core/overall';
import { ABOUT, SHUT, afterSale, type Lot } from './choices';
import { compared, el, gauge, heading, keyed, many, money, rated, shut, signed, tone } from './parts';
import { worn } from './roster';
import { about } from '../core/women';

/** The other side of the market: one of my men, the club that wants him, and what I am left with. Drawn here. What can be done comes from choices.ts, and season.ts does it. */
export interface Selling {
  s: Season; me: Club; lots: Lot[]; /** The one looked at. */ on: Lot;
  button(text: string, go: () => void, cls?: string): HTMLElement;
  look(n: number): void; card(): void;
}
/** One man who changes places: his face, where he goes, and one line about it. */
function move(s: Season, p: Member, club: Club, head: string, note: string, by: string, cls: string): HTMLElement {
  const d = el('div', '', `move ${cls}`), t = el('span', '', 'in'); d.dataset.club = String(club); t.append(el('small', head), el('b', p.name), el('small', note, 'note')); d.append(rated(s, p, club), t, el('em', by, cls === 'in-place' ? tone(parseInt(by.replace('−', '-'), 10)) : '')); return d;
}
/** My twelve, each with what he would bring today. */
function men(q: Selling): HTMLElement {
  const { s, me, lots, on } = q, box = el('section', '', 'panel-steel shop selling'), d = el('div', '', 'caption'), outs = el('div', '', 'outs'), wait = WINDOW[0] - s.day;
  d.append(el('h3', 'Who do you sell?'), el('small', typeof on.bid === 'string' && SHUT.has(on.bid) ? (on.bid === 'sold' ? 'One sale a season, and it is done' : wait > 0 ? `Opens in ${many(wait, 'day', 'days')}` : 'Closed until next season') : `${s.day === WINDOW[1] ? 'Last day' : `Days ${WINDOW[0] + 1} and ${WINDOW[1] + 1}`}: one a season`));
  outs.append(...lots.map((l) => {
    const n = l.man.number, b = keyed(q.button('', () => q.look(n), 'mate leaver'), String(n)), t = el('span', '', 'in'), no = l.no ?? (typeof l.bid === 'string' && !SHUT.has(l.bid) ? about(l.man.name, ABOUT[l.bid]) : ''); t.append(el('b', l.man.name), el('small', no || money(worth(l.man)), no ? 'no' : 'pay')); b.append(rated(s, l.man, me), t);
    b.setAttribute('aria-pressed', String(l === on)); if (l.no) shut(b); else b.append(gauge(s.men[me][n].energy)); return b;
  })); box.append(d, outs);
  // The small cards of a phone have no room for a reason: it goes under them.
  const why = new Map<string, string[]>(); for (const l of lots) if (l.no) why.set(l.no, [...(why.get(l.no) ?? []), l.man.name!]); if (why.size) box.append(el('p', [...why].map(([no, names]) => `${no}: ${names.join(', ')}`).join('. '), 'stays')); return box;
}
/** The offer, and what it changes. */
function deal(q: Selling): HTMLElement {
  const { s, me, on } = q, p = on.man, m = s.men[me][p.number], side = el('section', '', 'panel-steel dossier terms offer-side'), lines = [el('p', [p.role, ageOf(s, p.name), p.from].filter(Boolean).join(', '))]; if (m.miss) lines.push(el('p', `Hurt. Out for ${many(m.miss, 'match', 'matches')}`, 'loss'));
  side.append(heading(s, p, me, m.energy, lines, q.button('', () => q.card(), 'portrait'))); const bid = on.bid, gone = s.buys.find((b): b is Sale => b.deal === 'sale' && b.day >= 0);
  const say = (text: string, price: number) => { const d = el('div', '', 'against'); d.append(el('b', text), el('b', money(price), 'pay')); return d; };
  if (typeof bid === 'string') { side.append(say(SHUT.has(bid) ? 'Worth today' : about(p.name, ABOUT[bid]), worth(p)), el('p', bid === 'poor' ? `Somebody wants ${about(p.name, 'him')}, but nobody has the credits.${s.day < WINDOW[1] ? ' The clubs are paid tonight: ask again tomorrow.' : ''}` : bid === 'useless' ? about(p.name, 'Every club has men as good as him.') : gone && bid === 'sold' ? `${everybody(s, me).find((v) => v.number === gone.out)!.name} went to ${PLAYABLE[gone.to].short} for ${money(gone.paid)}.` : about(p.name, 'His price follows his Overall, implant included.'))); return side; }
  const a = afterSale(s, p.number)!, { short } = PLAYABLE[bid.club], better = overall(p) - overall(bid.gone), gap = overall(a.boy) - overall(p); side.dataset.club = String(bid.club); side.append(say(`${short} pay`, bid.price));
  const moves = el('div', '', 'moves'), kit = worn(p); moves.append(move(s, a.him, bid.club, `${short}, No. ${shirtOf(a.him)}`, `${bid.gone.name} makes room${kit.length ? `. Takes ${about(p.name, 'his')} ${kit.join(' and ')}` : ''}`, `${signed(better)} for them`, 'away'), move(s, a.boy, me, about(p.name, 'Takes his place'), [a.boy.role, ageOf(a.s, a.boy.name)].join(', '), signed(gap), 'in-place')); side.append(moves, compared(a.stats));
  const facts = el('dl', '', 'facts'), fact = (name: string, v: string, cls = '') => { const d = el('div'); d.append(el('dt', name), el('dd', v, cls)); facts.append(d); };
  fact('Team chemistry', `${a.chem[0]} › ${a.chem[1]}`, tone(a.chem[1] - a.chem[0])); fact('Wages a match', `${a.wages[0]} › ${a.wages[1]}`, tone(a.wages[0] - a.wages[1])); fact(`Local men, min ${QUOTA.twelve}`, String(a.locals)); fact('Credits after', money(a.credits), 'gain'); side.append(facts);
  const again = el('p', `You meet ${p.name} again ${a.meet === s.day ? 'tonight' : `on day ${a.meet + 1}`}.`, 'again'); moves.before(again); return side;
}
export function parting(s: Season, me: Club, p: Member, bid: { club: Club; price: number }, then: () => void): Question {
  const a = afterSale(s, p.number)!; return { head: `Sell ${p.name}?`, text: `${about(p.name, 'He leaves for good')}, for ${PLAYABLE[bid.club].short}. ${a.boy.name} takes ${about(p.name, 'his')} place.`, facts: [['Price', money(bid.price)], ['Credits', `${money(s.purse[me])} › ${money(a.credits)}`]], go: `Sell, ${money(bid.price)}`, lost: true, then };
}
export const sellRoom = (q: Selling): HTMLElement[] => [men(q), deal(q)];
