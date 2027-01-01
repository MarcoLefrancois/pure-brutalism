import type { CLUBS } from '../core/squads';
import { PLAYABLE } from '../core/invited';
import type { Hood } from './blind';

export type Short = (typeof CLUBS)[number]['short'];
/** The one colour each club is known by, on the page and in the arena. Armour has its own paint: KITS and GUESTS, in stage.ts. */
export const CLUB_COLOURS: Record<Short, number> = {
  BOILERMEN: 0x00e5ff, ANVIL: 0xff3b34, IRONPORT: 0xcf7a42, VESPERA: 0xa982ff, VALKYRION: 0x8fb4ee, TARRAGONA: 0x9fc24a, SHINKURO: 0xff3ca5, AETHERIS: 0x87f0b4, CINDERFALL: 0xff8796, DUSTHAVEN: 0xe1e14b, OAKHAVEN: 0x78874b, /* Brass: the amber of their armour is that of the clock. */ MANIACS: 0xc8af8c, /* Slate, on trial. */ RHEINWERK: 0x7887a5,
};
/** The two sides of a blind test, which wear no club's colour. */
const HOODED: Record<Hood, number> = { YELLOW: 0xffd21f, PURPLE: 0xb45cff };
/** The two clubs on the floor, team 0 then team 1. Read it when drawing: it changes with the match. */
export const SIDES: [number, number] = [CLUB_COLOURS.BOILERMEN, CLUB_COLOURS.ANVIL];
export const css = (c: number): string => `#${c.toString(16).padStart(6, '0')}`;

/** For style.css: --club-0 to --club-12, in the order of PLAYABLE. */
export function paintClubs(root: HTMLElement): void { PLAYABLE.forEach((c, i) => root.style.setProperty(`--club-${i}`, css(CLUB_COLOURS[c.short]))); }
/** For style.css: --side-a and --side-b. */
export function paintSides(root: HTMLElement, a: string, b: string): void {
  [a, b].forEach((short, i) => { SIDES[i] = CLUB_COLOURS[short as Short] ?? HOODED[short as Hood] ?? SIDES[i]; root.style.setProperty(i ? '--side-b' : '--side-a', css(SIDES[i])); });
}
