import { AID, CLUBS, aided, ours, yearOf, type Club, type Season } from '../core/season';
import { crowned } from '../core/awards';
import { SAD, goalOf, met, missedAfter, prize } from '../core/goals';
import { harvest, ready } from '../core/growth';
import { crew } from '../core/purse';
import type { Member } from '../core/squads';
import { ageOf, stageOf, type Stage } from '../core/years';
import { departed, moves } from './choices';
import { opening } from './ending';
import { wish } from './roster';
import { pose } from './poster';

/* The winter (winter.css): my twelve by age and what the year did to each; those I sold; the money, line by line; and the five others. */
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const money = (n: number) => n.toLocaleString('en-US'), signed = (n: number) => (n < 0 ? `−${money(-n)}` : `+${money(n)}`), said = (c: Club) => { const w = CLUBS[c].short; return w[0] + w.slice(1).toLowerCase(); };
const STAGES: [Stage, string][] = [['learning', 'learning'], ['prime', 'at their best'], ['slowing', 'slowing down']];

type Move = [stat: string, was: number, now: number];
/** What moved, the stats that moved as much told together: "SPD POW −1". */
export function told(l: Move[]): { text: string; up: boolean }[] { const by = new Map<number, string[]>(); for (const [k, a, b] of l) by.set(b - a, [...(by.get(b - a) ?? []), k]); return [...by].map(([n, k]) => ({ text: `${k.join(' ')} ${signed(n)}`, up: n > 0 })); }

export interface Year { man: Member; age: number; stage: Stage; /** His first season with us. */ fresh: boolean; moved: Move[]; /** Points to place. */ left: number; /** He holds the Chrome Sphere: the winter took less. */ kept: boolean }
/** My twelve after the winter, the youngest first. */
export function aged(was: Season, s: Season): Year[] {
  const me = ours(s), before = new Map(crew(was, me).map((p) => [p.name, p])), got = harvest(s), best = crowned(s)?.name;
  return crew(s, me).map((man) => { const age = ageOf(s, man.name)!, old = before.get(man.name), stage = stageOf(age - 1); return { man, age, stage, fresh: !old, moved: old ? moves(man, old) : [], left: ready(s, man, got), kept: stage === 'slowing' && best === man.name }; }).sort((a, b) => a.age - b.age);
}
/** The money of the winter, line by line. The lines always add up to the credits I start with. */
export function ledger(was: Season, s: Season): { what: string; sum: number; is?: 'up' | 'missed' }[] {
  const me = ours(was), g = goalOf(was, me), done = !!g && met(was, me, g), since = s.purse[me] - opening(was);
  return [{ what: 'Last season', sum: was.purse[me] }, ...(g ? [done ? { what: 'Goal reached', sum: prize(was, me), is: 'up' as const } : { what: 'Goal missed', sum: 0, is: 'missed' as const }] : []), ...(aided(was).includes(me) ? [{ what: 'Help of the league', sum: AID.credits, is: 'up' as const }] : []), ...(since ? [{ what: 'Since then', sum: since }] : [])];
}
/** The crowd counts the goals missed in a row. */
export function patience(was: Season): string { const me = ours(was), n = goalOf(was, me) ? missedAfter(was, me) : 0; return n >= SAD.after ? `${n} missed in a row. Crowd Hype starts at ${SAD.hype}.` : n === SAD.after - 1 ? `${n} missed in a row. One more and Crowd Hype starts at ${SAD.hype}.` : ''; }
/** The five others: who is gone from each, and what the winter gave it. The men I sold are told apart. */
export function others(was: Season, s: Season): { club: Club; gone: string[]; met: boolean; aid: boolean }[] {
  const me = ours(s), mine = departed(was, s).map((q) => q.man.name); return CLUBS.map((_, c) => c as Club).filter((c) => c !== me).map((club) => { const g = goalOf(was, club); return { club, gone: (s.relief ?? []).filter((r) => r.year === s.year && r.club === club && !mine.includes(r.out)).map((r) => r.out), met: !!g && met(was, club, g), aid: aided(was).includes(club) }; });
}

