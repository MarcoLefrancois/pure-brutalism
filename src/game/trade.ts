import { COACH, canLeave } from '../core/coach';
import type { Match, Player } from '../core/match';
import type { Attributes, Member } from '../core/squads';

export interface Delta { key: keyof Attributes; value: number }
/** Two largest gains and two largest drops when `on` replaces `off`. */
export function tradeDiff(off: Pick<Player, 'attr'>, on: Pick<Member, 'attr'>): Delta[] {
  const keys: (keyof Attributes)[] = ['AGR', 'ATT', 'DEF', 'SPD', 'THR', 'POW', 'STA', 'INT'];
  const d = keys.map((key) => ({ key, value: on.attr[key] - off.attr[key] })).sort((a, b) => b.value - a.value);
  return [...d.filter((q) => q.value > 0).slice(0, 2), ...d.filter((q) => q.value < 0).slice(-2).reverse()];
}

/** Somebody is running on nothing and there is a man to replace him. */
export const calls = (m: Match) => m.bench[0].length > m.swaps[0].length && m.players.some((p) => p.team === 0 && canLeave(m, p) && p.energy < COACH.spent && !m.swaps[0].some((s) => s.out === p.id));
