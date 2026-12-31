import { describe, expect, it, vi } from 'vitest';
import { PLAYABLE } from '../src/core/invited';
import { crew } from '../src/core/purse';
import { close, enter, isFinal, mine, next, over, propose, sheet, start, type Club, type Season } from '../src/core/season';
import { boys, choose, waiting } from '../src/core/relief';
vi.stubGlobal('matchMedia', () => ({ matches: false }));
const { FRAMES, poster } = await import('../src/game/poster'), { byHand, face, starOf } = await import('../src/game/versus'), { heroOf } = await import('../src/game/home');

const won = { ...sheet(), score: [10, 0] as [number, number] };
/** The first day of each year of a career. */
function years(seed: number, n: number): Season[] {
  let s = start(seed, (seed % 6) as Club); const l = [s];
  for (let y = 0; y < n; y++) { while (!over(s)) { if (mine(s)) { enter(s, won, true); close(s, ...(isFinal(s) ? [] : [won, won])); } else close(s, won); } s = next(s, seed * 100 + y); for (let r = waiting(s); r; r = waiting(s)) choose(s, r, y % 2 ? r.other : r.number); l.push(s); }
  return l;
}
const all = [0, 1, 2].flatMap((seed) => years(seed, 8));

const PAINTED = import.meta.glob('../public/portraits/**/*.webp'), there = (file: string) => file.replace('./', '../public/') in PAINTED;
const HEROES = Object.keys(import.meta.glob('../public/heroes/*.webp'));
const CLUBS: Club[] = [0, 1, 2, 3, 4, 5];

describe('two clubs set side by side', () => {
  it('have a big painting each, cut out of its ground, all different: no portrait in a frame ever stands beside a hero', () => {
    const art = CLUBS.map((c) => heroOf(c)); expect(new Set(art.map((h) => h.src)).size).toBe(6);
    for (const h of art) { expect(FRAMES[h.short], h.short).toBeTruthy(); expect(HEROES).toContain(h.src.replace('./', '../public/')); }
  });
});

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
    for (const s of all) for (const c of CLUBS) for (const p of crew(s, c)) { expect(byHand(p.name!, c, s), p.name).toBe(true); expect(there(face(p.name!, c, s)), p.name).toBe(true); } for (let c = CLUBS.length; c < PLAYABLE.length; c++) if (/* On trial. */ PLAYABLE[c].short !== 'RHEINWERK') for (const p of [...PLAYABLE[c].members, ...PLAYABLE[c].bench!]) { expect(byHand(p.name!, c, undefined), p.name).toBe(true); expect(there(face(p.name!, c, undefined)), p.name).toBe(true); }
  });
});
