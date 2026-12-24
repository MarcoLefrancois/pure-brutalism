import { describe, expect, it } from 'vitest';
import { crew, known } from '../src/core/purse';
import { ALL, CLUBS, close, enter, isFinal, mine, next, over, revive, sheet, start, today, type Season, type Sheet } from '../src/core/season';
import { drill, standing } from '../src/core/growth';
import { isBoy } from '../src/core/relief';
import { FREE, WANTED } from '../src/core/squads';
import { AGES, CEILINGS, LEGS, ageOf, aged, ceiling, deeds, stageOf, wear, winter } from '../src/core/years';

const all = (n: number): Record<number, number> => Object.fromEntries(Array.from({ length: n }, (_, i) => [i + 1, 50]));
const score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], ...o });
/** My first `men` numbers play every match. */
const year = (s: Season, men: number, o: Partial<Sheet> = {}): Season => { while (!over(s)) { if (mine(s)) { enter(s, score({ spent: [all(men), {}], ...o }), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); } return s; };
const man = (s: Season, name: string) => crew(s, 0).find((p) => p.name === name)!;

describe('the years', () => {
  it('know the age of everybody who may ever play, and of nobody else', () => { const names = new Set(ALL.flatMap((c) => known(c).map((p) => p.name!)).filter((n) => !isBoy(n))); expect(new Set(Object.keys(AGES))).toEqual(names); expect(names.size).toBe(72 + FREE.length + WANTED.length); });
  it('give every club one man in his last season, one at the least', () => { const last = { Goalkeeper: 38, Tank: 34, Enforcer: 34, Disruptor: 35, Playmaker: 37, Striker: 35 }; for (const c of CLUBS) expect([...c.members, ...c.bench!].filter((p) => AGES[p.name!] >= last[p.role]), c.short).toHaveLength(1); });
  it('change nobody in a first season', () => { const s = start(1); for (const c of ALL) for (const p of [...CLUBS[c].members, ...CLUBS[c].bench!]) expect(aged(s, p)).toBe(p); });
  it('take legs, breath and strength from the old, never the head or the arm', () => {
    const s = year(start(2), 9), n = next(s, 3), was = man(s, 'Boothroyd').attr, is = man(n, 'Boothroyd').attr; expect(ageOf(n, 'Boothroyd')).toBe(32); for (const k of LEGS) expect(is[k]).toBeLessThan(was[k]); for (const k of ['INT', 'THR', 'DEF', 'ATT', 'AGR'] as const) expect(is[k]).toBe(was[k]);
    expect(man(n, 'Mercer').attr).toEqual(man(s, 'Mercer').attr);
  });
  it('leave the young as they were: only those who played have something to place', () => { const s = year(start(2), 9), n = next(s, 3); for (const name of ['Priestley', 'Wragg']) expect(man(n, name).attr).toEqual(man(s, name).attr); expect(standing(n, man(n, 'Priestley')).free).toBeGreaterThan(0); expect(standing(n, man(n, 'Wragg')).free).toBe(0); });
  it('stop at what a man has in him', () => { let s = start(4); for (let i = 0; i < 2; i++) s = next(year(s, 12), 40 + i); s.lore!.Wragg = [9000, 90, 0]; drill(s, 0); const d = s.grown!.Wragg; expect((d.SPD ?? 0) + (d.THR ?? 0)).toBe(ceiling(4, 'Wragg')); expect(s.drift!.Wragg).toBeUndefined(); });
  it('draw that once for a career, and differently in another', () => { const l = Array.from({ length: 400 }, (_, i) => ceiling(i, 'Aalto')); expect(new Set(l)).toEqual(new Set(CEILINGS.map(([p]) => p))); expect(ceiling(7, 'Aalto')).toBe(ceiling(7, 'Aalto')); });
  it('wear a Tank faster than a playmaker, and the short of breath faster than the others', () => { expect(wear('Tank', 26, 80)).toBe(0); expect(wear('Tank', 32, 80)).toBeGreaterThan(wear('Playmaker', 32, 80)); expect(wear('Tank', 32, 60)).toBeGreaterThan(wear('Tank', 32, 90)); expect([stageOf(23), stageOf(24), stageOf(27)]).toEqual(['learning', 'prime', 'slowing']); });
  it('add up a career, season after season', () => { const s = year(start(5), 9, { scorers: [{ team: 0, number: 8, goals: 2 }] }), m = deeds(s).Mercer[0], n = next(s, 6); expect(n.past!.Mercer).toEqual([m, m * 2, 0]); expect(next(year(n, 9), 7).past!.Mercer[0]).toBeGreaterThan(m); });
  it('come back the same from the shelf, and refuse what cannot be', () => {
    const n = next(year(start(8), 9), 9); expect(revive(JSON.stringify(n))).toEqual(n); expect(revive(JSON.stringify({ ...n, drift: undefined, past: undefined, root: undefined }))).toBeDefined();
    for (const bad of [{ drift: { Nobody: { SPD: 1 } } }, { drift: { Mercer: { LUCK: 1 } } }, { drift: { Mercer: { SPD: 'x' } } }, { past: { Mercer: [1, 2] } }, { root: 1.5 }]) expect(revive(JSON.stringify({ ...n, ...bad }))).toBeUndefined();
    expect(revive(JSON.stringify({ ...start(1), drift: { Mercer: { SPD: 9 } } }))).toBeUndefined();
  });
  it('never touch the season they start from', () => { const s = year(start(10), 9), before = JSON.stringify(s); winter(s); next(s, 1); expect(JSON.stringify(s)).toBe(before); expect(today(next(s, 1))).toHaveLength(3); });
});
