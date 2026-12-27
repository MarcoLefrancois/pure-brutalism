import { PLAYABLE } from '../core/invited';
import { ours, propose, side, type Season } from '../core/season';
import { ageOf } from '../core/years';
import { SCRUTINY, STAGES, stage } from '../core/underworld';
import { PACTS, foe, looked, marks, outcome, sent, type Mark, type Pact } from './deals';
import { el, heading, keyed, many, money, rated, shut } from './parts';
import { about } from '../core/women';

/** The terminal: the deal first, then the man, then what it changes and what it risks. Drawn here. What can be done comes from deals.ts, and season.ts does it. */
export interface Terminal {
  s: Season; pact: Pact; /** The man looked at. Nobody for a deal about a whole team, or when it can be nobody. */ on?: Mark; done: boolean; sure: boolean; /** Just let in: their message is still on the screen. */ greeted: boolean;
  button(text: string, go: () => void, cls?: string): HTMLElement;
  choose(k: Pact['kind']): void; aim(n: number): void; card(n: number): void;
}
const caption = (head: string, note: string) => { const d = el('div', '', 'caption'); d.append(el('h3', head), el('small', note)); return d; };

function offers(q: Terminal): HTMLElement {
  const { s, pact, on } = q, box = el('section', '', 'panel-steel shop'), them = foe(s), whole = pact.kind === 'leak', l = marks(s, pact.kind), row = el('div', '', 'pacts'), men = el('div', '', `outs${pact.theirs ? ' nine' : ''}${whole ? ' whole' : ''}`);
  for (const p of PACTS) {
    const b = keyed(q.button('', () => q.choose(p.kind), 'pact'), p.kind), cost = el('span', '', 'cost'), rise = el('small', `+${p.rise}`, 'loss'); rise.append(el('i', ' scrutiny')); cost.append(el('strong', money(p.price)), rise);
    b.append(el('b', p.name), el('small', p.does), cost); b.setAttribute('aria-pressed', String(p === pact)); b.setAttribute('aria-label', `${p.name}: ${p.does}. ${money(p.price)} credits, scrutiny +${p.rise}`); if (p.theirs && them === undefined) shut(b); row.append(b);
  }
  for (const m of l) {
    const n = m.man.number, b = keyed(q.button('', () => q.aim(n), 'mate leaver target'), String(n)), t = el('span', '', 'in'); t.append(el('b', m.man.name), el('small', m.no ?? m.word, m.no ? '' : m.held ? 'due' : m.hurt ? 'loss' : '')); b.append(rated(s, m.man, pact.theirs ? them! : ours(s)), t);
    b.setAttribute('aria-pressed', String(whole || on?.man.number === n)); if (pact.theirs) b.dataset.club = String(them); if (m.no || whole) shut(b); men.append(b);
  }
  if (q.greeted) box.append(el('p', 'We saw your last match. You did everything by the book, and look where it got you. We open what the league keeps shut.', 'hail'));
  box.append(caption('What do you need?', 'One deal before each match'), row, caption(pact.ask, `${pact.theirs && them !== undefined ? `${PLAYABLE[them].short}'s nine. ` : ''}${pact.rule}`), men); return box;
}

/** What holds from now on, once it is paid. */
function settled(q: Terminal): string {
  const { s, on, pact } = q, name = on?.man.name;
  if (pact.kind === 'stim') return (s.nine ?? propose(s, ours(s))).includes(on!.man.number) ? about(name, `${name} feels nothing. He starts the next match.`) : about(name, `${name} feels nothing. Send him in if you want him to start.`);
  if (pact.kind === 'clock') return about(name, `${name}'s implant is wide open. Scrutiny +${SCRUTINY.match} every match he plays: leave him out and nobody looks.`); if (pact.kind === 'papers') return about(name, `${name} was born here, says his passport. It holds until the winter.`);
  return pact.kind === 'bounty' ? `${sent(s)?.name ?? 'Nobody'} ${sent(s) ? 'knows what to do' : 'can do it: it takes an Enforcer or a Tank in your nine'}.` : 'It is printed for the morning of the match.';
}

function price(q: Terminal): HTMLElement {
  const { s, pact, on, done } = q, me = ours(s), them = foe(s), side_ = el('section', '', 'panel-steel dossier terms'), club = pact.theirs ? them ?? me : me;
  if (pact.kind === 'leak') { const who = el('div', '', 'who whole-club'), id = el('div'), big = el('p', '', 'big'); id.append(el('h3', them === undefined ? 'Nobody' : PLAYABLE[them].short), el('p', 'All nine of them')); big.append(el('b', String(them === undefined ? 0 : side(s, them).chemistry ?? 0)), el('span', 'Chemistry')); who.append(id, big); side_.append(who); }
  else if (on) { const p = on.man; side_.append(heading(s, p, club, on.energy, [el('p', [p.role, pact.theirs ? PLAYABLE[club].short : ageOf(s, p.name), p.from].filter(Boolean).join(', ')), ...(on.hurt ? [el('p', on.word === 'Hurt' ? 'Hurt' : `Out for ${many(s.men[me][p.number].miss, 'match', 'matches')}`, 'loss')] : [])], pact.theirs ? undefined : q.button('', () => q.card(p.number), 'portrait'))); }
  else side_.append(el('h3', 'Nobody can take it', 'head'), el('p', `${pact.rule}.`));
  if (pact.theirs) side_.dataset.club = String(club);
  if (done) { const d = el('div', '', 'made'); d.append(el('b', 'Done'), el('p', settled(q))); side_.append(d); }
  else if (on || pact.kind === 'leak') {
    const o = outcome(s, pact.kind, on), l = el('dl', '', 'gets'), risk = el('div', '', 'risk'); side_.append(el('h4', 'What changes'));
    for (const v of o.shifts) { const d = el('div'); d.append(el('dt', v.name), el('dd', `${v.from} › ${v.to}`, v.good ? 'gain' : 'loss')); l.append(d); } if (o.shifts.length > 3) l.classList.add('two');
    risk.append(el('b', pact.kind === 'leak' ? 'Limit' : 'Risk'), el('p', q.sure ? `${o.risk} Nothing is paid back.` : o.risk)); side_.append(l, risk);
  }
  const g = looked(s, pact, done), box = el('div', '', 'watch'), head = el('p', '', 'level'), track = el('i', '', 'track'), at = el('div', '', 'stages'); head.append(el('b', 'League scrutiny'), el('strong', g.to > g.now ? `${g.now} › ${g.to}` : String(g.now))); box.dataset.stage = stage(g.to);
  track.style.setProperty('--now', `${g.now}%`); track.style.setProperty('--to', `${g.to}%`); for (const [v, name] of [[STAGES.press, 'Press'], [STAGES.league, 'League']] as const) { const m = el('span', `${name} ${v}`); m.style.left = `${v}%`; at.append(m); }
  box.append(head, track, at, el('p', g.next), el('small', `A match without a deal: −${SCRUTINY.quiet}`)); side_.append(box); return side_;
}
export const terminalRoom = (q: Terminal): HTMLElement[] => [offers(q), price(q)];
