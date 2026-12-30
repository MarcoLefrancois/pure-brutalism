import type { Grudge, Match, Mood } from './match';
import type { Attributes, Member, Role, Squad } from './squads';

/** Two matches against the same club, whichever it is, tied by what happened in the first. Rules only: no screen, no sound, no clock. */
export interface Man { name: string; number: number; back?: number; role: Role }
/** `grave`: he misses the next match, whatever anybody says. */
export interface Hurt { team: 0 | 1; man: Man; by: Man; starter: boolean; grave: boolean }
/** What a match leaves behind. `star`: goals of the club's shooter. */
export interface Report { score: [number, number]; goals: [number, number]; star: number; hurt: Hurt[] }
export type Tone = 'Respectful' | 'Cocky' | 'Aggressive' | 'Deflect';
/** A question about what I did in the dark. `odds`: how many times in a hundred a lie is found out. `row`: silences in a row before this one. `fall`: what one more takes off the League Scrutiny. */
export interface Trap { ask: string; odds: number; row: number; fall: number; /** They print their own version this time. */ print: boolean }
/** `squads`: who can walk out for the second match, mine first. */
export interface Story { /** Who left his mark on one of mine, for good: he comes before anybody else. */ mark?: { over: Man; by: Man; ended: boolean }; first: Report; squads: [Squad, Squad]; tone?: Tone; second?: Report; /** Where a season stands that morning, instead of what the first match alone would say. */ gauges?: Gauges; /** Played at theirs: my crowd is not there to carry anybody. */ away?: boolean; /** The press has something on me. */ trap?: Trap; /** Somebody was paid to hurt this man of theirs: nobody takes his place. */ prey?: string }

/** What the words do at once, then what the promise brings or costs. Crowd Hype first, Heat second. */
export type Shift = readonly [hype: number, heat: number];
export const TONES: Record<Tone, { now: Shift; kept: Shift; broken: Shift; quote(star: string, foe?: string): string; promise(star: string, foe?: string): string }> = {
  Respectful: { now: [0, -20], kept: [8, 0], broken: [-5, 0], quote: () => 'They play hard. So do we. No bad blood.', promise: () => 'At most one of your nine is carried off' },
  Cocky: { now: [15, 0], kept: [15, 8], broken: [-12, 0], quote: (s) => `Watch ${s}. Bring a second camera.`, promise: (s) => `${s} scores` },
  Aggressive: { now: [0, 20], kept: [0, 20], broken: [-10, 0], quote: (_, f) => `${f ?? 'One of them'} is leaving on the crane.`, promise: (_, f) => `You take out ${f ? `${f} or two others` : 'one of theirs'}` },
  Deflect: { now: [0, 5], kept: [0, 0], broken: [0, 0], quote: () => 'Next question.', promise: () => '' },
};

/** Whose goals the crowd counts, and the press: the name on the poster, unless he is there to stop goals or to break men. */
export const shooter = (q: Squad): Member | undefined => q.members.find((p) => p.star && p.role === 'Striker') ?? q.members.find((p) => p.role === 'Striker') ?? q.members.find((p) => p.star);
const man = (p: { name?: string; number: number; back?: number; role: Role }): Man => ({ name: p.name ?? `Number ${p.number}`, number: p.number, ...(p.back && { back: p.back }), role: p.role });
export const blank = (): Report => ({ score: [0, 0], goals: [0, 0], star: 0, hurt: [] });
/** Called every tick. Names are taken at the moment of the blow: a minute later another man stands in that place. */
export function witness(r: Report, m: Match): void {
  for (const e of m.events) {
    if (e.type === 'goal') { const p = m.players[e.by]; if (e.team === 0 && p?.team === 0 && p.number === shooter(m.squads[0])?.number) r.star++; }
    if (e.type === 'injury') {
      const p = m.players[e.victim];
      r.hurt.push({ team: p.team, man: man(p), by: man(m.players[e.by]), starter: m.squads[p.team].members.some((q) => q.number === p.number), grave: false });
    }
  }
  r.score = [...m.score]; r.goals = [...m.goals];
}

