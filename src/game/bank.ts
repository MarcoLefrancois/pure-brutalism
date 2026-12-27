import { ALL } from '../core/season';
import { KIN, NEW, SON, boys } from '../core/relief';
import type { Role } from '../core/squads';

/** The faces of the recruits nobody painted one by one: 21 of them, in the colours of every club of a season (tools/portraits/bank.py). */
export const HEAVY = 8, RUNNER = 8, WOMEN = 5;
const BIG: readonly Role[] = ['Goalkeeper', 'Tank', 'Enforcer'], ROLES: readonly Role[] = ['Goalkeeper', 'Tank', 'Enforcer', 'Disruptor', 'Playmaker', 'Striker'];
/** The runners who come up under a new name: a woman after two men, then after one. */
const MIXED = ['runner-1', 'runner-2', 'woman-1', 'runner-3', 'runner-4', 'woman-2', 'runner-5', 'woman-3', 'runner-6', 'runner-7', 'woman-4', 'runner-8', 'woman-5'];
const line = (of: string, n: number) => Array.from({ length: n }, (_, i) => `${of}-${i + 1}`), HEAVIES = line('heavy', HEAVY), RUNNERS = line('runner', RUNNER);
const faces = new Map<string, string>();
/** The face of a recruit, the same all his life and in every career: nothing of it is written in a season. Boys of one trade follow each other through the faces,
 *  and each trade starts elsewhere. The II, the III and the sons carry the name of a man, and get the face of one. Nothing for whoever has a portrait of his own. */
export function faceOf(name = ''): string | undefined {
  if (!faces.size) for (const c of ALL) for (const [t, role] of ROLES.entries()) for (const [from, to] of [[NEW, SON], [KIN, NEW], [SON, Infinity]]) {
    const big = BIG.includes(role), l = big ? HEAVIES : from === NEW ? MIXED : RUNNERS, step = Math.round((l.length / 3) * (t % 3)) + c;
    boys(c).filter((p) => p.role === role && p.number >= from && p.number < to).forEach((p, i) => faces.set(p.name!, l[(i + step) % l.length]));
  }
  return faces.get(name);
}
