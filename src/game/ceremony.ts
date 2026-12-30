import { ours, yearOf, type Season } from '../core/season';
import { known } from '../core/purse';
import { LEGACY, heirs, perks, twin, worth, type Gear } from '../core/gear';
import { ageOf, stageOf } from '../core/years';
import { overall } from '../core/overall';
import { IMPLANTS, SECOND, shirtOf, type Attributes, type Implant, type Member } from '../core/squads';
import { about } from '../core/women';
import { NAMES, el } from './parts';
import { painting, pose } from './poster';

/* Passing of the Steel (ceremony.css): the man who leaves on the left, his implant on its pedestal, and on the right the man who gets it, with what it changes for him. */
const by = (n: number): string => `${n < 0 ? '−' : n ? '+' : ''}${Math.abs(n)}`;
const listed = (l: string[]): string => l.join(', ').replace(/, ([^,]*)$/, ' and $1');
export const veteranOf = (s: Season, g: Gear): Member => known(ours(s)).find((p) => p.name === g.from[g.from.length - 1].name)!;
export const pieceOf = (s: Season, g: Gear): Implant => (g.second ? SECOND : IMPLANTS)[veteranOf(s, g).role];
export interface Heir { man: Member; /** His Overall without it, and with it. */ was: number; now: number; /** The numbers that move, the best first. */ moves: { key: keyof Attributes; now: number; by: number }[]; learns: boolean }
/** Who may have it, and what it does for each of them. */
export const candidates = (s: Season, g: Gear): Heir[] => heirs(s, g).map((man) => {
  const { was, now } = worth(s, g, man.number)!, age = ageOf(s, man.name);
  return { man, was: overall(was), now: overall(now), moves: (Object.keys(NAMES) as (keyof Attributes)[]).map((key) => ({ key, now: now.attr[key], by: now.attr[key] - was.attr[key] })).filter((m) => m.by).sort((a, b) => b.by - a.by), learns: age !== undefined && stageOf(age) === 'learning' };
});
/** The one who gains the most, when he is alone to. */
export function gainsMost(l: Heir[]): Heir | undefined { const top = Math.max(...l.map((h) => h.now - h.was)), best = l.filter((h) => h.now - h.was === top); return l.length > 1 && best.length === 1 ? best[0] : undefined; }
/** What a man of the list has to know before he gets it. */
export const note = (g: Gear, p: Member): string => (p.number === g.number ? (g.second ? 'New here. Wears it alone this season.' : 'New here, but they all know the steel.') : g.second ? `Goes over ${about(p.name, 'his')} ${p.implant}.` : p.implant ? about(p.name, 'His own implant is scrapped.') : 'Has no implant.');