/** 65 in 100 are light. Drawn after the match, from the story's own chance: the match keeps every one of its own draws. */
export const LIGHT = 0.65;
export function roll(seed: number): () => number {
  let a = seed | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const gap = (a: Member, b: Member) => (Object.keys(a.attr) as (keyof Attributes)[]).reduce((n, k) => n + Math.abs(a.attr[k] - b.attr[k]), a.role === b.role ? -1000 : 0);
/** A reserve who made himself an enemy has earned a start. */
function promote(q: Squad, n?: number, prey?: string): Squad {
  const on = q.bench?.find((r) => r.number === n); if (!on) return q;
  const off = q.members.filter((p) => p.role !== 'Goalkeeper' && !p.star && !(prey && p.name === prey)).reduce((b, p) => (gap(on, p) < gap(on, b) ? p : b));
  return { ...q, members: q.members.map((p) => (p === off ? { ...on, home: p.home } : p)), bench: q.bench!.map((r) => (r === on ? { ...off, home: on.home } : r)) };
}
export const starOf = (s: Story): string => shooter(s.squads[0])?.name ?? 'Your striker';

/** Why he is coming: he did it, he takes over from the man who did, he avenges the man you hurt, or you asked for it. */
export interface Rival { man: Man; why: 'guilty' | 'heir' | 'avenger' | 'called'; over?: Man; from?: Man; /** What he did cannot be mended. */ mark?: 'scar' | 'ended' }
export function rival(s: Story, tone = s.tone): Rival | undefined {
  const { hurt } = s.first, foe = s.squads[1], free = [...foe.members, ...foe.bench!].filter((q) => !q.hurt), here = (n: number) => free.some((q) => q.number === n), big = (q: Member) => q.role === 'Enforcer' || q.role === 'Tank';
  // Their first Enforcer (a reserve does not count), then the name on the poster if he is built for it, then any other man who is.
  const heavy = () => man(foe.members.find((q) => q.role === 'Enforcer' && (q.number < 10 || q.number > 12) && !q.hurt) ?? foe.members.find((q) => q.star && big(q) && !q.hurt) ?? free.find(big) ?? free.find((q) => q.role !== 'Striker' && q.role !== 'Goalkeeper') ?? foe.members[8]);
  if (s.mark && here(s.mark.by.number) && s.mark.by.role !== 'Goalkeeper') return { man: s.mark.by, why: 'guilty', over: s.mark.over, mark: s.mark.ended ? 'ended' : 'scar' };
  const mine = hurt.filter((h) => h.team === 0), worst = mine.filter((h) => h.starter).pop() ?? mine.pop();
  if (worst) return !here(worst.by.number) || worst.by.role === 'Goalkeeper' ? { man: heavy(), why: 'heir', over: worst.man, from: worst.by } : { man: worst.by, why: 'guilty', over: worst.man };
  const theirs = hurt.filter((h) => h.team === 1).pop(); if (theirs) return { man: heavy(), why: 'avenger', over: theirs.man };
  const star = foe.members.find((q) => q.star && big(q) && !q.hurt); return tone === 'Aggressive' ? { man: star ? man(star) : heavy(), why: 'called' } : undefined;
}

export interface Gauges { hype: number; heat: number }
export const START: Gauges = { hype: 50, heat: 40 }, LINE = 75;
export const clamp = (v: number) => Math.max(0, Math.min(100, v)), add = (g: Gauges, [hype, heat]: Shift): Gauges => ({ hype: clamp(g.hype + hype), heat: clamp(g.heat + heat) });
/** Heat left by the men carried off in one match. */
export const blood = (n: number): number => (n ? 20 + 10 * (n - 1) : 0);
/** After the first match, before anybody has spoken. */
export function afterFirst(s: Story): Gauges {
  const f = s.first; return s.gauges ?? add(START, [(f.score[0] > f.score[1] ? 15 : 0) + 3 * f.goals[0], blood(f.hurt.length)]);
}
/** What the second match is played in. */
export const spoken = (s: Story, tone = s.tone): Gauges => (tone ? add(afterFirst(s), TONES[tone].now) : afterFirst(s));
export const settled = (s: Story): Gauges => (s.tone && s.second ? add(spoken(s), TONES[s.tone][kept(s) ? 'kept' : 'broken']) : spoken(s));

/** From 75 of Hype the home crowd carries its men; above 75 of Heat, more of them break. */
export const moodOf = (g: Gauges): Mood => ({ breath: g.hype >= LINE ? 1.15 : 1, link: g.hype >= LINE ? 0.85 : 1, risk: g.heat > LINE ? 0.05 : 0 });
/** Play between two charges, from 40 to 100 of Heat. Fourteen seconds down to seven; a Tank, thirty-five down to twenty-five.
 * Measured on a simulated person at Pro: a Tank as eager as an Enforcer would cost him 15 to 19 matches in a hundred. */
export const PACE: Record<'any' | 'Tank', readonly [cool: number, hot: number]> = { any: [840, 420], Tank: [2100, 1500] };
export function grudgeOf(r: Rival, heat: number): Grudge {
  const [cool, hot] = PACE[r.man.role === 'Tank' ? 'Tank' : 'any'], k = Math.max(0, Math.min(1, (heat - 40) / 60));
  return { team: 1, number: r.man.number, every: Math.round(cool + (hot - cool) * k), wait: 300, chase: 0 };
}
/** Everything the first match and the words change in the second. */
export function second(s: Story): { squads: [Squad, Squad]; mood: Mood; grudge?: Grudge } {
  const g = spoken(s), r = rival(s); return { squads: [s.squads[0], promote(s.squads[1], r?.man.number, s.prey)], mood: moodOf(g), grudge: r && grudgeOf(r, g.heat) };
}

/** The man an Aggressive promise names. Nobody in particular when it is the words alone that brought him. */
export const target = (s: Story): Man | undefined => { const r = rival(s, 'Aggressive'); return r && r.why !== 'called' ? r.man : undefined; };
/** How many the words allow, or ask for: men of mine lost, goals of the star, men of theirs when the one named still stands.
 * Measured on 330 return matches nobody played: with none, two and nobody else but him, a promise was kept 16, 10 and 25 times in a hundred. */
export const WORD = { lost: 1, goals: 1, others: 2 };
export function kept(s: Story): boolean {
  const r = s.second!, tone = s.tone!, him = target(s), theirs = r.hurt.filter((h) => h.team === 1); if (tone === 'Deflect') return false; if (tone === 'Respectful') return r.hurt.filter((h) => h.team === 0 && h.starter).length <= WORD.lost;
  return tone === 'Cocky' ? r.star >= WORD.goals : him ? theirs.some((h) => h.man.number === him.number) || theirs.length >= WORD.others : !!theirs.length;
}

const up = (m: Man) => m.name.toUpperCase();
/** The morning after: real names, real score. */
export function headline(s: Story): string {
  const last = s.second!, foe = rival(s), star = starOf(s).toUpperCase(), [a, b] = last.score, won = a > b, ok = kept(s), theirs = last.hurt.filter((h) => h.team === 1), out = theirs[theirs.length - 1], ours = last.hurt.filter((h) => h.team === 0 && h.starter), mine = ours[ours.length - 1];
  const end = a === b ? `NOBODY WINS, ${a} ALL` : `${s.squads[won ? 0 : 1].short} TAKE IT ${Math.max(a, b)}-${Math.min(a, b)}`;
  if (foe && theirs.some((h) => h.man.number === foe.man.number)) return s.tone === 'Aggressive' ? `PROMISE PAID: ${up(foe.man)} LEAVES ON THE CRANE. ${end}` : `${up(foe.man)} CAME LOOKING, LEFT ON THE CRANE. ${end}`;
  if (s.tone === 'Deflect') return `ASKED ONCE, ASKED TWICE, NOT A WORD. ${end}`;
  if (s.tone === 'Respectful') return !mine ? `NINE WALKED IN, NINE WALKED OUT. ${end}` : ok ? `ONLY ${up(mine.man)} CARRIED OFF, AND NO BAD BLOOD. ${end}` : `SO MUCH FOR RESPECT: ${ours.length} OF YOURS CARRIED OFF. ${end}`;
  if (s.tone === 'Cocky') return ok ? `${star} SAID IT, ${star} DID IT. ${end}` : `ALL TALK: ${star} SCORES NOTHING. ${end}`;
  return ok ? `PROMISE PAID: ${target(s) ? `${theirs.length} OF THEIRS ARE` : `${out ? up(out.man) : 'ONE OF THEIRS'} IS`} OUT. ${end}` : `BIG WORDS, ${target(s) && foe ? `${up(foe.man)} STILL STANDS` : 'NO BODIES'}. ${end}`;
}
