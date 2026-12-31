import { WORTH, type Deed, type Deeds, type Mark } from '../core/marks';
import type { Role } from '../core/squads';
import { crew, known } from '../core/purse';
import { SCHOOL, costs, full, harvest, nightOf, ready, standing, type Night } from '../core/growth';
import { over, type Club, type Result, type Season } from '../core/season';
import { about, isWoman } from '../core/women';
import { painting } from './poster';
import { face } from './versus';

/** YOUR MEN, after a match: what each of them did with his evening, and the mark it earned him. */

const el = (tag: string, text = '', cls = '', ...inside: (string | HTMLElement)[]) => { const e = document.createElement(tag); e.textContent = text; e.className = cls; e.append(...inside); return e; };
const SAYS: Record<Deed, [one: string, more: string]> = {
  goals: ['goal', 'goals'], broke: ['man put out', 'men put out'], saves: ['save', 'saves'], won: ['ball won', 'balls won'], moves: ['Link-Up', 'Link-Ups'], breakers: ['Breaker', 'Breakers'],
  passes: ['pass', 'passes'], hits: ['hit', 'hits'], lost: ['ball lost', 'balls lost'], letin: ['goal let in', 'goals let in'],
};
/** As many of his deeds as fit on a line, and as explain the mark: what counted most for him, then the worst of what counted against him. */
export const TOLD = { for: 3, against: 1 };
export function told(did: Deeds): { deed: Deed; n: number; text: string }[] {
  const l = (Object.entries(did) as [Deed, number][]).filter(([, n]) => n > 0).sort(([a, n], [b, k]) => Math.abs(WORTH[b] * k) - Math.abs(WORTH[a] * n)), good = l.filter(([k]) => WORTH[k] > 0), bad = l.filter(([k]) => WORTH[k] < 0);
  return [...good.slice(0, TOLD.for), ...bad.slice(0, TOLD.against)].map(([deed, n]) => ({ deed, n, text: SAYS[deed][n === 1 ? 0 : 1] }));
}
export const tell = (did: Deeds): string => told(did).map((q) => `${q.n} ${q.text}`).join(', ') || 'Nothing to tell';
export interface Seen { number: number; name: string; role: Role; evening: Mark }
/** The best mark first. Whoever was hardly there comes last, without one. */
export const ranked = (l: Seen[]): Seen[] => [...l].sort((a, b) => (b.evening.mark ?? 0) - (a.evening.mark ?? 0) || a.number - b.number);
/** Below this, he had a bad night. */
export const POOR = 5;
/** Why everybody learned more that night. */
export const NIGHTS: Record<Night, string> = { rivalry: 'RIVALRY NIGHT WON', promise: 'PROMISE KEPT', final: 'THE CUP IS YOURS' };
/** How a mark is lit: blue for a great night, red for a bad one. */
export const kindOf = (mark?: number): string => (mark === undefined ? 'none' : mark < POOR ? 'poor' : mark >= GREAT ? 'fine' : '');
export const GREAT = 7;
const nth = (n: number) => `${n}${['st', 'nd', 'rd'][n - 1] ?? 'th'}`, points = (n: number) => `${n} ${n === 1 ? 'point' : 'points'} to place`;

/** `eyed`: the number of the man looked at, the best of the evening when nobody was chosen. `button`: the table makes them, and gives them the cursor. */
export interface Looked { s: Season; me: Club; own: Result; eyed?: number; button(text: string, go: () => void, cls: string): HTMLElement; look(n: number): void }
/** Everybody who played for me that evening, the best first. */
export function seen(own: Result, me: Club): Seen[] { const men = known(me); return ranked(Object.entries(own.marks?.[own.clubs.indexOf(me)] ?? {}).map(([n, q]) => { const p = men.find((v) => v.number === +n)!; return { number: +n, name: p.name!, role: p.role, evening: q }; })); }
/** His marks since the first day, a hole for each match he was not judged in. */
export const nights = (s: Season, me: Club, number: number): (number | undefined)[] => s.results.filter((r) => r.clubs.includes(me)).map((r) => r.marks?.[r.clubs.indexOf(me)]?.[number]?.mark);

