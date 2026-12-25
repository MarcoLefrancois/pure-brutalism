import { IMPLANTS, STRONG, total, type Attributes, type Member, type Role } from '../core/squads';
import { RATINGS } from '../core/ratings';
import { bare, perks } from '../core/gear';
import { costOf, type Standing } from '../core/growth';
import { PLACES, SCAR, type Scar } from '../core/scars';
import { CLUBS } from '../core/season';
import { MOST, read } from './card';
import { LINES, face, pictured } from './versus';

/** The pieces of YOUR NINE: a small card for each man, one large card for the man looked at. Drawn here, decided in season.ts. */
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };
export const SLOTS = ['Neural', 'Core', 'Limbs'] as const;
export type Slot = (typeof SLOTS)[number];
/** Where the implant of each trade goes. There is one for each man: the two other places stay shut. */
export const PLACE: Record<Role, Slot> = { Goalkeeper: 'Limbs', Tank: 'Core', Enforcer: 'Core', Disruptor: 'Limbs', Playmaker: 'Neural', Striker: 'Limbs' };
/** The nine by the place they hold, which is not always their trade. */
export const ROWS = ['DEFENSE', 'MIDFIELD', 'ATTACK'] as const;
export const fuel = (energy: number): 'low' | 'tired' | 'fresh' => (energy < 40 ? 'low' : energy < 70 ? 'tired' : 'fresh');

export function portrait(p: Member, club: number): HTMLElement { const f = el('span', '', 'face'); if (pictured(p, club)) f.style.backgroundImage = `url("${face(p.name!, club)}")`; else f.textContent = String(p.number); f.setAttribute('aria-hidden', 'true'); return f; }
function gauge(value: number, most = 100): HTMLElement { const i = el('i', '', 'gauge-bar'); i.style.setProperty('--now', `${Math.min(100, (value / most) * 100)}%`); return i; }

/** What a scar costs and gives, in the words of a card. */
export const toll = (q: Scar): string => `${PLACES[q.place]} −${SCAR.loss}, AGR +${SCAR.gain}`;
/** Every scar he carries: where, who, when. */
export function carved(l: Scar[]): HTMLElement[] { return l.map((q) => { const d = el('p', '', 'scar'); d.append(el('b', `BAD ${q.place.toUpperCase()}`), el('span', `${q.by}, ${CLUBS[q.foe].short}, ${2075 + q.year}. ${toll(q)}`)); return d; }); }

export interface SmallBadge { text: string; kind: 'hurt' | 'bond' | 'bad' | 'warn' | 'info' }
export interface Small { man: Member; /** Whose colours he wears. */ club: number; energy: number; /** What is wrong with him, if anything. */ word?: string; /** Under his name, instead of his trade alone. */ role?: string; /** What a change would do, while one is being made. */ note?: string; /** Compact status pill kept beside the role, so the role never disappears. */ badge?: SmallBadge; seen: boolean; picked: boolean; /** Cannot take part in the change being made. */ shut: boolean; /** Points he has not placed. */ points?: number }
export function small(q: Small): HTMLElement {
  const { man: p } = q, b = el('button', '', 'player-card-mini'), left = gauge(q.energy), dots = el('span', '', 'dots'); left.dataset.state = fuel(q.energy);
  for (const s of SLOTS) dots.append(el('u', '', p.implant && PLACE[p.role] === s ? (p.proto ? 'lit proto' : 'lit') : '')); if (p.implant) { dots.setAttribute('role', 'img'); dots.setAttribute('aria-label', p.implant); } else dots.setAttribute('aria-hidden', 'true');
  let sub: HTMLElement;
  if (q.badge) {
    sub = el('small', '', 'sub-row');
    sub.append(el('span', q.role || p.role), el('em', q.badge.text, `mini-tag ${q.badge.kind}`));
  } else {
    const says = q.note || q.word || q.role || p.role;
    sub = el('small', says, q.note ? 'bond' : q.word ? 'hurt' : '');
  }
  b.append(portrait(p, q.club), el('b', `${p.number} ${p.name}`), el('strong', String(q.energy)), sub, left, dots);
  if (q.points) { const n = el('i', String(q.points), 'points'); n.setAttribute('role', 'img'); n.setAttribute('aria-label', `${q.points} ${q.points === 1 ? 'point' : 'points'} to place`); b.append(n); }
  b.classList.toggle('seen', q.seen); b.classList.toggle('shut', q.shut); b.dataset.key = String(p.number); b.setAttribute('aria-pressed', String(q.picked)); return b;
}

