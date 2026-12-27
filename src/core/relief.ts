import { NAMES, SONS as FIRSTS } from './names';
import { ALL, ours, table, type Club, type Season } from './season';
import { PLAYABLE, invited } from './invited';
import { better, type Member, type Role } from './squads';
import { crew, shirt } from './purse';
import { LAST, ageOf, mark } from './years';
import { roll } from './story';
import { gearOf, leave, prune } from './gear';
import { endOf } from './scars';
import { staying } from './tales';
import { sold } from './underworld';

/** Men leave when they are too old, and a boy of the same trade and the same country takes the place. Rules only: no screen, no sound, no clock. */

/** One place in a club that changed hands. `slot`: the place among the twelve. `other`: the boy who was turned away, or the same one when I sold the man. */
export interface Relief { /** The first season he plays. */ year: number; club: Club; slot: number; /** Who left. */ out: string; number: number; other: number; /** What each of the two has in him, from 0 to 3. Nobody is told. */ tops: [number, number]; /** I have not chosen yet: the first of them stands in. */ open?: true; /** He came up because I sold the man, in the middle of that season: he had no rival. */ sold?: true }

/** The boys of each club, two for each man who leaves in the first five winters. They wear 26 and up. */
const BOYS: [string, string, Role][][] = [
  [['Hartley', 'Bagshaw', 'Tank'], ['Tordoff', 'Kirkby', 'Disruptor'], ['Aldred', 'Fenwick', 'Playmaker'], ['Sugden', 'Marsden', 'Disruptor']],
  [['Baranov', 'Shubin', 'Enforcer'], ['Tarasov', 'Gusev', 'Enforcer'], ['Bykov', 'Rudakov', 'Tank'], ['Belov', 'Yashkin', 'Playmaker']],
  [['Lennox', 'Abernethy', 'Disruptor'], ['Drummond', 'Kerr', 'Tank'], ['Nairn', 'Falconer', 'Striker'], ['Buchan', 'Ogilvie', 'Goalkeeper'], ['Trevose', 'Sinclair', 'Playmaker'], ['Laidlaw', 'Geddes', 'Striker']],
  [['Hollis', 'Marchetti', 'Striker'], ['Tate', 'Beaumont', 'Striker'], ['Maddox', 'Kessler', 'Enforcer'], ['Lawson', 'Ybarra', 'Disruptor'], ['Stroud', 'Hargrove', 'Enforcer']],
  [['Nygaard', 'Holm', 'Disruptor'], ['Berglund', 'Strand', 'Enforcer']],
  [['Roig', 'Medina', 'Striker'], ['Aguirre', 'Salas', 'Enforcer'], ['Llorente', 'Pons', 'Playmaker'], ['Casals', 'Moya', 'Goalkeeper'], ['Valdes', 'Rius', 'Striker']],
];
export const FIRST = 26, /** The II to IX of the first twelve. They came up before there were enough names, and serve only when all the others are used. */ KIN = 50, /** The names that come after the first boys. */ NEW = 300, /** The sons of the first twelve, by the place of their father. */ SON = 400;
/** One man in so many who leaves makes room for a son, when there is one: about one recruit in ten in the end. And this many winters between two sons in a club. */
export const HEIR = { chance: 0.25, wait: 5 };
const LINEAGE = ['II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
/** How far under his trade a boy starts, in each of the two numbers it is made of. */
export const GREEN = 5;
/** Points he may learn in all, by what he has in him, and how many boys in ten have it: in an ordinary club, in the last two of the table, in the first two. */
export const RISE = [10, 16, 24, 32] as const;
export const LUCK = { middle: [3, 4, 2, 1], low: [1, 4, 3, 2], high: [4, 4, 1.5, 0.5] };
/** The scout is one step off one time in four. */
export const BLUR = 0.25;

const made = new Map<Club, Member[]>();
/** Everybody who may ever come up in a club. */
export function boys(c: Club): Member[] {
  let l = made.get(c); if (l) return l; const club = PLAYABLE[c], boy = (name: string, role: Role, number: number): Member => ({ role, number, name, home: [-5, 0], attr: better(role, -GREEN), from: club.land });
  // A guest is in no season: nobody grows old there, and nobody comes up.
  if (invited(c)) { made.set(c, (l = [])); return l; }
  l = BOYS[c].flatMap(([a, b, role], i) => [boy(a, role, FIRST + i * 2), boy(b, role, FIRST + i * 2 + 1)]); const first = [...club.members, ...club.bench!]; NAMES[c].forEach((n, i) => l!.push(boy(n, first[Math.floor(i / 4)].role, NEW + i))); LINEAGE.forEach((n, g) => first.forEach((p, i) => l!.push(boy(`${p.name} ${n}`, p.role, KIN + g * 12 + i)))); first.forEach((p, i) => l!.push(boy(`${FIRSTS[c][i]} ${p.name}`, p.role, SON + i))); made.set(c, l); return l;
}
export const boyOf = (c: Club, number: number): Member | undefined => boys(c).find((p) => p.number === number);
const names = new Set<string>(); /** Whether some club may one day call up a boy of this name. */
export function isBoy(name: string): boolean { if (!names.size) for (const c of ALL) for (const p of boys(c)) names.add(p.name!); return names.has(name); }
const fathers = new Map<string, string>(); /** Whose son he is. Nothing for anybody else. */
export function fatherOf(name = ''): string | undefined { if (!fathers.size) for (const c of ALL) for (const p of boys(c)) if (p.number >= SON) fathers.set(p.name!, p.name!.slice(p.name!.indexOf(' ') + 1)); return fathers.get(name); }
const bare = new Set<string>(); /** He came up after the first boys: nobody painted him. */
export function unpainted(name = ''): boolean { if (!bare.size) for (const c of ALL) for (const p of boys(c)) if (p.number >= KIN) bare.add(p.name!); return bare.has(name); }
/** The sons who may come up in this club this winter: the father left an earlier one, and none of his name came since. `l`: its places that changed hands. */
export function sonsOf(year: number, c: Club, l: Relief[]): Member[] {
  const used = new Set(l.flatMap((r) => [r.number, r.other])); if (l.some((r) => (r.number >= SON || r.other >= SON) && year - r.year < HEIR.wait)) return [];
  return boys(c).filter((p) => p.number >= SON && !used.has(p.number) && l.some((r) => r.out === fatherOf(p.name) && !r.sold && r.year < year) && !LINEAGE.some((_, g) => used.has(KIN + g * 12 + p.number - SON)));
}
/** The line of the ledger that brought this man in. */
export function arrivalOf(s: Pick<Season, 'relief'> & Partial<Pick<Season, 'buys' | 'year'>>, name: string): Pick<Relief, 'year' | 'tops'> | undefined {
  // Until the winter, a boy who came up for a man I sold is on the ledger of what was bought and sold.
  const r = s.relief?.find((q) => boyOf(q.club, q.number)?.name === name); if (r) return r; for (const b of s.buys ?? []) if (b.deal === 'sale' && b.day >= 0 && boyOf(b.club, b.number)?.name === name) return { year: s.year ?? 0, tops: [b.top, b.top] }; return undefined;
}
/** What a boy has in him, for a draw between 0 and 1. */
export const luckOf = (l: number[], draw: number): number => { let v = draw * 10; const i = l.findIndex((w) => (v -= w) < 0); return i < 0 ? 0 : i; };

/** This season is his last: he has said so, or somebody said it for him. Not when I have just asked him for one more. */
export const leaving = (s: Season, p: Member): boolean => sold(s, p.name) || (((ageOf(s, p.name) ?? 0) >= LAST[p.role] || !!endOf(s, p.name)) && !staying(s, p.name));
/** The season that ended was the last of some. Changes the new one, `n`, before its first day: a boy in each empty place, and the implant of the man who left is in his hands. */
export function relieve(s: Season, n: Season): void {
  const rank = table(s).map((r) => r.club), me = ours(n), dice = roll((s.root ?? s.seed) ^ (n.year! * 7919)), /* Their own, so that a son changes nothing in what the others have in them. */ born = roll((s.root ?? s.seed) ^ (n.year! * 104729) ^ 0x50f5);
  for (const c of ALL) for (const [slot, p] of crew(n, c).entries()) {
    if (!leaving(s, p)) continue; const past = (n.relief ?? []).filter((r) => r.club === c), used = new Set(past.flatMap((r) => [r.number, r.other])), [one, two] = boys(c).filter((q) => q.role === p.role && q.number < SON && !used.has(q.number)); if (!two) continue;
    const son = born() < HEIR.chance ? sonsOf(n.year!, c, past).find((q) => q.role === p.role) : undefined, [a, b] = son ? [son, one] : [one, two];
    const at = rank.indexOf(c), luck = at < 2 ? LUCK.high : at > 3 ? LUCK.low : LUCK.middle, draw = () => luckOf(luck, dice());
    leave(n, c, p, a.number); n.buys = n.buys.filter((q) => (q.deal === 'sale' ? q.to !== c || shirt(q.out) !== p.number : q.club !== c || q.number !== p.number));
    n.relief = [...(n.relief ?? []), { year: n.year!, club: c, slot, out: p.name!, number: a.number, other: b.number, tops: [draw(), draw()], ...(c === me && { open: true as const }) }];
  }
  prune(n); for (const c of ALL) { const here = new Set(crew(n, c).map((p) => p.number)); n.buys = n.buys.filter((q) => q.club !== c || (q.deal !== 'fit' && q.deal !== 'second') || here.has(q.number)); }
}
/** The first place of my club still waiting for my word. */
export const waiting = (s: Season): Relief | undefined => s.relief?.find((r) => r.open);
/** I take one of the two. The other is never seen again. */
export function choose(s: Season, r: Relief, number: number): void {
  if (!r.open || (number !== r.number && number !== r.other)) return; delete r.open; if (number === r.number) return;
  for (const g of [gearOf(s, r.club, r.number), gearOf(s, r.club, r.number, true)]) if (g) g.number = number; const men = s.men[r.club]; men[number] = men[r.number]; delete men[r.number]; r.other = r.number; r.number = number; r.tops.reverse();
}
/** What the scout believes of a boy, from 0 to 3. The same answer every time he is asked. */
export function hint(s: Pick<Season, 'root' | 'seed'>, r: Relief, number: number): number {
  const top = r.tops[number === r.number ? 0 : 1], dice = roll((s.root ?? s.seed) ^ mark(boyOf(r.club, number)!.name!) ^ 0x5bd1); if (dice() >= BLUR) return top; const off = top + (dice() < 0.5 ? -1 : 1); return off < 0 ? 1 : off > 3 ? 2 : off;
}
/** A file from the shelf: every place was taken by a boy of that club, once. */
export function sound(s: Season): boolean {
  if (s.relief === undefined) return true; const seen = new Set<string>(), int = (v: unknown, lo: number, hi: number) => Number.isInteger(v) && (v as number) >= lo && (v as number) <= hi;
  return Array.isArray(s.relief) && s.relief.every((r) => {
    if (!r || !int(r.club, 0, 5) || (r.sold !== undefined && (r.sold !== true || r.open || r.club !== ours(s))) || !int(r.year, r.sold ? 0 : 1, s.year ?? 0) || !int(r.slot, 0, 11) || typeof r.out !== 'string' || !Array.isArray(r.tops) || r.tops.length !== 2 || !r.tops.every((t) => int(t, 0, 3)) || (r.open !== undefined && (r.open !== true || r.club !== ours(s)))) return false;
    const a = boyOf(r.club, r.number), b = boyOf(r.club, r.other), k = [`${r.club}/${r.number}`, `${r.club}/${r.other}`]; if (!a || !b || (a === b) !== !!r.sold || a.role !== b.role || k.some((q) => seen.has(q))) return false; k.forEach((q) => seen.add(q)); return true;
  });
}
