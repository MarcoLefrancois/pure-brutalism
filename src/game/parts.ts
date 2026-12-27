import type { Club, Season } from '../core/season';
import type { Attributes, Member } from '../core/squads';
import { overall } from '../core/overall';
import { fuel, portrait } from './roster';
import { STATS } from './versus';
import { about } from '../core/women';

/** The small pieces the locker room and the market are both made of. */
export const el = (tag: string, text = '', cls = ''): HTMLElement => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };
export const money = (n: number): string => n.toLocaleString('en-US'), many = (n: number, one: string, more: string): string => `${n} ${n === 1 ? one : more}`, signed = (n: number): string => `${n < 0 ? '−' : n > 0 ? '+' : '±'}${Math.abs(n)}`;
export const tone = (n: number): string => (n > 0 ? 'gain' : n < 0 ? 'loss' : '');
export const NAMES = Object.fromEntries(STATS) as Record<keyof Attributes, string>;
export const keyed = <T extends HTMLElement>(b: T, key: string): T => { b.dataset.key = key; return b; };
export const shut = (b: HTMLElement): HTMLElement => { (b as HTMLButtonElement).disabled = true; return b; };
export function gauge(energy: number): HTMLElement { const i = el('i', '', 'gauge-bar'); i.style.setProperty('--now', `${energy}%`); i.dataset.state = fuel(energy); i.setAttribute('role', 'img'); i.setAttribute('aria-label', `Energy ${energy}`); return i; }
/** One of the eight numbers of a man, and how far it is from the same one in somebody else. */
export interface Gap { key: keyof Attributes; name: string; value: number; by: number }
export function compared(l: Gap[]): HTMLElement {
  const stats = el('div', '', 'stats'); for (const f of l) {
    const e = el('div', '', 'stat'), i = el('i', '', `gauge-bar ${tone(f.by)}`), top = Math.min(100, Math.max(f.value, f.value - f.by)); i.style.setProperty('--now', `${top}%`); i.style.setProperty('--man', `${Math.min(100, f.value, f.value - f.by)}%`);
    e.append(el('span', f.name), el('b', String(f.value)), el('em', f.by ? signed(f.by) : '=', tone(f.by)), i); stats.append(e);
  } return stats;
}
/** His face, with what he is worth on the corner. */
export function rated(s: Season, p: Member, club: Club): HTMLElement { const f = el('span', '', 'photo'), n = el('b', String(overall(p)), 'ov'); n.setAttribute('aria-label', `Overall ${overall(p)}`); f.append(portrait(p, club, s), n); return f; }
/** The top of a man's panel: his photo, which opens his whole card when he is mine, who he is, his energy, and what he is worth. */
export function heading(s: Season, p: Member, club: Club, energy: number, lines: HTMLElement[], photo?: HTMLElement): HTMLElement {
  const who = el('div', '', 'who'), id = el('div'), big = el('p', '', 'big'), left = el('div', '', 'nrg'); const face = photo ? keyed(photo, 'card') : el('span', '', 'bust'); if (photo) face.setAttribute('aria-label', `${p.name}, ${about(p.name, 'his')} whole card`); face.append(portrait(p, club, s));
  left.append(el('span', 'Energy'), gauge(energy), el('b', String(energy))); id.append(el('h3', p.name), ...lines, left); big.append(el('b', String(overall(p))), el('span', 'Overall')); who.append(face, id, big); return who;
}
