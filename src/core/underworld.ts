import { ALL, foeOf, ours, over, side, mine, type Club, type Result, type Season } from './season';
import { crew } from './purse';
import { airOf } from './air';
import { endOf } from './scars';
import { LINE } from './story';
import { AGES } from './years';
import { isBoy } from './relief';
import { CLUBS, effect, local, type Attributes, type Member, type Squad } from './squads';
import type { Grudge } from './match';

/** What the league forbids, and how closely it looks. Only my club deals with these people. Rules only: no screen, no sound, no clock. */

/** `scrutiny`: 0 to 100. `worn`: my men whose implant runs past what the league allows, by name. `fresh`: nobody has read their message yet. `dealt`: something was bought before the next match. */
export interface Under { scrutiny: number; worn: string[]; fresh?: true; dealt?: true; /** Who is on Stims for the next match, by name. */ stim?: string; /** The man of the other club somebody is paid to carry off, by name. */ bounty?: string; /** The club whose locker room is in the papers, for the next match. */ leak?: Club; /** A man from abroad the league takes for one of ours, until the winter. */ papers?: string }
/** An implant he already wears, doing twice what it did, for better and for worse. `wear`: what the winter takes from him, times this. `scar`: how many times more a grave injury marks him. */
export const PROTO = { price: 600, wear: 1.25, scar: 2 };
/** For one match: all his breath, and no pain. But nothing warns him either: `end`, how often the injury he gets that evening is his last, at any age. All of them are grave. */
export const STIM = { price: 300, energy: 100, end: 0.25 };
/** My first Enforcer, or else my first Tank, goes after one man all match. `every`: ticks of play between two charges. Measured on 480 matches: the man leaves in 45 of a hundred, against 15 left alone. */
export const BOUNTY = { price: 500, every: 840 };
/** What the papers print costs them this much Team Chemistry, for one match. At 25 nothing could be measured. */
export const LEAK = { price: 250, bond: 45 };
export const PAPERS = { price: 400 };
/** `deal`: when an implant is touched. `match`: for each of them on the floor. `quiet`: given back after a match with neither. `winter`: what is left of it a season later. */
export const SCRUTINY = { deal: 15, stim: 10, bounty: 12, leak: 8, papers: 15, match: 2, quiet: 5, winter: 0.5, most: 100 };
/** From these on, the press asks, then the league comes. */
export const STAGES = { press: 40, league: 75 };
export type Stage = 'low' | 'press' | 'league';
export const stage = (v: number): Stage => (v >= STAGES.league ? 'league' : v >= STAGES.press ? 'press' : 'low');

export const tuned = (s: Pick<Season, 'under'>, name = ''): boolean => !!s.under?.worn.includes(name);
/** The man with his implant past its limit. It must be on him already. */
export function overclocked(p: Member): Member { const attr = { ...p.attr }, { gain, loss } = effect(p); for (const d of [gain, loss]) for (const [k, v] of Object.entries(d) as [keyof Attributes, number][]) attr[k] = Math.max(1, attr[k] + v); return { ...p, attr, proto: true }; }

/** Is this man of club `c` on Stims for the match to come? */
export const numb = (s: Pick<Season, 'under' | 'club'>, c: number, name = ''): boolean => c === ours(s) && !!s.under?.stim && s.under.stim === name;

export type No = 'fresh' | 'money' | 'bare' | 'done' | 'today' | 'over' | 'keeper' | 'nobody' | 'local';
/** Why they will not touch this man, or nothing when they will. */
export function barred(s: Season, number: number): No | undefined {
  const me = ours(s), p = crew(s, me).find((q) => q.number === number); if (!s.under || !p?.implant) return 'bare';
  return endOf(s, p.name) ? 'over' : p.proto ? 'done' : s.under.dealt ? 'today' : s.purse[me] < PROTO.price ? 'money' : undefined;
}
const more = (u: Under, v: number): void => { u.scrutiny = Math.max(0, Math.min(SCRUTINY.most, u.scrutiny + v)); };
export function overclock(s: Season, number: number): boolean {
  if (barred(s, number)) return false; const me = ours(s), u = s.under!; s.purse[me] -= PROTO.price; u.worn.push(crew(s, me).find((p) => p.number === number)!.name!); u.dealt = true; more(u, SCRUTINY.deal); return true;
}

/** Why they have nothing to inject into this man, or nothing when they do. */
export function clean(s: Season, number: number): No | undefined {
  const me = ours(s), p = crew(s, me).find((q) => q.number === number), m = s.men[me][number]; if (!s.under || !p) return 'bare';
  return endOf(s, p.name) ? 'over' : numb(s, me, p.name) ? 'done' : s.under.dealt ? 'today' : !m.miss && m.energy >= STIM.energy ? 'fresh' : s.purse[me] < STIM.price ? 'money' : undefined;
}
/** Hurt or not, he can play the next match. What he has is still there the day after. */
export function inject(s: Season, number: number): boolean {
  if (clean(s, number)) return false; const me = ours(s), u = s.under!; s.purse[me] -= STIM.price; u.stim = crew(s, me).find((p) => p.number === number)!.name!; u.dealt = true; s.men[me][number].energy = STIM.energy; more(u, SCRUTINY.stim); return true;
}

