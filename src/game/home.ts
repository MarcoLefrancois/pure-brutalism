import { CLUBS, isFinal, ours, over, type Season } from '../core/season';
import { NEWEST, PLAYABLE } from '../core/invited';
import { CLUB_COLOURS, type Short } from './colours';

/** The two looks of the title screen: the concrete-and-amber poster, and riveted dark steel over the arena. */
export type Theme = 'poster' | 'steel';
/** Wide half-body busts stand close and broad; upright stances stand slightly taller and centred in the right stage. A man at a run is smaller and further left, both fists on the screen. */
export type Shape = 'wide' | 'tall' | 'run';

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
  ANVIL: { src: './title.webp', alt: 'Viktor Morozov, Krasnometal Anvil', shape: 'wide' },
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

/** The star of the newest club when the game opens. After that, the star of the season under way, or any club but the last one shown. */
export function pickClub(season: Season | undefined, previous?: number, roll: () => number = Math.random): number {
  if (previous === undefined) return NEWEST;
  if (season) return ours(season);
  const pool = PLAYABLE.map((_, i) => i).filter((c) => c !== previous && PLAYABLE[c].short in ART);
  return pool[Math.floor(roll() * pool.length) % pool.length];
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
