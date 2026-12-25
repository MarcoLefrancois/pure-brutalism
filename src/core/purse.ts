import { ALL, DAYS, QUOTA, ours, type Club, type Result, type Season, type Sheet } from './season';
import { PLAYABLE } from './invited';
import { FREE, WANTED, doubled, fitted, local, type Member } from './squads';
import { COIN_WORTH } from './loot';
import { aged, retired } from './years';
import { boyOf, boys } from './relief';
import { direct, gearOf, handed, inherited, type Gear } from './gear';
import { SEASONED, standing } from './growth';
import { endOf } from './scars';
import { rushed } from './tales';
import { LAW, overclocked, stripped, tuned } from './underworld';
import { LINE, START, roll, type Gauges } from './story';

/** Money between two matches: what the crowd pays, and what a club does with it. Rules only: no screen, no sound, no clock. */
export const PRICE = { heal: 300, fit: 600, second: 1200, sign: 900, transfer: 1500 } as const;
/** What the man who makes room for a transfer is worth to somebody else. */
export const RESALE = 400;
export type Deal = keyof typeof PRICE;
/** `day`: the match it was bought before, or -1 in a season already over. `out`: the man who left to make room. */
export interface Buy { day: number; club: Club; deal: Deal; number: number; out?: number }
export const OPENING = 600, BEFORE = -1;
export const GATE = { door: 300, /** For each point of Crowd Hype above the opening one, or below. */ seat: 3, /** A Rivalry Night fills the place whoever plays. */ rivalry: 150, goal: 40, hurt: 50, late: 100, win: 200, promise: 100, /** Seconds left when the side that ends in front takes the lead. */ last: 30 };

/** What twelve men cost for each match they play or watch. `rate`: an ordinary man, in the first season, the second, and all those after. `least` and `usual`: the average of his eight numbers that is worth nothing, and the one that is worth the rate. `low`: nobody plays for less.
 * Without it a club had 24,000 credits after four seasons and nothing left to buy. */
export const WAGE = { rate: [15, 30, 48], least: 48, usual: 68, low: 5 } as const;
/** A better man costs more, implant and scars included. `later`: seasons from now. */
export function wage(s: Pick<Season, 'year'>, p: Member, later = 0): number {
  const l = Object.values(p.attr), worth = Math.max(0.25, (l.reduce((n, v) => n + v, 0) / l.length - WAGE.least) / (WAGE.usual - WAGE.least)); return Math.max(WAGE.low, Math.round(WAGE.rate[Math.min((s.year ?? 0) + later, WAGE.rate.length - 1)] * worth));
}
export const payroll = (s: Season, c: Club, later = 0): number => crew(s, c).reduce((n, p) => n + wage(s, p, later), 0);

export type Line = [what: 'door' | 'goal' | 'hurt' | 'late' | 'win' | 'promise' | 'rivalry' | 'heel' | 'coins' | 'wages', count: number, paid: number];
/** The crowd pays both clubs for the whole show, whoever made it. The men are paid out of that, the same evening. The winner has a little more, and each keeps the coins its men picked up. `air`: what was in the air at kick-off, an ordinary evening unless told. */
export function bill(r: Sheet & Pick<Result, 'said' | 'wages'>, at: 0 | 1, air: Gauges = START, heel = false): Line[] {
  const goals = r.goals[0] + r.goals[1], t = r.turn, l: Line[] = [['door', 1, GATE.door + GATE.seat * (air.hype - START.hype)], ['goal', goals, goals * GATE.goal], ['hurt', r.hurt.length, r.hurt.length * GATE.hurt]];
  if (air.heat > LINE) l.push(['rivalry', 1, GATE.rivalry]); if (air.heat > LINE && heel) l.push(['heel', 1, LAW.night]);
  if (t && t.half > 1 && t.left <= GATE.last) l.push(['late', 1, GATE.late]);
  if (r.score[at] > r.score[1 - at]) l.push(['win', 1, GATE.win]);
  // Only my club talks to the press, and it is always written first on its own sheet.
  if (!at && r.said?.kept) l.push(['promise', 1, GATE.promise]);
  const found = r.coins?.[at] ?? 0; l.push(['coins', found, found * COIN_WORTH]);
  if (r.wages) l.push(['wages', 12, -r.wages[at]]);
  return l.filter((q) => q[2]);
}
export const paid = (l: Line[]): number => l.reduce((n, q) => n + q[2], 0);