export interface Large { man: Member; club: number; energy: number; word?: string; where: string; age?: number; /** He leaves when this season ends. */ last?: boolean; scars?: Scar[]; /** The man he would replace, or who would replace him: his numbers are set against his. */ against?: Member; /** Chemistry preview during a swap. */ swapNote?: { text: string; kind: 'bond' | 'bad' | 'info' }; /** The way to the clinic, when he has no implant yet. */ fit: () => HTMLElement }
export function large(q: Large): HTMLElement[] {
  const { man: p, against } = q, rival = against && against.number !== p.number ? against : undefined;
  const head = el('h3', rival ? 'SWAP COMPARISON' : 'PLAYER DOSSIER');
  const top = el('div', '', 'top'), who = el('div'), energy = el('div', '', 'energy'), left = gauge(q.energy);
  left.dataset.state = fuel(q.energy); energy.append(el('b', 'ENERGY'), el('strong', String(q.energy)), left);
  const stateText = q.word ? `${q.where} · ${q.word}` : `${q.where} · Ready`;
  who.append(el('h4', `#${p.number} ${p.name}`), el('p', [p.role, p.from, q.age && `Age ${q.age}${q.last ? ' · Last season' : ''}`].filter(Boolean).join(' • ')), el('b', `[ ${stateText} ]`, q.word ? 'state bad' : 'state'), energy);
  top.append(portrait(p, q.club), who);

  const extra: HTMLElement[] = [];
  if (rival) {
    const vs = el('div', '', 'versus-bar');
    const vsWho = el('span');
    vsWho.append(el('b', `VS #${rival.number} ${rival.name!.toUpperCase()}`), el('small', ` · ${rival.role}`));
    vs.append(vsWho);
    if (q.swapNote) vs.append(el('em', q.swapNote.text, `mini-tag ${q.swapNote.kind}`));
    extra.push(vs);
  } else {
    const bio = LINES[p.name ?? ''] ?? RATINGS[p.name ?? '']?.[1] ?? '';
    if (bio) extra.push(el('p', bio, 'bio-line'));
    extra.push(...carved(q.scars ?? []));
  }

  const stats = el('div', '', `numbers${rival ? ' comparing' : ''}`), { rows, says } = read(p, rival ?? p);
  for (const r of rows) {
    const d = el('div', '', r.gap > 0 ? 'more' : r.gap < 0 ? 'less' : ''), bar = gauge(r.value, MOST);
    if (rival && r.gap) bar.style.setProperty('--was', `${Math.min(100, ((r.value - r.gap) / MOST) * 100)}%`);
    d.append(el('b', r.key), el('small', r.name), el('strong', String(r.value)), el('em', r.gap ? `${r.gap > 0 ? '+' : '−'}${Math.abs(r.gap)}` : ''), bar);
    stats.append(d);
  }
  const note = el('p', rival ? `Amber marks show ${rival.name}'s numbers.` : says, 'says');
  const clinic = el('div', '', 'clinic');
  const action = p.implant ? undefined : q.fit();
  clinic.append(el('h5', 'CYBER-CLINIC IMPLANT SLOTS'), ...socket(p, action, true));
  return [head, top, ...extra, stats, note, clinic];
}

/** The place for the one implant of his trade, and what goes in it. `all`: with the two other places, shut, as THE DESK shows them. */
export function socket(p: Member, price?: string | HTMLElement, all = false): HTMLElement[] {
  const { name, says } = IMPLANTS[p.role], { gain, loss } = total(p), on = !!p.implant, hole = el('div', '', `socket ${on ? 'lit' : 'open'}`), gear = el('div', '', `gear ${on ? 'lit' : ''}`.trim()), sum = el('p', '', 'sum');
  const list = (l: Partial<Attributes>, cls: string) => Object.entries(l).map(([k, v]) => el('span', `${v > 0 ? '+' : '−'}${Math.abs(v)} ${k}`, cls)); sum.append(...list(gain, 'gain'), ...list(loss, 'loss'));
  hole.append(el('b', `[ ${PLACE[p.role]} ]`), el('small', !on ? 'Empty slot' : p.proto ? 'Overclocked' : p.legacy ? 'Legacy' : 'Fitted')); gear.append(el('b', name), el('p', says), sum);
  if (typeof price === 'string') gear.append(el('em', price));
  else if (price) gear.append(price);
  if (on && p.legacy) { const own = el('p', `From ${p.legacy.join(', then ')}: `, 'sum'); own.append(...list(perks(p.legacy, p.role, p.glory), 'gain')); gear.append(own); }
  return [...SLOTS.filter((v) => all || v === PLACE[p.role]).map((v) => { if (v === PLACE[p.role]) return hole; const d = el('div', '', 'socket shut'); d.append(el('b', `[ ${v} ]`), el('small', 'Not his trade')); return d; }), gear];
}

