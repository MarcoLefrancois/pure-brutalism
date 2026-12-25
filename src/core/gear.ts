import { ALL, ours, type Club, type Season } from './season';
import { SECOND, STRONG, total, type Attributes, type Member } from './squads';
import { RATINGS } from './ratings';
import { crew } from './purse';
import { AGES } from './years';
import { isBoy } from './relief';
import { STAND, fulfilled } from './tales';
import { stripped } from './underworld';

/** The implant of a man who leaves goes to a team-mate of his trade, with the names of all who wore it. Rules only: no screen, no sound, no clock. */

/** `number`: who wears it now. `from`: who wore it before, the first of them first. */
export interface Gear { club: Club; number: number; from: Worn[]; /** I have not said who gets it: the boy who came up holds it. */ open?: true }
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
export const gearOf = (s: Pick<Season, 'gear'>, c: Club, number: number): Gear | undefined => s.gear?.find((g) => g.club === c && g.number === number);
/** The man with what the others left in his implant, which must be on him already. */
export function inherited(p: Member, g: Gear): Member { const attr = { ...p.attr }, legacy = g.from.map((w) => w.name), glory = g.from.filter((w) => w.cup).map((w) => w.name); for (const [k, v] of Object.entries(perks(legacy, p.role, glory)) as [keyof Attributes, number][]) attr[k] += v; return { ...p, attr, legacy, ...(glory.length && { glory }) }; }

/** His eight numbers without what he wears. */
export function bare(p: Member): Attributes { const attr = { ...p.attr }, worn = (l: { gain: Partial<Attributes>; loss: Partial<Attributes> }) => [l.gain, l.loss]; for (const d of [...(p.implant ? [...worn(total(p)), perks(p.legacy ?? [], p.role, p.glory)] : []), ...(p.second ? worn(SECOND[p.role]) : [])]) for (const [k, v] of Object.entries(d) as [keyof Attributes, number][]) attr[k] -= v; return attr; }

/** It came to him this winter, from a man who played his last season just before. */
export const handed = (s: Season, c: Club, number: number): boolean => gearOf(s, c, number)?.from.at(-1)?.year === (s.year ?? 0) - 1;
/** A man leaves with an implant on: the boy in his place holds it until somebody says otherwise. */
export function leave(n: Season, c: Club, p: Member, boy: number): void {
  if (!p.implant) return; const g = gearOf(n, c, p.number), from = [...(g?.from ?? []), { name: p.name!, year: n.year! - 1, ...(fulfilled(n, p.name) && { cup: true as const }) }].slice(-LEGACY.names);
  n.gear = [...(n.gear ?? []).filter((q) => q !== g), { club: c, number: boy, from, ...(c === ours(n) && { open: true as const }) }];
}
/** Pieces whose wearer is not there any more went with him. */
export function prune(n: Season): void { if (!n.gear) return; const here = new Map(ALL.map((c) => [c, new Set(crew(n, c).map((p) => p.number))])); n.gear = n.gear.filter((g) => here.get(g.club)!.has(g.number)); if (!n.gear.length) delete n.gear; }
/** The first piece of my club still waiting for my word. */
export const unclaimed = (s: Season): Gear | undefined => s.gear?.find((g) => g.open);
/** Who may have it: the men of that trade who do not already wear somebody's. */
export function heirs(s: Season, g: Gear): Member[] { const all = crew(s, g.club), role = all.find((p) => p.number === g.number)!.role; return all.filter((p) => p.role === role && (p.number === g.number || (!gearOf(s, g.club, p.number) && !stripped(s, g.club, p.name)))); }
/** It is his. The implant he had, if any, is scrap. */
export function give(s: Season, g: Gear, number: number): void {
  if (!g.open || !heirs(s, g).some((p) => p.number === number)) return; g.number = number; delete g.open; s.buys = s.buys.filter((b) => b.deal !== 'fit' || b.club !== g.club || b.number !== number);
}
/** A file from the shelf: one piece for each man, and men who can have worn it. */
export function forged(s: Season): boolean {
  if (s.gear === undefined) return true; if (!s.year || !Array.isArray(s.gear)) return false; const seen = new Set<string>();
  return s.gear.every((g) => {
    if (!g || !ALL.includes(g.club) || !Number.isInteger(g.number) || (g.open !== undefined && (g.open !== true || g.club !== ours(s))) || !Array.isArray(g.from) || !g.from.length || g.from.length > LEGACY.names) return false;
    const k = `${g.club}/${g.number}`; if (seen.has(k)) return false; seen.add(k); return g.from.every((w) => !!w && typeof w.name === 'string' && (Object.hasOwn(AGES, w.name) || isBoy(w.name)) && Number.isInteger(w.year) && w.year >= 0 && w.year < s.year! && (w.cup === undefined || w.cup === true));
  });
}
