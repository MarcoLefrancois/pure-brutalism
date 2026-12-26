import { STRONG, type Attributes, type Member } from './squads';

/** One number for a man, to read at a glance. The two that make his trade weigh 70 %, the six others 30 %. The price of a man is read from it: see purse.ts. */
export const WEIGHT = 0.7, TOP = 99;
export function overall(p: Pick<Member, 'role' | 'attr'>): number {
  const own = STRONG[p.role] as (keyof Attributes)[], mean = (l: (keyof Attributes)[]) => l.reduce((n, k) => n + Math.min(TOP, p.attr[k]), 0) / l.length;
  // Sums of tenths: without the rounding first, a half can fall on the wrong side.
  return Math.round(+(WEIGHT * mean(own) + (1 - WEIGHT) * mean((Object.keys(p.attr) as (keyof Attributes)[]).filter((k) => !own.includes(k)))).toFixed(6));
}
