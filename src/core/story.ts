import type { Grudge, Match, Mood } from './match';
import { ANVIL, BOILERMEN, type Attributes, type Member, type Role, type Squad } from './squads';

/** Two matches against the same club, tied by what happened in the first. Rules only: no screen, no sound, no clock. */
export interface Man { name: string; number: number; role: Role }
/** `grave`: he misses the next match, whatever anybody says. */
export interface Hurt { team: 0 | 1; man: Man; by: Man; starter: boolean; grave: boolean }
/** What a match leaves behind. `star`: goals of the club's name on the poster. */
export interface Report { score: [number, number]; goals: [number, number]; star: number; hurt: Hurt[] }
export type Tone = 'Respectful' | 'Cocky' | 'Aggressive';
/** `play`: numbers of the men who play hurt in the second match. */
export interface Story { seed: number; first?: Report; play: number[]; tone?: Tone; second?: Report }
export const begin = (seed: number): Story => ({ seed: seed | 0, play: [] });

/** What the words do at once, then what the promise brings or costs. Crowd Hype first, Heat second. */
type Shift = readonly [hype: number, heat: number];
export const TONES: Record<Tone, { now: Shift; kept: Shift; broken: Shift; quote(star: string, foe?: string): string; promise(star: string, foe?: string): string }> = {
  Respectful: { now: [0, -20], kept: [8, 0], broken: [-5, 0], quote: () => 'They play hard. So do we. Everybody walks off.', promise: () => 'None of your starting nine is carried off' },
  Cocky: { now: [15, 0], kept: [15, 8], broken: [-12, 0], quote: (s) => `Watch ${s}. Bring a second camera.`, promise: (s) => `${s} scores twice` },
  Aggressive: { now: [0, 20], kept: [0, 20], broken: [-10, 0], quote: (_, f) => `${f ?? 'One of them'} is leaving on the crane.`, promise: (_, f) => `You put ${f ?? 'one of theirs'} out of the match` },
};

