import { describe, expect, it } from 'vitest';
import { END, PLACES, SCAR, awaited, endOf, returns, scarsOf, type Scar } from '../src/core/scars';
import { hypeOf, HYPE } from '../src/core/air';
import { crew, offer, refusal } from '../src/core/purse';
import { rival } from '../src/core/story';
import { choose, leaving, waiting } from '../src/core/relief';
import { ALL, DAYS, MISS, RETURN, allowed, close, enter, feud, isFinal, mine, next, over, propose, revive, sheet, side, start, states, today, type Club, type Season, type Sheet } from '../src/core/season';

const nine = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, 50])), score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], goals: [1, 0], spent: [nine, nine], ...o });
const day = (s: Season, o: Partial<Sheet> = {}): Season => { if (mine(s)) { enter(s, score(o), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); return s; };
const man = (s: Season, c: Club, number: number) => { const p = crew(s, c).find((q) => q.number === number)!; return { name: p.name!, number, role: p.role }; };
const settle = (s: Season): Season => { for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number); return s; };
const scar = (o: Partial<Scar> = {}): Scar => ({ year: 0, day: 0, club: 0, name: 'Mercer', foe: 1, by: 'Volkov', place: 'knee', ...o });
/** Mercer (8) and Garrick (2) are carried off by number 4 on the first day, over many seasons. */
const many = (n: number, prepare: (s: Season) => void = () => {}): Season[] => Array.from({ length: n }, (_, i) => { const s = start(i); prepare(s); const foe = today(s)[0].find((c) => c !== 0)!; return day(s, { hurt: [8, 2].map((k) => ({ team: 0, man: man(s, 0, k), by: man(s, foe, 4), starter: true, grave: false })) }); });
const rate = (l: Season[], name: string) => { const grave = l.filter((s) => s.results[0].hurt.find((h) => h.man.name === name)!.grave); return [grave.filter((s) => scarsOf(s, name).length).length / grave.length, grave.filter((s) => endOf(s, name)).length / grave.length, l.filter((s) => s.scars?.some((q) => q.name === name) && !grave.includes(s)).length]; };

