import { ALL, DAYS, champion, ours, over, table, yearOf, type Club, type Season } from './season';
import { crew, everybody } from './purse';
import { AGES, PRIME, ageOf, deeds, type Past } from './years';
import { isBoy, leaving } from './relief';
import { asking, fulfilled } from './tales';
import { endOf } from './scars';
import { sold } from './underworld';
import { snubbed } from './sagas';
import type { Grudge } from './match';
import type { Role, Squad } from './squads';

/** What the league gives when the final is over, and whom it remembers. Read from the results: only the winners are written down. Rules only: no screen, no sound, no clock. */

export const TROPHIES = ['The Chrome Sphere', 'The Golden Stretcher', 'The Vault Award', 'The Spark Plug'] as const;
/** 0 the best man of all, 1 the one who broke most, 2 the best keeper, 3 the best of the young. */
export type Trophy = 0 | 1 | 2 | 3;
export interface Medal { /** Season, from 0. */ year: number; trophy: Trophy; name: string; club: Club }
/** The four parts of the vote, as the notebook has them. */
export const VOTE = { stats: 40, team: 25, big: 20, steady: 15 };
export type Vote = Record<keyof typeof VOTE, number>;
export interface Runner { name: string; club: Club; role: Role; age: number; matches: number; goals: number; blows: number; /** Times he made the match his: the last lead was his work. */ turns: number; hurt: number; vote: Vote; total: number }
/** Matches a man must have played to be in the running for anything. */
export const ENOUGH = 6;
/** A crowned man loses this much of what the winter would take. */
export const SHIELD = 0.35;
/** In the notebook an Enforcer is worth his blows, a Striker his goals. A man on the crane counts for a goal. */
const WORTH = { goal: 3, blow: 3, /** A keeper is judged on what he lets in: points for each goal under this many a match. */ gate: 2.4, save: 14 };

/** Goals a club let in with this keeper between the posts, and in how many matches. */
function behind(s: Season, c: Club, number: number): [goals: number, matches: number] { let g = 0, n = 0; for (const r of s.results) { const at = r.clubs.indexOf(c); if (at < 0 || !(number in r.spent[at as 0 | 1])) continue; n++; g += r.goals[1 - at]; } return [g, n]; }
/** Everybody who played enough, the best first. Nothing before the final. */
export function runners(s: Season): Runner[] {
  if (!over(s)) return []; const cup = champion(s), rows = table(s), l: (Omit<Runner, 'vote' | 'total'> & { raw: number; win: number })[] = [];
  for (const c of ALL) {
    const row = rows.find((r) => r.club === c)!, win = (row.won + row.drawn / 2) / DAYS;
    const did = new Map<number, { m: number; g: number; b: number; t: number; h: number }>(), of = (n: number) => { let q = did.get(n); if (!q) did.set(n, (q = { m: 0, g: 0, b: 0, t: 0, h: 0 })); return q; };
    for (const r of s.results) { const at = r.clubs.indexOf(c); if (at < 0) continue; for (const n of Object.keys(r.spent[at as 0 | 1])) of(+n).m++; for (const g of r.scorers) if (g.team === at) of(g.number).g += g.goals; for (const h of r.hurt) if (h.team === at) of(h.man.number).h++; else of(h.by.number).b++; if (r.turn?.team === at && r.turn.from === at && r.turn.by !== undefined) of(r.turn.by).t++; }
    for (const [n, q] of did) {
      const p = everybody(s, c, ours(s)).find((v) => v.number === n), age = p && ageOf(s, p.name); if (!p || age === undefined || q.m < ENOUGH) continue; const [let_in, m] = p.role === 'Goalkeeper' ? behind(s, c, n) : [0, 0];
      l.push({ name: p.name!, club: c, role: p.role, age, matches: q.m, goals: q.g, blows: q.b, turns: q.t, hurt: q.h, win: win * 0.7 + (c === cup ? 0.3 : 0), raw: q.g * WORTH.goal + q.b * WORTH.blow + (m ? Math.max(0, WORTH.gate - let_in / m) * WORTH.save : 0) });
    }
  }
  const top = (f: (q: (typeof l)[number]) => number) => Math.max(1e-9, ...l.map(f)), a = top((q) => q.raw), b = top((q) => q.win), t = top((q) => q.turns);
  return l.map(({ raw, win, ...q }) => { const vote: Vote = { stats: (raw / a) * VOTE.stats, team: (win / b) * VOTE.team, big: (q.turns / t) * VOTE.big, steady: Math.max(0, q.matches / (DAYS + 1) - q.hurt * 0.1) * VOTE.steady }; return { ...q, vote, total: vote.stats + vote.team + vote.big + vote.steady }; }).sort((x, y) => y.total - x.total || (x.name < y.name ? -1 : 1));
}
/** Who wins what. A trophy nobody deserves stays in its box. */
export function awards(s: Season): Medal[] {
  const l = runners(s), year = s.year ?? 0, out: Medal[] = [], win = (trophy: Trophy, q?: Runner) => { if (q) out.push({ year, trophy, name: q.name, club: q.club }); }; if (!l.length) return out;
  win(0, l[0]); win(1, l.filter((q) => q.blows).sort((a, b) => b.blows - a.blows || b.total - a.total)[0]); win(2, l.filter((q) => q.role === 'Goalkeeper').map((q) => ({ q, v: rate(s, q) })).sort((a, b) => a.v - b.v || b.q.total - a.q.total)[0]?.q); win(3, l.find((q) => q.age < PRIME.from)); return out;
}
/** Goals let in for each match. */
export function rate(s: Season, q: Pick<Runner, 'name' | 'club'>): number { const [g, m] = behind(s, q.club, everybody(s, q.club, ours(s)).find((p) => p.name === q.name)!.number); return m ? g / m : 99; }
/** The last man to win the Chrome Sphere, all this season long. */
export const crowned = (s: Pick<Season, 'medals' | 'year'>): Medal | undefined => s.medals?.find((m) => !m.trophy && m.year === (s.year ?? 0) - 1);
/** Everything on his shelf, this season's too once it is over. */
export const medalsOf = (s: Season, name: string): Medal[] => [...(s.medals ?? []), ...awards(s)].filter((m) => m.name === name);