export function winterPage(was: Season, s: Season): HTMLElement {
  const me = ours(s), root = el('section', '', 'wintry'), year = aged(was, s), tint = (e: HTMLElement, c: Club) => { e.dataset.club = String(c); return e; }, pic = (e: HTMLElement, name: string, c: Club) => pose(e, name, c, s);
  const lost = (l: Move[]) => { const u = el('span', '', 'wt-moved'); for (const q of told(l)) u.append(el('i', q.text, q.up ? 'up' : 'down')); return u; }, heard = (l: Move[]) => l.map(([k, a, b]) => `${k} ${a} to ${b}`).join(', ');
  const ages = el('p', '', 'wt-ages'), men = el('ul', '', 'wt-men');
  for (const [k, text] of STAGES) { const n = year.filter((q) => q.stage === k).length; if (!n) continue; const e = el('span', '', k); e.append(el('b', String(n)), ` ${text}`); ages.append(e); }
  for (const [i, q] of year.entries()) {
    const name = q.man.name!, d = pic(el('li', '', `${q.stage}${q.fresh ? ' fresh' : ''}`), name, me), t = el('div'), state = q.fresh ? 'First season' : q.stage === 'learning' ? 'Learning' : 'No change'; d.style.setProperty('--i', String(i));
    t.append(el('b', name), el('small', q.kept ? 'Kept young' : q.man.role), q.moved.length ? lost(q.moved) : el('span', state, q.fresh ? 'wt-moved new' : 'wt-moved same')); t.setAttribute('aria-hidden', 'true');
    d.setAttribute('aria-label', [`${name}, ${q.man.role}, ${q.age}`, q.moved.length ? heard(q.moved) : state, q.kept ? 'The Chrome Sphere slows the years' : '', q.left ? `${q.left} ${q.left === 1 ? 'point' : 'points'} to place` : ''].filter(Boolean).join('. '));
    d.append(el('span', String(q.age), 'wt-age')); if (q.left) d.append(el('span', `+${q.left}`, 'wt-left')); if (crowned(s)?.name === name) d.append(el('i', '', 'wt-orb')); d.append(t); men.append(d);
  }
  const main = el('div', '', 'wt-main'); main.append(ages, men); root.append(main);
  const sold = departed(was, s);
  if (sold.length) { const b = el('section', '', 'wt-sold'), row = el('div', '', 'wt-row'); b.append(el('h3', 'Sold by you')); for (const q of sold) { const d = tint(el('div'), q.club), t = el('span'); t.append(el('b', q.man.name), ' ', el('small', `${said(q.club)}, ${q.age}`), q.done ? el('span', 'Career over', 'wt-moved same') : q.moved.length ? lost(q.moved) : el('span', 'No change', 'wt-moved same')); d.append(pic(el('i', '', 'pic'), q.man.name!, q.club), t); row.append(d); } b.append(row); main.append(b); }

  const side = el('div', '', 'wt-side'), till = el('section', '', 'wt-till'), g = goalOf(was, me), line = (what: string, sum: string, cls = '') => { const e = el('div', '', cls); e.append(el('span', what), el('b', sum)); return e; }, warned = patience(was); till.append(el('h3', 'The money'));
  for (const [i, q] of ledger(was, s).entries()) { const e = line(q.what, i && q.sum ? signed(q.sum) : money(q.sum), q.is); if (q.is && g && q.what.startsWith('Goal')) e.title = wish(g); till.append(e); } till.append(line('Credits', money(s.purse[me]), 'sum')); if (warned) till.append(el('p', warned));
  const five = others(was, s), n = five.reduce((v, q) => v + q.gone.length, 0), them = el('section', '', 'wt-them'), list = el('ul'); them.append(el('h3', n ? `${n} ${n === 1 ? 'man' : 'men'} gone from the others` : 'Nobody gone from the others'));
  for (const q of five) { const d = tint(el('li'), q.club), t = el('span'), got = el('em'); t.append(el('span', q.gone.join(', ') || 'Nobody leaves', q.gone.length ? 'long' : 'long none'), el('span', q.gone.length ? `${q.gone.length} gone` : '–', 'brief')); if (q.met) got.append(el('span', 'Goal')); if (q.aid) got.append(el('span', signed(AID.credits))); d.setAttribute('aria-label', [`${said(q.club)}: ${q.gone.length ? `${q.gone.join(', ')} gone` : 'nobody leaves'}`, q.met ? 'goal reached' : '', q.aid ? `${money(AID.credits)} credits from the league` : ''].filter(Boolean).join(', ')); t.setAttribute('aria-hidden', 'true'); got.setAttribute('aria-hidden', 'true'); d.append(el('i', '', 'wt-crest'), t); if (got.childElementCount) d.append(got); list.append(d); }
  them.append(list); side.append(till, them); root.append(side); return root;
}
/** What the winter is called: the year it opens, as the end of the season said. */
export const wintered = (s: Season): string => `WINTER ${yearOf(s)}`;
