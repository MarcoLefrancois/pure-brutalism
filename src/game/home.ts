import { CLUBS, isFinal, ours, over, type Season } from '../core/season';
import { NEWEST, PLAYABLE } from '../core/invited';
import { CLUB_COLOURS, type Short } from './colours';

/** The two looks of the title screen: the concrete-and-amber poster, and riveted dark steel over the arena. */
export type Theme = 'poster' | 'steel';
/** Wide half-body busts stand close and broad; upright stances stand slightly taller and centred in the right stage. A man at a run is smaller and further left, both fists on the screen. A bust is painted closer, down to his number, and shown whole. */
export type Shape = 'wide' | 'tall' | 'run' | 'bust';

export interface Hero {
  club: number;
  short: Short;
  src: string;
  alt: string;
  shape: Shape;
  colour: number;
}

const ART: Record<Short, { src: string; alt: string; shape: Shape }> = {
  BOILERMEN: { src: './heroes/boilermen.webp', alt: 'Jack Mercer, New Sheffield Boilermen', shape: 'tall' },
  ANVIL: { src: './heroes/anvil.webp', alt: 'Viktor Morozov, Krasnometal Anvil', shape: 'bust' },
  IRONPORT: { src: './heroes/ironport.webp', alt: 'Callum Reid, Ironport Dreadnoughts', shape: 'tall' },
  VESPERA: { src: './heroes/vespera.webp', alt: 'Dante Vance, Vespera Nightshift', shape: 'tall' },
  VALKYRION: { src: './heroes/valkyrion.webp', alt: 'Freya Lindqvist, Valkyrion Icebreakers', shape: 'tall' },
  TARRAGONA: { src: './heroes/tarragona.webp', alt: 'Mateo Cruz, Tarragona Bastion', shape: 'tall' },
  SHINKURO: { src: './heroes/shinkuro.webp', alt: 'Kaito Sato, Shinkuro Phantoms', shape: 'run' },
  CINDERFALL: { src: './heroes/cinderfall.webp', alt: 'Jax Kowalski, Cinderfall Furnace', shape: 'tall' },
  AETHERIS: { src: './heroes/aetheris.webp', alt: 'Ren Takahashi, Aetheris Razors', shape: 'tall' },
  DUSTHAVEN: { src: './heroes/dusthaven.webp', alt: 'Cole Miller, Dusthaven Strays', shape: 'tall' },
  OAKHAVEN: { src: './heroes/oakhaven.webp', alt: 'Tomas Novak, Oakhaven Sentinels', shape: 'tall' },
  MANIACS: { src: './heroes/maniacs.webp', alt: 'Ravok, Cyber Maniacs', shape: 'tall' },
};

/** Random on first visit, then alternates on every return to the title screen. */
export function pickTheme(previous?: Theme, roll: () => number = Math.random): Theme {
  if (previous) return previous === 'poster' ? 'steel' : 'poster';
  return roll() < 0.5 ? 'poster' : 'steel';
}

/** The stars take turns from the newest club back to the first one, then again: PLAYABLE is in the order the clubs came. */
export const nextClub = (shown: number): number => (shown + PLAYABLE.length - 1) % PLAYABLE.length;

/** The star of the newest club when the game opens. After that, the star of the season under way, or the next in turn. */
export function pickClub(season: Season | undefined, previous?: number): number {
  if (previous === undefined) return NEWEST;
  return season ? ours(season) : nextClub(previous);
}

/** Where the apps are downloaded: always the latest release. */
export const APPS = 'https://github.com/MarcoLefrancois/pure-brutalism/releases/latest';

/** The apps serve this same page: `desktop/main.mjs` from app://game, `GameActivity.java` from Android's asset address. */
export function inApp(at: { protocol: string; hostname: string }): boolean {
  return at.protocol === 'app:' || at.hostname === 'appassets.androidplatform.net';
}

/** Short status tag shown beside SEASON when a saved season is under way. */
export function seasonTag(season: Season | undefined): string | undefined {
  if (!season) return undefined;
  const short = CLUBS[ours(season)].short;
  if (over(season)) return `COMPLETE · ${short}`;
  if (isFinal(season)) return `FINAL · ${short}`;
  return `DAY ${season.day + 1} · ${short}`;
}

export function heroOf(club: number): Hero {
  const short = PLAYABLE[club].short as Short;
  return { club, short, ...ART[short], colour: CLUB_COLOURS[short] };
}
