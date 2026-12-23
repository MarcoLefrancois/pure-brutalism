import { paidMan, type Match, type Player } from './match';
import type { Attributes, Member, Role } from './squads';

/** A change waiting for the next stoppage: player `out` (his place in the match) for reserve number `on`. */
export interface Swap { out: number; on: number }

/** The closest profile on the bench: the same role if there is one. A man already promised elsewhere comes last. */
export function closest(m: Match, p: Player): Member | undefined {
  const asked = m.swaps[p.team].find((s) => s.out === p.id), told = asked && m.bench[p.team].find((q) => q.number === asked.on); if (told) return told;
  const gap = (q: Member) => (Object.keys(p.attr) as (keyof Attributes)[]).reduce((n, k) => n + Math.abs(q.attr[k] - p.attr[k]), (q.role === p.role ? -1000 : 0) + (m.swaps[p.team].some((s) => s.on === q.number) ? 5000 : 0));
  return m.bench[p.team].reduce<Member | undefined>((best, q) => (best && gap(best) <= gap(q) ? best : q), undefined);
}

/** Can he be taken off? The keeper stays: there is no other. */
export const canLeave = (m: Match, p: Player) => !p.out && p.role !== 'Goalkeeper' && m.hurt !== p.id;

/** Asks for a change. It waits for a stoppage, so nobody can stop an attack with it. The last word on a man replaces the one before. */
export function order(m: Match, team: 0 | 1, s: Swap): boolean {
  const p = m.players[s.out]; if (m.phase === 'over' || p?.team !== team || !canLeave(m, p) || !m.bench[team].some((q) => q.number === s.on)) return false;
  // The man already walking on for the injured is taken.
  const hurt = m.players[m.hurt]; if (hurt?.team === team && closest(m, hurt)?.number === s.on) return false;
  m.swaps[team] = [...m.swaps[team].filter((q) => q.out !== s.out && q.on !== s.on), s]; return true;
}
export const cancel = (m: Match, team: 0 | 1, out: number) => { m.swaps[team] = m.swaps[team].filter((q) => q.out !== out); };

/** `spent`: energy under which a man is taken off. `keep`: reserves held back for the injured. `each`: changes per stoppage.
 * Deliberately no better than that: a bench that rests everybody in time (under 30, no limit) halves the injuries. */
export const COACH = { spent: 15, keep: 1, each: 1 };
const GUARD: Role[] = ['Tank', 'Enforcer', 'Disruptor'], CHASE: Role[] = ['Striker', 'Playmaker', 'Disruptor'];
/** What a simulated bench does at a stoppage: the most worn man off, somebody to hold the lead or to chase it late on. */
export function coach(m: Match, team: 0 | 1): void {
  const lead = m.score[team] - m.score[1 - team];
  const tired = m.players.filter((p) => p.team === team && canLeave(m, p) && p.energy < COACH.spent && !(m.grudge?.team === p.team && m.grudge.number === p.number) && !paidMan(m, p)).sort((p, q) => p.energy - q.energy || p.id - q.id);
  for (const p of tired.slice(0, COACH.each)) {
    const free = m.bench[team].filter((q) => !m.swaps[team].some((s) => s.on === q.number)); if (free.length <= COACH.keep) return;
    const want = m.half === 2 && lead ? (lead > 0 ? GUARD : CHASE).map((r) => free.find((q) => q.role === r)).find(Boolean) : undefined, on = want ?? closest(m, p);
    if (on) order(m, team, { out: p.id, on: on.number });
  }
}
