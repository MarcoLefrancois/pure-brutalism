import { HALL, TROPHIES, type Legend } from '../core/awards';
import { CLUBS, DAYS, isFinal, over, ours, propose, table, yearOf, type Club, type Honour, type Season } from '../core/season';
import { legendOf } from './choices';
import { painting, poster } from './poster';
import { wish } from './roster';
import { LINES, PLAYS, STRENGTHS, face, figure, mottoOf, restOf, starOf } from './versus';

/** What a career leaves behind, and what it starts from: HONOURS, CAREER FILE, and CHOOSE YOUR CLUB. The table (season.ts) keeps the buttons and what they do. */

const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const tint = <T extends HTMLElement>(e: T, c: Club): T => { e.dataset.club = String(c); return e; };
const step = (e: HTMLElement, i: number) => { e.style.setProperty('--i', String(Math.min(i, 9))); return e; };

/** The four ways into the Hall of Fame, in the order an empty niche asks for them. */
export const WAYS = [
  { key: 'goals', count: HALL.goals, text: 'goals', by: (g: Legend) => g.goals >= HALL.goals, says: (g: Legend) => `${g.goals} goals` },
  { key: 'blows', count: HALL.blows, text: 'men sent to the crane', by: (g: Legend) => g.blows >= HALL.blows, says: (g: Legend) => `${g.blows} on the crane` },
  { key: 'sphere', count: 1, text: 'Chrome Sphere, best of the season', by: (g: Legend) => g.medals.some((m) => !m.trophy), says: (g: Legend) => `Chrome Sphere ${g.medals.find((m) => !m.trophy)!.year}` },
  { key: 'others', count: HALL.others, text: 'other trophies', by: (g: Legend) => g.medals.length >= HALL.others, says: (g: Legend) => `${g.medals.length} trophies` },
] as const;
/** What opened the door to him, the rarest first. */
export const entry = (g: Legend): string => (g.stood ? 'Last-stand cup' : [WAYS[2], WAYS[3], WAYS[1], WAYS[0]].find((w) => w.by(g))?.says(g) ?? `${g.goals} goals`);
export const NICHES = 4;
/** The niches still empty: first the ways nobody has taken yet, and enough of them to fill the wall. */
export const vacant = (l: Legend[]): (typeof WAYS)[number][] => { const fresh = WAYS.filter((w) => !l.some((g) => w.by(g))), used = WAYS.filter((w) => !fresh.includes(w)); return [...fresh, ...used].slice(0, Math.max(0, NICHES - l.length)); };
const ORDER = ['st', 'nd', 'rd'];