const named = (name: string, more: HTMLElement): HTMLElement => { const e = el('div', '', 'ps-name'); e.append(el('b', name), more); return e; };
const photo = (img: HTMLElement): HTMLElement => { const e = el('div', '', 'ps-photo'); e.append(img); return e; };
const shown = (name: string): HTMLImageElement => { const i = document.createElement('img'); i.src = `./relics/${name.toLowerCase().replace(/ /g, '-')}.webp`; i.alt = ''; return i; };
/** `piece` and `card` make the buttons: one for each of two implants, one for each man. */
export function passingPage(s: Season, g: Gear, did: string, piece: (g: Gear) => HTMLElement, card: (p: Member) => HTMLElement): { root: HTMLElement; light(n: number): void } {
  const me = ours(s), other = twin(s, g), old = veteranOf(s, g), k = pieceOf(s, g), l = candidates(s, g), most = gainsMost(l), root = el('section', '', 'passing'), left = el('div', '', 'ps-old'), mid = el('div', '', 'ps-piece'), words = el('div', '', 'ps-words'), bye = el('div', '', 'ps-words');
  root.dataset.club = String(me); root.dataset.two = String(!!other); root.dataset.n = String(l.length); bye.append(named(old.name!, el('em', 'Career over'))); if (did) bye.append(el('p', did)); left.append(photo(painting(s, me, old)), bye);
  if (other) { const two = el('div', '', 'ps-two'); for (const q of g.second ? [other, g] : [g, other]) { const b = piece(q); b.setAttribute('aria-pressed', String(q === g)); b.append(shown(pieceOf(s, q).name), el('span', q === g ? 'Stays with you' : `Goes with ${about(old.name, 'him')}`, 'ps-tag'), el('b', pieceOf(s, q).name), el('small', q.second ? 'Second implant' : 'First implant')); two.append(b); } mid.append(two); }
  else { const pic = el('div', '', 'ps-pic'); pic.append(shown(k.name), el('span', `EX-${old.name} · ${yearOf(s) - 1}`, 'ps-plate')); mid.append(photo(pic)); words.append(el('h3', k.name)); }
  const names = g.from.map((w) => w.name), steel = perks(names, old.role, g.from.filter((w) => w.cup).map((w) => w.name)); words.append(el('p', k.says), el('p', `${listed(names)} left ${Object.entries(steel).map(([q, v]) => `+${v} ${NAMES[q as keyof Attributes]}`).join(', ')} in it.`, 'ps-left')); mid.append(words);
  // One side for each man, ready from the start: his picture is there when he is picked.
  const sides = new Map(l.map((h) => {
    const p = h.man, side = el('div', '', 'ps-new'), say = el('div', '', 'ps-words'), all = el('div', '', 'ps-all'), box = el('div', '', 'ps-gains'), head = el('div', '', 'ps-head'), grid = el('div', '', 'ps-grid'); all.append(el('i', String(h.was)), el('u', '›'), el('strong', String(h.now)), el('span', 'overall'));
    say.append(named(p.name!, all), el('p', `No. ${shirtOf(p)}, ${p.role}, age ${ageOf(s, p.name)}. ${note(g, p)}`)); side.append(photo(painting(s, me, p)), say);
    head.append(el('h4', l.length > 1 ? 'What it changes' : `Only ${p.name} can wear it`)); if (h.learns) head.append(el('small', `Learns ${Math.round((LEGACY.learn - 1) * 100)}% faster in it.`));
    grid.style.setProperty('--n', String(h.moves.length)); grid.dataset.n = String(h.moves.length); for (const m of h.moves) { const d = el('div', '', 'ps-gain'); d.append(el('b', h.moves.length > 4 ? m.key : NAMES[m.key]), el('strong', String(m.now)), el('em', by(m.by), m.by < 0 ? 'less' : '')); grid.append(d); }
    box.append(head, grid); return [p.number, [side, box]] as const;
  }));
  const cards = l.length < 2 ? [] : l.map((h) => { const b = card(h.man), t = el('span'), v = el('span', '', 'ps-by'), i = pose(el('i'), h.man.name!, me, s); i.setAttribute('aria-hidden', 'true'); t.append(el('b', h.man.name), el('small', `Age ${ageOf(s, h.man.name)}${h.learns ? ', learns faster' : ''}`)); v.append(el('strong', by(h.now - h.was), h.now < h.was ? 'less' : ''), el('small', 'overall')); b.append(i, t, v); return b; });
  root.append(left, mid); if (cards.length) { const who = el('div', '', 'ps-who'), head = el('div', '', 'ps-head'), row = el('div', '', 'ps-row'); head.append(el('h4', 'Who wears it now?')); if (most) head.append(el('small', `${most.man.name} gains the most.`)); row.append(...cards); who.append(head, row); root.append(who); }
  let on: readonly HTMLElement[] = []; return { root, light: (n) => { on.forEach((e) => e.remove()); on = sides.get(n)!; root.append(...on); cards.forEach((b, i) => b.setAttribute('aria-pressed', String(l[i].man.number === n))); } };
}
