import { DAYS, isFinal, mine, ours, over, states, table, type Club, type Season } from './season';
import { STRONG, type Attributes, type Member } from './squads';
import { crew } from './purse';
import { AGES, ageOf, deeds } from './years';
import { boyOf, isBoy, leaving } from './relief';
import { gearOf, heirs } from './gear';
import { endOf } from './scars';
import { MOST, full, type Tale } from './tales';
import { pending, promised } from './sagas';

/** What became of the four small stories, in a season after the one they were told in. Each comes once in a career, with two answers. In a field of their own: a version of the game that does not know them leaves them alone. Rules only: no screen, no sound, no clock. */

/** `prove`: the boy who waited a year behind the old man of The Last Stand. `wound`: the old wound of The Return. `place`: the one I did not choose in Mentor vs. Protege. `steel`: the implant of The Weight of the Crown goes to somebody younger. */
export const PARTS = ['wound', 'place', 'steel', 'prove'] as const;
export type Part = (typeof PARTS)[number];
/** `day`: the morning it was asked. `name`: whose story it is. `other`: the old man he waited for, the one I chose, or the boy who would get the implant. `said`: my answer, for good. `end`: how it turned out, on the evening of day `closed`; void when there was nobody left to tell it about. */
export interface Sequel { plot: Part; year: number; day: number; name: string; other?: string; said?: 'yes' | 'no'; end?: 'won' | 'lost' | 'void'; closed?: number }
/** The story each one follows. */
export const FROM: Record<Part, Tale['plot']> = { prove: 'stand', wound: 'back', place: 'heir', steel: 'crown' };
/** Points in each of the two numbers of his trade, for whoever comes out of it well. */
export const RISEN = 2;
/** `tries`: matches he has to score or send a man to the crane. `cheer`: the crowd when I say his name out loud, and `lost` when he never answers. `learn`: how much faster he learns when he takes his time, and `bond`: Team Chemistry while he resents it. */
export const PROVE = { days: [1, 3], tries: 4, cheer: 8, lost: -8, learn: 1.5, bond: 3 } as const;
/** `from`: a match may decide everything from this day on. `energy`: what he starts without. `bond`: Team Chemistry when the others see me spare him. */
export const WOUND = { from: 8, energy: 30, bond: 3 } as const;
/** `games`: matches he starts, to do more than the one I chose. `bond`: Team Chemistry, lost when he failed, won when he is going. */
export const PLACE = { days: [1, 3], games: 4, bond: 3 } as const;
/** `after`: seasons since they booed him. `young`: at most, for the one who gets it. */
export const STEEL = { days: [1, 6], after: 3, young: 24, tries: 4, cheer: 8, lost: -8, keep: -6 } as const;

type Told = Pick<Season, 'sequels' | 'year'>;
const now = (s: Pick<Season, 'year'>): number => s.year ?? 0;
/** The one that waits for my word. */
export const queried = (s: Pick<Season, 'sequels'>): Sequel | undefined => s.sequels?.find((q) => !q.said);
/** The one of this season that I have answered so. */
const live = (s: Told, plot: Part, said: 'yes' | 'no'): Sequel | undefined => s.sequels?.find((q) => q.plot === plot && q.said === said && q.year === now(s));
/** Who has something to win in it. */
export const heroOf = (q: Sequel): string => (q.plot === 'steel' ? q.other! : q.name);
const manOf = (s: Season, name = ''): Member | undefined => crew(s, ours(s)).find((p) => p.name === name && !endOf(s, name));
const since = (s: Season, name: string, day: number): [matches: number, goals: number, blows: number] => deeds({ ...s, results: s.results.filter((r) => r.day >= day) })[name] ?? [0, 0, 0];
/** The matches he sits out because I spared him. */
export const spared = (s: Season, c: Club, name = ''): boolean => { const q = c === ours(s) ? live(s, 'wound', 'no') : undefined; return !!q && q.name === name && q.day === s.day; };
/** He starts: I gave him my word for these matches. */
export const owed = (s: Season, c: Club, name = ''): boolean => { if (c !== ours(s)) return false; const w = live(s, 'wound', 'yes'), p = live(s, 'place', 'yes'); return (!!w && w.name === name && w.day === s.day) || (!!p && !p.end && p.name === name); };
/** I let him go: he leaves this winter. */
export const parting = (s: Told, name = ''): boolean => live(s, 'place', 'no')?.name === name;
/** What it adds to the Team Chemistry of my club, or takes from it. */
export function mood(s: Season, c: Club): number {
  if (!s.sequels || c !== ours(s)) return 0; const here = (q?: Sequel) => !!q && !!manOf(s, q.name);
  return (here(live(s, 'wound', 'no')) ? WOUND.bond : 0) + (here(live(s, 'place', 'no')) ? PLACE.bond : 0) - (live(s, 'place', 'yes')?.end === 'lost' && here(live(s, 'place', 'yes')) ? PLACE.bond : 0) - (here(live(s, 'prove', 'no')) ? PROVE.bond : 0);
}
/** What it adds to my Crowd Hype on the morning of a day. */
export function murmur(s: Season, c: Club, day: number): number {
  if (!s.sequels || c !== ours(s)) return 0; let v = 0;
  for (const q of s.sequels) if (q.year === now(s) && (q.plot === 'prove' || q.plot === 'steel')) { const f = q.plot === 'prove' ? PROVE : STEEL; if (q.said === 'yes') v += (q.day === day ? f.cheer : 0) + (q.end === 'lost' && q.closed! + 1 === day ? f.lost : 0); else if (q.said && q.plot === 'steel' && q.day === day) v += STEEL.keep; }
  return v;
}
/** How much faster he learns this season, when I gave him time. */
export const nurtured = (s: Told, name: string): number => (live(s, 'prove', 'no')?.name === name ? PROVE.learn : 1);
/** Points it has put in a man, for good. */
export function proven(s: Pick<Season, 'sequels'>, p: Member): Partial<Attributes> { const n = s.sequels?.filter((q) => q.end === 'won' && heroOf(q) === p.name).length; return n ? Object.fromEntries(STRONG[p.role].map((k) => [k, RISEN * n])) : {}; }

