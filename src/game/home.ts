import { CLUBS, isFinal, ours, over, type Club, type Season } from '../core/season';
import { CLUB_COLOURS, type Short } from './colours';

/** The two looks of the title screen: the concrete-and-amber poster, and riveted dark steel over the arena. */
export type Theme = 'poster' | 'steel';
/** Wide half-body busts stand close and broad; upright stances stand slightly taller and centred in the right stage. */
export type Shape = 'wide' | 'tall';

export interface Hero {
  club: Club;
  short: Short;
  src: string;
  alt: string;
  shape: Shape;
  colour: number;
}

const ART: Record<Short, { src: string; alt: string; shape: Shape }> = {
  BOILERMEN: { src: './heroes/boilermen.webp', alt: 'Jack Mercer, New Sheffield Boilermen', shape: 'wide' },
  ANVIL: { src: './title.webp', alt: 'Viktor Morozov, Krasnometal Anvil', shape: 'wide' },
  IRONPORT: { src: './heroes/ironport.webp', alt: 'Callum Reid, Ironport Dreadnoughts', shape: 'tall' },
  VESPERA: { src: './heroes/vespera.webp', alt: 'Dante Vance, Vespera Nightshift', shape: 'wide' },
  VALKYRION: { src: './heroes/valkyrion.webp', alt: 'Freya Lindqvist, Valkyrion Icebreakers', shape: 'tall' },
  TARRAGONA: { src: './heroes/tarragona.webp', alt: 'Mateo Cruz, Tarragona Bastion', shape: 'wide' },
};

/** Random on first visit, then alternates on every return to the title screen. */
export function pickTheme(previous?: Theme, roll: () => number = Math.random): Theme {
  if (previous) return previous === 'poster' ? 'steel' : 'poster';
  return roll() < 0.5 ? 'poster' : 'steel';
}

/** The active season's club star when a career is under way; otherwise a random club, never the same twice in a row. */
export function pickClub(season: Season | undefined, previous?: Club, roll: () => number = Math.random): Club {
  if (season) return ours(season);
  const pool = CLUBS.map((_, i) => i as Club).filter((c) => c !== previous);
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

export function heroOf(club: Club): Hero {
  const short = CLUBS[club].short as Short;
  return { club, short, ...ART[short], colour: CLUB_COLOURS[short] };
}
