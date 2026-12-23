import type { Club, Result, Season, Sheet } from './season';
import { CLUBS, FREE, fitted, type Member } from './squads';
import { COIN_WORTH } from './loot';
import { LINE, START, roll, type Gauges } from './story';

/** Money between two matches: what the crowd pays, and what a club does with it. Rules only: no screen, no sound, no clock. */
export const PRICE = { heal: 300, fit: 600, sign: 900 } as const;
export type Deal = keyof typeof PRICE;
/** `day`: the match it was bought before. `out`: the man who left to make room. */
export interface Buy { day: number; club: Club; deal: Deal; number: number; out?: number }
export const OPENING = 600;
export const GATE = { door: 300, /** For each point of Crowd Hype above the opening one, or below. */ seat: 3, /** A Rivalry Night fills the place whoever plays. */ rivalry: 150, goal: 40, hurt: 50, late: 100, win: 200, promise: 100, /** Seconds left when the side that ends in front takes the lead. */ last: 30 };

export type Line = [what: 'door' | 'goal' | 'hurt' | 'late' | 'win' | 'promise' | 'rivalry' | 'coins', count: number, paid: number];
/** The crowd pays both clubs for the whole show, whoever made it. The winner has a little more, and each keeps the coins its men picked up. `air`: what was in the air at kick-off, an ordinary evening unless told. */
export function bill(r: Sheet & Pick<Result, 'said'>, at: 0 | 1, air: Gauges = START): Line[] {
  const goals = r.goals[0] + r.goals[1], t = r.turn, l: Line[] = [['door', 1, GATE.door + GATE.seat * (air.hype - START.hype)], ['goal', goals, goals * GATE.goal], ['hurt', r.hurt.length, r.hurt.length * GATE.hurt]];
  if (air.heat > LINE) l.push(['rivalry', 1, GATE.rivalry]);
  if (t && t.half > 1 && t.left <= GATE.last) l.push(['late', 1, GATE.late]);
  if (r.score[at] > r.score[1 - at]) l.push(['win', 1, GATE.win]);
  // Only my club talks to the press, and it is always written first on its own sheet.
  if (!at && r.said?.kept) l.push(['promise', 1, GATE.promise]);
  const found = r.coins?.[at] ?? 0; l.push(['coins', found, found * COIN_WORTH]);
  return l.filter((q) => q[2]);
}
export const paid = (l: Line[]): number => l.reduce((n, q) => n + q[2], 0);

/** Everybody who may be named in the results of a club, whether he is still there or not. */
export const known = (c: Club): Member[] => [...CLUBS[c].members, ...CLUBS[c].bench!, ...FREE];
/** The twelve of a club today: nine who start, then three on the bench. A man signed takes the place of the one who left. */
export function crew(s: Season, c: Club): Member[] {
  const all: Member[] = [...CLUBS[c].members, ...CLUBS[c].bench!];
  for (const b of s.buys) if (b.club === c && b.deal === 'sign') { const i = all.findIndex((p) => p.number === b.out), on = FREE.find((p) => p.number === b.number); if (i >= 0 && on) all[i] = { ...on, home: all[i].home }; }
  const worn = s.buys.filter((b) => b.club === c && b.deal === 'fit').map((b) => b.number); return all.map((p) => (worn.includes(p.number) ? fitted(p) : p));
}

/** Who is without a club before the match of the day. The same two always meet the same club: they are painted in its colours. */
export function offer(s: Season): Member | undefined {
  const pair = s.day % 3, turned = roll(s.seed + 401 + pair)() < 0.5, i = s.day < 6 ? (turned ? (s.day + 3) % 6 : s.day) : 6;
  return s.day > 6 || s.buys.some((b) => b.deal === 'sign' && b.number === FREE[i].number) ? undefined : FREE[i];
}
export type Refusal = 'money' | 'done' | 'needless' | 'keeper' | 'gone';
/** Why this cannot be bought, or nothing when it can. */
export function refusal(s: Season, c: Club, deal: Deal, number: number, out?: number): Refusal | undefined {
  const all = crew(s, c), p = all.find((q) => q.number === number), shape = s.men[c][number];
  if (deal === 'sign') { if (offer(s)?.number !== number) return 'gone'; const i = all.findIndex((q) => q.number === out); if (out !== undefined && i <= 0) return i ? 'gone' : 'keeper'; }
  else if (!p) return 'gone'; else if (deal === 'heal') { if (!shape.miss) return 'needless'; if (shape.healed) return 'done'; } else if (p.implant) return 'done';
  return s.purse[c] < PRICE[deal] ? 'money' : undefined;
}
/** Paid at once and for good. Nothing happens when it is refused. */
export function buy(s: Season, c: Club, deal: Deal, number: number, out?: number): boolean {
  if (refusal(s, c, deal, number, out) || (deal === 'sign' && out === undefined)) return false;
  const men = s.men[c]; s.purse[c] -= PRICE[deal]; s.buys.push({ day: s.day, club: c, deal, number, ...(deal === 'sign' && { out }) });
  if (deal === 'heal') { const q = men[number]; q.miss--; if (q.miss) q.healed = true; else { q.grave = false; delete q.healed; } }
  if (deal === 'sign') { delete men[out!]; men[number] = { energy: 100, miss: 0, grave: false }; if (!c && s.nine) s.nine = s.nine.map((n) => (n === out ? number : n)); }
  return true;
}

