import { WORTH, type Deed, type Deeds, type Mark } from '../core/marks';
import type { Role } from '../core/squads';
import { SCHOOL, type Night } from '../core/growth';
import { isWoman } from '../core/women';

/** YOUR MEN, after a match: what each of them did with his evening, and the mark it earned him. */

const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const SAYS: Record<Deed, [one: string, more: string]> = {
  goals: ['goal', 'goals'], broke: ['man put out', 'men put out'], saves: ['save', 'saves'], won: ['ball won', 'balls won'], moves: ['Link-Up', 'Link-Ups'], breakers: ['Breaker', 'Breakers'],
  passes: ['pass made', 'passes made'], hits: ['hit', 'hits'], lost: ['ball lost', 'balls lost'], letin: ['goal let in', 'goals let in'],
};
/** As many of his deeds as fit on a line, and as explain the mark: what counted most for him, then the worst of what counted against him. */
export const TOLD = { for: 3, against: 1 };
export function tell(did: Deeds): string {
  const l = (Object.entries(did) as [Deed, number][]).filter(([, n]) => n > 0).sort(([a, n], [b, k]) => Math.abs(WORTH[b] * k) - Math.abs(WORTH[a] * n)), good = l.filter(([k]) => WORTH[k] > 0), bad = l.filter(([k]) => WORTH[k] < 0);
  return [...good.slice(0, TOLD.for), ...bad.slice(0, TOLD.against)].map(([k, n]) => `${n} ${SAYS[k][n === 1 ? 0 : 1]}`).join(', ') || 'Nothing to tell';
}
export interface Seen { number: number; name: string; role: Role; evening: Mark }
/** The best mark first. Whoever was hardly there comes last, without one. */
export const ranked = (l: Seen[]): Seen[] => [...l].sort((a, b) => (b.evening.mark ?? 0) - (a.evening.mark ?? 0) || a.number - b.number);
/** Below this, he had a bad night. */
export const POOR = 5;
/** Why everybody learned more that night. */
export const NIGHTS: Record<Night, [head: string, from: string]> = { rivalry: ['RIVALRY NIGHT WON', 'the rivalry'], promise: ['PROMISE KEPT', 'the promise'], final: ['THE CUP IS YOURS', 'the final'] };
/** `waiting`: how many of my men have points to place. */
export function evening(l: Seen[], night?: Night, waiting = 0): HTMLElement {
  const box = el('section', '', 'panel-steel evening'), t = el('table'), head = el('tr'), body = el('tbody'), top = ranked(l)[0]?.evening.mark;
  head.append(...['Man', 'What he did', 'Experience', 'Mark'].map((v) => { const h = el('th', v); h.setAttribute('scope', 'col'); return h; })); const lid = el('thead'); lid.append(head);
  for (const { number, name, role, evening: { mark, share, did, xp, extra } } of ranked(l)) {
    const r = el('tr', '', mark === undefined ? 'none' : mark === top ? 'top' : mark < POOR ? 'poor' : ''), man = el('th'), what = el('td', tell(did)), learned = el('td', xp === undefined ? '' : `+${xp}`, 'learned'), given = el('td', mark === undefined ? '–' : mark.toFixed(1), 'given'); man.setAttribute('scope', 'row');
    man.append(el('span', String(number)), el('b', name), el('small', role)); if (mark === undefined) what.append(el('small', 'Too short a time for a mark')); else if (share < 90) what.append(el('small', `${share}% of the match`));
    if (extra === SCHOOL.hero) what.append(el('small', `The ${isWoman(name) ? 'woman' : 'man'} of the story`, 'hero')); if (extra && night) learned.append(el('small', `${extra} from ${NIGHTS[night][1]}`)); r.append(man, what, learned, given); body.append(r);
  }
  t.append(lid, body); if (night) { const p = el('p', '', 'night'); p.append(el('b', `${NIGHTS[night][0]}.`), ` ${SCHOOL.night} more experience for everybody who played, ${SCHOOL.hero} for the man of the story.`); box.append(p); }
  const key = el('p', 'A mark of 6 is an ordinary evening for a man of his trade.', 'key'); if (waiting) key.append(el('b', ` ${waiting} ${waiting === 1 ? 'man has' : 'men have'} points to place.`)); box.append(t, key); return box;
}