function niche(g: Legend, s: Season | undefined): HTMLElement {
  const box = tint(el('article', '', 'niche'), g.club), plate = el('div', '', 'plaque'), p = legendOf(g); box.append(el('i', '', 'logo'));
  if (p) { const img = document.createElement('img'); img.src = face(g.name, g.club, s); img.alt = ''; img.onload = () => box.querySelector('.logo')?.remove(); img.onerror = () => img.remove(); box.append(img); }
  box.append(el('em', entry(g))); if (g.medals.length) box.title = g.medals.map((m) => `${TROPHIES[m.trophy]} ${m.year}`).join(', '); plate.append(el('b', g.name), el('span', `${CLUBS[g.club].short}, until ${g.year}`), el('span', `${g.matches} matches, ${g.goals} goals`)); box.append(plate); return box;
}
function banner(h: Honour): HTMLElement {
  const won = h.champion === h.club, box = tint(el('article', '', won ? 'year cup' : 'year'), h.club), head = el('h3', String(h.year)), place = el('strong', won ? 'Champions' : String(h.place)), by = el('p', won ? 'The cup is yours' : 'Cup: ', 'by'); head.append(el('i', '', 'logo'));
  if (!won) { place.append(el('small', ORDER[h.place - 1] ?? 'th')); by.append(tint(el('b', CLUBS[h.champion].short), h.champion)); } box.append(head, place, by);
  if (h.aim) { const a = el('p', `${h.aim.met ? '✔' : '✘'} ${wish(h.aim)}`, 'aim'); a.dataset.met = String(h.aim.met); a.setAttribute('aria-label', `${h.aim.met ? 'Reached' : 'Missed'}: ${wish(h.aim)}`); box.append(a); } return box;
}
/** `l`: the seasons that are over, the last one first. `s`: the one being played, if there is one. */
export function honoursPage(l: Honour[], s: Season | undefined): HTMLElement {
  const root = el('section', '', 'honoured'), wall = el('div', '', 'niches'), years = el('div', '', 'years'), old = l.flatMap((h) => h.hall ?? []);
  wall.append(...old.map((g) => niche(g, s)), ...vacant(old).map((w) => { const e = el('article', '', 'niche open'); e.append(el('strong', String(w.count)), el('b', w.text), el('span', 'opens this niche')); return e; })); [...wall.children].forEach((e, i) => step(e as HTMLElement, i));
  if (s && !over(s)) { const w = tint(el('article', '', 'year now'), ours(s)), t = el('div'); t.append(el('b', `${yearOf(s)} is not over`), el('p', `${isFinal(s) ? 'Only the final is left.' : `Day ${s.day + 1} of ${DAYS}.`} After the final, the year hangs here.`)); w.append(el('i', '', 'logo'), t); years.append(w); }
  years.append(...l.map(banner)); [...years.children].forEach((e, i) => step(e as HTMLElement, i)); years.dataset.alone = String(years.children.length === 1 && !l.length);
  // A wheel turns up and down, and the wall goes sideways.
  for (const row of [wall, years]) row.addEventListener('wheel', (e) => { if (e.deltaY && row.scrollWidth > row.clientWidth + 1) { row.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  root.append(el('h3', 'Hall of Fame', 'side'), wall, years); return root;
}
/** The arrows move whatever is longer than its room. True when something had somewhere to go. */
export function slide(root: ParentNode, a: 'up' | 'down' | 'left' | 'right'): boolean {
  const flat = a === 'left' || a === 'right', by = a === 'left' || a === 'up' ? -1 : 1, l = [...root.querySelectorAll<HTMLElement>('.niches, .years')].filter((e) => (flat ? e.scrollWidth > e.clientWidth + 1 : e.scrollHeight > e.clientHeight + 1));
  for (const e of l) e.scrollBy({ [flat ? 'left' : 'top']: by * (flat ? e.clientWidth : e.clientHeight) * .5, behavior: 'smooth' }); return l.length > 0;
}

/** The career as a cartridge, or nothing when there is none; beside it, the slot for another. `said`: what has just happened, and to which of the two. */
export function filePage(s: Season | undefined, save: HTMLElement, open: HTMLElement, record: string, said?: { of: 'save' | 'open'; text: string; done: boolean }): HTMLElement {
  const root = el('section', '', 'filed'), word = (of: 'save' | 'open', text: string) => { const here = said?.of === of, p = el('p', here ? said.text : text, here ? 'word heard' : 'word'); if (here) p.setAttribute('role', 'status'); return p; }; if (said) root.dataset.still = 'true';
  if (s) {
    const me = ours(s), c = CLUBS[me], cart = tint(el('section', '', 'cart'), me), pic = el('div', '', 'pic'), facts = el('div', '', 'facts'), dl = el('dl'), name = el('h3', c.short), man = poster(s, me, propose(s, me)); if (man) pic.append(painting(s, me, man)); else pic.append(el('i', '', 'logo'));
    name.prepend(el('small', restOf(me)));
    for (const [k, v] of [['Year', String(yearOf(s))], ['Day', over(s) ? 'Season over' : isFinal(s) ? 'The final' : `${s.day + 1} of ${DAYS}`], ['Record', record], ['Credits', s.purse[me].toLocaleString('en-US')]]) { const d = el('div'); d.append(el('dt', k), el('dd', v)); dl.append(d); }
    facts.append(name, dl, word('save', 'Men, credits, calendar and honours, in one file.')); cart.append(pic, facts); if (said?.of === 'save' && said.done) cart.append(el('em', 'Saved', 'stamp')); cart.append(save); root.append(cart);
  }
  const slot = el('section', '', 'inlet'), text = el('div'); text.append(el('i', '', 'mouth'), el('h3', s ? 'Bring one back' : 'Bring your career back'), word('open', s ? 'The career you have now is kept as OLD CAREER, in the calendar.' : 'One you saved, here or on another device.')); slot.append(text, open); root.append(slot); return root;
}

/** Is there anything to lose with it? Not with a first season before its first match. */
export const atStake = (s: Season): boolean => !!(s.day || s.mine || s.year);
/** What goes with my club when another one starts. */
export function losing(s: Season): string {
  const me = ours(s), r = table(s).find((q) => q.club === me)!, purse = `${s.purse[me].toLocaleString('en-US')} credits`, name = CLUBS[me].short;
  return over(s) ? `${name}: your men, their implants and ${purse}.` : `${name}, ${yearOf(s)}, ${isFinal(s) ? 'before the final' : `day ${s.day + 1}`}: ${r.won} won, ${r.lost} lost${r.drawn ? `, ${r.drawn} drawn` : ''}, ${purse}.`;
}
/** The club looked at takes the stage. `picks` are the buttons of the six, `leaving` the career that would end. */
export function pickPage(s: Season | undefined, picks: HTMLElement[], leaving?: Season): { root: HTMLElement; look(c: Club): void } {
  const root = el('section', '', 'pick'), stage = el('div', '', 'podium'), say = el('div', '', 'say'), six = el('div', '', 'six'); let at: Club | undefined;
  picks.forEach((b, i) => { const f = el('i'); f.style.backgroundImage = `url("${face(starOf(i).name!, i, undefined)}")`; b.append(f, el('b', CLUBS[i].short)); tint(b, i as Club); }); six.append(...picks); root.append(stage, say);
  if (leaving) { const w = el('div', '', 'lose'), t = el('p', `${losing(leaving)} `); t.append(el('span', 'Save it first in CAREER FILE. The honours stay.')); w.append(el('b', 'You lose'), t); root.append(w); } root.append(six);
  return { root, look(c) {
    picks.forEach((b, i) => b.setAttribute('aria-pressed', String(i === c))); if (at === c) return; at = c; const club = CLUBS[c], p = starOf(c), name = el('h3', club.short), style = el('div', '', 'style'), t = el('div'), man = el('p', '', 'star'); tint(root, c);
    name.prepend(el('i', '', 'logo')); t.append(el('b', club.synergy), el('p', `${STRENGTHS[club.synergy!]} ${PLAYS[club.short]}`)); style.insertAdjacentHTML('beforeend', figure(c)); style.append(t); man.append(el('b', `${p.name}, ${p.role}. `), LINES[p.name!]);
    stage.replaceChildren(painting(s as Season, c, p)); say.replaceChildren(name, el('p', mottoOf(c), 'cry'), style, man);
  } };
}