/** What opens the door of the Hall of Fame to a man who leaves: the Sphere once, two of the others, or a long life of goals or of blows. */
export const HALL = { others: 2, goals: 20, blows: 35 };
export interface Legend { name: string; club: Club; role: Role; year: number; matches: number; goals: number; blows: number; medals: { trophy: Trophy; year: number }[]; /** He stayed one more year for a cup, and won it. */ stood?: true }
/** Who goes in at the end of this season, whatever his club. */
export function legends(s: Season): Legend[] {
  if (!over(s)) return []; const now: Past = deeds(s), l: Legend[] = [], fresh = awards(s);
  for (const c of ALL) for (const p of crew(s, c)) {
    if (!leaving(s, p) || asking(s)?.name === p.name || ((sold(s, p.name) || snubbed(s, p.name)) && !endOf(s, p.name))) continue; /* Gone elsewhere is not retired. */ const name = p.name!, stood = fulfilled(s, name), past = s.past?.[name] ?? [0, 0, 0], [m, g, b] = (now[name] ?? [0, 0, 0]).map((v, i) => v + past[i]), medals = [...(s.medals ?? []), ...fresh].filter((q) => q.name === name);
    if (medals.some((q) => !q.trophy) || medals.length >= HALL.others || g >= HALL.goals || b >= HALL.blows || stood) l.push({ name, club: c, role: p.role, year: yearOf(s), matches: m, goals: g, blows: b, medals: medals.map(({ trophy, year }) => ({ trophy, year: year + yearOf(s) - (s.year ?? 0) })), ...(stood && { stood }) });
  }
  return l;
}

/** Ticks of play between two charges at the holder. Five times slower than a man with a quarrel: at that man's pace the holder was carried off in 62 matches of a hundred, against 28 left alone. */
export const HUNT = 4200;
/** The holder of the Sphere is hunted all season: their first Enforcer has eyes for nobody else, or their first Tank. Only when nothing worse lies between the two clubs. */
export function hunt(s: Season, squads: [Squad, Squad]): Grudge | undefined {
  const m = crowned(s); if (!m) return undefined; const at = squads.findIndex((q) => q.members.some((p) => p.name === m.name)); if (at < 0) return undefined;
  const prey = squads[at].members.find((p) => p.name === m.name)!, foes = squads[1 - at].members.filter((p) => !p.hurt), by = foes.find((p) => p.role === 'Enforcer') ?? foes.find((p) => p.role === 'Tank'); if (!by || prey.role === 'Goalkeeper') return undefined;
  return { team: (1 - at) as 0 | 1, number: by.number, every: HUNT, wait: 300, chase: 0, on: prey.number };
}
/** A file from the shelf: one of each trophy a year at most, to men who exist. */
export function genuine(s: Season): boolean {
  if (s.medals === undefined) return true; if (!s.year || !Array.isArray(s.medals)) return false; const seen = new Set<string>();
  return s.medals.every((m) => { if (!m || !Number.isInteger(m.year) || m.year < 0 || m.year >= s.year! || ![0, 1, 2, 3].includes(m.trophy) || !ALL.includes(m.club) || typeof m.name !== 'string' || !(Object.hasOwn(AGES, m.name) || isBoy(m.name))) return false; const k = `${m.year}/${m.trophy}`; if (seen.has(k)) return false; seen.add(k); return true; });
}
