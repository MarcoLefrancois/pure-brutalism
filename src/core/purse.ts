import { ALL, DAYS, QUOTA, ours, type Club, type Result, type Season, type Sheet } from './season';
import { PLAYABLE } from './invited';
import { FREE, WANTED, doubled, fitted, local, type Member } from './squads';
import { COIN_WORTH } from './loot';
import { LAST, ageOf, aged, mark, retired } from './years';
import { LUCK, SON, boyOf, boys, leaving, luckOf, type Relief } from './relief';
import { direct, gearOf, handed, inherited, type Gear } from './gear';
import { TOP, overall } from './overall';
import { SEASONED, standing } from './growth';
import { endOf } from './scars';
import { asking, rushed } from './tales';
import { heldBy } from './sagas';
import { queried } from './sequels';
import { LAW, banned, overclocked, stripped, tuned } from './underworld';
import { LINE, START, roll, type Gauges } from './story';

/** Money between two matches: what the crowd pays, and what a club does with it. Rules only: no screen, no sound, no clock. */
export const PRICE = { heal: 300, fit: 600, second: 1200, sign: 900, transfer: 1500 } as const;
export type Deal = keyof typeof PRICE;
/** `day`: the match it was bought before, or -1 in a season already over. `out`: the man who left to make room. */
export interface Buy { day: number; club: Club; deal: Deal; number: number; out?: number; /** The season I signed him in, once it is over. Missing from the files written before it was kept. */ year?: number }
/** A man of mine, sold. `out`: who left, by his number here. `number`: the boy who took the place, with `top` in him, from 0 to 3. `to`: who bought him, and `gone`: the man of theirs who made room. `kit`: what he wore, and still wears over there. */
export interface Sale { day: number; club: Club; deal: 'sale'; number: number; out: number; to: Club; gone: number; paid: number; top: number; kit?: ('fit' | 'second')[] }
/** Everything on the ledger, in the order it was done. */
export type Entry = Buy | Sale;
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
/** His number over there. Two men never share one: the first twelve take 38 to 49, which nobody wears anywhere, and whoever came later goes past the last of the boys. */
export const shirt = (number: number): number => (number <= 12 ? 37 : 150) + number;
export const sales = (s: Pick<Season, 'buys'>): Sale[] => s.buys.filter((b): b is Sale => b.deal === 'sale');
/** The men I sold to this club, under the number they wear there. */
export const hired = (s: Pick<Season, 'buys' | 'club'>, c: Club): Member[] => sales(s).filter((b) => b.to === c).map((b) => ({ ...known(b.club, b.club).find((p) => p.number === b.out)!, number: shirt(b.out), star: false }));
/** Everybody who may be named in the results of this season. A man I sold comes first: he may have a namesake among those the club could have bought, himself. */
export const everybody = (s: Pick<Season, 'buys' | 'club'>, c: Club, me?: Club): Member[] => [...hired(s, c), ...known(c, me)];
/** The twelve places of a club before anything is bought: its own men, then the boys who came up when they left. A man everybody wants who grew old over there leaves his place to the boy who was waiting for it. */
function roster(s: Season, c: Club): Member[] {
  const all: Member[] = [...PLAYABLE[c].members, ...PLAYABLE[c].bench!], w = WANTED[c - 1]; if (w) all[w.was - 1] = c !== ours(s) && retired(s, w.man) ? { ...w.boy, home: all[w.was - 1].home, star: false } : { ...w.man, number: w.was };
  for (const r of s.relief ?? []) if (r.club === c) all[r.slot] = { ...boyOf(c, r.number)!, home: all[r.slot].home }; return all;
}
/** The shirt of each of the twelve places. A boy whose number goes past 99 wears the one of the man he follows, so that no two are the same. `until`: before that line of the ledger. */
function shirts(s: Pick<Season, 'relief'>, c: Club, until?: Relief): number[] {
  const l = Array.from({ length: 12 }, (_, i) => i + 1); for (const r of s.relief ?? []) { if (r === until) break; if (r.club === c && r.number <= 99) l[r.slot] = r.number; } return l;
}
/** The same man with the shirt he wears in this club, or wore there. */
export function numbered(s: Season, c: Club, p: Member): Member {
  if (p.number <= 99) return p; const r = s.relief?.find((q) => q.club === c && (q.number === p.number || q.other === p.number)), back = r ? shirts(s, c, r)[r.slot] : crew(s, c).find((q) => q.number === p.number)?.back; return back ? { ...p, back } : p;
}
/** The twelve of a club today: nine who start, then three on the bench. A man signed takes the place of the one who left. */
export function crew(s: Season, c: Club): Member[] {
  const all = roster(s, c), place = shirts(s, c);
  for (const b of s.buys) if (b.club === c && b.deal === 'sign') { const i = all.findIndex((p) => p.number === b.out), on = FREE.find((p) => p.number === b.number); if (i >= 0 && on) all[i] = { ...on, home: all[i].home }; }
    else if (b.deal === 'sale') {
      const i = all.findIndex((p) => p.number === (c === b.club ? b.out : c === b.to ? b.gone : -1)); if (i >= 0) all[i] = { ...(c === b.club ? boyOf(c, b.number)! : hired(s, c).find((p) => p.number === shirt(b.out))!), home: all[i].home };
      // Sold on, a man everybody wanted never goes back to where he came from: the boy there has the place for good.
      const w = WANTED[b.out - 21], j = w && c === b.out - 20 ? all.findIndex((p) => p.number === w.was) : -1; if (j >= 0) all[j] = { ...w.boy, home: all[j].home, star: false };
    }
    else if (b.deal === 'transfer') { const q = WANTED[b.number - 21], [out, on] = c === ours(s) ? [b.out, q.man] : [c === b.number - 20 ? q.was : -1, q.boy], i = all.findIndex((p) => p.number === out); if (i >= 0) all[i] = { ...on, home: all[i].home, star: false }; }
  // The years count first, then the implant: a transfer comes with his. The second one goes on last, out of reach of whatever is done to the first.
  const worn = s.buys.filter((b) => b.club === c && (b.deal === 'fit' || b.deal === 'transfer')).map((b) => b.number), both = s.buys.filter((b) => b.club === c && b.deal === 'second').map((b) => b.number); for (const b of sales(s)) if (b.to === c) { if (b.kit?.includes('fit')) worn.push(shirt(b.out)); if (b.kit?.includes('second')) both.push(shirt(b.out)); } const l = all.map((p) => { const q = aged(s, p); if (stripped(s, c, p.name)) return q; const g = gearOf(s, c, p.number), w = g ? inherited(fitted(q), g) : worn.includes(p.number) ? fitted(q) : q; return w.implant && c === ours(s) && tuned(s, p.name) ? overclocked(w) : w; }).map((p) => { const g = gearOf(s, c, p.number, true); return g && !g.open ? inherited(doubled(p), g) : both.includes(p.number) ? doubled(p) : p; }).map((p) => (c === ours(s) && s.under?.papers && s.under.papers === p.name ? { ...p, from: PLAYABLE[c].land, papers: true as const } : p)).map((p, i) => (p.number > 99 ? { ...p, back: place[i] } : p));
  // The name on the poster has left: the best of the nine takes it over.
  if (!l.some((p) => p.star)) { const sum = (p: Member) => Object.values(p.attr).reduce((n, v) => n + v, 0), best = l.slice(0, 9).reduce((a, b) => (sum(b) > sum(a) ? b : a)); l[l.indexOf(best)] = { ...best, star: true }; }
  return l;
}

