import { CLUBS, type Club } from '../core/season';
import { LINE } from '../core/story';

/** THE DAY, once it is played: who won takes the stage. The score climbs, the word falls, the man of the match walks in, then what the night leaves behind. Nothing waits for it: GO ON can be pressed from the first frame. */

const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };

export interface Hero { head: string; name: string; mark?: string; text: string; picture: HTMLElement; club: Club }
/** `other`: a final I was not in. `miss`: how many matches he is out. `bad`: the part of him that will not heal. */
export interface Carried { name: string; by: string; side: 'us' | 'them' | 'other'; club: Club; picture?: string; miss: number; bad?: string; over?: boolean }
export interface Wire { mast: string; line: string; stamp: string; kept?: boolean; promise?: string; chips: [text: string, good: boolean][]; /** They printed what they had. */ leak?: string }
export interface Night {
  word: string; /** The club whose colour lights the room. Nobody, after a draw. */ light?: Club; /** My night was a good one: the rays turn. */ glad: boolean; day: string; line: string;
  score: { club: Club; goals: number; who: string }[]; hero: Hero; hurt: Carried[]; press?: Wire; crowd?: { was: number; now: number; text?: string }; others: { clubs: [Club, Club]; score: [number, number] }[];
}

/** Up to four men carried off have their picture, the others are named under them. */
export const LISTED = 4;
/** What the board shows on its way up, both sides in step. */
export const climb = (to: readonly number[], part: number): number[] => to.map((n) => (part >= 1 ? n : Math.floor(Math.max(0, n) * Math.max(0, part))));
export const STEPS = 9, CLIMB = 1300;

const tint = (e: HTMLElement, c: Club) => { e.dataset.club = String(c); return e; };
function wire(w: Wire): HTMLElement {
  const box = el('section', '', 'paper tile'); box.dataset.kept = w.kept === undefined ? '' : String(w.kept); box.append(el('small', w.mast), el('blockquote', `“${w.line}”`)); if (w.promise) box.append(el('p', `The promise: ${w.promise}.`));
  if (w.chips.length) { const p = el('p', '', 'chips'); for (const [text, good] of w.chips) p.append(el('b', text, good ? 'good' : 'bad')); box.append(p); }
  if (w.leak) box.append(el('p', w.leak, 'leak')); box.append(el('strong', w.stamp, 'stamp')); return box;
}
/** What a man carried off will miss, in the words of a card and of a reader. */
const out = (h: Carried): [figure: string, words: string] => (h.over ? ['', 'Career over'] : [String(h.miss), h.miss === 1 ? 'match' : 'matches']);
/** One sentence for whoever listens to the page instead of looking at it. */
export const spoken = (h: Carried): string => `${h.name}, ${h.side === 'us' ? 'ours' : h.side === 'them' ? 'theirs' : CLUBS[h.club].short}. ${h.over ? 'Career over.' : `Misses ${out(h).join(' ')}${h.side === 'us' && h.miss === 1 ? ', or plays hurt' : ''}.`}${h.bad ? ` A bad ${h.bad} for good.` : ''} Carried off by ${h.side === 'them' ? 'our ' : ''}${h.by}.`;
function crane(l: Carried[]): HTMLElement {
  const box = el('section', '', 'carried tile'), seen = l.slice(0, LISTED), rest = l.slice(LISTED), head = el('header'), sum = el('span'), row = el('ul', '', 'row'), count = (side: Carried['side']) => l.filter((h) => h.side === side).length;
  box.dataset.n = String(seen.length); if (count('us')) sum.append(el('i', `${count('us')} ours`, 'us')); if (count('them')) sum.append(el('i', `${count('them')} theirs`, 'them')); if (count('other')) sum.append(el('i', String(count('other')))); head.append(el('i', '', 'hook'), el('b', 'Carried off'), sum);
  for (const h of seen) {
    const d = tint(el('li', '', h.side), h.club), pic = el('i', '', 'pic'), says = el('p'), miss = el('strong'), [n, words] = out(h); if (h.picture) pic.style.backgroundImage = `url("${h.picture}")`; else pic.classList.add('bare'); if (n) miss.append(el('em', n), ' '); miss.append(words); if (n && seen.length < 3) miss.append(' out'); says.append(el('b', h.name), miss);
    if (h.bad) { const q = el('small', `Bad ${h.bad}`, 'bad'); q.append(el('span', ' for good')); says.append(q); } if (h.side === 'us' && h.miss === 1 && !h.over && !h.bad) says.append(el('small', 'or plays hurt')); if (seen.length < 3 || says.childElementCount === 2) says.append(el('small', `By ${h.side === 'them' ? 'our ' : ''}${h.by}`));
    says.setAttribute('aria-hidden', 'true'); d.setAttribute('aria-label', spoken(h)); const all = el('div', '', 'in'); all.append(pic, el('i', '', 'logo'), says); d.append(all); row.append(d);
  }
  box.append(head, row); if (rest.length) box.append(el('p', `Also: ${rest.map((h) => h.name).join(', ')}`, 'rest')); return box;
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
