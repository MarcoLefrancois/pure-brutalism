import { ALL, ours, type Club, type Season } from './season';
import { SECOND, STRONG, total, type Attributes, type Member } from './squads';
import { RATINGS } from './ratings';
import { crew, rested, shirt } from './purse';
import { AGES } from './years';
import { isBoy } from './relief';
import { STAND, fulfilled } from './tales';
import { stripped } from './underworld';

/** The implant of a man who leaves goes to a team-mate of his trade, with the names of all who wore it. Of two, one stays: mine to say which, and the first in the other clubs. Rules only: no screen, no sound, no clock. */

/** `number`: who wears it now. `from`: who wore it before, the first of them first. */
export interface Gear { club: Club; number: number; from: Worn[]; /** I have not said who gets it: the boy who came up holds it. */ open?: true; /** It was his second one. Until I have spoken it lies beside his first, and nobody wears it. */ second?: true }
/** `year`: the last season he played. */
export interface Worn { name: string; year: number; /** He had stayed for a cup, and won it. */ cup?: true }
/** `perk`: points each of the last `names` wearers leaves behind. `learn`: how much faster a boy learns in it. */
export const LEGACY = { perk: 3, names: 3, learn: 1.25 };

/** What set a man apart from his trade: that is what stays in the steel. */
export function markOf(p: Pick<Member, 'name' | 'role'>): keyof Attributes {
  const own = Object.entries(RATINGS[p.name ?? '']?.[0] ?? {}) as [keyof Attributes, number][];
  return own.reduce<[keyof Attributes, number] | undefined>((b, q) => (q[1] > (b?.[1] ?? 0) ? q : b), undefined)?.[0] ?? STRONG[p.role][0];
}
/** The points in this piece, by attribute. Everybody who wore it had the trade of whoever wears it now. */
export function perks(names: string[], role: Member['role'], cups: string[] = []): Partial<Attributes> {
  const t: Partial<Attributes> = {}; for (const name of names) { const k = markOf({ name, role }); t[k] = (t[k] ?? 0) + (cups.includes(name) ? STAND.perk : LEGACY.perk); } return t;
}
/** What was handed to him: his first implant, or his second. */
export const gearOf = (s: Pick<Season, 'gear'>, c: Club, number: number, second = false): Gear | undefined => s.gear?.find((g) => g.club === c && g.number === number && !!g.second === second);
/** What the others left in a piece that is on him already, added to his numbers. */
const steeped = (p: Member, g: Gear): { attr: Attributes; names: string[]; cups: string[] } => { const attr = { ...p.attr }, names = g.from.map((w) => w.name), cups = g.from.filter((w) => w.cup).map((w) => w.name); for (const [k, v] of Object.entries(perks(names, p.role, cups)) as [keyof Attributes, number][]) attr[k] += v; return { attr, names, cups }; };
/** The man with what the others left in his implant, which must be on him already. */
export function inherited(p: Member, g: Gear): Member { const { attr, names, cups } = steeped(p, g); return g.second ? { ...p, attr, heirloom: { from: names, cups } } : { ...p, attr, legacy: names, ...(cups.length && { glory: cups }) }; }

/** His eight numbers without what he wears. */
export function bare(p: Member): Attributes { const attr = { ...p.attr }, worn = (l: { gain: Partial<Attributes>; loss: Partial<Attributes> }) => [l.gain, l.loss]; for (const d of [...(p.implant ? [...worn(total(p)), perks(p.legacy ?? [], p.role, p.glory)] : []), ...(p.second ? [...worn(SECOND[p.role]), perks(p.heirloom?.from ?? [], p.role, p.heirloom?.cups)] : [])]) for (const [k, v] of Object.entries(d) as [keyof Attributes, number][]) attr[k] -= v; return attr; }