/** The season I signed this man in. Nothing for a man of the house, nor for one whose file does not say. */
export const signedIn = (s: Season, number: number): number | undefined => { const b = s.buys.find((q): q is Buy => q.club === ours(s) && (q.deal === 'sign' || q.deal === 'transfer') && q.number === number); return b && (b.day > BEFORE ? s.year ?? 0 : b.year); };

/** What is left of all the buying when a season ends, as if bought in one morning. My men stay, and so does every implant still worn. The free agents the others signed leave them, and a man I bought and let go is back where he came from. */
export function stay(s: Season): Entry[] {
  // The boys who came up for the men I sold are of the house by now.
  const me = ours(s), base = { ...s, relief: raised(s) }, old = roster(base, me), l: Entry[] = [];
  crew(s, me).forEach((p, i) => { const out = old[i].number; if (p.number === out) return; const year = signedIn(s, p.number); l.push({ day: BEFORE, club: me, deal: FREE.every((q) => q.number !== p.number) ? 'transfer' : 'sign', number: p.number, out, ...(year !== undefined && { year }) }); });
  // Whoever I sold is at home where he went, over the man who was there before him.
  for (const b of sales(s)) { const i = crew(s, b.to).findIndex((p) => p.number === shirt(b.out)); if (i >= 0) l.push({ ...b, day: BEFORE, gone: roster(base, b.to)[i].number }); }
  const after = { ...base, buys: l };
  for (const c of ALL) { const now = crew(after, c); for (const p of crew(s, c)) if (p.implant && s.buys.some((b) => b.deal === 'fit' && b.club === c && b.number === p.number) && now.some((q) => q.number === p.number && !q.implant)) l.push({ day: BEFORE, club: c, deal: 'fit', number: p.number }); for (const p of crew(s, c)) if (p.second && !p.heirloom && now.some((q) => q.number === p.number && !q.second)) l.push({ day: BEFORE, club: c, deal: 'second', number: p.number }); }
  return l;
}

