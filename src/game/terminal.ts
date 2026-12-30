import { PLAYABLE } from '../core/invited';
import { overall } from '../core/overall';
import { side, type Club, type Season } from '../core/season';
import { ageOf } from '../core/years';
import { SCRUTINY, STAGES, stage } from '../core/underworld';
import { PACTS, foe, looked, marks, outcome, sent, type Mark, type Outcome, type Pact, type Shift } from './deals';
import { byLine, large } from './locker-room';
import { caption, mine } from './market';
import { el, keyed, money, relic, shut } from './parts';
import { about } from '../core/women';

/** The terminal: the five deals, the men they can be about where they stand in LOCKER, what the one looked at does, in a picture of its own, and how closely the league looks. Drawn here, dressed by lockers.css and terminal.css. What can be done comes from deals.ts, and season.ts does it. */
export interface Terminal {
  s: Season; me: Club; nine: number[]; pact: Pact; /** The man looked at. Nobody for a deal about a whole team, or when it can be nobody. */ on?: Mark; done: boolean; /** Just let in: their message is still on the screen. */ greeted: boolean;
  button(text: string, go: () => void, cls?: string): HTMLElement;
  choose(k: Pact['kind']): void; aim(n: number): void;
}
/** The picture of a deal, cut out by tools/ui/magenta.py. */
const thing = (k: Pact['kind']): HTMLImageElement => { const i = document.createElement('img'); i.src = `./deals/${k}.webp`; i.alt = ''; i.className = 'tm-thing'; return i; };
const box = (cls: string, ...l: (Node | string)[]): HTMLElement => { const d = el('div', '', cls); d.append(...l); return d; };

function deals(q: Terminal): HTMLElement {
  const { s, me, pact } = q, them = foe(s);
  return box('tm-deals', ...PACTS.map((p) => {
    const b = keyed(q.button('', () => q.choose(p.kind), 'tm-deal'), p.kind), cost = el('span', '', 'tm-cost'), none = p.theirs && them === undefined; cost.append(el('strong', money(p.price)), el('em', `+${p.rise}`)); b.append(el('b', p.name), el('small', none ? 'No match to play' : p.does), thing(p.kind), cost);
    b.setAttribute('aria-pressed', String(p === pact)); b.setAttribute('aria-label', `${p.name}: ${p.does}. ${money(p.price)} credits, scrutiny +${p.rise}`); if (s.purse[me] < p.price) b.classList.add('dear'); return none ? shut(b) : b;
  }));
}
/** Mine where they stand in LOCKER, or the nine I meet. */
function men(q: Terminal): HTMLElement {
  const { s, me, pact, on } = q, l = marks(s, pact.kind), whole = pact.kind === 'leak', them = foe(s), club = pact.theirs ? them! : me;
  const tile = (p: Mark['man']) => {
    const m = l.find((v) => v.man.number === p.number)!, b = mine(s, club, p, q.button('', () => q.aim(p.number), 'lk-tile'), { on: on?.man.number === p.number, word: m.word, no: whole ? undefined : m.no }); b.dataset.club = String(club);
    if (!m.no && (m.held || m.hurt)) b.querySelector('small')!.className = m.held ? 'held' : 'hurt'; if (whole) { b.classList.add('all'); shut(b); } return b;
  };
  if (!pact.theirs) return byLine(s, me, q.nine, tile); const nine = side(s, club).members;
  return box('lk-twelve tm-nine', ...['Defense', 'Midfield', 'Attack'].map((r, i) => box('lk-line', el('h3', r), box('', ...nine.slice(i * 3, i * 3 + 3).map(tile)))));
}

