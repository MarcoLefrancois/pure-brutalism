import { PLAYABLE } from './invited';
import type { Club, Season } from './season';
import { roll } from './story';
import { defaultTactics, type Tactics } from './tactics';

/** What a club walks out with, without the session of the week. */
export type Plan = Omit<Tactics, 'training'>;
/** `defeats` in a row put a rival under pressure, as many again end it. Under pressure he plays Pack Press on `often` nights. Replayed on 120 seasons on 2026-12-28: he presses 27 nights in a hundred, and one seen pressing does it again 73 times in a hundred. */
export const PRESSURE = { defeats: 2, often: 0.85 } as const;

export const bare = ({ formation, strategy, trailing }: Tactics): Plan => ({ formation, strategy, trailing });
const usual = (c: Club): Plan => defaultTactics(PLAYABLE[c].style);
/** Read from the results of the season each time, never saved: a file opened again cannot disagree with them. */
export function pressured(s: Season, c: Club): boolean {
  let on = false, run = 0;
  for (const r of s.results) {
    if (!r.clubs.includes(c)) continue;
    const at = r.clubs[0] === c ? 0 : 1; run = r.score[at] < r.score[1 - at] ? run + 1 : 0;
    if (run === PRESSURE.defeats) { on = !on; run = 0; }
  }
  return on;
}
/** The plan of a rival tonight: his usual one, or Pack Press when he is under pressure and the night says so. The same answer however often it is asked. */
export function planOf(s: Season, c: Club): Plan {
  const plan = usual(c); if (plan.strategy === 'pack-press' || !pressured(s, c)) return plan;
  return roll(s.seed + (s.year ?? 0) * 104729 + s.day * 6151 + c * 389 + 23)() < PRESSURE.often ? { ...plan, strategy: 'pack-press' } : plan;
}
/** What is known of a rival before the match. `day`: of his last match, from 0, missing when nobody has seen him this season. `mood`: two defeats have put him under pressure, or two more have ended it, and his last plan does not show it yet. */
export interface Seen { plan: Plan; day?: number; mood?: 'trouble' | 'over' }
export function lastSeen(s: Season, c: Club): Seen {
  const r = s.results.filter((q) => q.clubs.includes(c)).pop(), kept = r?.plans?.[r.clubs[0] === c ? 0 : 1], plan = kept ?? usual(c), on = pressured(s, c), pressed = plan.strategy === 'pack-press';
  const mood = usual(c).strategy === 'pack-press' || on === pressed ? undefined : on ? 'trouble' : 'over';
  return { plan, ...(kept && { day: r!.day }), ...(mood && { mood }) };
}
