import { describe, expect, it, vi } from 'vitest';
import { PLAYABLE } from '../src/core/invited';
import { crew } from '../src/core/purse';
import { ALL, close, enter, isFinal, mine, next, over, propose, sheet, start, type Club, type Season } from '../src/core/season';
import { choose, waiting } from '../src/core/relief';
vi.stubGlobal('matchMedia', () => ({ matches: false }));
const { drawnFrom, poster } = await import('../src/game/poster');

const won = { ...sheet(), score: [10, 0] as [number, number] };
/** The first day of each year of a career. */
function years(seed: number, n: number): Season[] {
  let s = start(seed, (seed % 6) as Club); const l = [s];
  for (let y = 0; y < n; y++) { while (!over(s)) { if (mine(s)) { enter(s, won, true); close(s, ...(isFinal(s) ? [] : [won, won])); } else close(s, won); } s = next(s, seed * 100 + y); for (let r = waiting(s); r; r = waiting(s)) choose(s, r, y % 2 ? r.other : r.number); l.push(s); }
  return l;
}
const all = [0, 1, 2].flatMap((seed) => years(seed, 8));

describe('the two men on the plates of the day', () => {
  it('knows Hartley, Gromov, Tarasov and Bykov for one drawing, and a painted man for himself', () => {
    const s = start(1, 0), of = (name: string, c: Club) => drawnFrom(s, name, c);
    expect(new Set([of('Hartley', 0), of('Gromov', 1), of('Tarasov', 1), of('Bykov', 1)]).size).toBe(1);
    expect(of('Garrick', 0)).toBe('Garrick'); expect(of('Morozov', 1)).toBe('Morozov'); expect(of('Lisenko', 1)).not.toBe(of('Gromov', 1));
  });
  it('never have the same face while my nine hold another, and mine is the one who gives way', () => {
    let before = 0;
    for (const s of all) { const nines = ALL.map((c) => propose(s, c)), men = ALL.map((c) => poster(s, c, nines[c])!); for (const c of ALL) for (const foe of ALL) {
      if (c === foe) continue;
      const nine = nines[c], his = men[foe], alone = men[c], man = poster(s, c, nine, { man: his, club: foe })!, face = drawnFrom(s, his.name!, foe);
      expect(nine).toContain(man.number); expect(drawnFrom(s, man.name!, c), `${PLAYABLE[c].short} ${man.name}, ${his.name}`).not.toBe(face);
      if (drawnFrom(s, alone.name!, c) === face) before++; else expect(man.name).toBe(alone.name);
    } }
    expect(before).toBeGreaterThan(0); // It did happen.
  });
  it('keeps the star while he plays, and the first choice when all of them look alike', () => {
    const s = start(1, 0), nine = propose(s, 0), man = poster(s, 0, nine)!; expect(man.name).toBe('Mercer');
    expect(poster(s, 0, [man.number], { man, club: 0 })).toBe(crew(s, 0).find((p) => p.name === 'Mercer') ?? man);
  });
});