/** Everybody who may be named in the results of a club, whether he is still there or not. `me`: the club that buys; without it, any club may have. */
export const known = (c: Club, me?: Club): Member[] => [...PLAYABLE[c].members, ...PLAYABLE[c].bench!, ...FREE, ...WANTED.flatMap((w, i) => (i + 1 === c ? (c === me ? [] : [w.boy]) : me === undefined || c === me ? [w.man] : [])), ...boys(c)];
/** The twelve places of a club before anything is bought: its own men, then the boys who came up when they left. A man everybody wants who grew old over there leaves his place to the boy who was waiting for it. */
function roster(s: Season, c: Club): Member[] {
  const all: Member[] = [...PLAYABLE[c].members, ...PLAYABLE[c].bench!], w = WANTED[c - 1]; if (w) all[w.was - 1] = c !== ours(s) && retired(s, w.man) ? { ...w.boy, home: all[w.was - 1].home, star: false } : { ...w.man, number: w.was };
  for (const r of s.relief ?? []) if (r.club === c) all[r.slot] = { ...boyOf(c, r.number)!, home: all[r.slot].home }; return all;
}
/** The twelve of a club today: nine who start, then three on the bench. A man signed takes the place of the one who left. */
export function crew(s: Season, c: Club): Member[] {
  const all = roster(s, c);
  for (const b of s.buys) if (b.club === c && b.deal === 'sign') { const i = all.findIndex((p) => p.number === b.out), on = FREE.find((p) => p.number === b.number); if (i >= 0 && on) all[i] = { ...on, home: all[i].home }; }
    else if (b.deal === 'transfer') { const q = WANTED[b.number - 21], [out, on] = c === ours(s) ? [b.out, q.man] : [c === b.number - 20 ? q.was : -1, q.boy], i = all.findIndex((p) => p.number === out); if (i >= 0) all[i] = { ...on, home: all[i].home, star: false }; }
  // The years count first, then the implant: a transfer comes with his. The second one goes on last, out of reach of whatever is done to the first.
  const worn = s.buys.filter((b) => b.club === c && (b.deal === 'fit' || b.deal === 'transfer')).map((b) => b.number), both = s.buys.filter((b) => b.club === c && b.deal === 'second').map((b) => b.number); const l = all.map((p) => { const q = aged(s, p); if (stripped(s, c, p.name)) return q; const g = gearOf(s, c, p.number), w = g ? inherited(fitted(q), g) : worn.includes(p.number) ? fitted(q) : q; return w.implant && c === ours(s) && tuned(s, p.name) ? overclocked(w) : w; }).map((p) => { const g = gearOf(s, c, p.number, true); return g && !g.open ? inherited(doubled(p), g) : both.includes(p.number) ? doubled(p) : p; }).map((p) => (c === ours(s) && s.under?.papers && s.under.papers === p.name ? { ...p, from: PLAYABLE[c].land, papers: true as const } : p));
  // The name on the poster has left: the best of the nine takes it over.
  if (!l.some((p) => p.star)) { const sum = (p: Member) => Object.values(p.attr).reduce((n, v) => n + v, 0), best = l.slice(0, 9).reduce((a, b) => (sum(b) > sum(a) ? b : a)); l[l.indexOf(best)] = { ...best, star: true }; }
  return l;
}

/** What is left of all the buying when a season ends, as if bought in one morning. My men stay, and so does every implant still worn. The free agents the others signed leave them, and a man I bought and let go is back where he came from. */
export function stay(s: Season): Buy[] {
  const me = ours(s), old = roster(s, me), l: Buy[] = [];
  crew(s, me).forEach((p, i) => { const out = old[i].number; if (p.number === out) return; l.push({ day: BEFORE, club: me, deal: FREE.every((q) => q.number !== p.number) ? 'transfer' : 'sign', number: p.number, out }); });
  const after = { ...s, buys: l };
  for (const c of ALL) { const now = crew(after, c); for (const p of crew(s, c)) if (p.implant && s.buys.some((b) => b.deal === 'fit' && b.club === c && b.number === p.number) && now.some((q) => q.number === p.number && !q.implant)) l.push({ day: BEFORE, club: c, deal: 'fit', number: p.number }); for (const p of crew(s, c)) if (p.second && !p.heirloom && now.some((q) => q.number === p.number)) l.push({ day: BEFORE, club: c, deal: 'second', number: p.number }); }
  return l;
}

