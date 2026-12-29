// Who stands for a club on the plate of the day: always a painting, never a picture of the figure in the arena.
import { describe, expect, it } from 'vitest';
import { crew } from '../src/core/purse';
import { boys } from '../src/core/relief';
import { propose, start, type Club } from '../src/core/season';
import { poster } from '../src/game/season';
import { byHand, face, starOf } from '../src/game/versus';

const PAINTED = import.meta.glob('../public/portraits/**/*.webp'), there = (file: string) => file.replace('./', '../public/') in PAINTED;
const CLUBS: Club[] = [0, 1, 2, 3, 4, 5];

describe('the two men of the plate', () => {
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
  it('keeps the star of a rival when nobody else of his nine has been painted', () => {
    const s = start(4), nine = propose(s, 4).filter((n) => n !== starOf(4).number);
    expect(poster(s, 4, nine)?.name).toBe('Lindqvist');
  });
  it('takes the painted recruit who came up once the star has gone, and nobody when no painting is left', () => {
    const s = start(4), slot = crew(s, 4).findIndex((p) => p.name === 'Lindqvist'), { number } = boys(4).find((p) => p.number >= 300)!;
    s.relief = [{ year: 0, club: 4, slot, number, other: number + 1, out: 'Lindqvist' } as unknown as NonNullable<typeof s.relief>[number]]; const boy = crew(s, 4)[slot];
    expect(boy.name).not.toBe('Lindqvist'); expect(poster(s, 4, crew(s, 4).map((p) => p.number))?.name).toBe(boy.name); expect(there(face(boy.name!, 4, s))).toBe(true);
    expect(poster(s, 4, [])).toBeUndefined();
  });
  it('takes the rendered men for what they are', () => { const s = start(4); expect(byHand('Sandvik', 4, s)).toBe(false); expect(byHand('Nygaard', 4, s)).toBe(false); for (const p of crew(s, 0)) expect(byHand(p.name!, 0, s), p.name).toBe(true); });
});