const inside = (s: Season, [a, z]: readonly [number, number]): boolean => s.day >= a && s.day <= z;
const CAST: Record<Part, (s: Season) => Pick<Sequel, 'name' | 'other'> | undefined> = {
  prove: (s) => {
    if (!inside(s, PROVE.days)) return undefined; const me = ours(s);
    for (const t of s.tales ?? []) if (t.plot === 'stand' && t.said === 'yes' && t.year === now(s) - 2) { const r = s.relief?.find((q) => q.club === me && q.out === t.name && q.year === now(s) && !q.sold), p = r && manOf(s, boyOf(me, r.number)?.name); if (p && p.role !== 'Goalkeeper') return { name: p.name!, other: t.name }; } return undefined;
  },
  wound: (s) => {
    const me = ours(s); if (s.day < WOUND.from || (!isFinal(s) && table(s).find((r) => r.club === me)!.points + 3 * (DAYS - s.day) < table(s)[1].points)) return undefined;
    for (const t of s.tales ?? []) if (t.plot === 'back' && t.said === 'yes' && t.end && t.year === now(s) - 1) { const p = manOf(s, t.name); if (p && states(s, me)[p.number] === 'fit' && !crew(s, me).some((q) => promised(s, me, q.name))) return { name: t.name }; } return undefined;
  },
  place: (s) => {
    if (!inside(s, PLACE.days)) return undefined; const me = ours(s);
    for (const t of s.tales ?? []) if (t.plot === 'heir' && t.said && t.year === now(s) - 1) { const [name, other] = t.said === 'yes' ? [t.name, t.other!] : [t.other!, t.name], p = manOf(s, name); if (p && p.role !== 'Goalkeeper' && manOf(s, other) && !leaving(s, p) && states(s, me)[p.number] === 'fit' && !s.sagas?.some((g) => g.year === now(s) && !g.end && (g.plot === 'snub' || g.name === name))) return { name, other }; } return undefined;
  },
  steel: (s) => {
    if (!inside(s, STEEL.days)) return undefined; const me = ours(s);
    for (const t of s.tales ?? []) if (t.plot === 'crown' && t.said === 'yes' && t.end && t.year <= now(s) - STEEL.after) {
      const p = manOf(s, t.name), g = p && !p.second && gearOf(s, me, p.number); if (!g || g.open) continue;
      const to = heirs(s, g).filter((q) => q.number !== p.number && !q.implant && !endOf(s, q.name) && !leaving(s, q) && (ageOf(s, q.name) ?? 99) <= STEEL.young).sort((a, b) => ageOf(s, a.name)! - ageOf(s, b.name)! || a.number - b.number)[0]; if (to) return { name: t.name, other: to.name! };
    } return undefined;
  },
};
/** The evening of day `d`: how the one I said yes to turns out. */
function settle(s: Season, d: number): void {
  const me = ours(s), night = s.results.find((r) => r.day === d && r.clubs.includes(me));
  for (const q of s.sequels ?? []) {
    if (q.said !== 'yes' || q.end || q.year !== now(s)) continue; const end = (how: NonNullable<Sequel['end']>) => { q.end = how; q.closed = d; }, p = manOf(s, heroOf(q));
    if (q.plot === 'wound') { const at = night?.clubs.indexOf(me) as 0 | 1, n = crew(s, me).find((v) => v.name === q.name)?.number; if (!night || n === undefined || !(n in night.spent[at])) end('void'); else end(night.score[at] > night.score[1 - at] ? 'won' : 'lost'); continue; }
    if (!p || (q.plot === 'place' && !manOf(s, q.other))) { end('void'); continue; }
    if (q.plot === 'place') { if (d >= q.day + PLACE.games - 1) { const [a, b] = [q.name, q.other!].map((n) => { const [m, g, k] = since(s, n, q.day); return m + 3 * (g + k); }); end(a > b ? 'won' : 'lost'); } continue; }
    const [, g, b] = since(s, heroOf(q), q.day); if (g + b) end('won'); else if (d >= q.day + (q.plot === 'prove' ? PROVE : STEEL).tries - 1 || over(s)) end('lost');
  }
}
/** Called once a day is over, after the big story and before the small ones. What was going on comes to its end, and an old story may come back: never on the morning the big one turns, nor past the questions of a season. */
export function revisit(s: Season): void {
  if (s.sequels) s.sequels = s.sequels.filter((q) => q.said); settle(s, s.day - 1);
  if (s.tales && !pending(s) && !over(s) && mine(s) && !full(s)) for (const plot of PARTS) { if (s.sequels?.some((q) => q.plot === plot)) continue; const cast = CAST[plot](s); if (cast) { s.sequels = [...(s.sequels ?? []), { plot, year: now(s), day: s.day, ...cast }]; break; } }
  if (!s.sequels?.length) delete s.sequels;
}
/** My word, for good. */
export function rule(s: Season, word: 'yes' | 'no'): void {
  const q = queried(s); if (!q) return; const me = ours(s), p = manOf(s, q.name)!, yes = word === 'yes'; q.said = word;
  if (q.plot === 'wound') { const m = s.men[me][p.number]; if (yes) m.energy = Math.max(0, m.energy - WOUND.energy); if (s.nine && s.nine.includes(p.number) !== yes) delete s.nine; }
  if (q.plot === 'place' && yes && s.nine && !s.nine.includes(p.number)) delete s.nine;
  if (q.plot === 'steel' && yes) { const g = gearOf(s, me, p.number), to = manOf(s, q.other); if (g && to) { g.number = to.number; s.buys = s.buys.filter((b) => b.deal !== 'fit' || b.club !== me || b.number !== to.number); } }
}
/** What a man has lived through, the oldest first. */
export const relived = (s: Pick<Season, 'sequels'>, name = ''): Sequel[] => s.sequels?.filter((q) => (q.end === 'won' || q.end === 'lost') && (q.name === name || (q.plot !== 'prove' && q.other === name))) ?? [];