const man = (p: { name?: string; number: number; role: Role }): Man => ({ name: p.name ?? `Number ${p.number}`, number: p.number, role: p.role });
export const blank = (): Report => ({ score: [0, 0], goals: [0, 0], star: 0, hurt: [] });
/** Called every tick. Names are taken at the moment of the blow: a minute later another man stands in that place. */
export function witness(r: Report, m: Match): void {
  for (const e of m.events) {
    if (e.type === 'goal') { const p = m.players[e.by]; if (e.team === 0 && p?.team === 0 && p.star) r.star++; }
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
/** The first match is over. */
export function settle(s: Story, first: Report): void { const next = roll(s.seed); first.hurt.forEach((h) => { h.grave = next() >= LIGHT; }); s.first = first; s.play = []; }

/** My men who may choose, and the ones who may not. */
export const doubtful = (s: Story): Hurt[] => (s.first?.hurt ?? []).filter((h) => h.team === 0 && !h.grave);

const gap = (a: Member, b: Member) => (Object.keys(a.attr) as (keyof Attributes)[]).reduce((n, k) => n + Math.abs(a.attr[k] - b.attr[k]), a.role === b.role ? -1000 : 0);
/** `out`: numbers who stay home. `hurt`: numbers who play worn. A reserve takes the place of the man he resembles most. */
function without(q: Squad, out: number[], hurt: number[]): Squad {
  const bench = (q.bench ?? []).filter((r) => !out.includes(r.number)), worn = (r: Member): Member => (hurt.includes(r.number) ? { ...r, hurt: true } : r);
  const members = q.members.map((p) => {
    if (!out.includes(p.number)) return worn(p);
    const on = bench.reduce<Member | undefined>((b, r) => (b && gap(b, p) <= gap(r, p) ? b : r), undefined); if (!on) return worn({ ...p, hurt: true });
    bench.splice(bench.indexOf(on), 1); return worn({ ...on, home: p.home, role: p.role === 'Goalkeeper' ? p.role : on.role });
  });
  // The poster needs a name: the next Striker takes it.
  if (!members.some((p) => p.star)) { const i = [9, 7].map((n) => members.findIndex((p) => p.number === n)).find((k) => k >= 0) ?? members.findIndex((p) => p.role === 'Striker'); if (i >= 0) members[i] = { ...members[i], star: true }; }
  return { ...q, members, bench: bench.map(worn) };
}
/** Who walks out for the second match. With more than three missing, the lightest hurt play all the same. */
export function lineups(s: Story): [Squad, Squad] {
  const hurt = s.first?.hurt ?? [], fit = (team: 0 | 1) => {
    const l = hurt.filter((h) => h.team === team), miss = l.filter((h) => h.grave || team === 1 || !s.play.includes(h.man.number)).sort((a, b) => Number(b.grave) - Number(a.grave)), room = 3;
    const out = miss.slice(0, room).map((h) => h.man.number); return { out, worn: l.map((h) => h.man.number).filter((n) => !out.includes(n)) };
  };
  const a = fit(0), b = fit(1); return [without(BOILERMEN, a.out, a.worn), promote(without(ANVIL, b.out, b.worn), rival(s)?.man.number)];
}
/** A reserve who made himself an enemy has earned a start. */
function promote(q: Squad, n?: number): Squad {
  const on = q.bench?.find((r) => r.number === n); if (!on) return q;
  const off = q.members.filter((p) => p.role !== 'Goalkeeper' && !p.star).reduce((b, p) => (gap(on, p) < gap(on, b) ? p : b));
  return { ...q, members: q.members.map((p) => (p === off ? { ...on, home: p.home } : p)), bench: q.bench!.map((r) => (r === on ? { ...off, home: on.home } : r)) };
}
export const starOf = (s: Story): string => lineups(s)[0].members.find((p) => p.star)?.name ?? 'Your striker';

/** Why he is coming: he did it, he takes over from the man who did, he avenges the man you hurt, or you asked for it. */
export interface Rival { man: Man; why: 'guilty' | 'heir' | 'avenger' | 'called'; over?: Man; from?: Man }
const AVENGER = 4;
export function rival(s: Story, tone = s.tone): Rival | undefined {
  const hurt = s.first?.hurt ?? [], gone = (n: number) => hurt.some((h) => h.team === 1 && h.man.number === n);
  // Volkov, then Morozov, then any other man built for it.
  const heavy = () => man(([AVENGER, 8].map((n) => ANVIL.members.find((q) => q.number === n)!).concat(ANVIL.members.filter((q) => q.role === 'Enforcer' || q.role === 'Tank'), ANVIL.bench!.filter((q) => q.role !== 'Striker'))).find((q) => !gone(q.number)) ?? ANVIL.members[8]);
  const mine = hurt.filter((h) => h.team === 0), worst = mine.filter((h) => h.starter).pop() ?? mine.pop();
  if (worst) return gone(worst.by.number) || worst.by.role === 'Goalkeeper' ? { man: heavy(), why: 'heir', over: worst.man, from: worst.by } : { man: worst.by, why: 'guilty', over: worst.man };
  const theirs = hurt.filter((h) => h.team === 1).pop(); if (theirs) return { man: heavy(), why: 'avenger', over: theirs.man };
  return tone === 'Aggressive' ? { man: man(ANVIL.members.find((q) => q.star)!), why: 'called' } : undefined;
}

export interface Gauges { hype: number; heat: number }
export const START: Gauges = { hype: 50, heat: 40 }, LINE = 75;
const clamp = (v: number) => Math.max(0, Math.min(100, v)), add = (g: Gauges, [hype, heat]: Shift): Gauges => ({ hype: clamp(g.hype + hype), heat: clamp(g.heat + heat) });
/** After the first match, before anybody has spoken. */
export function afterFirst(s: Story): Gauges {
  const f = s.first; if (!f) return START; const n = f.hurt.length;
  return add(START, [(f.score[0] > f.score[1] ? 15 : 0) + 3 * f.goals[0], n ? 20 + 10 * (n - 1) : 0]);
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
  const g = spoken(s), r = rival(s); return { squads: lineups(s), mood: moodOf(g), grudge: r && grudgeOf(r, g.heat) };
}

/** The man an Aggressive promise names. Nobody in particular when it is the words alone that brought him: Morozov hardly ever breaks. */
export const target = (s: Story): Man | undefined => { const r = rival(s, 'Aggressive'); return r && r.why !== 'called' ? r.man : undefined; };
export function kept(s: Story): boolean {
  const r = s.second!, tone = s.tone!, him = target(s); if (tone === 'Respectful') return !r.hurt.some((h) => h.team === 0 && h.starter);
  return tone === 'Cocky' ? r.star >= 2 : r.hurt.some((h) => h.team === 1 && (!him || h.man.number === him.number));
}

const up = (m: Man) => m.name.toUpperCase();
/** The morning after: real names, real score. */
export function headline(s: Story): string {
  const last = s.second!, foe = rival(s), star = starOf(s).toUpperCase(), [a, b] = last.score, won = a > b, ok = kept(s), theirs = last.hurt.filter((h) => h.team === 1), out = theirs[theirs.length - 1], mine = last.hurt.filter((h) => h.team === 0 && h.starter).pop();
  const end = a === b ? `NOBODY WINS, ${a} ALL` : `${won ? 'BOILERMEN' : 'ANVIL'} TAKE IT ${Math.max(a, b)}-${Math.min(a, b)}`;
  if (foe && theirs.some((h) => h.man.number === foe.man.number)) return s.tone === 'Aggressive' ? `PROMISE PAID: ${up(foe.man)} LEAVES ON THE CRANE. ${end}` : `${up(foe.man)} CAME LOOKING, LEFT ON THE CRANE. ${end}`;
  if (s.tone === 'Respectful') return ok ? `NINE WALKED IN, NINE WALKED OUT. ${end}` : `SO MUCH FOR RESPECT: ${mine ? up(mine.man) : 'ONE MAN'} CARRIED OFF. ${end}`;
  if (s.tone === 'Cocky') return ok ? `${star} SAID IT, ${star} DID IT. ${end}` : `ALL TALK: ${star} SCORES ${last.star ? 'ONCE' : 'NOTHING'}. ${end}`;
  return ok ? `PROMISE PAID: ${out ? up(out.man) : 'ONE OF THEIRS'} IS OUT. ${end}` : `BIG WORDS, ${target(s) && foe ? `${up(foe.man)} STILL STANDS` : 'NO BODIES'}. ${end}`;
}

/** A saved story, or nothing at all if any part of it does not hold. */
export function revive(text: string | null): Story | undefined {
  try {
    const s = JSON.parse(text ?? '') as Story, int = (v: unknown) => Number.isInteger(v), pair = (v: unknown) => Array.isArray(v) && v.length === 2 && v.every(int);
    const foe = [...ANVIL.members, ...ANVIL.bench!], own = [...BOILERMEN.members, ...BOILERMEN.bench!];
    const real = (v: Man, l: Member[]) => l.some((q) => q.number === v.number && q.name === v.name) && typeof v.role === 'string';
    const sound = (r: Report) => pair(r.score) && pair(r.goals) && int(r.star) && Array.isArray(r.hurt) && r.hurt.every((h) => (h.team === 0 || h.team === 1) && typeof h.grave === 'boolean' && typeof h.starter === 'boolean' && real(h.man, h.team ? foe : own) && real(h.by, h.team ? own : foe));
    if (!int(s.seed) || !Array.isArray(s.play) || !s.play.every(int) || (s.first && !sound(s.first)) || (s.tone && (!s.first || !Object.hasOwn(TONES, s.tone))) || (s.second && (!s.tone || !sound(s.second)))) return undefined;
    return { seed: s.seed, play: s.play, first: s.first, tone: s.tone, second: s.second };
  } catch { return undefined; }
}
