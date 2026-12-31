import { ALL, DAYS, foeOf, ours, over, side, mine, type Club, type Result, type Season } from './season';
import { crew } from './purse';
import { airOf } from './air';
import { endOf } from './scars';
import { LINE, roll, type Tone, type Trap } from './story';
import { AGES } from './years';
import { isBoy, leaving } from './relief';
import { CLUBS, effect, local, type Attributes, type Member, type Squad } from './squads';
import type { Grudge } from './match';
import { about } from './women';

/** What the league forbids, and how closely it looks. Only my club deals with these people. Rules only: no screen, no sound, no clock. */

/** `scrutiny`: 0 to 100. `worn`: my men whose implant runs past what the league allows, by name. `fresh`: nobody has read their message yet. `dealt`: something was bought before the next match. */
export interface Under { scrutiny: number; worn: string[]; fresh?: true; dealt?: true; /** Who is on Stims for the next match, by name. */ stim?: string; /** The man of the other club somebody is paid to carry off, by name. */ bounty?: string; /** The club whose locker room is in the papers, for the next match. */ leak?: Club; /** A man from abroad the league takes for one of ours, until the winter. */ papers?: string; /** What the league knew when I answered the trap question of the day. */ asked?: number; /** What the league has done about it this season, the first of them first. */ cases?: Case[]; /** Men whose implant was taken from them, by name: no clinic fits them again. */ seized?: string[] }
/** `day`: the morning it came. `odds`: what they knew that morning. `name`: the man who pays for The Raid, or the one who wants to leave after The Scandal. `took`: what was in the sealed bag. `said`: my answer, or that I have read it. */
export interface Case { kind: 'subpoena' | 'raid' | 'scandal'; day: number; odds: number; name?: string; took?: string; said?: 'yes' | 'no' }
/** `pay` and `share`: The Subpoena, at least, and of what I have. `calm`: the gauge once it is settled. `after`: the gauge after the two others. `points`, `out`: off the table, and matches without the man. `heat`: between me and everybody, until the winter. `night`: what a Rivalry Night brings on top. `bond`: Team Chemistry. `hold`: more of it, if I keep a man who wants to leave. `fee`: what he brings if I do not. */
export const LAW = { pay: 1200, share: 0.5, calm: 40, after: 60, points: 4, out: 2, heat: 90, night: 600, bond: 25, hold: 20, fee: 1500 };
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
export const STAGES = { press: 40, league: 75, raid: 85, scandal: 95 };
export type Stage = 'low' | 'press' | 'league';
export const stage = (v: number): Stage => (v >= STAGES.league ? 'league' : v >= STAGES.press ? 'press' : 'low');

export const tuned = (s: Pick<Season, 'under'>, name = ''): boolean => !!s.under?.worn.includes(name);
/** The man with his implant past its limit. It must be on him already. */
export function overclocked(p: Member): Member { const attr = { ...p.attr }, { gain, loss } = effect(p); for (const d of [gain, loss]) for (const [k, v] of Object.entries(d) as [keyof Attributes, number][]) attr[k] = Math.max(1, attr[k] + v); return { ...p, attr, proto: true }; }

/** Is this man of club `c` on Stims for the match to come? */
export const numb = (s: Pick<Season, 'under' | 'club'>, c: number, name = ''): boolean => c === ours(s) && !!s.under?.stim && s.under.stim === name;

export type No = 'fresh' | 'money' | 'bare' | 'done' | 'today' | 'over' | 'keeper' | 'nobody' | 'local' | 'banned';
/** Why they will not touch this man, or nothing when they will. */
export function barred(s: Season, number: number): No | undefined {
  const me = ours(s), p = crew(s, me).find((q) => q.number === number); if (!s.under || !p?.implant) return 'bare';
  return endOf(s, p.name) ? 'over' : p.proto ? 'done' : s.under.dealt ? 'today' : s.purse[me] < PROTO.price ? 'money' : undefined;
}
const more = (u: Under, v: number): void => { u.scrutiny = Math.max(0, Math.min(SCRUTINY.most, u.scrutiny + v)); };
/** Something the league has seen, or been told. */
export const seen = (s: Season, v: number): void => { if (s.under) more(s.under, v); };
export function overclock(s: Season, number: number): boolean {
  if (barred(s, number)) return false; const me = ours(s), u = s.under!; s.purse[me] -= PROTO.price; u.worn.push(crew(s, me).find((p) => p.number === number)!.name!); u.dealt = true; more(u, SCRUTINY.deal); return true;
}

