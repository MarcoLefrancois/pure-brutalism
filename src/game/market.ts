import { paying, type Question } from './ask';
import { PLAYABLE } from '../core/invited';
import { WINDOW, brings, crew } from '../core/purse';
import { QUOTA, isFinal, type Club, type Season } from '../core/season';
import { total, type Member } from '../core/squads';
import { ageOf } from '../core/years';
import { bargain, leavers, plates, type Leaver, type Ware } from './choices';
import { NAMES, compared, el, gauge, heading, keyed, many, money, rated, shut, signed, tone } from './parts';
import { worn } from './roster';
import { about } from '../core/women';

/** The market: who is for sale and who leaves for him on one side, what the exchange does on the other. Drawn here. What can be done comes from choices.ts, and season.ts does it. */
export interface Market {
  s: Season; me: Club; single: boolean; foe: Club; goods: Ware[]; /** The one looked at. */ on: Ware; /** The man who leaves for him. */ out: Leaver;
  button(text: string, go: () => void, cls?: string): HTMLElement;
  look(n: number): void; leave(n: number): void; card(): void;
}
/** On a wide screen, this many at once. The others come with the arrows. */
const SEEN = 3;
const from = (w: Ware) => (w.club === undefined ? 'Free agent' : PLAYABLE[w.club].short);
const caption = (head: string, note: string) => { const d = el('div', '', 'caption'); d.append(el('h3', head), el('small', note)); return d; };
const dressed = (e: HTMLElement, w: Ware) => { if (w.club === undefined) e.classList.add('free-agent'); else e.dataset.club = String(w.club); return e; };

