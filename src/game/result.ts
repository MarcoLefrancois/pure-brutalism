import { CLUBS, type Club } from '../core/season';
import { LINE } from '../core/story';

/** THE DAY, once it is played: who won takes the stage. The score climbs, the word falls, the man of the match walks in, then what the night leaves behind. Nothing waits for it: GO ON can be pressed from the first frame. */

const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };

export interface Hero { head: string; name: string; mark?: string; text: string; picture: HTMLElement; club: Club }
export interface Carried { name: string; by: string; after: string; grave: boolean; club: Club; face: HTMLElement }
export interface Wire { mast: string; line: string; stamp: string; kept?: boolean; promise?: string; chips: [text: string, good: boolean][]; /** They printed what they had. */ leak?: string }
export interface Night {
  word: string; /** The club whose colour lights the room. Nobody, after a draw. */ light?: Club; /** My night was a good one: the rays turn. */ glad: boolean; day: string; line: string;
  score: { club: Club; goals: number; who: string }[]; hero: Hero; hurt: Carried[]; press?: Wire; crowd?: { was: number; now: number; text?: string }; others: { clubs: [Club, Club]; score: [number, number] }[];
}

/** One or two men carried off have a hook of their own. Up to four are a list, and the others are named together under it. */
export const HOOKS = 2, LISTED = 4;
/** What the board shows on its way up, both sides in step. */
export const climb = (to: readonly number[], part: number): number[] => to.map((n) => (part >= 1 ? n : Math.floor(Math.max(0, n) * Math.max(0, part))));
export const STEPS = 9, CLIMB = 1300;

const tint = (e: HTMLElement, c: Club) => { e.dataset.club = String(c); return e; };
function wire(w: Wire): HTMLElement {
  const box = el('section', '', 'paper tile'); box.dataset.kept = w.kept === undefined ? '' : String(w.kept); box.append(el('small', w.mast), el('blockquote', `“${w.line}”`)); if (w.promise) box.append(el('p', `The promise: ${w.promise}.`));
  if (w.chips.length) { const p = el('p', '', 'chips'); for (const [text, good] of w.chips) p.append(el('b', text, good ? 'good' : 'bad')); box.append(p); }
  if (w.leak) box.append(el('p', w.leak, 'leak')); box.append(el('strong', w.stamp, 'stamp')); return box;
}
function crane(l: Carried[]): HTMLElement {
  const box = el('section', '', 'carried tile'), seen = l.slice(0, LISTED), rest = l.slice(LISTED); box.dataset.many = seen.length > HOOKS ? 'list' : String(seen.length);
  for (const h of seen) { const d = tint(el('div', '', h.grave ? 'grave' : ''), h.club), lift = el('div', '', 'lift'), rig = el('div', '', 'rig'), says = el('p'); rig.append(h.face); lift.append(rig); says.append(el('b', h.name), el('span', h.after), el('small', `By ${h.by}`)); d.append(lift, says); box.append(d); }
  if (rest.length) box.append(el('p', `Carried off too: ${rest.map((h) => h.name).join(', ')}.`, 'rest')); return box;
}
/** `still`: it has been seen already, on the way back from YOUR MEN. */
export function result(n: Night, still = false): HTMLElement {
  const box = el('section', '', `result${still ? '' : ' plays'}`), man = tint(el('div', '', 'man'), n.hero.club), top = el('header', '', 'top'), name = el('div', '', 'name'), who = el('b', n.hero.name), board = el('div', '', 'marks-board'), tiles = el('div', '', 'tiles');
  if (n.light !== undefined) tint(box, n.light); box.dataset.glad = String(n.glad); name.append(el('small', n.hero.head), who); if (n.hero.mark) who.append(' ', el('i', n.hero.mark)); if (n.hero.text) name.append(el('span', n.hero.text)); man.append(n.hero.picture, name);
  const best = Math.max(...n.score.map((q) => q.goals)); for (const q of n.score) { const d = tint(el('div', '', q.goals < best ? 'less' : ''), q.club), v = el('strong', String(q.goals)); d.append(el('i', '', 'logo'), el('b', CLUBS[q.club].short), v, el('small', q.who)); board.append(d); }
  const word = el('div', n.word, 'word-big'); word.dataset.long = String(n.word.length > 6); word.setAttribute('aria-hidden', 'true'); top.append(el('p', n.day, 'when'), word, board, el('p', n.line, 'turn'));
  if (n.hurt.length) tiles.append(crane(n.hurt)); if (n.press) tiles.append(wire(n.press));
  if (n.crowd) { const { was, now, text } = n.crowd, d = el('section', '', 'crowd tile'), g = el('i', '', 'gauge-bar mark'); g.style.setProperty('--was', `${was}%`); g.style.setProperty('--now', `${now}%`); d.dataset.up = String(now >= was); d.classList.toggle('full', now >= LINE); d.append(el('b', 'CROWD HYPE'), g, el('strong', `${was} → ${now}`)); if (text) d.append(el('small', text)); tiles.append(d); }
  box.append(el('i', '', 'rays'), man, top, tiles);
  if (n.others.length) {
    const tick = el('div', '', 'ticker'), run = el('div', '', 'run'), lot = () => n.others.map((o) => { const s = el('span'); s.append(tint(el('b', CLUBS[o.clubs[0]].short), o.clubs[0]), ` ${o.score[0]} – ${o.score[1]} `, tint(el('b', CLUBS[o.clubs[1]].short), o.clubs[1])); return s; });
    // The same two scores follow each other round: only the first pair is read aloud.
    for (let i = 0; i < 8; i++) { const g = el('div'); g.append(...lot()); if (i) g.setAttribute('aria-hidden', 'true'); run.append(g); } tick.append(el('b', 'AROUND THE LEAGUE'), run); box.append(tick);
  }
  if (!still) raise(board, n.score.map((q) => q.goals)); return box;
}
/** The two figures go up together, a jolt at each step. */
function raise(board: HTMLElement, to: number[]): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const figures = [...board.querySelectorAll('strong')], from = performance.now(); let at = -1;
  const step = () => {
    const part = Math.min(1, (performance.now() - from) / CLIMB), k = Math.floor(part * STEPS); if (at >= 0 && !board.isConnected) return;
    if (k !== at) { at = k; climb(to, k / STEPS).forEach((v, i) => { const e = figures[i]!; if (e.textContent === String(v)) return; e.textContent = String(v); e.classList.remove('hit'); void e.offsetWidth; e.classList.add('hit'); }); }
    if (part < 1) requestAnimationFrame(step);
  };
  climb(to, 0).forEach((v, i) => { figures[i]!.textContent = String(v); }); requestAnimationFrame(step);
}
