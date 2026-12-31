import { foeOf, isFinal, mine, ours, over, today, type Season } from '../core/season';
import { NEWEST, PLAYABLE } from '../core/invited';
import { CLUB_COLOURS, type Short } from './colours';

/** The looks of the title screen, in their turn: a wall and a name for each. Riveted steel letters stand on the concrete-and-amber poster and on dark plates; the three others are heavy plate drawn in ink, thick outline and hard shadow. */
export const NAMES = { poster: './name.webp', crack: './names/crack.webp', steel: './name.webp', ball: './names/ball.webp', slab: './names/slab.webp' } as const;
export type Theme = keyof typeof NAMES;
export const THEMES = Object.keys(NAMES) as Theme[];
/** Where the look of the next opening is kept: index.html reads it, so that no other name flashes by before the game is ready. */
export const NEXT_LOOK = 'pure-brutalism-look';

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
  /* On trial: its star has not been painted yet, the logo stands in. */ RHEINWERK: { src: './logos/rheinwerk.webp', alt: 'Rheinwerk Wreckers' },
};

/** Every opening and every return to the title screen takes the next look. */
export const nextTheme = (shown: Theme): Theme => THEMES[(THEMES.indexOf(shown) + 1) % THEMES.length];
/** What the page put up by itself, or the first look. */
export const themeOf = (kept: string | undefined): Theme => THEMES.find((t) => t === kept) ?? THEMES[0];

/** The stars take turns from the newest club back to the first one, then again: PLAYABLE is in the order the clubs came. A star nobody has painted yet waits. */
export const nextClub = (shown: number): number => (shown + NEWEST) % (NEWEST + 1);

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
