import { paying, type Question } from './ask';
import { PLAYABLE } from '../core/invited';
import { WINDOW, brings, coming } from '../core/purse';
import { QUOTA, isFinal, type Club, type Season } from '../core/season';
import { overall } from '../core/overall';
import type { Member } from '../core/squads';
import { ageOf } from '../core/years';
import { bargain, leavers, plates, type Leaver, type Ware } from './choices';
import { NAMES, el, gauge, keyed, many, money, shut, signed, tone, type Gap } from './parts';
import { byLine, large } from './locker-room';
import { painting } from './poster';
import { portrait, worn } from './roster';
import { about } from '../core/women';

/** The market, one man in and one man out: who is for sale and who comes next, my twelve where they stand in LOCKER, and what the exchange does. Drawn here, dressed by lockers.css and markets.css. What can be done comes from choices.ts, and season.ts does it. */
export interface Market {
  s: Season; me: Club; foe: Club; nine: number[]; goods: Ware[]; /** The one looked at. */ on: Ware; /** The man who leaves for him. */ out: Leaver;
  button(text: string, go: () => void, cls?: string): HTMLElement;
  look(n: number): void; leave(n: number): void;
}
const from = (w: Ware) => (w.club === undefined ? 'Free agent' : PLAYABLE[w.club].short);
const facts = (p: Member, s: Season) => [p.role, ageOf(s, p.name), p.from].filter(Boolean).join(', ');
/** In the colours of his club, or in plain steel when he has none. */
const dressed = <T extends HTMLElement>(e: T, c?: Club): T => { if (c === undefined) e.classList.add('mk-loose'); else e.dataset.club = String(c); return e; };
export const caption = (head: string, note: string): HTMLElement => { const d = el('div', '', 'mk-cap'); d.append(el('h3', head), el('small', note)); return d; };
const worthy = (p: Member): HTMLElement => { const n = el('strong', String(overall(p))); n.setAttribute('aria-label', `Overall ${overall(p)}`); return n; };
const named = (...l: HTMLElement[]): HTMLElement => { const d = el('span', '', 'lk-name'); d.append(...l); return d; };

/** One of my twelve. `no`: why he stays; his face goes dark, and the reason stands where his role was. */
export function mine(s: Season, me: Club, p: Member, b: HTMLElement, q: { on: boolean; word: string; tag?: [string, string]; no?: string }): HTMLElement {
  keyed(b, String(p.number)).append(portrait(p, me, s), worthy(p)); if (q.tag && !q.no) b.append(el('em', ...q.tag)); b.append(named(el('b', p.name), el('small', q.no ?? q.word), gauge(s.men[me][p.number].energy)));
  b.setAttribute('aria-pressed', String(q.on)); if (q.no) { b.classList.add('off'); shut(b); } return b;
}

