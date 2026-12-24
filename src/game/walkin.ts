/** The two teams walk in, on the evenings that count: a Rivalry Night or the final. The announcer speaks in writing. Nothing is played meanwhile. */
import { CLUBS, isFinal, today, type Season } from '../core/season';
import { MASS, local, type Role, type Squad } from '../core/squads';

export type Beat = 'hall' | 'away' | 'home' | 'glide';
/** Seconds of each part: the hall, the visitors, the men of the house, then the camera takes its place. */
export const WALK: Record<Beat, number> = { hall: 2.4, away: 2.7, home: 3.3, glide: 0.8 };
const ORDER: Beat[] = ['hall', 'away', 'home', 'glide'];
export const WALK_LASTS = ORDER.reduce((n, b) => n + WALK[b], 0);
/** Where we are, `left` seconds before play: which part, and how long it has run. */
export function beatAt(left: number): { beat: Beat; t: number } {
  let t = Math.max(0, WALK_LASTS - left); for (const beat of ORDER) { if (t < WALK[beat] || beat === 'glide') return { beat, t }; t -= WALK[beat]; } return { beat: 'glide', t };
}

/** Metres a second, and the second at which the wings stop. The man in front stops last. */
const STRIDE = 3, HALT = 1.25, FRONT = 1.7;
export interface Place { x: number; z: number; /** Towards the camera, metres a second; 0 once he stands. */ vz: number }
/** An arrowhead, its point towards the camera: place 0 is the point, then one man on each side, further and further back. */
export function placeOf(k: number, t: number): Place {
  const row = Math.ceil(k / 2), stop = k ? HALT : FRONT, far = Math.max(0, stop - t) * STRIDE;
  return { x: (k % 2 ? 1 : -1) * row * 1.75 + 0, z: (k ? 2.1 : 3) - row * 0.95 - far, vz: far ? STRIDE : 0 };
}
/** Half the width of the biggest man, his arms out. */
export const ARMS = 1.25;
export interface Shot { /** Of the lens, for a picture wide enough. */ fov: number; /** Width kept in the picture, against its height: see `Stage.lens`. */ across: number; x: number; z: number }
/** Where the camera stands, `t` seconds into a walk. All nine are in the picture, down to a tablet held upright; on a phone held upright it slides along them and ends on the five in front. */
export function shotAt(aspect: number, t: number): Shot {
  const z = 13.9 - 0.25 * t; if (aspect >= 0.75) return { fov: 38, across: 1.72, x: -0.5 + 0.3 * t, z };
  const k = Math.min(1, t / 1.9); return { fov: 38, across: 1.1, x: -5 * (1 - k * k * (3 - 2 * k)), z };
}
/** The crowd came for him: he walks at the point. The lightest walk beside him and the giants at the ends, or nobody would see him. */
export function arrow<T extends { number: number; role: Role; star?: boolean }>(nine: T[]): T[] { const l = [...nine].sort((a, b) => MASS[a.role] - MASS[b.role] || a.number - b.number), i = Math.max(0, l.findIndex((p) => p.star)); return [...l.splice(i, 1), ...l]; }

export interface Words { big: string; small: string }
/** Is this evening worth it, and what does the announcer say of it? `hot`: the men break more easily tonight. */
export function headline(s: Season, hot: boolean): Words | undefined {
  const [home, away] = today(s)[0], a = CLUBS[home].short, b = CLUBS[away].short;
  if (isFinal(s)) return { big: 'THE FINAL', small: `${a} finished first, ${b} second. One match left.` };
  if (!hot) return undefined;
  const r = s.results.filter((q) => q.day < s.day && q.clubs.includes(home) && q.clubs.includes(away)).pop(); if (!r) return { big: 'RIVALRY NIGHT', small: `${b} at ${a}` };
  const n = r.hurt.length, [x, y] = r.score[0] >= r.score[1] ? [0, 1] : [1, 0];
  return { big: 'RIVALRY NIGHT', small: `Last time: ${CLUBS[r.clubs[x]].short} ${r.score[x]}, ${CLUBS[r.clubs[y]].short} ${r.score[y]}. ${n ? `${n} ${n > 1 ? 'men' : 'man'} carried off.` : 'Nobody forgot.'}` };
}
/** What is said of the man at the point. A star of the city plays for his own people; away, he is only the one to watch. */
export function billing(squad: Squad, number: number, home: boolean): string { const m = squad.members.find((p) => p.number === number); return home && m && local(m, squad) ? 'Hometown Hero' : 'The one to watch'; }