/** It came to him this winter, from a man who played his last season just before. */
export const handed = (s: Season, c: Club, number: number): boolean => [false, true].some((second) => { const g = gearOf(s, c, number, second); return !!g && !(second && g.open) && g.from.at(-1)?.year === (s.year ?? 0) - 1; });
/** A man leaves with an implant on: the boy in his place holds it until somebody says otherwise. A man of mine leaves all he wore on the table. */
export function leave(n: Season, c: Club, p: Member, boy: number): void {
  const mine = c === ours(n); if (!p.implant && !(mine && p.second)) return; const old = [gearOf(n, c, p.number), gearOf(n, c, p.number, true)], last: Worn = { name: p.name!, year: n.year! - 1, ...(fulfilled(n, p.name) && { cup: true as const }) }, piece = (g?: Gear): Gear => ({ club: c, number: boy, from: [...(g?.from ?? []), last].slice(-LEGACY.names), ...(mine && { open: true as const }) });
  n.gear = [...(n.gear ?? []).filter((q) => !old.includes(q)), ...(p.implant ? [piece(old[0])] : []), ...(mine && p.second ? [{ ...piece(old[1]), second: true as const }] : [])];
}
/** Pieces whose wearer is not there any more went with him. */
export function prune(n: Season): void { if (!n.gear) return; const here = new Map(ALL.map((c) => [c, new Set(crew(n, c).map((p) => p.number))])); n.gear = n.gear.filter((g) => here.get(g.club)!.has(g.number)); if (!n.gear.length) delete n.gear; }
/** The first piece of my club still waiting for my word. Of two, his first. */
export const unclaimed = (s: Season): Gear | undefined => s.gear?.find((g) => g.open && !(g.second && twin(s, g)));
/** The other piece of the same man, while both are on the table. */
export const twin = (s: Season, g: Gear): Gear | undefined => (g.open ? s.gear?.find((q) => q.open && q.club === g.club && q.number === g.number && !!q.second !== !!g.second) : undefined);
/** Whether the man who has it is the boy who took the place of its last wearer. */
export const direct = (s: Pick<Season, 'relief'>, g: Gear): boolean => !!s.relief?.some((r) => r.club === g.club && r.number === g.number && r.out === g.from.at(-1)!.name);
/** Who may have it: the men of that trade who do not already wear somebody's, nor were handed anything this winter, nor have a piece of their own to wait for. A second one goes over a first that was there before, whatever the man knows, or to the boy in the empty place, who wears it alone. */
export function heirs(s: Season, g: Gear): Member[] {
  const all = crew(s, g.club), role = all.find((p) => p.number === g.number)!.role; if (g.second) return all.filter((p) => p.role === role && (p.number === g.number || (p.implant && !p.second && rested(s, g.club, p.number))));
  return all.filter((p) => p.role === role && (p.number === g.number || (!gearOf(s, g.club, p.number) && !gearOf(s, g.club, p.number, true)?.open && !handed(s, g.club, p.number) && !stripped(s, g.club, p.name))));
}
/** It is his. The implant he had in that place, if any, is scrap, and the other piece of the same man goes with him. */
export function give(s: Season, g: Gear, number: number): void {
  if (!g.open || !heirs(s, g).some((p) => p.number === number)) return; const other = twin(s, g); if (other) s.gear = s.gear!.filter((q) => q !== other); g.number = number; delete g.open; if (!g.second) s.buys = s.buys.filter((b) => b.deal !== 'fit' || b.club !== g.club || b.number !== number);
}
/** The man without this piece, and with it: tried on a copy, the season does not move. */
export function worth(s: Season, g: Gear, number: number): { was: Member; now: Member } | undefined {
  if (!g.open || !heirs(s, g).some((p) => p.number === number)) return undefined; const other = twin(s, g), copy = structuredClone(s), at = (q: Season) => crew(q, g.club).find((p) => p.number === number)!; give(copy, copy.gear![s.gear!.indexOf(g)], number);
  return { was: at({ ...s, gear: s.gear!.filter((q) => q !== g && q !== other) }), now: at(copy) };
}
/** A man I sold wears it over there: the only way a second one is anywhere but with me. */
const brought = (s: Season, g: Gear): boolean => Array.isArray(s.buys) && s.buys.some((b) => b?.deal === 'sale' && b.to === g.club && shirt(b.out) === g.number);
/** A file from the shelf: one piece of each kind for each man, men who can have worn it, and one piece at most from each of them, unless both are still on the table. Whether somebody has a first one under his second is for the purse to say. */
export function forged(s: Season): boolean {
  if (s.gear === undefined) return true; if (!s.year || !Array.isArray(s.gear)) return false; const seen = new Set<string>(), left = new Set<string>();
  return s.gear.every((g) => {
    if (!g || !ALL.includes(g.club) || !Number.isInteger(g.number) || (g.open !== undefined && (g.open !== true || g.club !== ours(s))) || (g.second !== undefined && (g.second !== true || (g.club !== ours(s) && (g.open || !brought(s, g))))) || !Array.isArray(g.from) || !g.from.length || g.from.length > LEGACY.names) return false;
    const k = `${g.club}/${g.number}/${!!g.second}`; if (seen.has(k)) return false; seen.add(k); if (!g.from.every((w) => !!w && typeof w.name === 'string' && (Object.hasOwn(AGES, w.name) || isBoy(w.name)) && Number.isInteger(w.year) && w.year >= 0 && w.year < s.year! && (w.cup === undefined || w.cup === true))) return false;
    const last = g.from.at(-1)!.name; if (g.second && g.open) { if (!direct(s, g)) return false; const t = twin(s, g); if (t) return t.from?.at?.(-1)?.name === last; } if (left.has(`${g.club}/${last}`)) return false; left.add(`${g.club}/${last}`); return true;
  });
}