/** A row that slides sideways. The arrows are for the mouse: a key goes from one man to the next. */
function strip(cards: HTMLElement[]): HTMLElement {
  const box = el('div', '', 'strip'), row = el('div', '', 'row'); row.append(...cards); box.style.setProperty('--of', String(Math.min(SEEN, cards.length))); if (cards.length <= SEEN) { box.classList.add('whole'); }
  const arrow = (to: -1 | 1, text: string, name: string) => { const b = el('button', text, 'slide'); b.tabIndex = -1; b.setAttribute('aria-label', name); b.onclick = () => row.scrollBy({ left: to * (cards[0].offsetWidth + 9), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return b; };
  box.append(arrow(-1, '‹', 'Previous'), row, arrow(1, '›', 'Next')); return box;
}

function shop(q: Market): HTMLElement {
  const { s, me, goods, on, out, single } = q, box = el('section', '', 'panel-steel shop'), nine = s.nine, gone = out.man;
  const ware = (w: Ware) => {
    const b = keyed(q.button('', () => q.look(w.man.number), 'mate ware'), String(w.man.number)), t = el('span', '', 'in'); t.append(el('b', w.man.name), el('small', w.man.role), el('small', from(w), 'club')); if (w.miss) t.append(el('em', `OUT ${w.miss}`, 'mini-tag bad')); t.append(el('strong', money(w.price)));
    b.append(rated(s, w.man, w.club ?? me), t); b.setAttribute('aria-pressed', String(w === on)); return dressed(b, w);
  };
  const mine = (l: Leaver) => {
    const n = l.man.number, m = s.men[me][n], b = keyed(q.button('', () => q.leave(n), 'mate leaver'), String(n)), t = el('span', '', 'in'); t.append(el('b', l.man.name), el('small', l.no ?? (m.miss ? `Out ${m.miss}` : l.man.role), l.no ? 'no' : m.miss ? 'loss' : '')); b.append(rated(s, l.man, me), t);
    b.setAttribute('aria-pressed', String(l === out)); if (l.man.role === 'Goalkeeper') b.classList.add('keeper'); if (l.no) shut(b); else b.append(gauge(m.energy)); return b;
  };
  const note = on.club === undefined ? `No club.${single || isFinal(s) ? '' : ` Pass, and ${PLAYABLE[q.foe].short} may sign ${about(on.man.name, 'him')}.`}` : `${s.day === WINDOW[1] ? 'Last day' : `Days ${WINDOW[0] + 1} and ${WINDOW[1] + 1} only`}: one man from each club`, cards = goods.map(ware);
  box.append(caption('For sale', note));
  if (goods.length > 1) box.append(strip(cards)); else {
    // One man only: he stands face to face with the one who makes room for him.
    const d = el('div', '', 'face-off'), l = el('div', '', 'mate parting'), t = el('span', '', 'in'), swap = el('span', '⇄', 'swap'); swap.setAttribute('aria-hidden', 'true');
    t.append(el('b', gone.name), el('small', gone.role), el('small', on.club !== undefined ? brings(s, me, gone.number) ? `Sold for ${money(brings(s, me, gone.number))}` : 'New here: brings nothing' : single ? 'Out for this match' : 'Leaves for good', 'loss')); l.append(rated(s, gone, me), t); d.append(cards[0], swap, l); box.append(d);
  }
  const outs = el('div', '', 'outs'), l = leavers(s, me, on), order = nine ? [...nine, ...crew(s, me).map((p) => p.number).filter((n) => !nine.includes(n))] : l.map((v) => v.man.number);
  outs.append(...order.map((n) => l.find((v) => v.man.number === n)!).map((v) => mine(v.man.number === gone.number ? out : v))); box.append(caption('Who leaves?', 'One in, one out. You choose'), outs);
  // The small cards of a phone have no room for a reason: it goes under them.
  const why = new Map<string, string[]>(); for (const v of l) if (v.no) why.set(v.no, [...(why.get(v.no) ?? []), v.man.name!]); if (why.size) box.append(el('p', [...why].map(([no, names]) => `${no}: ${names.join(', ')}`).join('. '), 'stays')); return box;
}

/** What becomes of the man who makes room. */
function parting(s: Season, me: Club, on: Ware, gone: Member, single: boolean): string {
  const kept = worn(gone), pays = brings(s, me, gone.number), what = on.club !== undefined ? (pays ? `is sold for ${money(pays)}` : about(gone.name, 'came this season, so he brings nothing. He is gone for good')) : single ? 'sits this match out' : 'is gone for good';
  return `${gone.name} ${what}${kept.length ? `, with ${about(gone.name, 'his')} ${kept.join(' and ')}` : ''}.`;
}
export function buying(s: Season, me: Club, on: Ware, gone: Member, single: boolean, then: () => void): Question {
  const verb = on.deal === 'transfer' ? 'Buy' : 'Sign'; return { head: `${verb} ${on.man.name}?`, text: `${parting(s, me, on, gone, single)} Nothing is paid back.`, facts: paying(s.purse[me], on.price, bargain(s, me, on, gone, single).left), go: `${verb}, ${money(on.price)}`, then };
}

/** The man for sale, next to the one who would leave. */
function terms(q: Market): HTMLElement {
  const { s, me, on, out, single } = q, p = on.man, gone = out.man, b = bargain(s, me, on, gone, single), side = el('section', '', 'panel-steel dossier terms'), lines = [el('p', from(on), 'club'), el('p', [p.role, ageOf(s, p.name), p.from].filter(Boolean).join(', '))];
  if (on.miss) lines.push(el('p', `Hurt. Out for ${many(on.miss, 'match', 'matches')}`, 'loss')); side.append(heading(s, p, on.club ?? me, on.energy, lines, q.button('', () => q.card(), 'portrait')));
  const kit = el('div', '', 'kit'), first = plates(s, me, p, true)[0], fits = Object.values(total(p)).flatMap((d) => Object.entries(d) as [keyof typeof NAMES, number][]);
  kit.append(el('span', 'Implant'), el('b', p.implant ? first.name : 'None'), el('small', p.implant ? `${fits.map(([k, n]) => `${signed(n)} ${NAMES[k]}`).join(', ')}. Already in ${about(p.name, 'his')} numbers` : `${first.name} fits ${about(p.name, 'him')}, ${money(first.price)}`)); side.append(kit);
  const against = el('div', '', 'against'), by = b.overall[1] - b.overall[0]; against.append(el('b', `Next to ${gone.name}, ${b.overall[0]}`), el('b', `${signed(by)} Overall`, tone(by))); side.append(against);
  side.append(compared(b.stats));
  const facts = el('dl', '', 'facts'), fact = (name: string, v: string, cls = '') => { const d = el('div'); d.append(el('dt', name), el('dd', v, cls)); facts.append(d); };
  if (b.chem) fact('Team chemistry', `${b.chem[0]} › ${b.chem[1]}`, tone(b.chem[1] - b.chem[0])); if (b.wage) fact('Wage a match', `${b.wage[0]} › ${b.wage[1]}`, tone(b.wage[0] - b.wage[1])); fact(`Local men, min ${QUOTA.twelve}`, String(b.locals), b.locals < QUOTA.twelve ? 'loss' : ''); fact('Credits left', `${b.left < 0 ? '−' : ''}${money(Math.abs(b.left))}`, b.left < 0 ? 'loss' : ''); side.append(facts);
  side.append(el('p', parting(s, me, on, gone, single))); return dressed(side, on);
}
export const marketRoom = (q: Market): HTMLElement[] => [shop(q), terms(q)];
