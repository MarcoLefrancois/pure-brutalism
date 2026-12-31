import { DAYS, fixtures, ours, table, type Club, type Result, type Season } from './season';
import { LINE, START, TONES, blood, clamp, moodOf, type Gauges, type Tone } from './story';
import type { Mood } from './match';
import { returns } from './scars';
import { swing } from './tales';
import { echo, stir } from './sagas';
import { murmur } from './sequels';
import { SAD, sad } from './goals';
import { LAW, PRINTED, heel } from './underworld';

/** What is in the air of an arena. Read from the results, like Team Chemistry: nothing more to keep. Rules only: no screen, no sound, no clock. */

/** Crowd Hype belongs to a club. Every match, a part of what was there fades, then the show counts: the result, its own goals and Link-Ups, and on a Rivalry Night the men it sent to the crane. */
export const HYPE = { keep: 0.7, win: 8, loss: -8, goal: 2, move: 2, blow: 5, /** A man walks out again with the scar of the last time. */ back: 8, /** What counts at most in one match. */ goals: 5, moves: 4, blows: 2 };

/** Who opens the doors. In a final, the leader of the table. */
export const homeOf = (s: Season, day: number, c: Club): Club => (day < DAYS ? fixtures(day, ours(s)).find((f) => f.includes(c))![0] : table(s)[0].club);
const words = (r: Pick<Result, 'said'>, k: 0 | 1, at: 0 | 1): number => (r.said && !at ? TONES[r.said.tone].now[k] + TONES[r.said.tone][r.said.kept ? 'kept' : 'broken'][k] - (r.said.burned && !k ? PRINTED : 0) : 0);

/** Heat lies between two clubs: what their last meeting left, blood first, then the words. Older grudges have cooled. */
export function heatOf(s: Season, a: Club, b: Club, day = s.day): number {
  const r = s.results.filter((q) => q.day < day && q.clubs.includes(a) && q.clubs.includes(b)).pop(); const v = r ? clamp(clamp(START.heat + blood(r.hurt.length)) + words(r, 1, 0)) : START.heat;
  return [a, b].includes(ours(s)) && heel(s, day) ? Math.max(LAW.heat, v) : v;
}
/** Crowd Hype of a club on the morning of a day. */
export function hypeOf(s: Season, c: Club, day = s.day): number {
  let v: number = (sad(s, c) ? SAD.hype : START.hype) + echo(s, c);
  for (const r of s.results) if (r.day < day && r.clubs.includes(c)) {
    const at = r.clubs[0] === c ? 0 : 1, d = r.score[at] - r.score[1 - at], hot = clamp(heatOf(s, r.clubs[0], r.clubs[1], r.day) + (r.said ? TONES[r.said.tone].now[1] : 0)) > LINE, blows = hot ? r.hurt.filter((h) => h.team !== at).length : 0;
    v = clamp(v + swing(s, c, r.day) + stir(s, c, r.day) + murmur(s, c, r.day)); v = clamp(START.hype + (v - START.hype) * HYPE.keep + (d > 0 ? HYPE.win : d < 0 ? HYPE.loss : 0) + HYPE.goal * Math.min(HYPE.goals, r.goals[at]) + HYPE.move * Math.min(HYPE.moves, r.moves?.[at] ?? 0) + HYPE.blow * Math.min(HYPE.blows, blows) + HYPE.back * returns(s, c, r).length + words(r, 0, at));
  }
  return Math.round(clamp(v + swing(s, c, day) + stir(s, c, day) + murmur(s, c, day)));
}
/** The air of one match: the hype of whoever opens the doors, and the heat between the two. My words to the press count at once. */
export function airOf(s: Season, clubs: [Club, Club], day = s.day, tone?: Tone): Gauges & { home: Club } {
  const home = homeOf(s, day, clubs[0]), [hype, heat] = tone && clubs.includes(ours(s)) ? TONES[tone].now : [0, 0];
  return { home, hype: clamp(hypeOf(s, home, day) + (home === ours(s) ? hype : 0)), heat: clamp(heatOf(s, clubs[0], clubs[1], day) + heat) };
}
/** What a full house gives its nine in a season: breath, cheaper Link-Ups, and from farther. Blood Feud's own figures changed nothing over 1,600 matches; these win five or so in a hundred. */
export const CARRIED = { breath: 1.25, link: 0.75, room: 1.15 };
/** What it changes on the floor. Nothing at all on an ordinary evening. */
export function moodIn(s: Season, clubs: [Club, Club], tone?: Tone): Mood | undefined {
  const g = airOf(s, clubs, s.day, tone); return g.hype >= LINE || g.heat > LINE ? { ...moodOf(g), ...(g.hype >= LINE && CARRIED), team: g.home === clubs[0] ? 0 : 1 } : undefined;
}