describe('a scar', () => {
  it('comes from a grave injury, one time in five, and twice as often to a man who was playing hurt', () => {
    const [fit, , light] = rate(many(1500), 'Mercer'), [hurt] = rate(many(1500, (s) => { s.men[0][8].miss = 1; }), 'Mercer'); expect(light).toBe(0); expect(fit).toBeCloseTo(SCAR.chance, 1); expect(hurt / fit).toBeGreaterThan(1.5); expect(hurt / fit).toBeLessThan(2.6);
  });
  it('costs where it struck, gives aggression, and goes into the match', () => {
    const s = start(1), was = crew(s, 0).find((p) => p.name === 'Mercer')!.attr; s.scars = [scar()]; const now = side(s, 0).members.find((p) => p.name === 'Mercer')!.attr;
    expect(now[PLACES.knee]).toBe(was.SPD - SCAR.loss); expect(now.AGR).toBe(was.AGR + SCAR.gain); expect(now.THR).toBe(was.THR); s.scars.push(scar({ place: 'ribs', year: 1 })); expect(crew(s, 0).find((p) => p.name === 'Mercer')!.attr.AGR).toBe(was.AGR + 2 * SCAR.gain);
  });
  it('falls the same way when the page is loaded again', () => { const s = start(5), t = revive(JSON.stringify(s))!, foe = today(s)[0].find((c) => c !== 0)!, hurt = [8, 2, 3, 4, 5].map((k) => ({ team: 0 as const, man: man(s, 0, k), by: man(s, foe, 4), starter: true, grave: false })); expect(day(t, { hurt }).scars).toEqual(day(s, { hurt }).scars); });
  it('stays from one season to the next, and nobody carries more than two', () => {
    const s = start(1); s.scars = [scar({ day: 2 })]; while (!over(s)) day(s); const n = settle(next(s, 2)); expect(scarsOf(n, 'Mercer')).toHaveLength(1); expect(revive(JSON.stringify(n))).toEqual(n);
    for (const t of many(400, (q) => { q.year = 2; q.scars = [scar(), scar({ place: 'ribs', year: 1 })]; })) expect(scarsOf(t, 'Mercer')).toHaveLength(2);
  });
  it('brings the crowd to its feet the first time he plays again, once', () => {
    const plain = start(1), s = start(1); day(plain); day(s); s.scars = [scar()]; expect(awaited(s, 0, 'Mercer')).toBe(true); day(plain); day(s); expect(returns(s, 0, s.results.find((r) => r.day === 1 && r.clubs.includes(0))!)).toHaveLength(1); expect(awaited(s, 0, 'Mercer')).toBe(false); expect(hypeOf(s, 0) - hypeOf(plain, 0)).toBe(HYPE.back);
    day(s); expect(returns(s, 0, s.results.find((r) => r.day === 2 && r.clubs.includes(0))!)).toEqual([]);
  });
  it('puts a name in front of the press: whoever did it, before anybody else', () => {
    const s = start(1); let foe: Club = 0; for (let d = 0; d < RETURN; d++) { const f = today(s)[0].find((c) => c !== 0)!; if (!d) foe = f; day(s, d ? {} : { hurt: [{ team: 0, man: man(s, 0, 8), by: man(s, f, 4), starter: true, grave: false }, { team: 0, man: man(s, 0, 9), by: man(s, f, 6), starter: true, grave: false }] }); }
    delete s.scars; expect(today(s)[0]).toContain(foe); const by = man(s, foe, 4), last = rival(feud(s)!)!; expect(last.man.name).not.toBe(by.name); s.scars = [scar({ foe, by: by.name })]; const r = rival(feud(s)!)!; expect(r.man).toEqual(by); expect(r.over!.name).toBe('Mercer'); expect(r.mark).toBe('scar');
    s.scars = [scar({ foe, by: by.name, day: 7, year: 0 })]; s.year = 1; expect(rival(feud(s)!)!.mark).toBe('scar'); s.scars[0].day = 0; expect(rival(feud(s)!)!.mark).toBeUndefined();
  });
});
describe('the last blow', () => {
  it('is for men of thirty and more, and rare', () => { const l = many(2500), [, young] = rate(l, 'Mercer'), [, old] = rate(l, 'Garrick'), [, last] = rate(many(300, (s) => { s.year = 0; }), 'Garrick'); expect(young).toBe(0); expect(last).toBeLessThan(0.3); const age = 33; expect(age).toBeGreaterThanOrEqual(END.age); expect(old).toBeLessThan(END.chance * 1.6); });
  it('keeps him out until the winter, whatever anybody pays, and a boy takes his place', () => {
    const s = start(1); s.scars = [scar({ name: 'Ramsden', ended: true })]; day(s); day(s); expect(states(s, 0)[9]).toBe('over'); expect(s.men[0][9].miss).toBe(MISS.grave); s.purse[0] = 9999; expect(refusal(s, 0, 'heal', 9)).toBe('over'); expect(refusal(s, 0, 'fit', 9)).toBe('over'); expect(propose(s, 0)).not.toContain(9); expect(allowed(s, 0, [1, 2, 3, 4, 5, 6, 7, 8, 9])).toBe(false); expect(revive(JSON.stringify(s))).toEqual(s);
    while (!over(s)) day(s); expect(leaving(s, crew(s, 0).find((p) => p.number === 9)!)).toBe(true); const n = settle(next(s, 2)); expect(crew(n, 0).some((p) => p.name === 'Ramsden')).toBe(false); expect(n.relief!.some((r) => r.out === 'Ramsden')).toBe(true); expect(revive(JSON.stringify(n))).toEqual(n);
  });
  it('leaves every club nine men, even with three others hurt', () => { const s = start(1); s.scars = [scar({ name: 'Ramsden', ended: true })]; day(s); for (const n of [2, 3, 4, 5, 6]) Object.assign(s.men[0][n], { miss: 2, grave: true }); const st = states(s, 0); expect(st[9]).toBe('over'); expect(new Set(propose(s, 0)).size).toBe(9); expect(propose(s, 0)).not.toContain(9); });
  it('is not undone by the market', () => { const s = start(1); s.day = 0; const p = offer(s)!; s.scars = [scar({ name: p.name!, ended: true })]; expect(offer(s)).toBeUndefined(); });
});
it('the file refuses blows that cannot have been', () => {
  const s = day(day(start(1))), bad: unknown[] = ['x', [scar({ name: 'Nobody' })], [scar({ foe: 0 })], [scar({ year: 1 })], [scar({ day: DAYS + 1 })], [scar({ place: 'nose' as never })], [scar(), scar(), scar()], [scar({ ended: true }), scar()]]; for (const scars of bad) expect(revive(JSON.stringify({ ...s, scars }))).toBeUndefined(); const { scars: _, ...old } = s; expect(revive(JSON.stringify(old))).toBeDefined(); expect(ALL).toHaveLength(6);
});
