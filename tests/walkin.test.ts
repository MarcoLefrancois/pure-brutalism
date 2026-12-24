import { describe, expect, it } from 'vitest';
import { CLUBS, DAYS, bout, enter, close, simulate, start, today, type Season } from '../src/core/season';
import { MASS } from '../src/core/squads';
import { ARMS, WALK, WALK_LASTS, arrow, beatAt, billing, headline, placeOf, recordOf, shotAt, stanceOf } from '../src/game/walkin';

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
    // Deep V wedge: star stands well clear ahead of row 1, and outer wings angle inward.
    expect(l[0].z - l[1].z).toBeGreaterThanOrEqual(2); expect(l[0].yaw).toBe(0); expect(Math.sign(l[1].yaw)).toBe(-Math.sign(l[1].x));
  });
  it('frames all nine from wide to near-square, the front five on upright tablets, and the front trio on upright phones', () => {
    /** Who is out of the picture at that second: the same sums as `Stage.lens`. */
    const out = (aspect: number, t: number, men: number): number[] => { const s = shotAt(aspect, t), half = Math.min(Math.tan((s.fov * Math.PI) / 360) * Math.max(s.across, aspect), Math.tan((39 * Math.PI) / 180) * aspect), turn = Math.atan2(-0.22 * s.x, s.z + 5);
      return Array.from({ length: men }, (_, k) => k).filter((k) => { const p = placeOf(k, t); return [-ARMS, ARMS].some((w) => Math.abs(Math.tan(Math.atan2(p.x + w - s.x, s.z - p.z) - turn)) > half); }); };
    for (const beat of ['away', 'home'] as const) {
      for (const aspect of [0.88, 0.96, 1.1, 1.33, 1.5, 1.6, 1.78, 2.2]) for (let t = 0; t <= WALK[beat]; t += 0.1) expect(out(aspect, t, 9), `${aspect} at ${t}`).toEqual([]);
      for (const aspect of [0.65, 0.75, 0.85]) expect(out(aspect, WALK[beat], 5), `${aspect}`).toEqual([]);
      for (const aspect of [0.46, 0.56, 0.64]) expect(out(aspect, WALK[beat], 3), `${aspect}`).toEqual([]);
    }
  });
  it('puts the star at the point, and somebody there when he is missing', () => {
    for (const c of CLUBS) { const l = arrow(c.members); expect(l).toHaveLength(9); expect(l[0].star).toBe(true); expect(new Set(l).size).toBe(9); expect(MASS[l[1].role]).toBeLessThanOrEqual(MASS[l[8].role]); expect(arrow(c.members.filter((p) => !p.star))).toHaveLength(8); }
  });
  it('gives varied stances across the nine instead of clones', () => {
    for (const c of CLUBS) { const stances = arrow(c.members).map((p, k) => stanceOf(p.role, k)); expect(stances[0]).toBe('fists'); expect(new Set(stances.slice(1)).size).toBeGreaterThanOrEqual(3); }
  });
  it('is kept for the evenings that count', () => {
    const early = start(7); expect(headline(early, false)).toBeUndefined(); expect(recordOf(early, 0)).toBe('');
    const s = until(6), hot = headline(s, true)!, [home, away] = today(s)[0]; expect(headline(s, false)).toBeUndefined();
    const last = s.results.filter((r) => r.clubs.includes(home) && r.clubs.includes(away)).pop()!;
    expect(hot.big).toBe('RIVALRY NIGHT'); for (const w of [...last.score, CLUBS[home].short, CLUBS[away].short]) expect(hot.small).toContain(String(w));
    expect(recordOf(s, home)).toMatch(/^[1-6](ST|ND|RD|TH) · \d+W/);
  });
  it('always opens the final, and names the leader first', () => {
    const s = until(DAYS), [a, b] = today(s)[0], w = headline(s, false)!; expect(w.big).toBe('THE FINAL'); expect(w.small.indexOf(CLUBS[a].short)).toBeLessThan(w.small.indexOf(CLUBS[b].short));
  });
  it('calls nobody a hero of his city away from home', () => { for (const c of CLUBS) for (const p of c.members) expect(billing(c, p.number, false)).not.toContain('Hometown'); expect(CLUBS.some((c) => billing(c, c.members.find((p) => p.star)!.number, true) === 'Hometown Hero')).toBe(true); });
});
