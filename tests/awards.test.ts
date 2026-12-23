import { describe, expect, it } from 'vitest';
import { HALL, SHIELD, TROPHIES, VOTE, awards, crowned, hunt, legends, medalsOf, runners } from '../src/core/awards';
import { createMatch } from '../src/core/match';
import { play } from '../src/core/session';
import { choose, waiting } from '../src/core/relief';
import { bout, close, enter, honour, isFinal, mine, next, over, revive, sheet, sides, start, today, type Season, type Sheet } from '../src/core/season';
import { CLUBS } from '../src/core/squads';
import { winter } from '../src/core/years';

const nine = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, 50])), score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], goals: [1, 0], spent: [nine, nine], ...o });
/** Mercer, number 8 of the Boilermen, scores twice a match and has the last word. */
const year = (s: Season, goals = 2): Season => { while (!over(s)) { if (mine(s)) { enter(s, score({ scorers: goals ? [{ team: 0, number: 8, goals }] : [], turn: { half: 2, left: 9, team: 0, from: 0, by: 8, how: 'goal' } }), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); } return s; };
const settle = (s: Season): Season => { for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number); return s; };

describe('the trophies', () => {
  it('are given once the final is over, and not before', () => { const s = start(1); expect(runners(s)).toEqual([]); expect(awards(s)).toEqual([]); expect(legends(s)).toEqual([]); year(s); expect(awards(s).map((m) => m.trophy)).toEqual([0, 2, 3]); expect(TROPHIES).toHaveLength(4); });
  it('the Sphere goes to the man who did most, by the four parts of the vote', () => { const [a, b] = runners(year(start(1))); expect(Object.values(VOTE).reduce((x, y) => x + y)).toBe(100); expect(a.name).toBe('Mercer'); expect(a.vote.stats).toBeCloseTo(VOTE.stats); expect(a.vote.team).toBeCloseTo(VOTE.team); expect(a.vote.big).toBeCloseTo(VOTE.big); expect(a.total).toBeLessThanOrEqual(100); expect(a.total).toBeGreaterThan(b.total); });
  it('the Stretcher counts men on the crane, the Vault goals let in, the Spark Plug only the young', () => {
    const s = start(1), by = { name: 'Thackray', number: 3, role: 'Enforcer' as const }, man = { name: 'Zimin', number: 10, role: 'Striker' as const }; enter(s, score({ hurt: [{ team: 1, man: { ...man, name: CLUBS[1].bench![0].name! }, by, starter: false, grave: false }] }), true); close(s, score(), score()); year(s); const l = awards(s);
    expect(l.find((m) => m.trophy === 1)?.name).toBe('Thackray'); expect(l.find((m) => m.trophy === 2)?.name).toBe('Stannard'); const young = l.find((m) => m.trophy === 3)!; expect(runners(s).find((q) => q.name === young.name)!.age).toBeLessThan(24);
  });
  it('are kept from one year to the next, and read back', () => { const s = year(start(1)), n = settle(next(s, 2)); expect(n.medals).toEqual(awards(s)); expect(crowned(n)?.name).toBe('Mercer'); expect(medalsOf(n, 'Mercer')).toHaveLength(1); expect(revive(JSON.stringify(n))).toEqual(n); const z = settle(next(year(n), 3)); expect(medalsOf(z, 'Mercer').map((m) => m.year)).toEqual([0, 1]); expect(honour(s).sphere).toEqual({ name: 'Mercer', club: 0 }); });
  it('the file refuses a trophy given twice, or to nobody', () => { const n = settle(next(year(start(1)), 2)), m = n.medals![0]; for (const bad of [[m, m], [{ ...m, name: 'Nobody' }], [{ ...m, year: 1 }], [{ ...m, trophy: 4 }], 'x']) expect(revive(JSON.stringify({ ...n, medals: bad }))).toBeUndefined(); const { medals: _, ...old } = n; expect(revive(JSON.stringify(old))).toBeDefined(); });
});
describe('the crown', () => {
  it('keeps a man young for one winter', () => {
    const plain = settle(next(year(start(1)), 2)), s = year({ ...plain }), lost = (q: Season) => -(winter(q).drift.Mercer?.SPD ?? 0); expect(awards(s)[0].name).toBe('Mercer');
    const other = settle(next(year(start(1)), 2)); while (!over(other)) { if (mine(other)) { enter(other, score({ scorers: [{ team: 0, number: 9, goals: 5 }] }), true); close(other, ...(isFinal(other) ? [] : [score(), score()])); } else close(other, score()); } expect(awards(other)[0].name).not.toBe('Mercer');
    expect(lost(s)).toBeLessThan(lost(other)); expect(lost(s) / lost(other)).toBeCloseTo(SHIELD, 0);
  });
  it('puts their Enforcer after him, and after nobody else', () => {
    const n = settle(next(year(start(1)), 2)), b = bout(n, 0), g = b.grudge!; expect(g.on).toBe(8); expect(g.team).toBe(1); expect(b.squads[1].members.find((p) => p.number === g.number)!.role).toBe('Enforcer');
    expect(bout(n, 1).grudge).toBeUndefined(); expect(bout(start(1), 0).grudge).toBeUndefined(); expect(hunt({ ...n, medals: [] }, sides(n, today(n)[0]).squads)).toBeUndefined();
    const near = (on?: number) => { let sum = 0, k = 0; for (let seed = 0; seed < 3; seed++) { const m = createMatch(seed, b.squads); m.grudge = on ? { ...g, on, wait: 0, every: 0 } : undefined; while (m.phase !== 'over') { play(m); const p = m.players.find((q) => q.team === 1 && q.number === g.number), o = m.players.find((q) => !q.team && q.number === 8); /* Either may have been replaced. */ if (m.phase === 'play' && p && o && !p.out && !o.out) { sum += Math.hypot(p.x - o.x, p.y - o.y); k++; } } } return sum / k; }; expect(near(8)).toBeLessThan(near() * 0.85);
  });
});
describe('the Hall of Fame', () => {
  it('takes in a man who leaves with enough behind him, once', () => {
    const s = year(start(1)); expect(legends(s)).toEqual([]); const t = year(start(1)); t.past = { Garrick: [40, HALL.goals, 3] }; const [g] = legends(t); expect(g).toMatchObject({ name: 'Garrick', club: 0, year: 2075, goals: HALL.goals, blows: 3 }); expect(g.matches).toBeGreaterThan(40); expect(honour(t).hall).toHaveLength(1); expect(honour(s).hall).toBeUndefined();
    expect(legends({ ...t, past: { Garrick: [40, HALL.goals - 1, HALL.blows - 1] } })).toEqual([]); expect(legends({ ...t, past: {}, medals: [{ year: 0, trophy: 0, name: 'Garrick', club: 0 }] })).toHaveLength(1);
  });
});
