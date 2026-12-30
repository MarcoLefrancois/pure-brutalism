import { describe, expect, it } from 'vitest';
import { close, enter, foeOf, mine, ours, sheet, side, start, type Club, type Season } from '../src/core/season';
import { PLAYABLE } from '../src/core/invited';
import { FRESH, newsOf, nineOf, reads, spent, spots, threat, type Known } from '../src/game/scout';

const day = (s: Season) => { const won = { ...sheet(), score: [30, 10] as [number, number] }; if (mine(s)) { enter(s, won, true); close(s, won, won); } else close(s, won); };
const read = (s: Season, key: string, l?: Known[]) => reads(s, l).find((r) => r.key === key)!;

describe('their nine on the floor', () => {
  it('never covers one face with another, and keeps everybody on the floor', () => {
    for (const c of [0, 1, 2, 3, 4, 5] as const) { const l = spots(c); expect(l).toHaveLength(9); l.forEach(([x, y], i) => { expect(x).toBeGreaterThanOrEqual(10); expect(x).toBeLessThanOrEqual(93); expect(y).toBeGreaterThanOrEqual(14); expect(y).toBeLessThanOrEqual(86); for (const [a, b] of l.slice(i + 1)) expect(Math.abs(a - x) >= 13.9 || Math.abs(b - y) >= 17.9, `club ${c}, ${i}`).toBe(true); }); }
  });
  it('leaves a man of the wings on his side, and the goalkeeper last', () => {
    for (const c of [0, 1, 2, 3, 4, 5] as const) { const l = spots(c); PLAYABLE[c].style!.posts!.forEach(([, y], i) => expect(Math.sign(l[i + 1][1] - 50)).toBe(Math.sign(y))); expect(Math.max(...l.map((p) => p[0]))).toBe(l[0][0]); }
  });
});

describe('what the scout says', () => {
  it('is about the nine I will meet', () => { const s = start(4); expect(nineOf(s).map((q) => q.man.number)).toEqual(side(s, foeOf(s)).members.map((p) => p.number)); });
  it('names the one who has done the most, and their star before anybody has', () => {
    const s = start(4), l = nineOf(s); expect(threat(l).man.star).toBe(true); expect(read(s, 'threat').text).toBe('Their best man.');
    const [, a, b] = l; a.goals = 1; b.goals = 1; b.crane = 2; expect(threat(l)).toBe(b); expect(read(s, 'threat', l).text).toBe('1 goal, 2 men sent to the crane this season.');
  });
  it('gives the tired as the way in, else a fact of the two nines', () => {
    const s = start(4), l = nineOf(s); l.forEach((q) => { q.man = { ...q.man, energy: 100, hurt: false }; }); expect(read(s, 'way', l).text).toMatch(/^(your nine \d+, theirs \d+\.|None on paper)/);
    l[3].man.energy = FRESH; expect(read(s, 'way', l).text).not.toContain('recovered'); l[3].man.energy = 55; expect(read(s, 'way', l)).toMatchObject({ who: l[3].man.name, text: 'has not recovered: 55 energy.' });
    l[4].man.hurt = true; expect(read(s, 'way', l).text).toBe(`has not recovered: 55 energy. ${l[4].man.name} plays hurt.`);
  });
  it('remembers the last match between us, from my side', () => {
    const s = start(4), first = foeOf(s); expect(read(s, 'last').head).toBe('First meeting'); while (s.day < 5) day(s); expect(foeOf(s)).toBe(first);
    const r = s.results.find((q) => q.clubs.includes(ours(s)) && q.clubs.includes(first))!, i = r.clubs.indexOf(ours(s)); expect(read(s, 'last')).toMatchObject({ head: 'Last time', who: `You ${r.score[i]}, them ${r.score[1 - i]}.` });
  });
  it('puts what they bought this morning on the man himself', () => {
    const s = start(4); while (s.day < 2) day(s); const c = foeOf(s) as Club, p = side(s, c).members[4], was = spent(s); s.buys.push({ day: s.day, club: c, deal: 'heal', number: p.number });
    expect(newsOf(s, p)).toContainEqual({ text: 'Healed today', now: true }); expect(spent(s)).toBe(was + 300);
  });
});