/** Why they have nothing to inject into this man, or nothing when they do. */
export function clean(s: Season, number: number): No | undefined {
  const me = ours(s), p = crew(s, me).find((q) => q.number === number), m = s.men[me][number]; if (!s.under || !p) return 'bare';
  return endOf(s, p.name) ? 'over' : banned(s, me, p.name) ? 'banned' : numb(s, me, p.name) ? 'done' : s.under.dealt ? 'today' : !m.miss && m.energy >= STIM.energy ? 'fresh' : s.purse[me] < STIM.price ? 'money' : undefined;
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

/** What three silences in a row take off the gauge. From the third on, they print what they have. */
export const SILENCE = [10, 5, 0];
/** Crowd Hype lost when a lie is found out, or when they print their own version. */
export const PRINTED = 15;
/** Silences in a row before today. Any other answer to the press starts the count again. */
export function silences(s: Season): number { let n = 0; for (const r of s.results) if (r.said) n = r.said.tone === 'Deflect' ? n + 1 : 0; return n; }
export const hush = (n: number): number => SILENCE[Math.min(n, SILENCE.length - 1)];
/** The question of the day, about something I did. Nobody asks anything before the league starts to look. */
export function trap(s: Season): Trap | undefined {
  const u = s.under; if (!u || u.scrutiny < STAGES.press) return undefined; const me = ours(s), row = silences(s), open = crew(s, me).filter((p) => p.proto), of = open[s.day % Math.max(1, open.length)], papers = crew(s, me).find((p) => p.papers);
  const what = u.bounty ? `Somebody was paid to hurt ${u.bounty}. Was it you?` : u.stim ? `${u.stim} could hardly stand yesterday. What did you give ${about(u.stim, 'him')}?` : u.leak !== undefined ? `Somebody sold us what ${CLUBS[u.leak].short} say in the showers. Was it you?` : papers && (s.day % 2 || !of) ? `${papers.name} was not born here. Who signed ${about(papers.name, 'his')} papers?` : of ? `No clinic fits what ${of.name} is wearing. Where did it come from?` : 'The league keeps asking about your club. What are you hiding?';
  return { ask: `${row >= SILENCE.length - 1 ? 'No comment again? Then we print what we have. ' : ''}${what}`, odds: u.scrutiny, row, fall: Math.min(u.scrutiny, hush(row)), print: row >= SILENCE.length - 1 };
}
/** Said once, and for good. */
export function speak(s: Season, t: Tone): void { const q = trap(s); if (t === 'Deflect' && !q) return; s.tone = t; if (q) s.under!.asked = q.odds; }
/** Do they print it? A silence too many, or a lie, drawn from the season's own chance. */
export const burned = (s: Season): boolean => s.under?.asked !== undefined && (s.tone === 'Deflect' ? silences(s) >= SILENCE.length - 1 : roll(s.seed + s.day * 31 + 17)() * 100 < s.under.asked);

const cases = (s: Pick<Season, 'under'>): Case[] => s.under?.cases ?? [];
/** What the league wants from me this morning. */
export const called = (s: Pick<Season, 'under'>): Case | undefined => cases(s).find((c) => !c.said);
/** Everybody's enemy, from that day to the winter. */
export const heel = (s: Pick<Season, 'under'>, day: number): boolean => cases(s).some((c) => c.kind === 'scandal' && c.day <= day);
/** Points the league has taken from me. */
export const docked = (s: Pick<Season, 'under'>): number => LAW.points * cases(s).filter((c) => c.kind === 'raid').length;
export const banned = (s: Pick<Season, 'under' | 'club' | 'day'>, c: number, name = ''): boolean => c === ours(s) && cases(s).some((q) => q.kind === 'raid' && q.name === name && s.day >= q.day && s.day < q.day + LAW.out);
/** He plays until the winter, then he is somebody else's. */
export const sold = (s: Pick<Season, 'under'>, name = ''): boolean => cases(s).some((c) => c.kind === 'scandal' && c.said === 'no' && c.name === name);
export const stripped = (s: Pick<Season, 'under' | 'club'>, c: number, name = ''): boolean => c === ours(s) && !!s.under?.seized?.includes(name);
/** Team Chemistry lost to The Scandal. */
export const shame = (s: Pick<Season, 'under' | 'club'>, c: number): number => (c === ours(s) ? cases(s).reduce((n, q) => n + (q.kind === 'scandal' ? LAW.bond + (q.said === 'yes' ? LAW.hold : 0) : 0), 0) : 0);
export const fine = (s: Pick<Season, 'purse' | 'club'>): number => Math.max(LAW.pay, Math.ceil(s.purse[ours(s)] * LAW.share));

const open = (s: Season, c: Omit<Case, 'day' | 'odds'>): void => { const u = s.under!; u.cases = [...(u.cases ?? []), { ...c, day: s.day, odds: u.scrutiny }]; };
/** The man with something in him that no clinic fits, the name on the poster first. Then the one with false papers. Then whoever is on the poster: somebody has to answer for it. */
function raid(s: Season): void {
  const u = s.under!, l = crew(s, ours(s)).filter((p) => !endOf(s, p.name) && !banned(s, ours(s), p.name)), first = [...l].sort((a, b) => Number(a.role === 'Goalkeeper') - Number(b.role === 'Goalkeeper') || Number(!!b.star) - Number(!!a.star)), p = first.find((q) => q.proto) ?? first.find((q) => q.papers) ?? first[0];
  open(s, { kind: 'raid', name: p.name!, ...(p.proto && { took: p.implant }) }); if (p.proto) { u.worn = u.worn.filter((n) => n !== p.name); u.seized = [...(u.seized ?? []), p.name!]; } u.scrutiny = LAW.after;
  // Four points may cost the place in the final: whoever wanted to play it hurt has nothing to ask any more.
  if (s.tales && !mine(s)) { s.tales = s.tales.filter((t) => t.said); if (!s.tales.length) delete s.tales; }
  if (s.sequels && !mine(s)) { s.sequels = s.sequels.filter((q) => q.said); if (!s.sequels.length) delete s.sequels; }
}
/** The best man who is not leaving anyway: the name on the poster, or the next one. */
function wanted(s: Season): Member { const l = crew(s, ours(s)).filter((p) => !leaving(s, p) && p.role !== 'Goalkeeper'), sum = (p: Member) => Object.values(p.attr).reduce((n, v) => n + v, 0); return l.find((p) => p.star) ?? l.reduce((a, b) => (sum(b) > sum(a) ? b : a)); }
/** The morning after: the league comes, or it does not. The Scandal breaks once a season. */
export function summon(s: Season): void {
  const u = s.under; if (!u || over(s) || u.scrutiny < STAGES.league) return;
  if (u.scrutiny >= STAGES.scandal && !cases(s).some((c) => c.kind === 'scandal')) { open(s, { kind: 'scandal', name: wanted(s).name! }); u.scrutiny = LAW.after; } else if (u.scrutiny >= STAGES.raid) raid(s); else open(s, { kind: 'subpoena' });
}
/** The Subpoena: pay, or deny. The Raid: read. The Scandal: hold him, or let him go. */
export function reply(s: Season, word: 'yes' | 'no'): void {
  const c = called(s), u = s.under!; if (!c) return; const me = ours(s), cost = fine(s); c.said = c.kind === 'raid' ? 'yes' : c.kind === 'subpoena' && s.purse[me] < cost ? 'no' : word;
  if (c.kind === 'scandal' && c.said === 'no') s.purse[me] += LAW.fee; if (c.kind !== 'subpoena') return;
  if (c.said === 'yes') { s.purse[me] -= cost; u.scrutiny = LAW.calm; } else if (roll(s.seed + s.day * 31 + 23)() * 100 < c.odds) raid(s); else u.scrutiny = LAW.calm;
}
/** They believed me, this very morning. */
export const believed = (s: Season): boolean => { const l = cases(s), c = l[l.length - 1]; return !!c && c.kind === 'subpoena' && c.said === 'no' && c.day === s.day; };

/** The evening of a match. They write the first time I lose a man for long, or a Rivalry Night. After that, the league counts what it saw. */
export function watched(s: Season, l: Result[]): void {
  const me = ours(s), r = l.find((q) => q.clubs.includes(me)), at = r?.clubs.indexOf(me) as 0 | 1 | undefined, u = s.under;
  if (!u) { if (r && (r.hurt.some((h) => h.team === at && h.grave) || (r.score[at!] < r.score[1 - at!] && airOf(s, r.clubs, r.day, r.said?.tone).heat > LINE))) s.under = { scrutiny: 0, worn: [], fresh: true }; return; }
  const on = r ? crew(s, me).filter((p) => p.proto && p.number in r.spent[at!]).length : 0; more(u, on ? on * SCRUTINY.match : u.dealt || !r ? 0 : -SCRUTINY.quiet); if (r?.said?.tone === 'Deflect') more(u, -hush(silences(s))); delete u.asked; delete u.dealt; delete u.stim; delete u.bounty; delete u.leak;
}
/** Before anybody leaves or stays: what was taken is not in the new season either. */
export function strip(s: Season, n: Season): void { if (s.under?.seized) n.under = { scrutiny: 0, worn: [], seized: s.under.seized }; }
/** The league forgets half of it over the winter, unless it was about to come. `n`: the new season, whose men are known. */
export function thaw(s: Season, n: Season): void { if (s.under) { n.under = { scrutiny: s.under.scrutiny >= STAGES.league ? s.under.scrutiny : Math.floor(s.under.scrutiny * SCRUTINY.winter), worn: s.under.worn, ...(s.under.seized && { seized: s.under.seized }), ...(s.under.fresh && { fresh: true as const }) }; n.under.worn = crew(n, ours(n)).filter((p) => p.proto).map((p) => p.name!); const here = new Set(crew(n, ours(n)).map((p) => p.name)), kept = n.under.seized?.filter((v) => here.has(v)); if (kept?.length) n.under.seized = kept; else delete n.under.seized; } }
/** A file from the shelf: a gauge that can be, and men who exist, once each. */
export function shady(s: Season): boolean {
  const u = s.under; if (s.tone === 'Deflect' && u?.asked === undefined) return false; if (u === undefined) return true; const real = (v: unknown) => typeof v === 'string' && (Object.hasOwn(AGES, v) || isBoy(v)); return !!u && Number.isInteger(u.scrutiny) && u.scrutiny >= 0 && u.scrutiny <= SCRUTINY.most && Array.isArray(u.worn) && new Set(u.worn).size === u.worn.length && u.worn.every(real) && [u.fresh, u.dealt].every((v) => v === undefined || v === true) && [u.stim, u.bounty].every((v) => v === undefined || (u.dealt === true && real(v))) && (u.leak === undefined || (u.dealt === true && ALL.includes(u.leak) && u.leak !== ours(s))) && (u.papers === undefined || real(u.papers)) && (u.seized === undefined || (Array.isArray(u.seized) && !!u.seized.length && new Set(u.seized).size === u.seized.length && u.seized.every(real)))
    && (u.cases === undefined || (Array.isArray(u.cases) && u.cases.filter((c) => c?.kind === 'scandal').length < 2 && u.cases.every((c, i, l) => !!c && ['subpoena', 'raid', 'scandal'].includes(c.kind) && Number.isInteger(c.day) && c.day > 0 && c.day <= Math.min(s.day, DAYS) && (!i || c.day >= l[i - 1].day) && Number.isInteger(c.odds) && c.odds >= STAGES.league && c.odds <= SCRUTINY.most && (c.kind === 'subpoena' ? c.name === undefined : real(c.name)) && (c.took === undefined || (c.kind === 'raid' && typeof c.took === 'string')) && (c.said === 'yes' || c.said === 'no' || (c.said === undefined && i === l.length - 1 && c.day === s.day)))))
    && (u.asked === undefined || (Number.isInteger(u.asked) && u.asked >= STAGES.press && u.asked <= SCRUTINY.most && !!s.tone));
}