/** The boys of the house, with those who came up this season because I sold a man. */
export function raised(s: Season): Relief[] | undefined {
  const l = structuredClone(s.relief) ?? []; s.buys.forEach((b, i) => { if (b.deal === 'sale' && b.day > BEFORE) l.push({ year: s.year ?? 0, club: b.club, slot: crew({ ...s, buys: s.buys.slice(0, i) }, b.club).findIndex((p) => p.number === b.out), out: known(b.club, b.club).find((p) => p.number === b.out)!.name!, number: b.number, other: b.number, tops: [b.top, b.top], sold: true }); }); return l.length ? l : s.relief;
}
/** He plays for whoever bought him: nobody else can have him. */
const elsewhere = (s: Pick<Season, 'buys'>, number: number): boolean => sales(s).some((b) => b.out === number);

/** Who is without a club before the match of the day. The same two always meet the same club, painted in its colours; on the days of the two last clubs there is nobody. */
export function offer(s: Season): Member | undefined {
  const pair = s.day % 5; if (s.day > DAYS || (s.day < DAYS && pair > 2)) return undefined;
  const turned = roll(s.seed + 401 + pair)() < 0.5, i = s.day < DAYS ? pair + (s.day >= 5 !== turned ? 3 : 0) : 6;
  return s.buys.some((b) => b.deal === 'sign' && b.number === FREE[i].number) || elsewhere(s, FREE[i].number) || retired(s, FREE[i]) || endOf(s, FREE[i].name) ? undefined : aged(s, FREE[i]);
}
/** Halfway, for two days, the clubs sell. The Boilermen have nobody everybody wants: whoever runs another club has four men to choose from, and keeps his own. */
export const WINDOW = [3, 4];
export const isOpen = (s: Season): boolean => WINDOW.includes(s.day);
/** The men for sale today, club by club. Each comes with the implant of his trade: without it, 1,500 credits bought nothing that could be measured. */
export const market = (s: Season): { club: Club; man: Member; was: number }[] => (isOpen(s) ? WANTED.map((w, i) => ({ club: (i + 1) as Club, man: aged(s, w.man), was: w.was })).filter((q) => q.club !== ours(s) && !retired(s, q.man) && !endOf(s, q.man.name) && !elsewhere(s, q.man.number) && !s.buys.some((b) => b.deal === 'transfer' && b.number === q.man.number)) : []);
/** Who may be signed after today, soonest first, then the best: each man without a club on his day, and those the clubs sell on the first day they do. `club`: whose he is. What is still to come can only take a name away. */
export function coming(s: Season): { day: number; man: Member; price: number; club?: Club }[] {
  return Array.from({ length: Math.max(0, DAYS - s.day) }, (_, i) => s.day + 1 + i).flatMap((day) => {
    const t = { ...s, day }, free = offer(t); return [...(free ? [{ day, man: free, price: PRICE.sign as number }] : []), ...(day === WINDOW[0] ? market(t).map((q) => ({ day, man: fitted(q.man), price: PRICE.transfer as number, club: q.club })) : [])];
  }).sort((a, b) => a.day - b.day || overall(b.man) - overall(a.man));
}
export type Refusal = 'money' | 'done' | 'needless' | 'keeper' | 'gone' | 'hero' | 'quota' | 'over' | 'late' | 'watched' | 'first' | 'season' | 'green';
/** A clinic has had him this season already, or he arrived with an implant on, or was handed one. */
export const rested = (s: Season, c: Club, number: number): boolean => !handed(s, c, number) && !s.buys.some((b) => b.club === c && b.number === number && b.day > BEFORE && (b.deal === 'fit' || b.deal === 'transfer')) && !sales(s).some((b) => b.to === c && shirt(b.out) === number && b.day > BEFORE);
/** Why this cannot be bought, or nothing when it can. */
export function refusal(s: Season, c: Club, deal: Deal, number: number, out?: number): Refusal | undefined {
  const all = crew(s, c), p = all.find((q) => q.number === number), shape = s.men[c][number];
  if (deal === 'sign' || deal === 'transfer') {
    const on = deal === 'sign' ? offer(s) : c !== ours(s) ? undefined : market(s).find((q) => q.man.number === number)?.man; if (on?.number !== number) return 'gone';
    const i = all.findIndex((q) => q.number === out); if (out !== undefined && i <= 0) return i ? 'gone' : 'keeper'; if (i > 0 && deal === 'transfer' && all[i].star && !endOf(s, all[i].name)) return 'hero';
    if (i > 0 && all.filter((q) => local(q === all[i] ? on : q, PLAYABLE[c])).length < QUOTA.twelve) return 'quota';
  }
  else if (!p) return 'gone'; else if (endOf(s, p.name)) return 'over'; else if (deal === 'heal') { if (!shape.miss) return 'needless'; if (shape.healed) return 'done'; if (rushed(s, c, p.name)) return 'late'; } else if (deal === 'second' && (p.second || p.implant)) { if (p.second) return 'done'; if (!rested(s, c, number)) return 'season'; if (standing(s, p).total < SEASONED) return 'green'; } else if (stripped(s, c, p.name)) return 'watched'; else if (deal === 'second') return 'first'; else if (p.implant) return 'done'; else if (!rested(s, c, number)) return 'season';
  return s.purse[c] - heldBy(s, c) < PRICE[deal] ? 'money' : undefined;
}
/** Paid at once and for good. Nothing happens when it is refused. */
export function buy(s: Season, c: Club, deal: Deal, number: number, out?: number): boolean {
  const moves = deal === 'sign' || deal === 'transfer'; if (refusal(s, c, deal, number, out) || (moves && out === undefined)) return false;
  const men = s.men[c], back = deal === 'transfer' ? brings(s, c, out!) : 0; s.purse[c] -= PRICE[deal]; s.buys.push({ day: s.day, club: c, deal, number, ...(moves && { out }) });
  if (deal === 'heal') { const q = men[number]; q.miss--; if (q.miss) q.healed = true; else { q.grave = false; delete q.healed; } }
  if (deal === 'transfer') { const from = number - 20, { was } = WANTED[from - 1], theirs = s.men[from]; s.purse[c] += back; s.purse[from] += PRICE.transfer; delete men[out!]; men[number] = theirs[was]; delete theirs[was]; theirs[number] = { energy: 100, miss: 0, grave: false }; }
  if (deal === 'sign') { delete men[out!]; men[number] = { energy: 100, miss: 0, grave: false }; }
  if (moves && c === ours(s) && s.nine) s.nine = s.nine.map((n) => (n === out ? number : n));
  return true;
}

