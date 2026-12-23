import { IMPLANTS, total, type Attributes, type Member, type Role } from '../core/squads';
import { RATINGS } from '../core/ratings';
import { perks } from '../core/gear';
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

export interface Small { man: Member; /** Whose colours he wears. */ club: number; energy: number; /** What is wrong with him, if anything. */ word?: string; /** What a change would do, while one is being made. */ note?: string; seen: boolean; picked: boolean; /** Cannot take part in the change being made. */ shut: boolean }
export function small(q: Small): HTMLElement {
  const { man: p } = q, b = el('button', '', 'player-card-mini'), left = gauge(q.energy), dots = el('span', '', 'dots'); left.dataset.state = fuel(q.energy);
  for (const s of SLOTS) dots.append(el('u', '', p.implant && PLACE[p.role] === s ? (p.proto ? 'lit proto' : 'lit') : '')); if (p.implant) { dots.setAttribute('role', 'img'); dots.setAttribute('aria-label', p.implant); } else dots.setAttribute('aria-hidden', 'true');
  const says = q.note || q.word || p.role; b.append(portrait(p, q.club), el('b', `${p.number} ${p.name}`), el('strong', String(q.energy)), el('small', says, q.note ? 'bond' : q.word ? 'hurt' : ''), left, dots);
  b.classList.toggle('seen', q.seen); b.classList.toggle('shut', q.shut); b.dataset.key = String(p.number); b.setAttribute('aria-pressed', String(q.picked)); return b;
}

export interface Large { man: Member; club: number; energy: number; word?: string; where: string; age?: number; /** He leaves when this season ends. */ last?: boolean; scars?: Scar[]; /** The man he would replace, or who would replace him: his numbers are set against his. */ against?: Member; /** The way to the clinic, when he has no implant yet. */ fit: () => HTMLElement }
export function large(q: Large): HTMLElement[] {
  const { man: p, against } = q, shot = el('div', '', 'shot'), who = el('div', '', 'who'), stats = el('div', '', 'stats'), slots = el('div', '', 'slots');
  shot.append(portrait(p, q.club)); if (q.word) shot.append(el('em', q.word, 'alert'));
  who.append(el('h3', `${p.number} ${p.name}`), el('p', [p.role, p.from, q.age && `Age ${q.age}${q.last ? ', last season' : ''}`, q.where].filter(Boolean).join(' · ')), el('p', LINES[p.name ?? ''] ?? RATINGS[p.name ?? '']?.[1] ?? '', 'line'), ...carved(q.scars ?? []));
  const energy = el('div', '', 'energy'), left = gauge(q.energy); left.dataset.state = fuel(q.energy); energy.append(el('b', 'ENERGY'), left, el('strong', String(q.energy)));
  const rival = against && against.number !== p.number ? against : undefined, { rows } = read(p, rival ?? p);
  for (const r of rows) {
    const d = el('div', '', rival && r.gap ? (r.gap > 0 ? 'more' : 'less') : ''), i = gauge(r.value, MOST), name = el('b', r.key); name.title = r.name; if (rival) i.style.setProperty('--was', `${((r.value - r.gap) / MOST) * 100}%`);
    d.append(name, i, el('strong', String(r.value)), el('em', rival && r.gap ? `${r.gap > 0 ? '+' : '−'}${Math.abs(r.gap)}` : '')); stats.append(d);
  }
  const mine = IMPLANTS[p.role], all = total(p), change = (l: Partial<Attributes>) => Object.entries(l).map(([k, v]) => `${k} ${v > 0 ? '+' : '−'}${Math.abs(v)}`).join(', ');
  slots.append(el('h4', 'IMPLANTS'));
  for (const s of SLOTS) {
    const here = PLACE[p.role] === s, on = here && !!p.implant, d = el('div', '', `slot ${on ? 'lit' : here ? 'open' : 'shut'}`), text = el('span', here ? mine.name : `Nothing for ${p.role === 'Enforcer' ? 'an' : 'a'} ${p.role} here`); if (here) text.append(el('small', `${change(all.gain)}, ${change(all.loss)}`)); if (on && p.legacy) text.append(el('small', `From ${p.legacy.join(', then ')}: ${change(perks(p.legacy, p.role, p.glory))}`, 'legacy'));
    d.append(el('b', s), text); if (on) d.append(el('em', p.proto ? 'OVERCLOCKED' : p.legacy ? 'LEGACY' : 'FITTED')); else if (here) d.append(q.fit()); slots.append(d);
  }
  return [shot, who, ...(rival ? [el('p', `Against ${rival.name}`, 'versus')] : []), energy, stats, slots];
}
