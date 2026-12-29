import { CLUBS, DAYS, RETURN, calendar, champion, isFinal, leaders, ours, over, propose, table, today, type Club, type Season } from '../core/season';
import { painting, poster } from './poster';
import { face } from './versus';

/** THE CALENDAR: five rivals side by side, the first match against each and the return right under it, then the final and who would play it, then the men the league talks about. */

const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const tint = (e: HTMLElement, c: Club) => { e.dataset.club = String(c); return e; };
const many = (n: number, one: string, more: string) => `${n} ${n === 1 ? one : more}`;

export interface Leg { day: number; home: boolean; is: 'won' | 'lost' | 'drawn' | 'next' | 'later'; score?: [number, number] }
/** The days of my season, rival by rival, in the order I meet them. */
export function legs(s: Season): { foe: Club; legs: Leg[] }[] {
  const days = calendar(s); return days.slice(0, RETURN).map(({ foe }) => ({ foe, legs: days.filter((d) => d.foe === foe).map(({ day, home, score }) => ({ day, home, is: score ? (score[0] > score[1] ? 'won' : score[0] < score[1] ? 'lost' : 'drawn') : day === s.day ? 'next' : 'later', ...(score && { score }) })) }));
}
/** Where I stand: the line under the title. */
export function standing(s: Season): string {
  const l = legs(s).flatMap((r) => r.legs), n = (is: Leg['is']) => l.filter((d) => d.is === is).length, left = n('next') + n('later');
  if (left === DAYS) return 'Ten matches, each club twice. The first two of the table meet in the final.';
  return `${n('won')} won, ${n('lost')} lost${n('drawn') ? `, ${n('drawn')} drawn` : ''}. ${left ? `${many(left, 'match', 'matches')} to go, then the final.` : over(s) ? 'The season is over.' : 'Only the final is left.'}`;
}
/** What separates me from the final, or how it ended. */
export function gate(s: Season): string {
  const me = ours(s), f = s.results.find((r) => r.day === DAYS), t = table(s), at = t.findIndex((r) => r.club === me), name = (c: Club) => CLUBS[c].short;
  if (f) return `${name(f.clubs[0])} ${f.score[0]} – ${f.score[1]} ${name(f.clubs[1])}. ${name(champion(s))} are champions.`;
  if (isFinal(s)) { const [a, b] = today(s)[0]; return `${name(a)} v ${name(b)}. ${a === me ? 'You play at home.' : b === me ? 'You play away.' : 'You are not in it.'}`; }
  if (!s.results.length) return 'The first two get in.';
  const gap = Math.abs(t[at].points - t[at < 2 ? 2 : 1].points), by = many(gap, 'point', 'points');
  return at < 2 ? (gap ? `You are in, ${by} clear of the third.` : 'You are in, level on points with the third.') : gap ? `You are out, ${by} behind the second.` : 'You are out, level on points with the second.';
}

const SAYS = { won: 'Won', lost: 'Lost', drawn: 'Drawn', next: 'Next', later: '–' };
export function road(s: Season): HTMLElement {
  const me = ours(s), root = el('section', '', 'road'), rivals = el('div', '', 'rivals'), done = s.results.length > 0;
  for (const [i, { foe, legs: two }] of legs(s).entries()) {
    const box = tint(el('article', '', 'rival'), foe), who = el('div', '', 'who'), man = poster(s, foe, propose(s, foe)); box.style.setProperty('--i', String(i));
    if (man) who.append(painting(s, foe, man)); who.append(el('h3', CLUBS[foe].short)); box.append(who);
    for (const d of two) { const leg = el('div', '', 'leg'); leg.dataset.is = d.is; leg.style.setProperty('--d', String(d.day)); leg.append(el('small', `Day ${d.day + 1} · ${d.home ? 'Home' : 'Away'}`), el('strong', d.score ? d.score.join('–') : SAYS[d.is])); if (d.score) leg.append(el('em', SAYS[d.is])); box.append(leg); }
    rivals.append(box);
  }
  const final = el('section', '', 'gate'), rank = el('ol'); final.dataset.is = isFinal(s) ? 'next' : over(s) ? 'done' : ''; rank.dataset.open = String(!done);
  for (const [i, r] of table(s).entries()) { const li = tint(el('li', '', r.club === me ? 'mine' : ''), r.club); li.append(el('span', String(i + 1)), el('b', CLUBS[r.club].short), el('strong', String(r.points))); rank.append(li); }
  final.append(el('h3', 'The final'), rank, el('p', gate(s)));
  const talk = el('div', '', 'talk'), top = leaders(s);
  for (const [title, cls, l, none] of [['Top scorers', 'goals', top.scorers, 'No goal yet.'], ['On the crane', 'falls', top.broken, 'Nobody yet.']] as const) {
    const box = el('section', '', cls); box.append(el('h3', title)); if (!l.length) box.append(el('p', none));
    for (const q of l.slice(0, 3)) { const m = tint(el('div', '', q.club === me ? 'man mine' : 'man'), q.club), f = el('i'); f.style.backgroundImage = `url("${face(q.man.name, q.club, s)}")`; m.append(f, el('b', q.man.name), el('strong', String(q.count))); box.append(m); } talk.append(box);
  }
  root.append(rivals, final, talk); return root;
}