/** What a man of mine brings: so much for an ordinary one, more or less for each point of his Overall, implant included, and never under the least. */
export const WORTH = { usual: 400, at: 72, point: 40, least: 200 } as const;
export const worth = (p: Pick<Member, 'role' | 'attr'>): number => Math.max(WORTH.least, WORTH.usual + WORTH.point * (overall(p) - WORTH.at));
/** Why he is not for sale. The first of these are about him, the last four about the day and the others. */
export type Kept = 'keeper' | 'hero' | 'over' | 'last' | 'new' | 'banned' | 'asked' | 'shut' | 'sold' | 'poor' | 'useless' | 'nobody';
/** The club that takes him, the man of theirs who makes room, and what it pays. */
export interface Bid { club: Club; gone: Member; price: number }
/** He came this season, one way or another. */
const arrived = (s: Season, c: Club, number: number): boolean => s.buys.some((b) => b.club === c && b.number === number && b.day > BEFORE && (b.deal === 'sign' || b.deal === 'transfer' || b.deal === 'sale')) || !!s.relief?.some((r) => r.club === c && r.number === number && r.year === (s.year ?? 0));
/** What the man who leaves in a transfer brings: the same price as in a sale, and nothing when he came this season, or signing a man to sell him on would pay. */
export const brings = (s: Season, c: Club, number: number): number => { const p = crew(s, c).find((q) => q.number === number); return !p || arrived(s, c, number) ? 0 : worth(p); };
/** The next boy of that trade who never came up nor was turned away. */
const heirOf = (s: Season, c: Club, p: Member): Member | undefined => { const used = new Set([...(s.relief ?? []).filter((r) => r.club === c).flatMap((r) => [r.number, r.other]), ...sales(s).filter((b) => b.club === c).map((b) => b.number)]); return boys(c).find((q) => q.role === p.role && q.number < SON && !used.has(q.number)); };
/** Where he would have a place, the club that gains the most first: over a man of the same trade, who is never its star, the man everybody wants, nor one I sold it. */
function rooms(s: Season, p: Member): { club: Club; gone: Member; gain: number }[] {
  const me = ours(s), from = known(me, me).find((q) => q.number === p.number)!; return ALL.filter((c) => c !== me).flatMap((club) => {
    const land = PLAYABLE[club], twelve = crew(s, club), mine = new Set(hired(s, club).map((q) => q.number)), free = twelve.filter((gone, i) => i && gone.role === p.role && !gone.star && gone.number !== WANTED[club - 1]?.was && gone.number !== 20 + club && !mine.has(gone.number) && twelve.filter((q) => local(q === gone ? from : q, land)).length >= QUOTA.twelve);
    return free.map((gone) => ({ club, gone, gain: overall(p) - overall(gone) }));
  }).sort((a, b) => b.gain - a.gain || a.club - b.club);
}
/** What keeps a man here whatever the day and the others. */
function bound(s: Season, number: number): Kept | undefined {
  const me = ours(s), all = crew(s, me), p = all.find((q) => q.number === number), t = asking(s) ?? queried(s); if (!p || p === all[0] || p.role === 'Goalkeeper') return 'keeper';
  if (endOf(s, p.name)) return 'over'; if (p.star) return 'hero'; if (arrived(s, me, number)) return 'new'; if (leaving(s, p) || (ageOf(s, p.name) ?? 0) >= LAST[p.role]) return 'last'; if (banned(s, me, p.name)) return 'banned'; if (t && (t.name === p.name || t.other === p.name)) return 'asked'; return undefined;
}
/** Who would buy this man of mine today, or why nobody does. Of the clubs that can pay, the one that gains the most. */
export function bid(s: Season, number: number): Bid | Kept {
  const no = bound(s, number); if (no) return no; const p = crew(s, ours(s)).find((q) => q.number === number)!;
  if (!isOpen(s)) return 'shut'; if (sales(s).some((b) => b.day > BEFORE)) return 'sold'; if (!heirOf(s, ours(s), p)) return 'nobody';
  const price = worth(p), l = rooms(s, p).filter((q) => q.gain > 0), on = l.find((q) => s.purse[q.club] >= price);
  return on ? { club: on.club, gone: on.gone, price } : l.length ? 'poor' : 'useless';
}
/** The best man of mine another club would come for, and that club. On the first morning: nobody asks yet whether it can pay. */
export function courtship(s: Season): { man: Member; club: Club } | undefined {
  const me = ours(s); for (const man of crew(s, me).sort((a, b) => overall(b) - overall(a) || a.number - b.number)) { if (bound(s, man.number) || !heirOf(s, me, man)) continue; const on = rooms(s, man)[0]; if (on && on.gain > 0) return { man, club: on.club }; } return undefined;
}
/** What the club that came for him pays today, or nothing when it cannot be done. The price of every sale, or all it has put aside when he is worth more since this morning. */
export function courted(s: Season, number: number, club: Club): Bid | undefined {
  const me = ours(s), p = crew(s, me).find((q) => q.number === number); if (!p || p.role === 'Goalkeeper' || endOf(s, p.name) || !isOpen(s) || sales(s).some((b) => b.day > BEFORE) || !heirOf(s, me, p) || s.purse[club] < WORTH.least) return undefined;
  const on = rooms(s, p).find((q) => q.club === club); return on && { club, gone: on.gone, price: Math.min(worth(p), WORTH.least + Math.floor((s.purse[club] - WORTH.least) / WORTH.point) * WORTH.point) };
}
/** Paid at once and for good: he goes with all he has and all he wears, and a boy of the house takes the place. `to`: the club that came for him, when a story brought it. */
export function sell(s: Season, number: number, to?: Club): boolean {
  const q = to === undefined ? bid(s, number) : courted(s, number, to); if (!q || typeof q === 'string') return false; const me = ours(s), p = crew(s, me).find((v) => v.number === number)!, boy = heirOf(s, me, p)!, n = shirt(number), [here, there] = [s.men[me], s.men[q.club]], kit = [...(p.implant ? ['fit' as const] : []), ...(p.second && !p.heirloom ? ['second' as const] : [])];
  s.buys.push({ day: s.day, club: me, deal: 'sale', number: boy.number, out: number, to: q.club, gone: q.gone.number, paid: q.price, top: luckOf(LUCK.middle, roll((s.root ?? s.seed) ^ mark(boy.name!))()), ...(kit.length && { kit }) });
  s.purse[me] += q.price; s.purse[q.club] -= q.price; there[n] = here[number]; delete here[number]; delete there[q.gone.number]; here[boy.number] = { energy: 100, miss: 0, grave: false }; if (s.nine) s.nine = s.nine.map((v) => (v === number ? boy.number : v));
  // Steel that was handed down goes with him, and every name in it. What the man who made room wore stays written until the winter: something may have been bought to go over it.
  for (const g of [gearOf(s, me, number), gearOf(s, me, number, true)]) if (g) { g.club = q.club; g.number = n; }
  const u = s.under; if (u) { u.worn = u.worn.filter((v) => v !== p.name); if (u.stim === p.name) delete u.stim; /* His papers go with him, but the forger still printed his one set of the season. */ if (u.bounty === q.gone.name) delete u.bounty; } return true;
}