/** The clubs sell: everybody side by side. */
function stalls(q: Market): HTMLElement {
  const { s, me, goods, on } = q, row = el('div', '', 'mk-row');
  row.append(...goods.map((w) => {
    const b = dressed(keyed(q.button('', () => q.look(w.man.number), 'mk-ware mk-pick'), String(w.man.number)), w.club); b.append(portrait(w.man, w.club ?? me, s), worthy(w.man), el('em', money(w.price), s.purse[me] < w.price ? 'idle' : 'pay')); if (w.miss) b.append(el('em', `Out ${w.miss}`, 'late'));
    b.append(named(el('b', w.man.name), el('small', w.man.role), el('small', from(w), 'club'))); b.setAttribute('aria-pressed', String(w === on)); return b;
  })); return row;
}
/** One man, on his own poster, and who comes on the days that follow: to wait is a choice too. */
function poster(q: Market): HTMLElement {
  const { s, me, on } = q, p = on.man, box = el('div', '', 'mk-top'), b = dressed(keyed(q.button('', () => q.look(p.number), 'mk-one mk-pick'), String(p.number)), on.club), say = el('span', '', 'mk-say'), n = worthy(p), next = coming(s).filter((v) => v.day > s.day), days = [...new Set(next.map((v) => v.day))].slice(0, 3);
  n.className = 'lk-ov'; n.append(el('small', 'Overall')); say.append(el('small', from(on)), el('b', p.name), el('small', facts(p, s)), el('em', money(on.price), s.purse[me] < on.price ? 'idle' : 'pay')); if (on.miss) say.append(el('em', `Out ${on.miss}`, 'late')); b.append(painting(s, on.club ?? me, p), say, n); b.setAttribute('aria-pressed', 'true'); box.append(b); if (!days.length) return box;
  const then = el('div', '', 'mk-next'); for (const day of days) {
    const l = next.filter((v) => v.day === day), clubs = l.filter((v) => v.club !== undefined), d = el('div', '', 'mk-day'); d.append(el('h3', `Day ${day + 1}`));
    if (clubs.length) { const faces = el('span', '', 'mk-faces'); faces.append(...clubs.slice(0, 4).map((v) => portrait(v.man, v.club!, s))); d.append(faces, named(el('b', `${many(clubs.length, 'club sells', 'clubs sell')}`), el('small', `${money(clubs[0].price)} each`))); }
    else d.append(portrait(l[0].man, me, s), worthy(l[0].man), named(el('b', l[0].man.name), el('small', `${l[0].man.role}, ${money(l[0].price)}`))); then.append(d);
  } box.append(then); return box;
}
function shop(q: Market): HTMLElement {
  const { s, me, on, out } = q, box = el('div', '', 'lk-left'), l = leavers(s, me, on), him = about(on.man.name, 'him');
  box.append(caption('For sale', on.club !== undefined ? `One man from each club. ${s.day === WINDOW[1] ? 'Last day.' : 'Today and tomorrow.'}` : isFinal(s) ? 'No club. The last one of the season.' : `No club. Pass, and ${PLAYABLE[q.foe].short} may sign ${him}.`), q.goods.length > 1 ? stalls(q) : poster(q), caption('Who leaves?', 'One in, one out. Overall gained.'));
  box.append(byLine(s, me, q.nine, (p) => { const v = l.find((k) => k.man.number === p.number)!, by = overall(on.man) - overall(p), m = s.men[me][p.number], b = mine(s, me, p, q.button('', () => q.leave(p.number), 'lk-tile'), { on: p.number === out.man.number, word: m.miss ? `Out ${m.miss}` : p.role, no: v.no, tag: [signed(by), by > 0 ? 'good' : by < 0 ? 'bad' : 'idle'] }); return b; })); return box;
}

