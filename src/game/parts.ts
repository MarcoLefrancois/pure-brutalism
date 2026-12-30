import type { Attributes } from '../core/squads';
import { fuel } from './roster';
import { STATS } from './versus';

/** The small pieces the pages of my men are made of. */
export const el = (tag: string, text = '', cls = ''): HTMLElement => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };
export const money = (n: number): string => n.toLocaleString('en-US'), many = (n: number, one: string, more: string): string => `${n} ${n === 1 ? one : more}`, signed = (n: number): string => `${n < 0 ? '−' : n > 0 ? '+' : '±'}${Math.abs(n)}`;
export const tone = (n: number): string => (n > 0 ? 'gain' : n < 0 ? 'loss' : '');
export const NAMES = Object.fromEntries(STATS) as Record<keyof Attributes, string>;
export const keyed = <T extends HTMLElement>(b: T, key: string): T => { b.dataset.key = key; return b; };
export const shut = (b: HTMLElement): HTMLElement => { (b as HTMLButtonElement).disabled = true; return b; };
export function gauge(energy: number): HTMLElement { const i = el('i', '', 'gauge-bar'); i.style.setProperty('--now', `${energy}%`); i.dataset.state = fuel(energy); i.setAttribute('role', 'img'); i.setAttribute('aria-label', `Energy ${energy}`); return i; }
/** The picture of an implant. */
export function relic(name: string): HTMLImageElement { const i = document.createElement('img'); i.src = `./relics/${name.toLowerCase().replace(/ /g, '-')}.webp`; i.alt = ''; return i; }
/** One of the eight numbers of a man, and how far it is from the same one in somebody else. */
export interface Gap { key: keyof Attributes; name: string; value: number; by: number }
