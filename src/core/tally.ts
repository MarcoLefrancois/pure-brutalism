import type { Match } from './match';
import type { Role } from './squads';

/** One man's match. A reserve who takes a place on the floor has his own line. */
export interface Line { team: 0 | 1; number: number; name?: string; role: Role; goals: number; saves: number; hits: number; won: number; broke: number; moves: number }
export interface Goal { team: 0 | 1; number?: number; name?: string; half: number; left: number; points: number }
/** A man carried off: `team` is his own. */
export interface Out { team: 0 | 1; number: number; name?: string; half: number; left: number }
/** What a match looks like in numbers, for the pause and for the final whistle. The rules never read it. */
export interface Tally { ticks: [number, number]; lines: Line[]; goals: Goal[]; outs: Out[] }
export const tally = (): Tally => ({ ticks: [0, 0], lines: [], goals: [], outs: [] });

function line(t: Tally, m: Match, id: number): Line {
  const p = m.players[id]; let l = t.lines.find((q) => q.team === p.team && q.number === p.number);
  if (!l) { l = { team: p.team, number: p.number, name: p.name, role: p.role, goals: 0, saves: 0, hits: 0, won: 0, broke: 0, moves: 0 }; t.lines.push(l); }
  return l;
}
/** Called after every tick. */
export function count(t: Tally, m: Match): void {
  const own = m.players[m.ball.owner]; if (own && m.phase === 'play') t.ticks[own.team]++;
  for (const e of m.events) {
    if (e.type === 'goal') {
      const p = m.players[e.by]?.team === e.team ? m.players[e.by] : undefined; if (p) line(t, m, p.id).goals++;
      t.goals.push({ team: e.team, number: p?.number, name: p?.name, half: m.half, left: Math.ceil(m.clock / 60), points: e.points });
    }
    // A keeper who is beaten touched it, and saved nothing.
    if (e.type === 'save' && e.how !== 'beaten') line(t, m, e.by).saves++;
    if (e.type === 'tackle' || e.type === 'trip') { const l = line(t, m, e.by); l.hits++; if (e.stripped) l.won++; }
    if (e.type === 'injury') { const p = m.players[e.victim]; t.outs.push({ team: p.team, number: p.number, name: p.name, half: m.half, left: Math.ceil(m.clock / 60) }); }
    if (e.type === 'injury' && m.players[e.by].team === e.team) line(t, m, e.by).broke++;
    if (e.type === 'link' && e.move === 'made') { line(t, m, e.a).moves++; line(t, m, e.b).moves++; }
  }
}
/** Two numbers per row, mine first. On target: what went in, and what the other keeper had to stop. */
export function rows(t: Tally): { name: string; of: [number, number]; percent?: boolean }[] {
  const sum = (k: 'goals' | 'saves' | 'hits' | 'won' | 'broke' | 'moves'): [number, number] => [0, 1].map((team) => t.lines.reduce((n, l) => n + (l.team === team ? l[k] : 0), 0)) as [number, number];
  const all = t.ticks[0] + t.ticks[1], mine = all ? Math.round((t.ticks[0] / all) * 100) : 50, goals = [0, 1].map((team) => t.goals.filter((g) => g.team === team).length), saves = sum('saves'), moves = sum('moves');
  return [
    { name: 'Possession', of: [mine, 100 - mine], percent: true }, { name: 'Goals', of: [goals[0], goals[1]] }, { name: 'Shots on target', of: [goals[0] + saves[1], goals[1] + saves[0]] }, { name: 'Saves', of: saves },
    { name: 'Hits', of: sum('hits') }, { name: 'Balls won', of: sum('won') }, { name: 'Link-Ups', of: [moves[0] / 2, moves[1] / 2] }, { name: 'Men put out', of: sum('broke') },
  ];
}
/** The man of the match. On a tie, the side that won; then whoever did it first. */
export function best(t: Tally, score: readonly number[]): Line | undefined {
  // In tenths: whole numbers, so that two equal evenings are equal.
  const worth = (l: Line) => l.goals * 40 + l.broke * 30 + l.saves * 15 + (l.won + l.moves) * 10 + l.hits * 2, won = (l: Line) => Number(score[l.team] > score[1 - l.team]);
  return t.lines.reduce<Line | undefined>((b, l) => (!b || (worth(l) - worth(b) || won(l) - won(b)) > 0 ? l : b), undefined);
}

/** What marked the match, in its order. `at` goes from 0, the kick-off, to 1, the end of the last half there is. */
export interface Moment { team: 0 | 1; kind: 'goal' | 'out'; name: string; at: number; half: number; left: number }
/** `half`: seconds in one. An overtime lasts as long. */
export function moments(t: Tally, halves: number, half: number): Moment[] {
  const who = (q: { name?: string; number?: number }) => q.name ?? (q.number ? `Number ${q.number}` : 'Own goal'), one = (kind: Moment['kind']) => (q: Goal | Out): Moment => ({ team: q.team, kind, name: who(q), at: Math.max(0, Math.min(1, (q.half - q.left / half) / halves)), half: q.half, left: q.left });
  return [...t.goals.map(one('goal')), ...t.outs.map(one('out'))].sort((a, b) => a.at - b.at);
}
/** Marks on a line, none closer than `gap` to the next: each keeps its place, or the nearest that is free. Too many for the line, they share it. */
export function apart(at: readonly number[], gap: number): number[] {
  const g = Math.min(gap, 1 / Math.max(1, at.length)), out: number[] = [];
  at.forEach((x, i) => out.push(Math.max(x, i ? out[i - 1] + g : g / 2)));
  for (let i = out.length - 1, most = 1 - g / 2; i >= 0; i--, most -= g) out[i] = Math.min(out[i], most);
  return out;
}
