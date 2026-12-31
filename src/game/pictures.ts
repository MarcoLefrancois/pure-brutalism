import { PLAYABLE } from '../core/invited';
import { heroOf } from './home';
import { el } from './parts';
import { figure } from './versus';

/** What is seen in the large picture of a page (.hw-pic, guide.css), and the club whose light is behind it. */
export interface Show { club?: number; draw(): HTMLElement[] }
export const image = (src: string, cls = ''): HTMLImageElement => { const i = document.createElement('img'); i.src = src; i.alt = ''; i.className = cls; return i; };
export const crest = (club: number): HTMLElement => { const i = el('i', '', 'hw-crest'); i.dataset.club = String(club); return i; };
const row = (cls: string, l: readonly HTMLElement[]): HTMLElement[] => { const s = el('span', '', cls); s.append(...l); return [s]; };
const file = (path: string): string => `./${path}${path.startsWith('icons/') ? '.png' : '.webp'}`;
/** The arena, as a match shows it. */
export const shot = (path: string): Show => ({ draw: () => [image(file(path), 'hw-shot')] });
export const star = (club: number, cls = ''): Show => ({ club, draw: () => [image(heroOf(club).src, `hw-hero ${cls}`)] });
export const duel = (a: number, b: number): Show => ({ club: a, draw: () => [image(heroOf(a).src, 'hw-hero l'), image(heroOf(b).src, 'hw-hero r')] });
export const relics = (...l: string[]): Show => ({ draw: () => row('hw-things', l.map((n) => image(file(`relics/${n}`)))) });
export const things = (...l: string[]): Show => ({ draw: () => row('hw-ways', l.map((n) => image(file(n)))) });
export const ways = (...l: string[]): Show => things(...l.map((n) => `ways/${n}`));
export const men = (...l: [string, string?][]): Show => ({ draw: () => l.map(([n, cls = '']) => { const i = el('span', '', `hw-man ${cls}`); i.style.backgroundImage = `url("./portraits/${n}.webp")`; return i; }) });
export const plan = (club: number): Show => ({ club, draw: () => { const s = el('span', '', 'hw-fig'); s.innerHTML = figure(club); return [s]; } });
const crests = (...l: number[]): Show => ({ club: l[0], draw: () => { const s = row('hw-crests', l.map(crest)); s[0].dataset.of = String(l.length); return s; } });

const club = (name: string): number => { const i = PLAYABLE.findIndex((c) => c.short === name.toUpperCase()); if (i < 0) throw new Error(`No club is called ${name}.`); return i; };
/** What each kind is made from, and the files it needs in public/. */
const KINDS: Record<string, { show(l: string[]): Show; files?(l: string[]): string[] }> = {
  /** An image that fills the picture: rules/drop. */ scene: { show: ([p]) => shot(p), files: (l) => l.map(file) },
  /** Whole things, cut out: devices/mouse. */ things: { show: (l) => things(...l), files: (l) => l.map(file) },
  /** Implants, by name. */ steel: { show: (l) => relics(...l), files: (l) => l.map((n) => file(`relics/${n}`)) },
  /** Portraits: mercer, vespera/rourke. */ men: { show: (l) => men(...l.map((n): [string] => [n])), files: (l) => l.map((n) => file(`portraits/${n}`)) },
  /** The star of a club, or two face to face. */ star: { show: ([a, b]) => (b ? duel(club(a), club(b)) : star(club(a))) },
  /** How a club stands. */ plan: { show: ([a]) => plan(club(a)) }, crests: { show: (l) => crests(...l.map(club)) },
};
/** The picture a line of CHANGELOG.md asks for: its kind, then names. */
export function pictured(line: string): Show & { files: string[] } {
  const [kind, ...names] = line.split(' '), k = KINDS[kind]; if (!k || !names.length) throw new Error(`No picture is made from "${line}".`);
  return { ...k.show(names), files: k.files?.(names) ?? [] };
}
