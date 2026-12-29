import { CLUBS, ours, yearOf, type Club, type Season } from '../core/season';
import { TROPHIES, VOTE, awards, legends, rate, runners, type Legend, type Runner, type Vote } from '../core/awards';
import { everybody, numbered } from '../core/purse';
import { isWoman } from '../core/women';
import { painting, pose } from './poster';
import { pictured } from './versus';

/* The evening of the trophies (gala.css): the best of the season in large, beside the trophy with a name on its plate; the two behind; the three other trophies; and whoever goes into the hall. */
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const many = (n: number, one: string, more: string) => `${n} ${n === 1 ? one : more}`, said = (c: Club) => { const w = CLUBS[c].short; return w[0] + w.slice(1).toLowerCase(); };
/** What the four parts of the vote are called on the page. */
export const PARTS: Record<keyof Vote, string> = { stats: 'Goals and blows', team: 'The club', big: 'Big moments', steady: 'Always there' };
/** What a man did to be here. A keeper is what he let in. */
export const did = (s: Season, q: Runner): string => [q.goals ? many(q.goals, 'goal', 'goals') : '', q.blows ? `${q.blows} to the crane` : '', q.role === 'Goalkeeper' ? `${rate(s, q).toFixed(1)} let in a match` : ''].filter(Boolean).join(', ') || many(q.matches, 'match', 'matches');
/** A whole career in a line. */
export const life = (g: Legend): string => [many(g.matches, 'match', 'matches'), g.goals ? many(g.goals, 'goal', 'goals') : '', g.blows ? `${g.blows} to the crane` : '', g.medals.length ? g.medals.map((m) => `${TROPHIES[m.trophy].replace('The ', '')} ${m.year}`).join(', ') : '', g.stood ? 'one last cup' : ''].filter(Boolean).join(', ');
/** The line under the title. */
export const crowning = (s: Season): string => { const [q] = runners(s); return `The best ${isWoman(q.name) ? 'woman' : 'man'} of ${yearOf(s)}.`; };
/** How many go into the hall with a face, before the others are only named. */
export const HUNG = 2;

export function galaPage(s: Season): HTMLElement {
  const l = runners(s), [first, ...rest] = l.slice(0, 3), hall = legends(s), me = ours(s), year = yearOf(s), root = el('section', '', 'sphered');
  const club = (e: HTMLElement, c: Club) => { e.dataset.club = String(c); e.classList.toggle('ours', c === me); return e; }, pic = (e: HTMLElement, q: { name: string; club: Club }) => pose(e, q.name, q.club, s);
  const stage = club(el('article', '', 'sp-stage'), first.club), words = el('div', '', 'sp-words'), ball = el('div', '', 'sp-ball'), vote = el('div', '', 'sp-vote'), bar = el('div', '', 'sp-bar'), list = el('dl');
  ball.append(el('b', first.name), el('small', String(year))); ball.setAttribute('aria-hidden', 'true'); ball.style.setProperty('--len', String(first.name.length));
  for (const k of Object.keys(PARTS) as (keyof Vote)[]) { const i = el('i'), d = el('div'); i.dataset.part = d.dataset.part = k; i.style.setProperty('--of', String(VOTE[k])); i.style.setProperty('--now', `${(first.vote[k] / VOTE[k]) * 100}%`); bar.append(i); d.append(el('dt', PARTS[k]), el('dd', String(Math.round(first.vote[k])))); list.append(d); }
  vote.append(bar, list); words.append(ball, el('h3', first.name), el('p', `${said(first.club)}. ${first.role}, ${first.age}. ${did(s, first)}.`), vote);
  const man = numbered(s, first.club, everybody(s, first.club).find((p) => p.name === first.name)!); stage.append(pictured(man, first.club) ? painting(s, first.club, man) : el('i', '', 'sp-crest'), words); root.append(stage);

  const side = el('div', '', 'sp-side'), box = (cls: string, head: string, ...e: HTMLElement[]) => { const b = el('section', '', cls); b.append(el('h3', head), ...e); return b; };
  if (rest.length) { const duo = el('div', '', 'sp-duo'); for (const q of rest) { const c = pic(club(el('div', '', 'sp-one'), q.club), q), t = el('div'); t.append(el('b', q.name), el('small', did(s, q)), el('small', said(q.club), 'where')); c.append(el('strong', String(Math.round(q.total)), 'sp-points'), t); duo.append(c); } side.append(box('sp-behind', `Just behind ${first.name}, ${Math.round(first.total)}`, duo)); }
  const cups = el('div', '', 'sp-cups');
  for (const m of awards(s)) { if (!m.trophy) continue; const q = l.find((v) => v.name === m.name && v.club === m.club)!, c = club(el('div', '', 'sp-cup'), m.club), t = el('span'); c.dataset.trophy = String(m.trophy); t.append(el('em', TROPHIES[m.trophy].replace('The ', '')), el('b', m.name), el('small', m.trophy === 1 ? `${q.blows} to the crane` : m.trophy === 2 ? `${rate(s, q).toFixed(1)} let in a match` : 'Best under 24')); c.append(pic(el('i', '', 'pic'), m), t, el('i', '', 'sign')); cups.append(c); }
  if (cups.childElementCount) side.append(box('sp-others', 'The other trophies', cups)); root.append(side);

  if (hall.length) { const row = el('div', '', 'sp-row'); for (const g of hall.slice(0, HUNG)) { const c = club(el('div'), g.club), t = el('span'); t.append(el('b', g.name), el('small', life(g))); c.append(pic(el('i', '', 'pic'), g), t); row.append(c); } const b = box('sp-hall', 'Into the Hall of Fame', row); if (hall.length > HUNG) b.append(el('p', `And ${hall.slice(HUNG).map((g) => g.name).join(', ')}.`)); root.append(b); }
  return root;
}