/** Who is without a club before the match of the day. The same two always meet the same club, painted in its colours; on the days of the two last clubs there is nobody. */
export function offer(s: Season): Member | undefined {
  const pair = s.day % 5; if (s.day > DAYS || (s.day < DAYS && pair > 2)) return undefined;
  const turned = roll(s.seed + 401 + pair)() < 0.5, i = s.day < DAYS ? pair + (s.day >= 5 !== turned ? 3 : 0) : 6;
  return s.buys.some((b) => b.deal === 'sign' && b.number === FREE[i].number) || retired(s, FREE[i]) || endOf(s, FREE[i].name) ? undefined : aged(s, FREE[i]);
}
/** Halfway, for two days, the clubs sell. The Boilermen have nobody everybody wants: whoever runs another club has four men to choose from, and keeps his own. */
export const WINDOW = [3, 4];
export const isOpen = (s: Season): boolean => WINDOW.includes(s.day);
/** The men for sale today, club by club. Each comes with the implant of his trade: without it, 1,500 credits bought nothing that could be measured. */
export const market = (s: Season): { club: Club; man: Member; was: number }[] => (isOpen(s) ? WANTED.map((w, i) => ({ club: (i + 1) as Club, man: aged(s, w.man), was: w.was })).filter((q) => q.club !== ours(s) && !retired(s, q.man) && !endOf(s, q.man.name) && !s.buys.some((b) => b.deal === 'transfer' && b.number === q.man.number)) : []);
export type Refusal = 'money' | 'done' | 'needless' | 'keeper' | 'gone' | 'hero' | 'quota' | 'over' | 'late' | 'watched' | 'first' | 'season' | 'green';
/** A clinic has had him this season already, or he arrived with an implant on, or was handed one. */
export const rested = (s: Season, c: Club, number: number): boolean => !handed(s, c, number) && !s.buys.some((b) => b.club === c && b.number === number && b.day > BEFORE && (b.deal === 'fit' || b.deal === 'transfer'));
/** Why this cannot be bought, or nothing when it can. */
export function refusal(s: Season, c: Club, deal: Deal, number: number, out?: number): Refusal | undefined {
  const all = crew(s, c), p = all.find((q) => q.number === number), shape = s.men[c][number];
  if (deal === 'sign' || deal === 'transfer') {
    const on = deal === 'sign' ? offer(s) : c !== ours(s) ? undefined : market(s).find((q) => q.man.number === number)?.man; if (on?.number !== number) return 'gone';
    const i = all.findIndex((q) => q.number === out); if (out !== undefined && i <= 0) return i ? 'gone' : 'keeper'; if (i > 0 && deal === 'transfer' && all[i].star && !endOf(s, all[i].name)) return 'hero';
    if (i > 0 && all.filter((q) => local(q === all[i] ? on : q, PLAYABLE[c])).length < QUOTA.twelve) return 'quota';
  }
  else if (!p) return 'gone'; else if (endOf(s, p.name)) return 'over'; else if (deal === 'heal') { if (!shape.miss) return 'needless'; if (shape.healed) return 'done'; if (rushed(s, c, p.name)) return 'late'; } else if (deal === 'second' && (p.second || p.implant)) { if (p.second) return 'done'; if (!rested(s, c, number)) return 'season'; if (standing(s, p).total < SEASONED) return 'green'; } else if (stripped(s, c, p.name)) return 'watched'; else if (deal === 'second') return 'first'; else if (p.implant) return 'done'; else if (!rested(s, c, number)) return 'season';
  return s.purse[c] < PRICE[deal] ? 'money' : undefined;
}
/** Paid at once and for good. Nothing happens when it is refused. */
export function buy(s: Season, c: Club, deal: Deal, number: number, out?: number): boolean {
  const moves = deal === 'sign' || deal === 'transfer'; if (refusal(s, c, deal, number, out) || (moves && out === undefined)) return false;
  const men = s.men[c]; s.purse[c] -= PRICE[deal]; s.buys.push({ day: s.day, club: c, deal, number, ...(moves && { out }) });
  if (deal === 'heal') { const q = men[number]; q.miss--; if (q.miss) q.healed = true; else { q.grave = false; delete q.healed; } }
  if (deal === 'transfer') { const from = number - 20, { was } = WANTED[from - 1], theirs = s.men[from]; s.purse[c] += RESALE; s.purse[from] += PRICE.transfer; delete men[out!]; men[number] = theirs[was]; delete theirs[was]; theirs[number] = { energy: 100, miss: 0, grave: false }; }
  if (deal === 'sign') { delete men[out!]; men[number] = { energy: 100, miss: 0, grave: false }; }
  if (moves && c === ours(s) && s.nine) s.nine = s.nine.map((n) => (n === out ? number : n));
  return true;
}