/** A file from the shelf: each part once, after the story it follows, and no more questions in a season than there can be. */
export function followed(s: Season): boolean {
  const l = s.sequels, int = (v: unknown, lo: number, hi: number) => Number.isInteger(v) && (v as number) >= lo && (v as number) <= hi, real = (v: unknown) => typeof v === 'string' && (Object.hasOwn(AGES, v) || isBoy(v)); if (l === undefined) return true;
  return Array.isArray(l) && l.length > 0 && l.every((q, i) => {
    if (!q || !PARTS.includes(q.plot) || !int(q.year, 1, now(s)) || !int(q.day, 1, DAYS) || !real(q.name) || (q.plot === 'wound' ? q.other !== undefined : !real(q.other)) || l.slice(0, i).some((o) => o.plot === q.plot || o.year > q.year) || !s.tales?.some((t) => t.plot === FROM[q.plot] && t.year < q.year)) return false;
    const today = q.year === now(s) ? s.day : DAYS + 1; if (q.day > today || (q.said === undefined ? q.year !== now(s) || q.day !== s.day || i < l.length - 1 : q.said !== 'yes' && q.said !== 'no')) return false;
    if (q.end === undefined ? q.closed !== undefined : q.said !== 'yes' || !['won', 'lost', 'void'].includes(q.end) || !int(q.closed, q.day, today - 1)) return false;
    return l.filter((o) => o.year === q.year).length + s.tales!.filter((t) => t.year === q.year).length <= MOST;
  });
}
