import { describe, expect, it } from 'vitest';
import { NAMES, SONS } from '../src/core/names';
import { PLAYABLE } from '../src/core/invited';
import { KIN, NEW, SON, boys } from '../src/core/relief';
import { ALL } from '../src/core/season';
import { FREE, WANTED, local } from '../src/core/squads';

describe('the names of the recruits', () => {
  it('are forty-eight for each club, four for each of its places, of the same trade', () => {
    for (const c of ALL) { expect(NAMES[c]).toHaveLength(48); const twelve = [...PLAYABLE[c].members, ...PLAYABLE[c].bench!], l = boys(c).filter((p) => p.number >= NEW && p.number < SON); expect(l.map((p) => p.name)).toEqual(NAMES[c]); l.forEach((p, i) => { expect(p.number).toBe(NEW + i); expect(p.role, p.name).toBe(twelve[Math.floor(i / 4)].role); }); }
  });
  it('are worn by nobody else, in the league, among the guests or without a club', () => {
    const seen = new Set([...PLAYABLE.flatMap((c) => [...c.members, ...c.bench!]), ...FREE, ...WANTED.flatMap((w) => [w.man, w.boy]), ...ALL.flatMap((c) => boys(c).filter((p) => p.number < KIN))].map((p) => p.name));
    const twice: string[] = []; for (const n of NAMES.flat()) { if (seen.has(n)) twice.push(n); seen.add(n); expect(n).toMatch(/^[A-Z][a-z]+$/); } expect(twice).toEqual([]);
  });
  it('count as men of the country, sons included', () => { for (const c of ALL) for (const p of boys(c)) expect(local(p, PLAYABLE[c]), p.name).toBe(true); });
  it('have a first name for each son, never the same in a club, and fit on a phone', () => {
    for (const c of ALL) { expect(new Set(SONS[c]).size).toBe(12); const l = boys(c).filter((p) => p.number >= SON), twelve = [...PLAYABLE[c].members, ...PLAYABLE[c].bench!]; expect(l.map((p) => p.name)).toEqual(twelve.map((p, i) => `${SONS[c][i]} ${p.name}`)); expect(l.map((p) => p.role)).toEqual(twelve.map((p) => p.role)); for (const p of [...l, ...boys(c)]) expect(p.name!.length, p.name).toBeLessThanOrEqual(17); }
  });
});
