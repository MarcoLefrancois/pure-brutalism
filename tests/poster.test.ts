import { describe, expect, it, vi } from 'vitest';
import { PLAYABLE } from '../src/core/invited';
import { FIRST } from '../src/core/faces';
import { crew } from '../src/core/purse';
import { ALL, close, enter, isFinal, mine, next, over, propose, sheet, start, type Club, type Season } from '../src/core/season';
import { boys, choose, waiting } from '../src/core/relief';
vi.stubGlobal('matchMedia', () => ({ matches: false }));
const { drawnFrom, poster } = await import('../src/game/poster'), { byHand, face, starOf } = await import('../src/game/versus');

const won = { ...sheet(), score: [10, 0] as [number, number] };
/** The first day of each year of a career. */
function years(seed: number, n: number): Season[] {
  let s = start(seed, (seed % 6) as Club); const l = [s];
  for (let y = 0; y < n; y++) { while (!over(s)) { if (mine(s)) { enter(s, won, true); close(s, ...(isFinal(s) ? [] : [won, won])); } else close(s, won); } s = next(s, seed * 100 + y); for (let r = waiting(s); r; r = waiting(s)) choose(s, r, y % 2 ? r.other : r.number); l.push(s); }
  return l;
}
const all = [0, 1, 2].flatMap((seed) => years(seed, 8));

describe('the two men on the plates of the day', () => {
  it('knows two men for one face, and a star for himself', () => {
    const s = start(1, 0), of = (name: string) => drawnFrom(s, name); expect(FIRST.Prat).toBe(FIRST.Penhallow); expect(of('Prat')).toBe(of('Penhallow'));
    expect(of('Garrick')).toBe('Garrick'); expect(of('Morozov')).toBe('Morozov'); expect(of('Lisenko')).not.toBe(of('Gromov'));
  });
  it('never have the same face while my nine hold another painted man, and mine is the one who gives way', () => {
    let before = 0;
    for (const s of all) { const nines = ALL.map((c) => propose(s, c)), men = ALL.map((c) => poster(s, c, nines[c])!); for (const c of ALL) for (const foe of ALL) {
      if (c === foe) continue;
      const nine = nines[c], his = men[foe], alone = men[c], man = poster(s, c, nine, { man: his, club: foe }), taken = his && drawnFrom(s, his.name!);
      if (!man || !alone || !nine.includes(man.number)) { expect(man?.name).toBe(alone?.name); if (man) expect(man.name).toBe(starOf(c).name); continue; }
      const others = crew(s, c).some((p) => nine.includes(p.number) && byHand(p.name!, c, s) && drawnFrom(s, p.name!) !== taken);
      if (others) expect(drawnFrom(s, man.name!), `${PLAYABLE[c].short} ${man.name}, ${his?.name}`).not.toBe(taken);
      if (drawnFrom(s, alone.name!) === taken) before++; else expect(man.name).toBe(alone.name);
    } }
    expect(before).toBeGreaterThan(0); // It did happen.
  });
  it('keeps the star while he plays, and the first choice when all of them look alike', () => {
    const s = start(1, 0), nine = propose(s, 0), man = poster(s, 0, nine)!; expect(man.name).toBe('Mercer');
    expect(poster(s, 0, [man.number], { man, club: 0 })).toBe(crew(s, 0).find((p) => p.name === 'Mercer') ?? man);
  });
});

const PAINTED = import.meta.glob('../public/portraits/**/*.webp'), there = (file: string) => file.replace('./', '../public/') in PAINTED;
const CLUBS: Club[] = [0, 1, 2, 3, 4, 5];

describe('always a painting, never a picture of the figure in the arena', () => {
  it('shows the star while he plays', () => {
    const s = start(4);
    for (const c of CLUBS) { const nine = propose(s, c), star = crew(s, c).find((p) => p.name === starOf(c).name)!; if (nine.includes(star.number)) expect(poster(s, c, nine)?.name).toBe(star.name); }
  });
  it('is a painting whoever is missing, and its file is there', () => {
    const s = start(4);
    for (const c of CLUBS) for (const out of [starOf(c).number, 0]) {
      const p = poster(s, c, propose(s, c).filter((n) => n !== out))!;
      expect(byHand(p.name!, c, s), p.name).toBe(true); expect(there(face(p.name!, c, s)), p.name).toBe(true);
    }
  });
  it('takes one of his nine for the star of a rival, and the star when nobody is left', () => {
    const s = start(4), nine = propose(s, 4).filter((n) => n !== starOf(4).number);
    expect(nine).toContain(poster(s, 4, nine)?.number); expect(poster(s, 4, [])?.name).toBe('Lindqvist');
  });
  it('takes another painting once the star has gone, a recruit if it must, and nobody when no man is left', () => {
    const s = start(4), slot = crew(s, 4).findIndex((p) => p.name === 'Lindqvist'), { number } = boys(4).find((p) => p.number >= 300)!;
    s.relief = [{ year: 0, club: 4, slot, number, other: number + 1, out: 'Lindqvist' } as unknown as NonNullable<typeof s.relief>[number]]; const boy = crew(s, 4)[slot];
    expect(boy.name).not.toBe('Lindqvist'); expect(byHand(poster(s, 4, crew(s, 4).map((p) => p.number))!.name!, 4, s)).toBe(true); expect(poster(s, 4, [number])?.name).toBe(boy.name); expect(there(face(boy.name!, 4, s))).toBe(true);
    expect(poster(s, 4, [])).toBeUndefined();
  });
  it('is there for everybody in the six clubs, and for the guests', () => {
    for (const s of all) for (const c of CLUBS) for (const p of crew(s, c)) { expect(byHand(p.name!, c, s), p.name).toBe(true); expect(there(face(p.name!, c, s)), p.name).toBe(true); } for (let c = CLUBS.length; c < PLAYABLE.length; c++) for (const p of [...PLAYABLE[c].members, ...PLAYABLE[c].bench!]) { expect(byHand(p.name!, c, undefined), p.name).toBe(true); expect(there(face(p.name!, c, undefined)), p.name).toBe(true); }
  });
});
