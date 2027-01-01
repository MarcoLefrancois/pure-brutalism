import { describe, expect, it } from 'vitest';
import { close, enter, propose, sheet, start, today, type Club, type Season, type Sheet } from '../src/core/season';
import { GATE, PRICE, buy, crew } from '../src/core/purse';
import { BEDS, COUNT, cure, patients, showman, spans, stops, takings, tally } from '../src/game/receipts';

/** The first evening of a season, with the match I want in it. */
function first(club: Club, change: (r: Sheet, s: Season) => void = () => undefined): Season {
  const s = start(7, club), blank = (): Sheet => { const r = sheet(); r.score = [20, 10]; r.goals = [1, 1]; return r; }, own = blank(); change(own, s); enter(s, own, false); close(s, blank(), blank()); return s;
}
const nine = (s: Season, at: 0 | 1) => { const c = today(s)[0][at]; return crew(s, c).filter((p) => propose(s, c).includes(p.number)); };
const who = (p: { name?: string; number: number; role: string }) => ({ name: p.name!, number: p.number, role: p.role }) as Sheet['hurt'][number]['man'];
const CLUBS = [0, 1, 2, 3, 4, 5] as Club[];

describe('the money of an evening', () => {
  it.each(CLUBS)('adds up, from the purse before to the purse after, club %i', (c) => {
    const s = first(c), t = takings(s), wages = t.lines.find((q) => q[0] === 'wages')!; expect(t.before + t.net).toBe(t.after); expect(t.after).toBe(s.purse[c]); expect(t.gross + wages[2]).toBe(t.net); expect(t.lines[0]).toEqual(['door', 1, GATE.door]);
  });
  it('holds for a season kept before men were paid', () => { const s = first(0); for (const r of s.results) { delete r.wages; delete r.had; } const t = takings(s); expect(t.lines.some((q) => q[0] === 'wages')).toBe(false); expect(t.before).toBe(t.after - t.net); s.purse[0] = 0; expect(takings(s).before).toBe(0); });
  it('ends on the purse of that evening, whatever was spent or earned before it is read', () => {
    const s = first(0), p = crew(s, 0)[3], was = s.purse[0] = takings(s).before + takings(s).net; expect(takings(s).now).toBe(was);
    s.men[0][p.number].miss = 1; expect(buy(s, 0, 'heal', p.number)).toBe(true); let t = takings(s); expect(t.after).toBe(was); expect(t.before + tally(stops(t), 1e5).run).toBe(t.after); expect(t.now).toBe(was - PRICE.heal);
    s.purse[0] = was + 720; t = takings(s); expect(t.after).toBe(was); expect(t.now).toBe(was + 720);
  });
  it('keeps zero as the end of an evening the purse could not pay', () => { const s = first(0), r = s.results.find((q) => q.day === 0 && q.clubs[0] === 0)!; r.had = [50, 0]; r.wages = [5000, 0]; s.purse[0] = 0; const t = takings(s); expect(t.before + t.net).toBeLessThan(0); expect(t.after).toBe(0); expect(t.now).toBe(0); });
  it('leaves no hole in a row of pictures', () => { for (let n = 1; n <= 9; n++) { const l = spans(n); expect(l).toHaveLength(n); let row = 0; for (const w of l) { row += w; expect(row).toBeLessThanOrEqual(6); if (row === 6) row = 0; } expect(row).toBe(0); } });
});

describe('the count of the evening', () => {
  it.each(CLUBS)('goes up with each gain, then down with the wages, to the purse, club %i', (c) => {
    const t = takings(first(c)), l = stops(t); expect(l[0]).toBe(0); expect(Math.max(...l)).toBe(t.gross); expect(l.at(-1)).toBe(t.net); expect(l).toHaveLength(t.lines.length + 1); expect(t.before + tally(l, 1e5).run).toBe(t.after);
  });
  it('stops at the last gain when nobody was paid', () => expect(stops({ lines: [['door', 1, 200], ['win', 1, 100]], net: 300 })).toEqual([0, 200, 300]));
  it('waits, takes one sum after the other, and ends in time', () => {
    const l = [0, 400, 600, 450]; expect(tally(l, -1)).toEqual({ run: 0, begun: 0, done: false }); expect(tally(l, 0)).toEqual({ run: 0, begun: 1, done: false }); expect(tally(l, COUNT.each)).toEqual({ run: 400, begun: 2, done: false }); expect(tally(l, COUNT.each * 3)).toEqual({ run: 450, begun: 3, done: true });
    const long = Array.from({ length: 11 }, (_, i) => i * 50); expect(tally(long, COUNT.most - 1).done).toBe(false); expect(tally(long, COUNT.most)).toEqual({ run: 500, begun: 10, done: true }); expect(tally([0], 0)).toEqual({ run: 0, begun: 0, done: true });
  });
  it('never goes back while the gains come in', () => { const l = [0, 429, 669, 819, 1019]; let was = 0; for (let ms = 0; ms < COUNT.each * 4; ms += 16) { const { run } = tally(l, ms); expect(run).toBeGreaterThanOrEqual(was); was = run; } });
});

describe('the man the crowd paid the most for', () => {
  it('is mine, and counts his goals and his blows', () => {
    const s = first(2, (r, q) => { const [a, b] = nine(q, 0).slice(-2), [x, y] = nine(q, 1).slice(-2); r.scorers = [{ team: 0, number: a.number, goals: 1 }, { team: 1, number: x.number, goals: 5 }]; r.hurt = [{ team: 1, man: who(x), by: who(b), starter: true, grave: false }, { team: 0, man: who(a), by: who(y), starter: true, grave: false }]; });
    const r = s.results.find((q) => q.day === 0 && q.clubs[0] === 2)!, best = showman(s, r)!; expect(best.blows).toBe(1); expect(best.goals).toBe(0); expect(best.man.name).toBe(r.hurt[0].by.name);
    r.scorers[0].goals = 2; const now = showman(s, r)!; expect(now.goals).toBe(2); expect(now.man.number).toBe(r.scorers[0].number); expect(crew(s, 2).some((p) => p.name === now.man.name)).toBe(true);
  });
  it('is nobody when mine neither scored nor hurt', () => { const s = first(0, (r, q) => { r.scorers = [{ team: 1, number: nine(q, 1)[4].number, goals: 1 }]; }); expect(showman(s, s.results.find((q) => q.clubs[0] === 0)!)).toBeUndefined(); });
});

describe('the clinic', () => {
  it('names whoever misses a match, and leaves once he has been', () => {
    const s = first(0), [a, b] = crew(s, 0).slice(3, 5); expect(patients(s)).toEqual([]); s.men[0][a.number].miss = 1; s.men[0][b.number].miss = 2; s.purse[0] = PRICE.heal * 2;
    expect(patients(s).map((q) => [q.man.name, q.miss, q.poor])).toEqual([[a.name, 1, false], [b.name, 2, false]]); expect(buy(s, 0, 'heal', a.number)).toBe(true); expect(buy(s, 0, 'heal', b.number)).toBe(true); expect(patients(s)).toEqual([]);
  });
  it('says so when the club cannot pay', () => { const s = first(0), p = crew(s, 0)[3]; s.men[0][p.number].miss = 1; s.purse[0] = PRICE.heal - 1; expect(patients(s)).toEqual([{ man: p, miss: 1, poor: true }]); });
  it('never promises more than one match', () => { expect(cure(1)).toBe('Out 1 match, 300 to heal'); expect(cure(2)).toBe('Out 2 matches, 300 for one less'); expect(BEDS).toBeGreaterThan(1); });
});