/** Whom a club gives up for a new man: never its keeper, the name on the poster nor the man everybody wants. The one hurt for longest, then the most tired. */
export function spare(s: Season, c: Club): number {
  const men = s.men[c]; return crew(s, c).slice(1).filter((p) => !p.star && p.number !== WANTED[c - 1]?.was).sort((p, q) => men[q.number].miss - men[p.number].miss || men[p.number].energy - men[q.number].energy)[0].number;
}
/** Implants a club buys before it starts saving for a man: this many at first, one more every three days. Money that sleeps makes a season flat. */
export const GEARED = 3;
/** What a club does with its money when nobody chooses for it: its starters on their feet when nobody of the same trade can stand in, its star fitted, then one man of each other trade, then whoever is left. When all nine wear one, a second one in the same order, at the same pace. */
export function spend(s: Season, c: Club): void {
  const nine = () => crew(s, c).slice(0, 9), spares = crew(s, c).slice(9).filter((q) => !s.men[c][q.number].miss), hurt = nine().filter((p) => s.men[c][p.number].miss && (p.star || !spares.some((q) => q.role === p.role))).sort((p, q) => s.men[c][p.number].miss - s.men[c][q.number].miss);
  for (const p of hurt) buy(s, c, 'heal', p.number);
  const pace = GEARED * (1 + (s.year ?? 0)) + Math.floor(s.day / 3), line = nine().sort((a, b) => Number(!!b.star) - Number(!!a.star) || ORDER.indexOf(a.role) - ORDER.indexOf(b.role) || a.number - b.number).filter((p) => !s.men[c][p.number].miss);
  for (const p of line) { const on = nine().filter((q) => q.implant); if (on.length < pace && (on.length >= GEARED || !on.some((q) => q.role === p.role))) buy(s, c, 'fit', p.number); }
  if (pace > 9 && s.purse[c] >= PRICE.second) for (const p of line) { const now = nine(); if (now.every((q) => q.implant) && now.length + now.filter((q) => q.second).length < pace) buy(s, c, 'second', p.number); }
}
/** What wins matches first, as measured over thousands of them. */
const ORDER = ['Striker', 'Enforcer', 'Goalkeeper', 'Disruptor', 'Tank', 'Playmaker'];
/** I leave the free man alone: the club I am about to meet takes him, if it can pay. In a final nobody had time to paint him another armour. */
export function pass(s: Season, foe: Club): Buy | undefined {
  const p = offer(s); return s.day < DAYS && p && buy(s, foe, 'sign', p.number, spare(s, foe)) ? s.buys[s.buys.length - 1] : undefined;
}

/** A season written before there was any money goes on without a credit in any club. */
export const opened = (s: Season): Season => (s.purse === undefined && s.buys === undefined ? { ...s, purse: ALL.map(() => 0), buys: [] } : s);
/** Every purchase on file holds: the right man, once, by somebody who was there. */
export function honest(s: Season): boolean {
  if (!Array.isArray(s.purse) || s.purse.length !== ALL.length || !s.purse.every((v) => Number.isInteger(v) && v >= 0) || !Array.isArray(s.buys)) return false;
  const twelve = ALL.map((c) => roster(s, c).map((p) => p.number)), fit = new Map<string, number>(), twice = new Set<string>(), signed = new Set<number>(); let day = s.year ? BEFORE : 0;
  // A second one goes over a first that was there when the season began: bought, handed down, or taken away since. The boy who was handed it with the place wears it alone, for a season at least.
  const over = (c: Club, number: number, g?: Gear): boolean => { const k = `${c}/${number}`; if (twice.has(k)) return false; twice.add(k); if (g && direct(s, g)) return !handed(s, c, number) || !fit.has(k); return fit.has(k) ? fit.get(k) === BEFORE : !!gearOf(s, c, number) || known(c, ours(s)).some((p) => p.number === number && stripped(s, c, p.name)); };
  return s.buys.every((b) => {
    if (!b || !Number.isInteger(b.day) || b.day < day || b.day > s.day || !ALL.includes(b.club) || !Object.hasOwn(PRICE, b.deal)) return false; day = b.day; const l = twelve[b.club], k = `${b.club}/${b.number}`;
    if (b.deal === 'transfer') { const w = WANTED[b.number - 21], i = l.indexOf(b.out!), j = w ? twelve[b.number - 20].indexOf(w.was) : -1; if (b.club !== ours(s) || b.number - 20 === b.club || ![BEFORE, ...WINDOW].includes(b.day) || i < 1 || j < 0) return false; l[i] = b.number; twelve[b.number - 20][j] = b.number; fit.set(k, b.day); return true; }
    if (b.deal !== 'sign') { if (!l.includes(b.number) || b.out !== undefined || (b.deal === 'fit' && fit.has(k))) return false; if (b.deal === 'fit') fit.set(k, b.day); return b.deal !== 'second' || over(b.club, b.number); }
    const i = l.indexOf(b.out!); if (i < 1 || signed.has(b.number) || !FREE.some((p) => p.number === b.number)) return false; signed.add(b.number); l[i] = b.number; return true;
  }) && (s.gear ?? []).every((g) => !g.second || g.open || over(g.club, g.number, g));
}
