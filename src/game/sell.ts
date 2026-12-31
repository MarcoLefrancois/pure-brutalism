import type { Question } from './ask';
import { WINDOW, everybody, worth, type Sale } from '../core/purse';
import { PLAYABLE } from '../core/invited';
import type { Club, Season } from '../core/season';
import type { Member } from '../core/squads';
import { ageOf } from '../core/years';
import { overall } from '../core/overall';
import { ABOUT, SHUT, afterSale, type Lot } from './choices';
import { el, gauge, many, money } from './parts';
import { byLine, large } from './locker-room';
import { before, bill, caption, facing, mine, numbers, stand } from './market';
import { worn } from './roster';
import { about } from '../core/women';

/** The other side of the market: my twelve and what each would bring, the club that wants the one chosen, and what I am left with. Drawn here. What can be done comes from choices.ts, and season.ts does it. */
export interface Selling {
  s: Season; me: Club; nine: number[]; lots: Lot[]; /** The one looked at. */ on: Lot;
  button(text: string, go: () => void, cls?: string): HTMLElement;
  look(n: number): void;
}
/** My twelve. The price is lit when a club pays it today. */
function men(q: Selling): HTMLElement {
  const { s, me, lots, on } = q, box = el('div', '', 'lk-left'), wait = WINDOW[0] - s.day;
  box.append(caption('Who do you sell?', on.bid === 'sold' ? 'One sale a season, and it is done.' : on.bid === 'shut' ? (wait > 0 ? `Opens on day ${WINDOW[0] + 1}, for two days.` : 'Closed until next season.') : `One a season. ${s.day === WINDOW[1] ? 'Last day.' : 'Today and tomorrow.'}`));
  box.append(byLine(s, me, q.nine, (p) => {
    const l = lots.find((v) => v.man.number === p.number)!, bid = l.bid, word = typeof bid !== 'string' ? `To ${PLAYABLE[bid.club].short}` : bid === 'useless' ? 'No taker' : SHUT.has(bid) ? p.role : about(p.name, ABOUT[bid]);
    return mine(s, me, p, q.button('', () => q.look(p.number), 'lk-tile'), { on: l === on, word, no: l.no, tag: [money(worth(p)), typeof bid === 'string' ? 'idle' : 'pay'] });
  })); return box;
}
/** The offer, and what it changes. No offer: what he is worth, and why nobody pays it. */
function deal(q: Selling): HTMLElement {
  const { s, me, on } = q, p = on.man, m = s.men[me][p.number], side = el('div', '', 'lk-side'), bid = on.bid;
  if (typeof bid === 'string') {
    const who = el('div', '', 'lk-who'), head = el('header'), left = el('p', '', 'lk-energy'), price = el('div', '', 'mk-worth'), why = el('div', '', 'lk-why'), gone = s.buys.find((b): b is Sale => b.deal === 'sale' && b.day >= 0);
    head.append(el('h3', p.name), el('small', [p.role, ageOf(s, p.name), p.from].filter(Boolean).join(', '))); left.append(el('span', 'Energy'), gauge(m.energy), el('b', String(m.energy))); who.append(large(s, me, p), head, left); if (m.miss) { const n = el('p', '', 'lk-state'); n.append(el('span', `Hurt. Out for ${many(m.miss, 'match', 'matches')}`, 'loss')); who.append(n); }
    price.append(el('span', 'Worth today'), el('b', money(worth(p)))); why.append(el('b', about(p.name, ABOUT[bid])), el('p', bid === 'poor' ? `Somebody wants ${about(p.name, 'him')}, but nobody has the credits.${s.day < WINDOW[1] ? ' The clubs are paid tonight: ask again tomorrow.' : ''}` : bid === 'useless' ? about(p.name, 'Every club has men as good as him.') : gone && bid === 'sold' ? `${everybody(s, me).find((v) => v.number === gone.out)!.name} went to ${PLAYABLE[gone.to].short} for ${money(gone.paid)}.` : about(p.name, 'His price follows his Overall, implant included.'))); side.append(who, price, why); return side;
  }
  const a = afterSale(s, p.number)!, kit = worn(p), duo = facing({ s: a.s, me, club: bid.club, man: a.him, tag: `To ${PLAYABLE[bid.club].short}`, cls: 'sold' }, { s: a.s, me, club: me, man: a.boy, tag: 'Comes up', cls: 'good' }); duo.classList.add('mk-off');
  side.append(duo, before([{ name: 'Overall', was: overall(p), now: overall(a.boy) }, { name: 'Chemistry', was: a.chem[0], now: a.chem[1] }, { name: 'Wages', was: a.wages[0], now: a.wages[1], up: -1 }], a.locals), numbers(a.stats), el('p', `You meet ${p.name} again ${a.meet === s.day ? 'tonight' : `on day ${a.meet + 1}`}${kit.length ? `, with ${about(p.name, 'his')} ${kit.length > 1 ? 'implants' : 'implant'}` : ''}.`, 'mk-again'), bill(s.purse[me], 0, bid.price)); return side;
}
export function parting(s: Season, me: Club, p: Member, bid: { club: Club; price: number }, then: () => void): Question {
  const a = afterSale(s, p.number)!; return { head: `Sell ${p.name}?`, text: `${about(p.name, 'He leaves for good')}, for ${PLAYABLE[bid.club].short}. ${a.boy.name} takes ${about(p.name, 'his')} place.`, facts: [['Price', money(bid.price)], ['Credits', `${money(s.purse[me])} › ${money(a.credits)}`]], go: `Sell, ${money(bid.price)}`, lost: true, then };
}
export const sellRoom = (q: Selling): HTMLElement => stand(q.me, 'mk-sell', men(q), deal(q));
