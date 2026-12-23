import { ours, type Result, type Season } from './season';
import { crew } from './purse';
import { airOf } from './air';
import { endOf } from './scars';
import { LINE } from './story';
import { AGES } from './years';
import { isBoy } from './relief';
import { effect, type Attributes, type Member } from './squads';

/** What the league forbids, and how closely it looks. Only my club deals with these people. Rules only: no screen, no sound, no clock. */

/** `scrutiny`: 0 to 100. `worn`: my men whose implant runs past what the league allows, by name. `fresh`: nobody has read their message yet. `dealt`: something was bought before the next match. */
export interface Under { scrutiny: number; worn: string[]; fresh?: true; dealt?: true; /** Who is on Stims for the next match, by name. */ stim?: string }
/** An implant he already wears, doing twice what it did, for better and for worse. `wear`: what the winter takes from him, times this. `scar`: how many times more a grave injury marks him. */
export const PROTO = { price: 600, wear: 1.25, scar: 2 };
/** For one match: all his breath, and no pain. But nothing warns him either: `end`, how often the injury he gets that evening is his last, at any age. All of them are grave. */
export const STIM = { price: 300, energy: 100, end: 0.25 };
/** `deal`: when an implant is touched. `match`: for each of them on the floor. `quiet`: given back after a match with neither. `winter`: what is left of it a season later. */
export const SCRUTINY = { deal: 15, stim: 10, match: 2, quiet: 5, winter: 0.5, most: 100 };
/** From these on, the press asks, then the league comes. */
export const STAGES = { press: 40, league: 75 };
export type Stage = 'low' | 'press' | 'league';
export const stage = (v: number): Stage => (v >= STAGES.league ? 'league' : v >= STAGES.press ? 'press' : 'low');

export const tuned = (s: Pick<Season, 'under'>, name = ''): boolean => !!s.under?.worn.includes(name);
/** The man with his implant past its limit. It must be on him already. */
export function overclocked(p: Member): Member { const attr = { ...p.attr }, { gain, loss } = effect(p); for (const d of [gain, loss]) for (const [k, v] of Object.entries(d) as [keyof Attributes, number][]) attr[k] = Math.max(1, attr[k] + v); return { ...p, attr, proto: true }; }

/** Is this man of club `c` on Stims for the match to come? */
export const numb = (s: Pick<Season, 'under' | 'club'>, c: number, name = ''): boolean => c === ours(s) && !!s.under?.stim && s.under.stim === name;

export type No = 'fresh' | 'money' | 'bare' | 'done' | 'today' | 'over';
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

/** The evening of a match. They write the first time I lose a man for long, or a Rivalry Night. After that, the league counts what it saw. */
export function watched(s: Season, l: Result[]): void {
  const me = ours(s), r = l.find((q) => q.clubs.includes(me)), at = r?.clubs.indexOf(me) as 0 | 1 | undefined, u = s.under;
  if (!u) { if (r && (r.hurt.some((h) => h.team === at && h.grave) || (r.score[at!] < r.score[1 - at!] && airOf(s, r.clubs, r.day, r.said?.tone).heat > LINE))) s.under = { scrutiny: 0, worn: [], fresh: true }; return; }
  const on = r ? crew(s, me).filter((p) => p.proto && p.number in r.spent[at!]).length : 0; more(u, on ? on * SCRUTINY.match : u.dealt || !r ? 0 : -SCRUTINY.quiet); delete u.dealt; delete u.stim;
}
/** The league forgets half of it over the winter. `n`: the new season, whose men are known. */
export function thaw(s: Season, n: Season): void { if (s.under) { n.under = { scrutiny: Math.floor(s.under.scrutiny * SCRUTINY.winter), worn: s.under.worn, ...(s.under.fresh && { fresh: true as const }) }; n.under.worn = crew(n, ours(n)).filter((p) => p.proto).map((p) => p.name!); } }
/** A file from the shelf: a gauge that can be, and men who exist, once each. */
export function shady(s: Season): boolean {
  const u = s.under; if (u === undefined) return true; const real = (v: unknown) => typeof v === 'string' && (Object.hasOwn(AGES, v) || isBoy(v)); return !!u && Number.isInteger(u.scrutiny) && u.scrutiny >= 0 && u.scrutiny <= SCRUTINY.most && Array.isArray(u.worn) && new Set(u.worn).size === u.worn.length && u.worn.every(real) && [u.fresh, u.dealt].every((v) => v === undefined || v === true) && (u.stim === undefined || (u.dealt === true && real(u.stim)));
}