/** Two men face to face: who goes, who comes. */
export function facing(...l: { s: Season; club?: Club; me: Club; man: Member; tag: string; cls: string }[]): HTMLElement { const d = el('div', '', 'lk-duo'); d.append(...l.map((v) => dressed(large(v.s, v.club ?? v.me, v.man, el('em', v.tag, v.cls), el('h3', v.man.name)), v.club))); return d; }
/** What the club is before and after. `up` is −1 where less is better. */
export function before(l: { name: string; was: number; now: number; up?: 1 | -1 }[], locals: number): HTMLElement {
  const box = el('dl', '', 'mk-four'), add = (name: string, ...v: (Node | string)[]) => { const d = el('div'), dd = el('dd'); dd.append(...v); d.append(el('dt', name), dd); box.append(d); };
  for (const v of l) add(v.name, `${v.was} › `, el('b', String(v.now), tone((v.now - v.was) * (v.up ?? 1)))); add('Local men', el('b', `${locals}/${QUOTA.twelve}`, locals < QUOTA.twelve ? 'loss' : '')); return box;
}
/** The eight numbers of whoever comes in, and how far they are from those of the man he replaces. */
export function numbers(l: Gap[]): HTMLElement { const d = el('div', '', 'lk-stats'); d.append(...l.map((g) => { const e = el('div', '', `lk-stat ${g.by > 0 ? 'up' : g.by < 0 ? 'down' : ''}`.trim()), i = el('i', '', 'lk-bar'); i.style.setProperty('--n', `${Math.min(100, g.value / 1.2)}%`); e.append(el('span', g.name), el('u', g.by ? signed(g.by) : '='), el('b', String(g.value)), i); return e; })); return d; }
/** The sum of it, or what is missing. */
export function bill(have: number, out: number, back: number): HTMLElement {
  const p = el('p', '', 'mk-bill'), left = have - out + back; p.append(el('span', 'Credits')); if (have < out) { p.append(el('b', `${money(out - have)} short`, 'loss')); return p; }
  p.append(money(have)); if (out) p.append(el('i', `−${money(out)}`)); if (back) p.append(el('i', `+${money(back)}`, 'in')); p.append(el('b', money(left))); return p;
}
/** What becomes of the man who makes room. */
function parting(s: Season, me: Club, on: Ware, gone: Member, single: boolean): string {
  const kept = worn(gone), pays = brings(s, me, gone.number), what = on.club !== undefined ? (pays ? `is sold for ${money(pays)}` : about(gone.name, 'came this season, so he brings nothing. He is gone for good')) : single ? 'sits this match out' : 'is gone for good';
  return `${gone.name} ${what}${kept.length ? `, with ${about(gone.name, 'his')} ${kept.join(' and ')}` : ''}.`;
}
export function buying(s: Season, me: Club, on: Ware, gone: Member, single: boolean, then: () => void): Question {
  const verb = on.deal === 'transfer' ? 'Buy' : 'Sign'; return { head: `${verb} ${on.man.name}?`, text: `${parting(s, me, on, gone, single)} Nothing is paid back.`, facts: paying(s.purse[me], on.price, bargain(s, me, on, gone, single).left), go: `${verb}, ${money(on.price)}`, then };
}
/** The man for sale, against the one who would leave. */
function terms(q: Market): HTMLElement {
  const { s, me, on, out } = q, p = on.man, gone = out.man, b = bargain(s, me, on, gone, false), side = el('div', '', 'lk-side'), back = on.club === undefined ? 0 : brings(s, me, gone.number), v = plates(s, me, p, true)[0], kit = el('div', '', `mk-kit${p.implant ? ' worn' : ''}`), img = document.createElement('img');
  img.src = `./relics/${v.name.toLowerCase().replace(/ /g, '-')}.webp`; img.alt = ''; kit.title = v.effects.map(([k, n]) => `${signed(n)} ${NAMES[k]}`).join(', '); kit.append(img, el('b', v.name), el('small', p.implant ? 'Comes with it on' : `${about(p.name, 'Not on him')}. Fits, ${money(v.price)}`));
  side.append(facing({ s, me, club: me, man: gone, tag: back ? `Sold for ${money(back)}` : on.club === undefined ? 'Leaves for good' : 'Brings nothing', cls: 'away' }, { s, me, club: on.club, man: p, tag: `${on.club === undefined ? 'Comes in' : `From ${from(on)}`}${on.miss ? `, out ${on.miss}` : ''}`, cls: on.miss ? 'bad' : 'good' }),
    before([{ name: 'Overall', was: overall(gone), now: overall(p) }, ...(b.chem ? [{ name: 'Chemistry', was: b.chem[0], now: b.chem[1] }] : []), ...(b.wage ? [{ name: 'Wage', was: b.wage[0], now: b.wage[1], up: -1 as const }] : [])], b.locals), numbers(b.stats), kit, bill(s.purse[me], on.price, back)); return side;
}
export function stand(me: Club, kind: string, ...l: HTMLElement[]): HTMLElement { const page = el('section', '', `lk mk ${kind}`); page.dataset.club = String(me); page.append(...l); return page; }
export const marketRoom = (q: Market): HTMLElement => stand(q.me, q.goods.length > 1 ? 'mk-many' : 'mk-free', shop(q), terms(q));
