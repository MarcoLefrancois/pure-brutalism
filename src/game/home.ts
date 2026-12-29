import { foeOf, isFinal, mine, ours, over, today, type Season } from '../core/season';
import { NEWEST, PLAYABLE } from '../core/invited';
import { CLUB_COLOURS, type Short } from './colours';

/** The two looks of the title screen: the concrete-and-amber poster, and riveted dark steel over the arena. */
export type Theme = 'poster' | 'steel';

export interface Hero {
  club: number;
  short: Short;
  src: string;
  alt: string;
  colour: number;
}

const ART: Record<Short, { src: string; alt: string }> = {
  BOILERMEN: { src: './heroes/boilermen.webp', alt: 'Jack Mercer, New Sheffield Boilermen' },
  ANVIL: { src: './heroes/anvil.webp', alt: 'Viktor Morozov, Krasnometal Anvil' },
  IRONPORT: { src: './heroes/ironport.webp', alt: 'Callum Reid, Ironport Dreadnoughts' },
  VESPERA: { src: './heroes/vespera.webp', alt: 'Dante Vance, Vespera Nightshift' },
  VALKYRION: { src: './heroes/valkyrion.webp', alt: 'Freya Lindqvist, Valkyrion Icebreakers' },
  TARRAGONA: { src: './heroes/tarragona.webp', alt: 'Mateo Cruz, Tarragona Bastion' },
  SHINKURO: { src: './heroes/shinkuro.webp', alt: 'Kaito Sato, Shinkuro Phantoms' },
  CINDERFALL: { src: './heroes/cinderfall.webp', alt: 'Jax Kowalski, Cinderfall Furnace' },
  AETHERIS: { src: './heroes/aetheris.webp', alt: 'Ren Takahashi, Aetheris Razors' },
  DUSTHAVEN: { src: './heroes/dusthaven.webp', alt: 'Cole Miller, Dusthaven Strays' },
  OAKHAVEN: { src: './heroes/oakhaven.webp', alt: 'Tomas Novak, Oakhaven Sentinels' },
  MANIACS: { src: './heroes/maniacs.webp', alt: 'Ravok, Cyber Maniacs' },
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

/** The career under way, as the title screen puts it: where it stands, my club, and the one it meets. */
export interface Career { line: string; me: number; foe?: number }
export function careerOf(season: Season | undefined): Career | undefined {
  if (!season) return undefined;
  const me = ours(season), name = (c: number) => { const s = PLAYABLE[c].short; return s[0] + s.slice(1).toLowerCase(); };
  if (over(season)) return { line: `${name(me)}. The season is over.`, me };
  const when = isFinal(season) ? 'The final' : `Day ${season.day + 1}`;
  if (!mine(season)) return { line: `${when}. ${today(season)[0].map(name).join(' against ')}, without you.`, me };
  const foe = foeOf(season); return { line: `${when}. ${name(me)} against ${name(foe)}.`, me, foe };
}

export function heroOf(club: number): Hero {
  const short = PLAYABLE[club].short as Short;
  return { club, short, ...ART[short], colour: CLUB_COLOURS[short] };
}