/** One thing before and after, or as it is when there is nothing more to come. */
const step = (v: Shift): HTMLElement => { const b = el('b'); if (v.from !== v.to) b.append(el('u', v.from), el('i', '›')); b.append(el('strong', v.to, v.good ? 'gain' : 'loss')); return b; };
const turn = (v: Shift, cls = ''): HTMLElement => box(`tm-turn ${cls}`.trim(), el('span', v.name), step(v));
const pic = (s: Season, club: Club, p: Mark['man'], ...l: HTMLElement[]): HTMLElement => { const d = large(s, club, p, ...l); d.dataset.club = String(club); return d; };
/** Each deal has a picture of its own: what it does to him, or to them. */
function shown(q: Terminal, o: Outcome): HTMLElement[] {
  const { s, me, pact, on, done } = q, them = foe(s), [first, ...rest] = o.shifts;
  if (pact.kind === 'leak') { const two = side(s, them!).members.filter((p) => p.role !== 'Goalkeeper').sort((a, b) => Number(!!b.star) - Number(!!a.star) || overall(b) - overall(a)).slice(0, 2); return [box('lk-duo tm-split', ...two.map((p, i) => pic(s, them!, p, ...(i ? [] : [el('em', PLAYABLE[them!].short)]), el('h3', p.name)))), turn(first, 'big')]; }
  const p = on!.man, name = el('h3', p.name);
  if (pact.kind === 'stim') { const surge = el('i', '', 'tm-surge'); surge.style.setProperty('--was', `${first.from}%`); return [box('tm-hero', pic(s, me, p, name, el('em', done || on!.hurt ? on!.word : 'Tired', done ? 'done' : 'bad')), thing('stim')), box('tm-pulse', box('', el('span', first.name), step(first)), surge), ...rest.map((v) => turn(v))]; }
  if (pact.kind === 'clock') return [box('tm-hero split', pic(s, me, p, name), box('tm-relic', relic(p.implant!), el('em', done ? 'Overclocked' : '×2'), el('b', p.implant!))), box('tm-gets', ...o.shifts.map((v) => turn(v)))];
  if (pact.kind === 'papers') {
    const born = el('p', '', 'tm-born'), land = rest[0]; if (!done) born.append(el('s', land.from)); born.append(el('b', land.to));
    return [box('tm-pass', pic(s, me, p), box('tm-lines', el('small', 'Sporting passport'), name, el('small', [p.role, ageOf(s, p.name)].filter(Boolean).join(', ')), born, el('em', done ? 'Issued' : 'Forged', 'stamp'))), turn(first)];
  }
  const by = sent(s); return [box('lk-duo tm-hunt', by ? pic(s, me, by, el('em', 'Your man'), el('h3', by.name)) : box('lk-pic tm-gone', el('b', 'No Enforcer or Tank')), pic(s, them!, p, el('em', done ? on!.word : 'Target', 'bad'), el('i', '', 'tm-aim'), name)), turn(first, 'big')];
}
/** What holds from now on, once it is paid. */
function settled(q: Terminal): string {
  const { s, on, pact } = q, name = on?.man.name;
  if (pact.kind === 'stim') return q.nine.includes(on!.man.number) ? about(name, `${name} feels nothing. He starts the next match.`) : about(name, `${name} feels nothing. Send him in if you want him to start.`);
  if (pact.kind === 'clock') return about(name, `${name}'s implant is wide open. Scrutiny +${SCRUTINY.match} every match he plays: leave him out and nobody looks.`); if (pact.kind === 'papers') return about(name, `${name} was born here, says his passport. It holds until the winter.`);
  return pact.kind === 'bounty' ? `${sent(s)?.name ?? 'Nobody'} ${sent(s) ? 'knows what to do' : 'can do it: it takes an Enforcer or a Tank in your nine'}.` : 'It is printed for the morning of the match.';
}
function effect(q: Terminal): HTMLElement[] {
  const { s, pact, on, done } = q; if (!on && pact.kind !== 'leak') return [box('tm-none', thing(pact.kind), el('b', 'Nobody can take it'), el('p', `${pact.rule}.`))];
  const o = outcome(s, pact.kind, on); return [...shown(q, o), done ? box('tm-made', el('b', 'Done'), el('p', settled(q))) : box('tm-risk', el('b', pact.kind === 'leak' ? 'Limit' : 'Risk'), el('p', o.risk))];
}

/** What the league does, and from what figure on. */
export const ANSWERS: [number, string][] = [[STAGES.press, 'Press'], [STAGES.league, 'Subpoena'], [STAGES.raid, 'Raid'], [STAGES.scandal, 'Scandal']];
function watch(q: Terminal): HTMLElement {
  const g = looked(q.s, q.pact, q.done), n = el('strong'), scale = box('tm-scale'), track = el('i', '', 'tm-track'), say = el('p'); if (g.to > g.now) n.append(el('u', String(g.now)), el('i', '›')); n.append(String(g.to)); track.style.setProperty('--now', `${g.now}%`); track.style.setProperty('--to', `${g.to}%`);
  scale.append(track, ...ANSWERS.map(([v, name]) => { const m = el('span', '', g.to >= v ? 'hit' : ''); m.append(el('b', `${name} ${v}`)); m.style.left = `${v}%`; return m; })); say.append(el('b', g.next), el('small', `A match without a deal: −${SCRUTINY.quiet}`));
  const d = box('tm-watch', box('tm-level', el('h3', 'League scrutiny'), n), scale, say); d.dataset.stage = stage(g.to); return d;
}
export function terminalRoom(q: Terminal): HTMLElement {
  const { s, me, pact, greeted } = q, page = el('section', '', `lk mk tm is-${pact.kind}${greeted ? ' is-new' : ''}`), left = box('lk-left'), them = foe(s); page.dataset.club = String(me);
  if (greeted) { const p = el('p', '', 'tm-hail'); p.append(el('i', '>'), ' We saw your last match. You did everything by the book, and look where it got you. We open what the league keeps shut.'); left.append(p); }
  left.append(caption('What do you need?', s.under!.dealt ? 'One deal before each match, and it is made.' : 'One deal before each match'), deals(q), caption(pact.ask, `${pact.theirs ? `${PLAYABLE[them!].short}'s nine. ` : ''}${pact.rule}`), men(q)); page.append(left, box('lk-side', ...effect(q)), watch(q)); return page;
}