const shown = (n: number) => n.toLocaleString('en-US');
/** What he has learned, on the desk. Only for a man of mine, in a season. */
export interface Grown extends Standing { last?: number; season?: number; /** He is as good as he can be before he is 24. */ full: boolean; /** What was placed in each number. */ placed: Partial<Attributes>; /** The button of a number a point can go to, still empty. */ put?: (k: keyof Attributes) => HTMLElement | undefined; /** All of them at once. */ all?: HTMLElement }
/** The points of a man: how many wait, how far the next one is. */
function school(q: Grown): HTMLElement {
  const box = el('div', '', 'school'), cell = (text: string, v: string, cls = '') => { const d = el('div', '', cls); d.append(el('span', text), el('strong', v)); return d; };
  box.append(cell('Points to place', String(q.free), q.free ? 'some' : ''), cell('Next point in', shown(q.next)), cell('Experience', shown(q.xp))); if (q.full) box.append(el('p', 'As good as he can be before he is 24. His points wait for him.')); else if (q.all) box.append(q.all); return box;
}
export interface Sheet { man: Member; club: number; energy: number; word?: string; age?: number; /** His numbers are set against those of this man, or of his trade. */ against?: Member; /** What is being settled about him, or a word of help when there is no `head`. */ head?: string; note?: string; /** One man against another: many words. */ bargain?: boolean; /** What his implant costs, while he has none. */ price?: string; grown?: Grown }
/** THE DESK: everything about one man, on the sheet between him and the money. */
export function sheet(q: Sheet): HTMLElement[] {
  const { man: p } = q, top = el('div', '', 'top'), who = el('div'), energy = el('div', '', 'energy'), left = gauge(q.energy), stats = el('div', '', `numbers${q.grown ? ' split' : ''}`), clinic = el('div', '', 'clinic'), { rows, says } = read(p, q.against ?? p), g = q.grown, own = bare(p);
  left.dataset.state = fuel(q.energy); energy.append(el('b', 'ENERGY'), el('strong', String(q.energy)), left);
  who.append(el('h4', `#${p.number} ${p.name}`), el('p', [p.role, p.from, q.age && `Age ${q.age}`].filter(Boolean).join(' • ')), el('b', `[ ${q.word || 'Ready'} ]`, q.word ? 'state bad' : 'state'), energy); top.append(portrait(p, q.club), who);
  if (g && (g.last ?? g.season) !== undefined) who.insertBefore(el('p', [g.last !== undefined && `Last match ${g.last.toFixed(1)}`, g.season !== undefined && `This season ${g.season.toFixed(1)}`].filter(Boolean).join(' • '), 'form'), who.children[2]);
  for (const r of rows) {
    if (g) {
      // The man in grey, the points somebody put there in yellow, what his implant gives in blue and what it takes in red. The whole line is the button.
      const b = g.put?.(r.key), d = b ?? el('div'), gear = r.value - own[r.key], i = gauge(r.value, MOST), n = g.placed[r.key], price = costOf(p.role, r.key), more = [gear ? `${own[r.key]} ${gear > 0 ? '+' : '−'} ${Math.abs(gear)}` : '', n ? `${n} placed` : ''].filter(Boolean).join(', ');
      for (const [k, v] of [['--bare', Math.min(own[r.key] - (n ?? 0), r.value)], ['--man', Math.min(own[r.key], r.value)], ['--lost', Math.max(own[r.key], r.value)]] as const) i.style.setProperty(k, `${Math.min(100, (v / MOST) * 100)}%`); d.classList.toggle('trade', STRONG[p.role].includes(r.key)); d.append(el('b', r.key), el('small', r.name), el('em', more, gear < 0 ? 'takes' : gear ? '' : 'placed'), el('strong', String(r.value))); if (b) { d.append(el('u', `${price} ${price === 1 ? 'point' : 'points'}`)); d.setAttribute('aria-label', `${r.name}, ${r.value}${more ? ` (${more})` : ''}: one more for ${price} ${price === 1 ? 'point' : 'points'}`); } d.append(i); stats.append(d); continue;
    }
    const d = el('div', '', r.gap > 0 ? 'more' : r.gap < 0 ? 'less' : ''); d.append(el('b', r.key), el('small', r.name), el('strong', String(r.value)), el('em', r.gap ? `${r.gap > 0 ? '+' : '−'}${Math.abs(r.gap)}` : ''), gauge(r.value, MOST)); stats.append(d);
  }
  const deal = el('div', '', `note${q.bargain ? ' bargain' : ''}`), rest = el('p', g ? '' : says, 'says'); if (g && (p.implant || Object.keys(g.placed).length)) rest.append(el('i', 'The man', 'himself'), ...(Object.keys(g.placed).length ? [el('i', 'Points placed', 'put')] : []), ...(p.implant ? [el('i', 'Implant gives', 'worn'), el('i', 'Implant takes', 'taken')] : [])); if (q.head) deal.append(el('b', q.head), el('p', q.note)); else if (q.note) rest.append(el('span', q.note));
  clinic.append(el('h5', 'CYBER-CLINIC IMPLANT SLOTS'), ...socket(p, q.price, true)); return [top, ...(g && !q.head ? [school(g)] : []), stats, rest, ...(q.head ? [deal] : []), clinic];
}