/** Whom a club gives up for a new man: never its keeper nor the name on the poster. The one hurt for longest, then the most tired. */
export function spare(s: Season, c: Club): number {
  const men = s.men[c]; return crew(s, c).slice(1).filter((p) => !p.star).sort((p, q) => men[q.number].miss - men[p.number].miss || men[p.number].energy - men[q.number].energy)[0].number;
}
/** Implants a club buys before it starts saving for a man. */
export const GEARED = 3;
/** What a club does with its money when nobody chooses for it: its starters on their feet when nobody of the same trade can stand in, its star fitted, then one man of each other trade. */
export function spend(s: Season, c: Club): void {
  const nine = () => crew(s, c).slice(0, 9), spares = crew(s, c).slice(9).filter((q) => !s.men[c][q.number].miss), hurt = nine().filter((p) => s.men[c][p.number].miss && (p.star || !spares.some((q) => q.role === p.role))).sort((p, q) => s.men[c][p.number].miss - s.men[c][q.number].miss);
  for (const p of hurt) buy(s, c, 'heal', p.number);
  for (const p of nine().sort((a, b) => Number(!!b.star) - Number(!!a.star) || ORDER.indexOf(a.role) - ORDER.indexOf(b.role) || a.number - b.number)) { const on = nine().filter((q) => q.implant); if (on.length < GEARED && !s.men[c][p.number].miss && !on.some((q) => q.role === p.role)) buy(s, c, 'fit', p.number); }
}
/** What wins matches first, as measured over thousands of them. */
const ORDER = ['Striker', 'Enforcer', 'Goalkeeper', 'Disruptor', 'Tank', 'Playmaker'];
/** I leave the free man alone: the club I am about to meet takes him, if it can pay. In a final nobody had time to paint him another armour. */
export function pass(s: Season, foe: Club): Buy | undefined {
  const p = offer(s); return s.day < 6 && p && buy(s, foe, 'sign', p.number, spare(s, foe)) ? s.buys[s.buys.length - 1] : undefined;
}

/** A season written before there was any money goes on without a credit in any of the four clubs. */
export const opened = (s: Season): Season => (s.purse === undefined && s.buys === undefined ? { ...s, purse: [0, 0, 0, 0], buys: [] } : s);
/** Every purchase on file holds: the right man, once, by somebody who was there. */
export function honest(s: Season): boolean {
  if (!Array.isArray(s.purse) || s.purse.length !== 4 || !s.purse.every((v) => Number.isInteger(v) && v >= 0) || !Array.isArray(s.buys)) return false;
  const twelve = CLUBS.map((q) => [...q.members, ...q.bench!].map((p) => p.number)), fit = new Set<string>(), signed = new Set<number>(); let day = 0;
  return s.buys.every((b) => {
    if (!b || !Number.isInteger(b.day) || b.day < day || b.day > s.day || ![0, 1, 2, 3].includes(b.club) || !Object.hasOwn(PRICE, b.deal)) return false; day = b.day; const l = twelve[b.club], k = `${b.club}/${b.number}`;
    if (b.deal !== 'sign') { if (!l.includes(b.number) || b.out !== undefined || (b.deal === 'fit' && fit.has(k))) return false; if (b.deal === 'fit') fit.add(k); return true; }
    const i = l.indexOf(b.out!); if (i < 1 || signed.has(b.number) || !FREE.some((p) => p.number === b.number)) return false; signed.add(b.number); l[i] = b.number; return true;
  });
}