export function evening({ s, me, own, eyed, button, look }: Looked): HTMLElement {
  const l = seen(own, me), at = own.clubs.indexOf(me) as 0 | 1, on = l.find((q) => q.number === eyed) ?? l[0], { mark, share, did, xp, extra } = on.evening, place = l.indexOf(on), night = l.some((q) => q.evening.extra) ? nightOf(s, own, at) : undefined;
  const mine = crew(s, me), man = known(me).find((p) => p.number === on.number)!, got = harvest(s), free = (n: number) => { const p = over(s) ? undefined : mine.find((v) => v.number === n); return p ? ready(s, p, got) : 0; };
  const root = el('section', '', 'evening'); root.dataset.club = String(me); root.dataset.night = night ?? ''; root.dataset.still = String(eyed !== undefined);

  // The man in large, and his mark.
  const img = painting(s, me, man); img.classList.add('ev-pic'); const cut = img.dataset.cut === 'true', word = extra === SCHOOL.hero ? `The ${isWoman(on.name) ? 'woman' : 'man'} of the story` : mark === undefined ? 'Too short a time for a mark' : !place ? 'Best of the evening' : mark < POOR ? 'A bad evening' : `${nth(place + 1)} of ${l.length}`;
  const big = el('div', '', 'ev-man', cut ? img : el('span', '', 'ev-frame', img), el('div', '', 'ev-name', el('small', word), el('b', on.name), el('span', `${on.role}${share < 90 ? `, ${share}% of the match` : ''}`)), el('strong', mark === undefined ? '–' : mark.toFixed(1), `ev-mark ${kindOf(mark)}`));

  // What he did, his season so far, what he learned.
  const facts = told(did).map((q) => el('div', '', WORTH[q.deed] < 0 ? 'bad' : '', el('b', String(q.n)), el('span', q.text))), all = nights(s, me, on.number);
  const form = el('div', '', 'ev-form', ...all.map((v, i) => { const e = el('i', '', `${i === all.length - 1 ? 'now ' : ''}${kindOf(v)}`, el('b', v === undefined ? '–' : v.toFixed(1))); e.style.setProperty('--n', String(v === undefined ? 0 : (v - 2) / 8)); return e; }));
  const st = standing(s, man, got), cost = costs(s, on.name), done = full(s, man), n = free(on.number), bar = el('i', '', 'ev-bar'); bar.style.setProperty('--n', `${done ? 100 : 100 - (st.next / cost) * 100}%`);
  const learned = el('div', '', '', el('h4', 'Experience'), el('p', '', 'ev-xp', ...(xp === undefined ? [] : [el('b', `+${xp}`)]), el('span', done ? about(on.name, 'As good as he can be before he is 24') : `${st.next} to the next point`)), bar, ...(over(s) ? [] : [n ? el('em', points(n), 'pts') : el('em', 'No point to place', 'none')]));
  const right = el('div', '', 'ev-right', el('div', '', 'ev-facts', ...(night ? [el('p', '', 'ev-night', el('b', NIGHTS[night]), ...(extra ? [el('strong', `+${extra}`)] : []), el('span', `${SCHOOL.night} more experience for everybody who played, ${SCHOOL.hero} for the man of the story.`))] : []), el('div', '', 'ev-deeds', ...(facts.length ? facts : [el('div', '', '', el('b', '–'), el('span', 'Nothing to tell'))])), el('div', '', 'ev-two', el('div', '', '', el('h4', 'This season'), form), learned)));

  const tiles = l.map((q) => {
    const m = q.evening.mark, [d] = told(q.evening.did), b = button('', () => look(q.number), `ev-tile ${kindOf(m)}`), pic = document.createElement('img'), k = free(q.number); pic.src = face(q.name, me, s); pic.alt = ''; b.dataset.key = `m${q.number}`; if (q === on) b.setAttribute('aria-current', 'true');
    b.append(pic, el('strong', m === undefined ? '–' : m.toFixed(1)), ...(k ? [el('em', `+${k}`)] : []), el('span', '', '', el('b', q.name), el('small', d ? `${d.n} ${d.text}` : 'Nothing to tell'))); b.setAttribute('aria-label', `${q.name}, ${m === undefined ? 'no mark' : m.toFixed(1)}. ${tell(q.evening.did)}${k ? `. ${points(k)}` : ''}`); return b;
  });
  const wall = el('div', '', 'ev-tiles', ...tiles); wall.dataset.many = String(l.length > 10); right.append(wall); root.append(big, right); return root;
}
