import { CLUBS, type Club } from '../core/season';
import type { Way } from './ask';

/** THE DAY of a career: the two clubs of the next match, face to face, and nothing else between them and the button. */

const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };

export interface Corner {
  club: Club; /** His painting, or nothing: the logo stands for the club. */ man?: HTMLElement; name?: string; /** Why he will not be out there. */ away?: 'BENCH' | 'OUT';
  rank: string; points: number; chemistry: number; synergy: string; /** What there is to know this morning: OUT, PLAYS HURT, HUNTING. */ news: [head: string, text: string][];
}
export interface Gauge { name: string; now: number; /** Past the line, it changes the match. */ on: boolean; club?: Club }

const minus = (n: number): string => String(n).replace('-', '−');
function corner(c: Corner, side: 'mine' | 'foe'): [HTMLElement, HTMLElement] {
  const man = el('div', '', `man ${side}`), who = el('div', '', `who ${side}`), name = el('h3', CLUBS[c.club].short), stand = el('p'), star = el('p');
  man.dataset.club = who.dataset.club = String(c.club); man.append(c.man ?? el('i', '', 'logo')); name.prepend(el('i', '', 'logo'));
  stand.append(el('b', c.rank), ` · ${minus(c.points)} ${Math.abs(c.points) === 1 ? 'pt' : 'pts'} · Chemistry `, el('b', String(c.chemistry)));
  if (c.name) star.append(c.name); if (c.away) star.append(' ', el('em', c.away, c.away === 'OUT' ? 'out' : '')); star.append(`${c.name ? ' · ' : ''}${c.synergy}`);
  who.append(name, stand, star); for (const [head, text] of c.news) { const p = el('p', '', 'brief'); p.append(el('b', head), ` ${text}`); who.append(p); }
  return [man, who];
}
/** `final`: the last match of the year, in the amber of the cup. */
export function clash(mine: Corner, foe: Corner, gauges: Gauge[], final = false): HTMLElement {
  const box = el('section', '', `clash${final ? ' final' : ''}`), foot = el('div', '', 'names'), [a, x] = corner(mine, 'mine'), [b, y] = corner(foe, 'foe'), vs = el('em', 'VS', 'versus'), air = el('div', '', 'gauges');
  for (const g of gauges) { const d = el('div', '', g.on ? 'on' : ''), i = el('i', '', 'gauge-bar mark'); if (g.club !== undefined) d.dataset.club = String(g.club); i.style.setProperty('--now', `${g.now}%`); d.append(el('b', g.name), i, el('strong', String(g.now))); air.append(d); }
  // The pop-up opens with its three pictures, not before them.
  for (const w of ['play', 'watch', 'simulate']) new Image().src = `./ways/${w}.webp`;
  foot.append(x, y); if (gauges.length) foot.append(air); box.append(el('i', '', 'seam'), b, a, foot, vs); return box;
}

/** The three ways to take a match of a career. SIMULATE is a card among them, and not a button of the page: nobody gives a day away with one press. */
export const ways = (on: { play(): void; watch(): void; simulate(): void }): Way[] => [
  { key: 'play', name: 'Play', text: 'You are on the floor.', then: on.play },
  { key: 'watch', name: 'Watch', text: 'From the bench: changes and two orders.', then: on.watch },
  { key: 'simulate', name: 'Simulate', text: 'The result, now. It counts all the same.', then: on.simulate },
];
/** The final of two others: nothing to play. */
export const seats = (on: { watch(): void; simulate(): void }): Way[] => [
  { key: 'watch', name: 'Watch', text: 'From the stand. You change nothing.', then: on.watch },
  { key: 'simulate', name: 'Simulate', text: 'The result, now.', then: on.simulate },
];