/** The man of the other club somebody was paid to hurt: he plays, whatever his club does that morning. */
export const hunted = (s: Season, c: Club, p: Member): boolean => c !== ours(s) && !!s.under?.bounty && s.under.bounty === p.name;
/** Whom a club gives up for a new man: never its keeper, the name on the poster, a man I sold it, the man everybody wants, nor one I paid to have hurt. The one hurt for longest, then the most tired. */
export function spare(s: Season, c: Club): number {
  const men = s.men[c], mine = hired(s, c).map((p) => p.number); return crew(s, c).slice(1).filter((p) => !p.star && !mine.includes(p.number) && p.number !== WANTED[c - 1]?.was && !hunted(s, c, p)).sort((p, q) => men[q.number].miss - men[p.number].miss || men[p.number].energy - men[q.number].energy)[0].number;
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
  // A man with a price on him who plays hurt, for want of anybody else, would rest as soon as somebody came.
  if (crew(s, foe).some((p) => hunted(s, foe, p) && s.men[foe][p.number].miss)) return undefined;
  const p = offer(s); return s.day < DAYS && p && buy(s, foe, 'sign', p.number, spare(s, foe)) ? (s.buys[s.buys.length - 1] as Buy) : undefined;
}

/** A season written before there was any money goes on without a credit in any club. */
export const opened = (s: Season): Season => (s.purse === undefined && s.buys === undefined ? { ...s, purse: ALL.map(() => 0), buys: [] } : s);
/** Every purchase on file holds: the right man, once, by somebody who was there. */
export function honest(s: Season): boolean {
  if (!Array.isArray(s.purse) || s.purse.length !== ALL.length || !s.purse.every((v) => Number.isInteger(v) && v >= 0) || !Array.isArray(s.buys)) return false;
  const twelve = ALL.map((c) => roster(s, c).map((p) => p.number)), fit = new Map<string, number>(), twice = new Set<string>(), signed = new Set<number>(), came = new Set<string>(); let day = s.year ? BEFORE : 0;
  // A second one goes over a first that was there when the season began: bought, handed down, or taken away since. The boy who was handed it with the place wears it alone, for a season at least.
  const over = (c: Club, number: number, g?: Gear): boolean => { const k = `${c}/${number}`; if (twice.has(k)) return false; twice.add(k); if (g && direct(s, g)) return !handed(s, c, number) || !fit.has(k); return fit.has(k) ? fit.get(k) === BEFORE : !!gearOf(s, c, number) || /* Sold since, he took it with him. */ sales(s).some((b) => b.club === c && b.out === number && b.day > BEFORE && !!gearOf(s, b.to, shirt(number))) || known(c, ours(s)).some((p) => p.number === number && stripped(s, c, p.name)); };
  return s.buys.every((b) => {
    if (!b || !Number.isInteger(b.day) || b.day < day || b.day > s.day || !ALL.includes(b.club) || (b.deal !== 'sale' && !Object.hasOwn(PRICE, b.deal))) return false; day = b.day; const l = twelve[b.club], k = `${b.club}/${b.number}`;
    if (b.deal !== 'sale' && b.year !== undefined && !(b.day === BEFORE && b.club === ours(s) && (b.deal === 'sign' || b.deal === 'transfer') && Number.isInteger(b.year) && b.year >= 0 && b.year < (s.year ?? 0))) return false;
    if (b.deal === 'sale') return traded(s, b, twelve, fit, twice, came);
    if (b.deal === 'transfer') { /* Too old for his first club, he may still be here for a last stand: over there the boy has the place already. */ const w = WANTED[b.number - 21], i = l.indexOf(b.out!), there = w ? twelve[b.number - 20] : [], j = w ? Math.max(there.indexOf(w.was), there.indexOf(w.boy.number)) : -1; if (b.club !== ours(s) || b.number - 20 === b.club || ![BEFORE, ...WINDOW].includes(b.day) || i < 1 || j < 0) return false; l[i] = b.number; twelve[b.number - 20][j] = b.number; fit.set(k, b.day); return true; }
    if (b.deal !== 'sign') { if (!l.includes(b.number) || b.out !== undefined || (b.deal === 'fit' && fit.has(k))) return false; if (b.deal === 'fit') fit.set(k, b.day); return b.deal !== 'second' || over(b.club, b.number); }
    const i = l.indexOf(b.out!); if (i < 1 || signed.has(b.number) || !FREE.some((p) => p.number === b.number)) return false; signed.add(b.number); l[i] = b.number; return true;
  }) && s.buys.filter((b) => b.deal === 'sale' && b.day > BEFORE).length < 2 && (s.gear ?? []).every((g) => !g.second || g.open || (g.club === ours(s) ? over(g.club, g.number, g) : !twice.has(`${g.club}/${g.number}`)));
}
/** One sale on file: a man of mine who could go, a boy of the same trade who had never come up, and somebody over there who made room. In a season already over only his new place is left to look at: the boy is in the ledger of the house. */
function traded(s: Season, b: Sale, twelve: number[][], fit: Map<string, number>, twice: Set<string>, came: Set<string>): boolean {
  const me = ours(s), int = (v: unknown, lo: number, hi: number) => Number.isInteger(v) && (v as number) >= lo && (v as number) <= hi, p = known(me, me).find((q) => q.number === b.out), boy = boyOf(me, b.number), n = shirt(b.out), past = b.day === BEFORE, old = `${me}/${b.out}`, now = `${b.to}/${n}`;
  if (b.club !== me || !ALL.includes(b.to) || b.to === me || !p || p.star || p.role === 'Goalkeeper' || !boy || boy.role !== p.role || came.has(`out/${b.out}`) || came.has(`boy/${b.number}`) || !int(b.paid, WORTH.least, WORTH.usual + WORTH.point * (TOP - WORTH.at)) || (b.paid > WORTH.least && (b.paid - WORTH.usual) % WORTH.point) || !int(b.top, 0, 3)) return false;
  if (b.kit !== undefined && !(Array.isArray(b.kit) && b.kit.length && new Set(b.kit).size === b.kit.length && b.kit.every((k) => k === 'fit' || k === 'second'))) return false;
  const i = twelve[me].indexOf(b.out), j = twelve[b.to].indexOf(b.gone), up = !!s.relief?.some((r) => r.club === me && r.number === b.number); if (j < 1 || b.gone === WANTED[b.to - 1]?.was) return false; came.add(`out/${b.out}`); came.add(`boy/${b.number}`);
  if (past) { if (i >= 0 || !up) return false; } else { if (i < 1 || up || !WINDOW.includes(b.day) || (b.kit?.includes('fit') && !fit.has(old) && !gearOf(s, b.to, n))) return false; twelve[me][i] = b.number; }
  const w = WANTED[b.out - 21], k = w ? twelve[b.out - 20].indexOf(w.was) : -1; if (k >= 0) twelve[b.out - 20][k] = b.out;
  twelve[b.to][j] = n; if (b.kit?.includes('fit')) fit.set(now, b.day); if (b.kit?.includes('second')) twice.add(now); return true;
}
