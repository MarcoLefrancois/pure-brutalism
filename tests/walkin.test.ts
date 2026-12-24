import { describe, expect, it } from 'vitest';
import { CLUBS, DAYS, bout, enter, close, simulate, start, today, type Season } from '../src/core/season';
import { MASS } from '../src/core/squads';
import { WALK, WALK_LASTS, arrow, beatAt, billing, headline, placeOf } from '../src/game/walkin';

/** The same season, played by nobody, up to that day. */
function until(day: number): Season { const s = start(7); while (s.day < day) { enter(s, simulate(bout(s, 0)), false); close(s, simulate(bout(s, 1)), simulate(bout(s, 2))); } return s; }

describe('the teams walk in', () => {
  it('shows the hall, the visitors, the men of the house, then gives the picture back', () => {
    const seen: string[] = []; for (let left = WALK_LASTS; left > 0; left -= 0.1) { const { beat } = beatAt(left); if (seen[seen.length - 1] !== beat) seen.push(beat); }
    expect(seen).toEqual(['hall', 'away', 'home', 'glide']); expect(beatAt(WALK.glide - 0.01).beat).toBe('glide'); expect(WALK_LASTS).toBeLessThan(10);
  });
  it('gives everybody room, on a pitch with nothing in his way, and stands them still before the picture changes', () => {
    const l = Array.from({ length: 9 }, (_, k) => placeOf(k, WALK.away)); expect(l.every((p) => p.vz === 0)).toBe(true);
    l.forEach((p, i) => { expect(Math.abs(p.x)).toBeLessThan(9); l.slice(i + 1).forEach((q) => expect(Math.hypot(p.x - q.x, p.z - q.z)).toBeGreaterThan(1.7)); });
    expect(l.slice(1).every((p) => p.z < l[0].z)).toBe(true); expect(placeOf(3, 0).z).toBeLessThan(placeOf(3, 1).z);
  });
  it('puts the star at the point, and somebody there when he is missing', () => {
    for (const c of CLUBS) { const l = arrow(c.members); expect(l).toHaveLength(9); expect(l[0].star).toBe(true); expect(new Set(l).size).toBe(9); expect(MASS[l[1].role]).toBeLessThanOrEqual(MASS[l[8].role]); expect(arrow(c.members.filter((p) => !p.star))).toHaveLength(8); }
  });
  it('is kept for the evenings that count', () => {
    const early = start(7); expect(headline(early, false)).toBeUndefined();
    const s = until(6), hot = headline(s, true)!, [home, away] = today(s)[0]; expect(headline(s, false)).toBeUndefined();
    const last = s.results.filter((r) => r.clubs.includes(home) && r.clubs.includes(away)).pop()!;
    expect(hot.big).toBe('RIVALRY NIGHT'); for (const w of [...last.score, CLUBS[home].short, CLUBS[away].short]) expect(hot.small).toContain(String(w));
  });
  it('always opens the final, and names the leader first', () => {
    const s = until(DAYS), [a, b] = today(s)[0], w = headline(s, false)!; expect(w.big).toBe('THE FINAL'); expect(w.small.indexOf(CLUBS[a].short)).toBeLessThan(w.small.indexOf(CLUBS[b].short));
  });
  it('calls nobody a hero of his city away from home', () => { for (const c of CLUBS) for (const p of c.members) expect(billing(c, p.number, false)).not.toContain('Hometown'); expect(CLUBS.some((c) => billing(c, c.members.find((p) => p.star)!.number, true) === 'Hometown Hero')).toBe(true); });
});
