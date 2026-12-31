import { PRICE, buy, shirt, type Deal } from './purse';
import { ours, side, type Club, type Season } from './season';
import { PLAYABLE } from './invited';
import { FIRST } from './relief';
import { gearOf } from './gear';
import { sulks } from './tales';
import { leaked, shame } from './underworld';
import { grudging } from './sagas';
import { mood } from './sequels';

/** Team Chemistry: how well nine men know each other. Read from the results, never written down: any season on file has it. */
export const BOND = { /** Two men who start together since before the season. */ first: 8, /** One of them, at least, comes from the bench, or was bought from another club: he has met you. */ bench: 5, /** One of them has signed this season, or is a boy in his first. In the steel of a man who left, the others know that boy by it: he counts as one from the bench. */ signed: 0, full: 12 };
/** What two men of a club are to each other: where they come from, plus every match both set foot in. */
export function tie(s: Season, c: Club, a: number, b: number): number {
  // Whoever was bought in a season before this one has been here for a while: he is nobody's new man any more.
  const old = (n: number) => s.buys.some((q) => q.day < 0 && ((q.deal === 'sale' ? q.to === c && shirt(q.out) === n : q.number === n && (q.deal === 'sign' || q.deal === 'transfer')))) || !!s.relief?.some((r) => r.club === c && r.number === n && r.year < (s.year ?? 0)), top = Math.max(0, ...[a, b].filter((n) => !old(n))), from = top >= FIRST ? ([a, b].every((n) => n < FIRST || old(n) || gearOf(s, c, n) || gearOf(s, c, n, true)) ? BOND.bench : BOND.signed) : top > 20 ? BOND.bench : top > 12 ? BOND.signed : top > PLAYABLE[c].members.length ? BOND.bench : BOND.first;
  const together = s.results.filter((r) => { const at = r.clubs.indexOf(c); return at >= 0 && a in r.spent[at as 0 | 1] && b in r.spent[at as 0 | 1]; }).length;
  const drilled = s.drills?.filter((d) => d.club === c && d.nine.includes(a) && d.nine.includes(b)).length ?? 0;
  return Math.min(BOND.full, from + together + drilled);
}
/** 0 to 100, over the 36 pairs of a nine. */
export function chemistry(s: Season, c: Club, nine: number[]): number {
  let sum = 0, pairs = 0; nine.forEach((a, i) => nine.slice(i + 1).forEach((b) => { sum += tie(s, c, a, b); pairs++; }));
  return Math.min(100, Math.max(0, Math.round((sum / (pairs * BOND.full)) * 100) - sulks(s, c) - grudging(s, c) - leaked(s, c) - shame(s, c) + mood(s, c)));
}
/** What the nine of a club would be worth once a man has signed in the place of another. Nothing is bought. */
export function chemistryAfter(s: Season, c: Club, on: number, out: number, deal: Deal = 'sign'): number {
  const t = structuredClone(s); t.purse[c] = PRICE[deal]; buy(t, c, deal, on, out); return side(t, c, c === ours(s) ? t.nine : undefined).chemistry!;
}