const settle = (s: Season, price: number, v: number): Under => { const u = s.under!; s.purse[ours(s)] -= price; u.dealt = true; more(u, v); return u; };
const short = (s: Season, price: number): No | undefined => (!s.under || over(s) || !mine(s) ? 'bare' : s.under.dealt ? 'today' : s.purse[ours(s)] < price ? 'money' : undefined);
/** Who does it for money, among these nine. */
export const hunter = (l: Member[]): Member | undefined => { const up = l.filter((p) => !p.hurt); return up.find((p) => p.role === 'Enforcer') ?? up.find((p) => p.role === 'Tank'); };
/** Why nobody goes after this man of the club I meet next, or nothing when somebody will. */
export function safe(s: Season, number: number): No | undefined {
  if (!s.under || over(s) || !mine(s)) return 'bare'; const p = side(s, foeOf(s)).members.find((q) => q.number === number); if (!p) return 'bare';
  return p.role === 'Goalkeeper' ? 'keeper' : s.under.bounty === p.name ? 'done' : !hunter(side(s, ours(s), s.nine).members) ? 'nobody' : short(s, BOUNTY.price);
}
export function hire(s: Season, number: number): boolean { if (safe(s, number)) return false; const { name } = side(s, foeOf(s)).members.find((q) => q.number === number)!; settle(s, BOUNTY.price, SCRUTINY.bounty).bounty = name; return true; }
/** The contract as it goes into the match, if both men are there. Mine are the first of the two squads. */
export function contract(s: Season, [us, them]: [Squad, Squad]): Grudge | undefined {
  if (!s.under?.bounty) return undefined; const by = hunter(us.members), on = them.members.find((p) => p.name === s.under!.bounty); return by && on && { team: 0, number: by.number, every: BOUNTY.every, wait: 300, chase: 0, on: on.number };
}
export const quiet = (s: Season): No | undefined => (s.under?.leak !== undefined ? 'done' : short(s, LEAK.price));
export function leak(s: Season): boolean { if (quiet(s)) return false; const foe = foeOf(s); settle(s, LEAK.price, SCRUTINY.leak).leak = foe; return true; }
export const leaked = (s: Pick<Season, 'under'>, c: Club): number => (s.under?.leak === c ? LEAK.bond : 0);
/** Why they will not print papers for this man of mine. One set of them a season. */
export function settled(s: Season, number: number): No | undefined {
  const me = ours(s), p = crew(s, me).find((q) => q.number === number); if (!p) return 'bare'; return endOf(s, p.name) ? 'over' : s.under?.papers ? 'done' : local(p, CLUBS[me]) ? 'local' : short(s, PAPERS.price);
}
export function smuggle(s: Season, number: number): boolean { if (settled(s, number)) return false; const { name } = crew(s, ours(s)).find((q) => q.number === number)!; settle(s, PAPERS.price, SCRUTINY.papers).papers = name; return true; }

/** The evening of a match. They write the first time I lose a man for long, or a Rivalry Night. After that, the league counts what it saw. */
export function watched(s: Season, l: Result[]): void {
  const me = ours(s), r = l.find((q) => q.clubs.includes(me)), at = r?.clubs.indexOf(me) as 0 | 1 | undefined, u = s.under;
  if (!u) { if (r && (r.hurt.some((h) => h.team === at && h.grave) || (r.score[at!] < r.score[1 - at!] && airOf(s, r.clubs, r.day, r.said?.tone).heat > LINE))) s.under = { scrutiny: 0, worn: [], fresh: true }; return; }
  const on = r ? crew(s, me).filter((p) => p.proto && p.number in r.spent[at!]).length : 0; more(u, on ? on * SCRUTINY.match : u.dealt || !r ? 0 : -SCRUTINY.quiet); delete u.dealt; delete u.stim; delete u.bounty; delete u.leak;
}
/** The league forgets half of it over the winter. `n`: the new season, whose men are known. */
export function thaw(s: Season, n: Season): void { if (s.under) { n.under = { scrutiny: Math.floor(s.under.scrutiny * SCRUTINY.winter), worn: s.under.worn, ...(s.under.fresh && { fresh: true as const }) }; n.under.worn = crew(n, ours(n)).filter((p) => p.proto).map((p) => p.name!); } }
/** A file from the shelf: a gauge that can be, and men who exist, once each. */
export function shady(s: Season): boolean {
  const u = s.under; if (u === undefined) return true; const real = (v: unknown) => typeof v === 'string' && (Object.hasOwn(AGES, v) || isBoy(v)); return !!u && Number.isInteger(u.scrutiny) && u.scrutiny >= 0 && u.scrutiny <= SCRUTINY.most && Array.isArray(u.worn) && new Set(u.worn).size === u.worn.length && u.worn.every(real) && [u.fresh, u.dealt].every((v) => v === undefined || v === true) && [u.stim, u.bounty].every((v) => v === undefined || (u.dealt === true && real(v))) && (u.leak === undefined || (u.dealt === true && ALL.includes(u.leak) && u.leak !== ours(s))) && (u.papers === undefined || real(u.papers));
}
