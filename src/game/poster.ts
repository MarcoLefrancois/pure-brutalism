import { lookOf } from '../core/faces';
import { crew } from '../core/purse';
import { CLUBS, type Club, type Season } from '../core/season';
import type { Member } from '../core/squads';
import type { Short } from './colours';
import { heroOf } from './home';
import { byHand, face, pictured, starOf } from './versus';

/** Who stands for a club, and how large he can be shown. */

/** Always a painting: the star of a club while he plays, else the best of its nine who has been painted, those of the first day before the recruits. Else the star again, who watches; and once he has left, nobody: the logo stands for the club. */
export function poster(s: Season, c: Club, nine: number[]): Member | undefined {
  const star = starOf(c).name, worth = (p: Member) => Object.values(p.attr).reduce((n, v) => n + v, 0), all = crew(s, c).filter((p) => pictured(p, c) && byHand(p.name!, c, s));
  return all.filter((p) => nine.includes(p.number)).sort((a, b) => Number(b.name === star) - Number(a.name === star) || Number(!!lookOf(s, a.name)) - Number(!!lookOf(s, b.name)) || worth(b) - worth(a))[0] ?? all.find((p) => p.name === star);
}

/** Each big painting of the six clubs of a career: its width over its height, and the share of its width, from the left, that helmet and shoulders take. What is further right is a fist, low enough to pass under the television. */
export const FRAMES: Partial<Record<Short, readonly [ratio: number, clear: number]>> = {
  BOILERMEN: [1306 / 1164, 0.9], ANVIL: [1479 / 1164, 0.97], IRONPORT: [1224 / 1164, 0.97], VESPERA: [1619 / 1164, 0.95], VALKYRION: [1230 / 1164, 0.89], TARRAGONA: [1423 / 1164, 0.89],
};
/** The same for a portrait. */
const PORTRAIT = [400 / 480, 1] as const;
/** His portrait as the ground of a card. A man I sold has none in the colours of his new club: the crest of the card (`data-club`) stands for him. */
export function pose<T extends HTMLElement>(e: T, name: string, c: Club, s: Season): T { const seen = pictured({ name } as Member, c); e.style.backgroundImage = seen ? `url("${face(name, c, s)}")` : 'var(--logo)'; if (!seen) { e.style.backgroundSize = 'auto 46%'; e.style.backgroundPosition = '50% 22%'; } return e; }
/** A man as large as the page can show him: the big painting of a star, cut out of its ground, or the portrait of anybody else, in a frame. `--ratio` and `--clear` tell the sheet the room he takes. */
export function painting(s: Season, c: Club, p: Member): HTMLImageElement {
  const big = p.name === starOf(c).name && FRAMES[heroOf(c).short]; return big ? shown(heroOf(c).src, p.name!, big, true) : shown(face(p.name!, c, s), p.name!, PORTRAIT, false);
}
/** The big painting of a club, whatever became of the man: where two clubs are set side by side, never a portrait in a frame beside a hero. */
export const emblem = (c: Club): HTMLImageElement => shown(heroOf(c).src, CLUBS[c].short, FRAMES[heroOf(c).short]!, true);
function shown(src: string, alt: string, [ratio, clear]: readonly [number, number], cut: boolean): HTMLImageElement {
  const img = document.createElement('img'); img.src = src; img.alt = alt; img.dataset.cut = String(cut); img.style.setProperty('--ratio', String(ratio)); img.style.setProperty('--clear', String(clear)); return img;
}
