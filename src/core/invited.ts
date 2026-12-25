import { CLUBS, build, reserve, type Squad } from './squads';
import type { RATINGS } from './ratings';

/** Clubs that play single matches only. They stay out of CLUBS, which is the calendar of the season and the hat of the blind test. */
const APART: typeof RATINGS = {
  Ishida: [{ SPD: 6, INT: 2, POW: -6, DEF: -6 }, 'Off his line before the shot is.'],
  Goto: [{ SPD: 6, STA: 2, POW: -8, DEF: -4 }, 'A Tank on bearings: lighter, and hard to outrun.'],
  Mori: [{ INT: 6, ATT: -2, POW: -6 }, 'Listens to the shutters. Never looks at them.'],
  Kuroda: [{ SPD: 4, STA: 4, DEF: -6, ATT: -4 }, 'The left door is his.'],
  Fujii: [{ INT: 4, SPD: 2, POW: -4, DEF: -6 }, 'Passes to where the door will be open.'],
  Hayashi: [{ SPD: 4, ATT: 2, STA: -4, POW: -6 }, 'The right door is his.'],
  Nakano: [{ STA: 6, THR: -6, POW: -4 }, 'Through and back, all night.'],
  Sato: [{ SPD: 10, INT: 4, STA: 2, POW: -4, DEF: -2 }, 'The door closes behind him.'],
  Ueda: [{ THR: 4, SPD: 2, STA: -4, DEF: -6 }, 'One stride through, and he shoots.'],
  Okabe: [{ SPD: 6, THR: -6, STA: -4 }, 'Quick feet, cold hands.'],
  Shimizu: [{ INT: 4, POW: -4, ATT: -4 }, 'Knows the beat. Still learning the rest.'],
  Hoshino: [{ SPD: 4, POW: -4, AGR: -4 }, 'Gets there first, and hits softly.'],
};
/** What is said of a man who is in no season. */
export const wordOn = (name: string): string | undefined => APART[name]?.[1];
/** Makers of precision bearings: the whole team stands high, on the two lanes of the shutters, and goes through at the last moment. */
export const SHINKURO: Squad = {
  club: 'Shinkuro Phantoms', short: 'SHINKURO', synergy: 'Phantom Step', land: 'Japan',
  style: { posts: [[-15, -4], [-15, 4], [0, -6.8], [-7, 0], [0, 6.8], [8, -6.8], [12, 0], [8, 6.8]], pull: [0.6, 0.1], press: true, gates: true },
  members: build('Japan', ['Goalkeeper', 'Tank', 'Disruptor', 'Disruptor', 'Playmaker', 'Disruptor', 'Striker', 'Striker', 'Striker'], ['Ishida', 'Goto', 'Mori', 'Kuroda', 'Fujii', 'Hayashi', 'Nakano', 'Sato', 'Ueda'], 7, {}, APART),
  bench: reserve('Japan', ['Striker', 'Disruptor', 'Enforcer'], ['Okabe', 'Shimizu', 'Hoshino'], {}, APART),
};
/** Everybody a single match may be played with: the six of the season first, under the same numbers. */
export const PLAYABLE: readonly Squad[] = [...CLUBS, SHINKURO];
/** The club to show off: the first opponent on offer, and the first star of the title screen. */
export const NEWEST = PLAYABLE.indexOf(SHINKURO);
export const invited = (club: number): boolean => club >= CLUBS.length;
