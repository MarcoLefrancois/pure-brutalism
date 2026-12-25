import { describe, expect, it } from 'vitest';
import { buy, crew, known, offer } from '../src/core/purse';
import { ALL, CLUBS, close, enter, isFinal, locals, mine, next, over, revive, sheet, start, table, type Club, type Season, type Sheet } from '../src/core/season';
import { FREE, STRONG, WANTED } from '../src/core/squads';
import { AGES, LAST, ageOf, aged } from '../src/core/years';
import { FIRST, GREEN, KIN, LUCK, RISE, boyOf, boys, choose, hint, leaving, waiting } from '../src/core/relief';
import { drill } from '../src/core/growth';
import { tie } from '../src/core/bond';

const nine = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, 50])), score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], ...o });
const year = (s: Season): Season => { while (!over(s)) { if (mine(s)) { enter(s, score({ spent: [nine, {}] }), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); } return s; };
const settle = (s: Season): Season => { for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number); return s; };
const after = (n: number, club: Club = 0, seed = 1): Season => { let s = start(seed, club); for (let i = 0; i < n; i++) s = settle(next(year(s), seed * 100 + i)); return s; };

describe('who comes up', () => {
  it('two boys for each man who leaves in five winters, of his trade and his country', () => {
    let gone = 0; const all = new Set<string>();
    for (const c of ALL) { const men = [...CLUBS[c].members, ...CLUBS[c].bench!].filter((p) => LAST[p.role] - AGES[p.name!] < 5), l = boys(c).filter((p) => p.number < KIN); gone += men.length; expect(l.map((p) => p.role).sort()).toEqual(men.flatMap((p) => [p.role, p.role]).sort()); expect(l.every((p) => p.from === CLUBS[c].land)).toBe(true); for (const p of boys(c)) { expect(all.has(p.name!), p.name).toBe(false); expect(Object.hasOwn(AGES, p.name!)).toBe(false); all.add(p.name!); } }
    expect(gone).toBe(26);
  });
  it('wear numbers nobody else has in the club', () => { for (const c of ALL) { const n = known(c, c).map((p) => p.number); expect(new Set(n).size).toBe(n.length); } });
  it('are painted for the floor, in two sizes, on a body that exists', () => {
    const table = Object.values(import.meta.glob('../src/game/sculpt.ts', { query: '?raw', import: 'default', eager: true }))[0] as string, files = Object.keys(import.meta.glob('../public/sculpt/*.{webp,bin}'));
    for (const c of ALL) for (const p of boys(c).filter((q) => q.number < KIN)) { const file = new RegExp(`\\b${p.name}: '(\\w+):(\\w+)'`).exec(table); expect(file, p.name).toBeTruthy(); for (const f of [`sculpt/${file![1]}.webp`, `sculpt/${file![1]}.s.webp`, `sculpt/${file![2]}.bin`]) expect(files, p.name).toContain(`../public/${f}`); }
  });
  it('start under their trade, and the best of them can end above it', () => { expect(RISE[0]).toBe(GREEN * 2); expect(RISE[3]).toBeGreaterThan(GREEN * 4); for (const l of Object.values(LUCK)) expect(l.reduce((a, b) => a + b)).toBe(10); });
});
describe('a last season', () => {
  it('is known from the first day', () => { const s = start(1); expect(crew(s, 0).filter((p) => leaving(s, p)).map((p) => p.name)).toEqual(['Garrick']); });
  it('ends with a boy in his place, and every club does the same', () => {
    const s = year(start(1)), n = next(s, 2); expect(n.relief).toHaveLength(6); for (const c of ALL) { const l = crew(n, c); expect(l).toHaveLength(12); expect(l.filter((p) => ageOf(n, p.name)! > LAST[p.role])).toEqual([]); expect(l.filter((p) => p.star)).toHaveLength(1); expect(locals(n, c)).toBeGreaterThanOrEqual(4); expect(Object.keys(n.men[c]).map(Number).sort((a, b) => a - b)).toEqual(l.map((p) => p.number).sort((a, b) => a - b)); }
    expect(crew(n, 0)[1].name).toBe('Hartley'); expect(crew(n, 0)[1].role).toBe('Tank'); expect(crew(n, 0)[1].home).toEqual(crew(s, 0)[1].home);
  });
  it('lets me take the other one, once', () => { const n = next(year(start(1)), 2), r = waiting(n)!, tops = [...r.tops]; choose(n, r, r.other); expect(crew(n, 0)[1].name).toBe('Bagshaw'); expect(r.tops).toEqual(tops.reverse()); expect(waiting(n)).toBeUndefined(); expect(n.men[0][FIRST + 1]).toBeDefined(); expect(n.men[0][FIRST]).toBeUndefined(); choose(n, r, r.other); expect(crew(n, 0)[1].name).toBe('Bagshaw'); expect(revive(JSON.stringify(n))).toEqual(n); });
  it('leaves his implant, and the man I had bought leaves too', () => {
    const s = start(1); s.purse[0] = 9999; buy(s, 0, 'fit', 2); let n = next(year(s), 2); expect(crew(n, 0).find((p) => p.number === FIRST)!.implant).toBe('Titanium Core'); expect(revive(JSON.stringify(n))).toEqual(n);
    // Holloway, 33, plays 2076 and leaves.
    settle(n); n.buys.unshift({ day: -1, club: 0, deal: 'sign', number: 19, out: 4 }); n.men[0][19] = n.men[0][4]; delete n.men[0][4]; expect(crew(n, 0)[3].name).toBe('Holloway'); expect(revive(JSON.stringify(n))).toBeDefined(); n = next(year(n), 3); expect(crew(n, 0)[3].role).toBe('Enforcer'); expect(boyOf(0, crew(n, 0)[3].number)).toBeDefined(); expect(revive(JSON.stringify(n))).toEqual(n);
  });
  it('is over for the men without a club too', () => { const old = FREE.find((p) => p.name === 'Holloway')!; for (const y of [2, 3]) { const s = { ...start(1), year: y, day: 10 }; expect(offer(s)?.name).not.toBe(old.name); } });
  it('leaves the poster to the best of those who stay', () => { const s = after(3, 2); expect(crew(s, 2).map((p) => p.name)).not.toContain('Reid'); expect(crew(s, 2).slice(0, 9).filter((p) => p.star)).toHaveLength(1); });
  it('goes on for as long as anybody plays, in every club', () => { for (const c of ALL) { let s = start(3, c); for (let i = 0; i < 16; i++) { s = settle(next(year(s), i)); const back = revive(JSON.stringify(s)); expect(back, `${c}/${i}`).toEqual(s); for (const k of ALL) { const l = crew(s, k); expect(new Set(l.map((p) => p.number)).size).toBe(12); expect(l.filter((p) => ageOf(s, p.name)! > LAST[p.role]).map((p) => p.name), `${c}/${i}/${k}`).toEqual([]); } } } });
});
describe('a boy', () => {
  it('is nobody to the others at first, and one of them a year later', () => { const n = settle(next(year(start(1)), 2)); expect(tie(n, 0, 1, FIRST)).toBe(0); const z = settle(next(year(n), 3)); expect(tie(z, 0, 1, FIRST)).toBe(8); });
  it('is as good as his trade after two seasons of play', () => { let n = settle(next(year(start(1)), 2)); const both = (q: Season) => STRONG.Tank.reduce((t, k) => t + crew(q, 0)[1].attr[k], 0), was = both(n); while (!over(n)) { const all = Object.fromEntries(crew(n, 0).slice(0, 9).map((p) => [p.number, 50])); if (mine(n)) { enter(n, score({ spent: [all, {}] }), true); close(n, ...(isFinal(n) ? [] : [score(), score()])); } else close(n, score()); } drill(n, 0); n = settle(next(n, 3)); expect(both(n)).toBeGreaterThanOrEqual(was + 4); expect(ageOf(n, crew(n, 0)[1].name)).toBeLessThan(22); });
  it('is told true three times in four, and never twice differently', () => { let right = 0, all = 0; for (let i = 0; i < 400; i++) { const s = { seed: i, root: i }, r = { year: 1, club: 0 as Club, slot: 1, out: 'Garrick', number: 26, other: 27, tops: [i % 4, (i + 1) % 4] as [number, number] }; for (const n of [26, 27]) { const h = hint(s, r, n); all++; if (h === r.tops[n - 26]) right++; expect(h).toBe(hint(s, r, n)); expect(h).toBeGreaterThanOrEqual(0); expect(h).toBeLessThan(4); } } expect(right / all).toBeGreaterThan(0.68); expect(right / all).toBeLessThan(0.82); });
  it('has more in him when he comes up at the bottom of the table', () => { const sum = { top: [0, 0], low: [0, 0] }; for (let i = 0; i < 60; i++) { const s = year(start(i)), rank = table(s).map((r) => r.club); for (const r of next(s, i).relief!) { const at = rank.indexOf(r.club), q = at < 2 ? sum.top : at > 3 ? sum.low : undefined; if (q) { q[0] += r.tops[0] + r.tops[1]; q[1] += 2; } } } expect(sum.low[0] / sum.low[1]).toBeGreaterThan(sum.top[0] / sum.top[1] + 0.3); });
});
describe('the shelf', () => {
  it('refuses a boy who cannot be there', () => { const n = settle(next(year(start(1)), 2)), r = n.relief![0]; expect(revive(JSON.stringify(n))).toEqual(n); for (const bad of [{ number: 99 }, { other: r.number }, { slot: 12 }, { year: 2 }, { tops: [0, 4] }, { other: 28 }]) expect(revive(JSON.stringify({ ...n, relief: [{ ...r, ...bad }, ...n.relief!.slice(1)] }))).toBeUndefined(); });
  it('opens a season written before anybody ever left, and lets the old go at its end', () => { const n = settle(next(year(start(1)), 2)), before = { ...n, relief: undefined, men: start(1).men, buys: [] }, s = revive(JSON.stringify(before))!; expect(s).toBeDefined(); expect(crew(s, 0)[1].name).toBe('Garrick'); const z = next(year(s), 3); expect(crew(z, 0).map((p) => p.name)).not.toContain('Garrick'); expect(z.relief!.length).toBeGreaterThan(6); });
  it('never offers a man everybody wants once he is too old', () => { for (const w of WANTED) expect(aged({ year: 0 }, w.man).name).toBe(w.man.name); });
});
