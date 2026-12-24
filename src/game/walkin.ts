/** The two teams walk in, on the evenings that count: a Rivalry Night or the final. The announcer speaks in writing. Nothing is played meanwhile. */
import { CLUBS, isFinal, table, today, type Club, type Season } from '../core/season';
import { MASS, local, type Role, type Squad } from '../core/squads';
import type { Pose } from './figure';

export type Beat = 'hall' | 'away' | 'home' | 'glide';
/** Seconds of each part: the hall, the visitors, the men of the house, then the camera takes its place. */
export const WALK: Record<Beat, number> = { hall: 2.4, away: 2.7, home: 3.3, glide: 0.8 };
const ORDER: Beat[] = ['hall', 'away', 'home', 'glide'];
export const WALK_LASTS = ORDER.reduce((n, b) => n + WALK[b], 0);
/** Where we are, `left` seconds before play: which part, and how long it has run. */
export function beatAt(left: number): { beat: Beat; t: number } {
  let t = Math.max(0, WALK_LASTS - left); for (const beat of ORDER) { if (t < WALK[beat] || beat === 'glide') return { beat, t }; t -= WALK[beat]; } return { beat: 'glide', t };
}

/** Metres a second, and the second at which the wings stop. The star steps furthest forward and stops last. */
const STRIDE = 3.2, HALT = 1.15, FRONT = 1.65;
export interface Place { x: number; z: number; /** Towards the camera, metres a second; 0 once he stands. */ vz: number; /** Slight inward turn on the wings so the pack frames the star. */ yaw: number }
/** Deep V wedge: the star commands the point, flanks stagger back in tighter ranks with breathing room. */
export function placeOf(k: number, t: number): Place {
  const row = Math.ceil(k / 2), side = k % 2 ? 1 : -1;
  const stop = k ? HALT + (row - 1) * 0.08 : FRONT, far = Math.max(0, stop - t) * STRIDE;
  return { x: k ? side * (1.45 + (row - 1) * 1.5) : 0, z: (k ? 1.1 - (row - 1) * 1.15 : 3.3) - far, vz: far ? STRIDE : 0, yaw: k ? -side * Math.min(0.24, row * 0.065) : 0 };
}
/** Distinct standing stances by role and slot so the nine read as a pack, not clones. */
export function stanceOf(role: Role, k: number): Pose {
  if (!k) return 'fists';
  if (role === 'Tank') return k % 2 ? 'folded' : 'wall';
  if (role === 'Enforcer') return k % 2 ? 'fists' : 'folded';
  if (role === 'Disruptor') return k % 2 ? 'wall' : 'proud';
  if (role === 'Striker') return k % 2 ? 'fists' : 'proud';
  return 'proud';
}
/** Half the width of the biggest man, his arms out. */
export const ARMS = 1.25;
export interface Shot { /** Of the lens, for a picture wide enough. */ fov: number; /** Width kept in the picture, against its height: see `Stage.lens`. */ across: number; x: number; y: number; z: number; lookY: number }
/** Heroic low-angle camera per aspect ratio: full wedge on wide/square, tight hero pack on upright tablets and phones. */
export function shotAt(aspect: number, t: number): Shot {
  if (aspect >= 1.15) return { fov: 34, across: 1.78, x: -0.3 + 0.16 * t, y: 1.28, z: 12.2 - 0.25 * t, lookY: 2.05 };
  if (aspect >= 0.88) return { fov: 36, across: 1.66, x: -0.25 + 0.14 * t, y: 1.26, z: 12.4 - 0.25 * t, lookY: 1.95 };
  const k = Math.min(1, t / 1.7), e = k * k * (3 - 2 * k);
  if (aspect >= 0.65) return { fov: 38, across: 1.32, x: -2.4 * (1 - e), y: 1.24, z: 10.2 - 0.25 * t, lookY: 1.9 };
  return { fov: 38, across: 0.96, x: -3.0 * (1 - e), y: 1.22, z: 10.4 - 0.25 * t, lookY: 1.85 };
}
/** The crowd came for him: he walks at the point. The lightest walk beside him and the giants at the ends, or nobody would see him. */
export function arrow<T extends { number: number; role: Role; star?: boolean }>(nine: T[]): T[] { const l = [...nine].sort((a, b) => MASS[a.role] - MASS[b.role] || a.number - b.number), i = Math.max(0, l.findIndex((p) => p.star)); return [...l.splice(i, 1), ...l]; }

export interface Words { big: string; small: string; pill?: string; meta?: string; synergy?: string }
/** Is this evening worth it, and what does the announcer say of it? `hot`: the men break more easily tonight. */
export function headline(s: Season, hot: boolean): Words | undefined {
  const [home, away] = today(s)[0], a = CLUBS[home].short, b = CLUBS[away].short;
  if (isFinal(s)) return { pill: 'CHAMPIONSHIP', meta: 'ONE MATCH LEFT', big: 'THE FINAL', small: `${a} finished first, ${b} second. One match left.` };
  if (!hot) return undefined;
  const r = s.results.filter((q) => q.day < s.day && q.clubs.includes(home) && q.clubs.includes(away)).pop();
  const pill = `MATCHDAY ${s.day + 1}`, meta = `${b} AT ${a}`;
  if (!r) return { pill, meta, big: 'RIVALRY NIGHT', small: `${b} at ${a}` };
  const n = r.hurt.length, [x, y] = r.score[0] >= r.score[1] ? [0, 1] : [1, 0];
  return { pill, meta, big: 'RIVALRY NIGHT', small: `Last time: ${CLUBS[r.clubs[x]].short} ${r.score[x]}, ${CLUBS[r.clubs[y]].short} ${r.score[y]}. ${n ? `${n} ${n > 1 ? 'men' : 'man'} carried off.` : 'Nobody forgot.'}` };
}
/** What is said of the man at the point. A star of the city plays for his own people; away, he is only the one to watch. */
export function billing(squad: Squad, number: number, home: boolean): string { const m = squad.members.find((p) => p.number === number); return home && m && local(m, squad) ? 'Hometown Hero' : 'The one to watch'; }
const ORDINAL = ['1ST', '2ND', '3RD', '4TH', '5TH', '6TH'] as const;
/** Standing and record for the broadcast plate, e.g. `1ST · 4W-1L`. Empty before any match is played. */
export function recordOf(s: Season, club: Club): string {
  const t = table(s), i = t.findIndex((r) => r.club === club), r = t[i];
  if (!r || !r.played) return '';
  const wdl = r.drawn ? `${r.won}W-${r.drawn}D-${r.lost}L` : `${r.won}W-${r.lost}L`;
  return `${ORDINAL[i] ?? `${i + 1}TH`} · ${wdl}`;
}
