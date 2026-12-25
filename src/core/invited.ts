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
  Santoso: [{ INT: 6, THR: 4, POW: -8, DEF: -6 }, 'Knows where it will land before it leaves the wall.'],
  Faleolo: [{ THR: 8, INT: 4, POW: -8, SPD: -8 }, 'A Tank with a watchmaker\'s hands.'],
  Tran: [{ THR: 6, INT: 4, POW: -8, DEF: -6 }, 'Never looks at the man he is passing to.'],
  Mercado: [{ ATT: 4, STA: 4, THR: -4, AGR: -6 }, 'Stands where the ball comes back.'],
  Takahashi: [{ THR: 10, INT: 8, ATT: 2, POW: -6, DEF: -4 }, 'Sees the arena twice: once in the steel.'],
  Tamihana: [{ THR: 8, SPD: 2, AGR: -8, STA: -2 }, 'Hits when the angle is right, and only then.'],
  Park: [{ THR: 6, INT: 4, STA: -6, SPD: -8 }, 'Shoots at the wall as if it were the goal.'],
  Chua: [{ SPD: 4, INT: 4, POW: -8, ATT: -4 }, 'Has been round the corner already.'],
  Nakoa: [{ SPD: 4, THR: 4, DEF: -6, STA: -6 }, 'One touch, one wall, one goal.'],
  Wijaya: [{ THR: 4, SPD: -4, STA: -4 }, 'A cold wrist, and slow legs.'],
  Somchai: [{ INT: 4, POW: -4, THR: -4 }, 'Reads the angle. Does not always make it.'],
  Bautista: [{ ATT: 4, AGR: -4, SPD: -4 }, 'Polished steel by day. It shows.'],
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
/** Alloy polishers from a city-state of the Asia-Pacific. Two blades set side by side across the floor, and the side walls for a mate when the straight line is closed. */
export const AETHERIS: Squad = {
  club: 'Aetheris Razors', short: 'AETHERIS', synergy: 'Perfect Geometry', land: 'Asia-Pacific',
  style: { posts: [[-17, 3], [-14, -8], [-4, 9], [-3, -4], [4, -12], [8, 5], [13, -7], [15, 9]], pull: [0.6, 0.15], bank: true },
  members: build('Asia-Pacific', ['Goalkeeper', 'Tank', 'Disruptor', 'Disruptor', 'Playmaker', 'Enforcer', 'Striker', 'Disruptor', 'Striker'], ['Santoso', 'Faleolo', 'Tran', 'Mercado', 'Takahashi', 'Tamihana', 'Park', 'Chua', 'Nakoa'], 4, {}, APART),
  bench: reserve('Asia-Pacific', ['Striker', 'Disruptor', 'Enforcer'], ['Wijaya', 'Somchai', 'Bautista'], {}, APART),
};
/** Everybody a single match may be played with: the six of the season first, under the same numbers. */
export const PLAYABLE: readonly Squad[] = [...CLUBS, SHINKURO, AETHERIS];
/** The club to show off: the first opponent on offer, and the first star of the title screen. */
export const NEWEST = PLAYABLE.indexOf(SHINKURO);
export const invited = (club: number): boolean => club >= CLUBS.length;
