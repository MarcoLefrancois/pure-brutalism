import { ALL, DAYS, RETURN, ours, type Club, type Result, type Season } from './season';
import { AGES, LAST, ageOf } from './years';
import { isBoy } from './relief';
import { numbered, crew, everybody } from './purse';
import { BACK, returning } from './tales';
import { PROTO, STIM, numb, tuned } from './underworld';
import { roll, type Man } from './story';
import type { Attributes } from './squads';

/** What a bad injury leaves for good, and the one a man does not come back from. Rules only: no screen, no sound, no clock. */

export const PLACES = { knee: 'SPD', shoulder: 'THR', ribs: 'STA' } as const satisfies Record<string, keyof Attributes>;
export type Place = keyof typeof PLACES;
/** `by`, of `foe`: the man who did it. `day`: from 0, in the season `year`. `ended`: he never played again. */
export interface Scar { year: number; day: number; club: Club; name: string; foe: Club; by: string; place: Place; ended?: true; /** He was on Stims that evening. */ stims?: true }
/** `chance`: grave injuries that leave a scar. `hurt`: how many times more for a man who was playing hurt. `loss`: points gone where it struck. `gain`: points of aggression. `life`: the most a man can carry. */
export const SCAR = { chance: 0.2, hurt: 2, loss: 4, gain: 3, life: 2 };
/** From this age a grave injury may be the last one: about once a season in the whole league. The notebook has five injuries in a hundred, at any age: six careers a season. */
export const END = { age: 30, chance: 0.1 };

export const scarsOf = (s: Pick<Season, 'scars'>, name = ''): Scar[] => s.scars?.filter((q) => q.name === name && !q.ended) ?? [];
/** The blow that ended his career, if one did. */
export const endOf = (s: Pick<Season, 'scars'>, name = ''): Scar | undefined => s.scars?.find((q) => q.ended && q.name === name);
/** The man with everything his scars have cost him, and given him. */
export function marked(s: Pick<Season, 'scars'>, attr: Attributes, name?: string): Attributes { const t = { ...attr }; for (const q of scarsOf(s, name)) { t[PLACES[q.place]] -= SCAR.loss; t.AGR += SCAR.gain; } return t; }

/** What the matches of the day leave, once it is known which injuries are grave and before anybody rests. The day has its own dice for this: a page loaded again tells the same story. */
export function scarring(s: Season, l: Result[]): Scar[] {
  const dice = roll(s.seed + s.day * 131 + 17), year = s.year ?? 0, out: Scar[] = [], all = (): Scar[] => [...(s.scars ?? []), ...out];
  for (const r of l) for (const h of r.hurt) {
    const [end, scar, where] = [dice(), dice(), dice()]; if (!h.grave) continue; const club = r.clubs[h.team], name = h.man.name, age = ageOf(s, name), role = everybody(s, club).find((p) => p.name === name)?.role; if (age === undefined || !role) continue;
    const mine = all().filter((q) => q.name === name), free = (Object.keys(PLACES) as Place[]).filter((k) => !mine.some((q) => q.place === k)), stim = numb(s, club, name), base = { year, day: s.day, club, name, foe: r.clubs[1 - h.team], by: h.by.name, ...(stim && { stims: true as const }) }, place = free[Math.floor(where * free.length)] ?? 'knee';
    if (mine.some((q) => q.ended || (q.year === year && !stim))) continue;
    // One a season in a club at most, and never a man who is saying goodbye anyway.
    if (stim && end < STIM.end) out.push({ ...base, place, ended: true });
    else if (!stim && age >= END.age && age < LAST[role] && end < END.chance * (returning(s, club, name) ? BACK.end : 1) && !all().some((q) => q.ended && q.club === club && q.year === year)) out.push({ ...base, place, ended: true });
    else if (mine.length < SCAR.life && scar < SCAR.chance * (s.men[club][h.man.number]?.miss ? SCAR.hurt : 1) * (club === ours(s) && tuned(s, name) ? PROTO.scar : 1)) out.push({ ...base, place });
  }
  return out;
}
/** Men back on the floor of a club, in this match, for the first time since the blow that marked them. */
export function returns(s: Season, c: Club, r: Result): Scar[] {
  if (!s.scars) return []; const on = (q: Result, name: string) => { const at = q.clubs.indexOf(c), n = everybody(s, c).find((p) => p.name === name)?.number; return at >= 0 && n !== undefined && n in q.spent[at as 0 | 1]; };
  return s.scars.filter((q) => !q.ended && q.club === c && q.year === (s.year ?? 0) && q.day < r.day && on(r, q.name) && !s.results.some((o) => o.day > q.day && o.day < r.day && on(o, q.name)));
}
/** He has not played since. */
export const awaited = (s: Season, c: Club, name: string): boolean => !!s.scars?.some((q) => !q.ended && q.club === c && q.name === name && q.year === (s.year ?? 0) && !s.results.some((r) => r.day > q.day && returns(s, c, r).includes(q)));

/** The man of `foe` my club has not forgotten: he marked one of mine for good the last time, or last year after the two clubs had settled everything else. */
export interface Mark { over: Man; by: Man; ended: boolean }
export function markOn(s: Season, foe: Club, last: number): Mark | undefined {
  const me = ours(s), year = s.year ?? 0, l = (s.scars ?? []).filter((q) => q.club === me && q.foe === foe), q = l.filter((v) => v.year === year && v.day === last).pop() ?? (s.day < DAYS ? l.filter((v) => v.year === year - 1 && v.day >= RETURN).pop() : undefined); if (!q) return undefined;
  const man = (c: Club, name: string): Man | undefined => { const q = everybody(s, c).find((v) => v.name === name), p = q && numbered(s, c, q); return p && { name, number: p.number, ...(p.back && { back: p.back }), role: p.role }; }, over = man(me, q.name), by = man(foe, q.by); return over && by && (q.ended || crew(s, me).some((p) => p.name === q.name)) ? { over, by, ended: !!q.ended } : undefined;
}
/** A file from the shelf: blows that can have been, to men who exist. */
export function healed(s: Season): boolean {
  if (s.scars === undefined) return true; if (!Array.isArray(s.scars)) return false; const real = (v: unknown) => typeof v === 'string' && (Object.hasOwn(AGES, v) || isBoy(v)), int = (v: unknown, hi: number) => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= hi, seen = new Map<string, number>(), over = new Set<string>();
  return s.scars.every((q) => {
    if (!q || !int(q.year, s.year ?? 0) || !int(q.day, 10) || !ALL.includes(q.club) || !ALL.includes(q.foe) || q.club === q.foe || !real(q.name) || !real(q.by) || !Object.hasOwn(PLACES, q.place) || [q.ended, q.stims].some((v) => v !== undefined && v !== true) || over.has(q.name)) return false;
    if (q.ended) { over.add(q.name); return true; } const n = (seen.get(q.name) ?? 0) + 1; seen.set(q.name, n); return n <= SCAR.life;
  });
}
