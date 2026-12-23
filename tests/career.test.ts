import { leaving } from '../src/core/relief';
import { describe, expect, it } from 'vitest';
import { chemistry } from '../src/core/bond';
import { BEFORE, buy, crew, honest, known, market, offer, spare } from '../src/core/purse';
import { ALL, DAYS, close, enter, isFinal, over as isOver, next, propose, revive, sheet, sides, simulate, bout, start, table, today, yearOf, type Club, type Season, type Sheet } from '../src/core/season';

const score = (a: number, b: number): Sheet => ({ ...sheet(), score: [a, b] });
const day = (s: Season) => { enter(s, score(10, 0), true); close(s, ...(isFinal(s) ? [] : [score(0, 0), score(0, 0)])); };
const names = (s: Season, c: Club) => crew(s, c).map((p) => p.name);
/** A whole season in which my club buys everything it may. */
function busy(seed: number, c: Club): Season {
  const s = start(seed, c);
  while (!isOver(s)) {
    s.purse[c] = 9000; const f = offer(s); if (f) buy(s, c, 'sign', f.number, spare(s, c));
    for (const q of market(s)) { const out = crew(s, c).slice(1).find((p) => !p.star && p.number < 13); if (out) buy(s, c, 'transfer', q.man.number, out.number); }
    for (const p of crew(s, c)) buy(s, c, 'fit', p.number); day(s);
  }
  return s;
}

describe('the year after', () => {
  for (const c of ALL) it(`keeps the men, the implants and the credits of club ${c}`, () => {
    const s = busy(20 + c, c), n = next(s, 99); expect(yearOf(n)).toBe(2076); const stays = crew(s, c).filter((p) => !leaving(s, p)), here = crew(n, c).filter((p) => !n.relief!.some((r) => r.club === c && r.number === p.number)); expect(here.map((p) => p.name)).toEqual(stays.map((p) => p.name)); expect(here.map((p) => p.implant)).toEqual(stays.map((p) => p.implant));
    expect(n.purse[c]).toBe(s.purse[c]); expect(n.results).toEqual([]); expect(n.day).toBe(0); for (const k of ALL) for (const p of crew(n, k)) expect(n.men[k][p.number]).toEqual({ energy: 100, miss: 0, grave: false });
    expect(revive(JSON.stringify(n))).toEqual(n);
  });
  it('holds year after year, whatever was bought', () => {
    let s = busy(3, 2); for (let y = 1; y < 6; y++) { s = next(s, y); expect(honest(s)).toBe(true); while (!isOver(s)) { s.purse[2] = 5000; const f = offer(s); if (f) buy(s, 2, 'sign', f.number, spare(s, 2)); day(s); } expect(revive(JSON.stringify(s)), `year ${y}`).toBeDefined(); }
    expect(yearOf(s)).toBe(2080);
  });
  it('sends the free agents of the others away, and each man is in one club only', () => {
    const s = start(5, 1), f = offer(s)!; s.purse[3] = 5000; expect(buy(s, 3, 'sign', f.number, spare(s, 3))).toBe(true); while (!isOver(s)) day(s); const n = next(s, 7); expect(names(n, 3)).not.toContain(f.name);
    const q = next(busy(6, 0), 8), all = ALL.flatMap((k) => names(q, k)); expect(new Set(all).size).toBe(all.length); expect(all).toHaveLength(72);
  });
  it('puts back where he came from a man bought and then let go', () => {
    const s = start(9, 0); while (s.day < 3) day(s); s.purse[0] = 9000; const q = market(s)[0]; buy(s, 0, 'transfer', q.man.number, 5); while (s.day < 5) day(s); s.purse[0] = 9000; const f = offer(s)!; expect(buy(s, 0, 'sign', f.number, q.man.number)).toBe(true); while (!isOver(s)) day(s);
    const n = next(s, 1); expect(names(n, q.club)).toContain(q.man.name); expect(names(n, 0)).not.toContain(q.man.name); expect(names(n, 0)).toContain(f.name);
  });
  it('makes yesterday’s new man one of the house', () => {
    const s = start(4, 0), f = offer(s)!; s.purse[0] = 2000; buy(s, 0, 'sign', f.number, 9); const green = chemistry(s, 0, [1, 2, 3, 4, 5, 6, 7, 8, f.number]); while (!isOver(s)) day(s);
    const n = next(s, 2); expect(n.buys.every((b) => b.day === BEFORE || b.day === 0)).toBe(true); expect(chemistry(n, 0, [1, 2, 3, 4, 5, 6, 7, 8, f.number])).toBe(67); expect(green).toBeLessThan(67);
  });
  it('refuses purchases of another season in a first one', () => { const s = next(busy(2, 0), 3); expect(revive(JSON.stringify({ ...s, year: undefined }))).toBeUndefined(); expect(revive(JSON.stringify({ ...s, year: -1 }))).toBeUndefined(); });
  it('is played like any other', { timeout: 60_000 }, () => { const s = next(busy(8, 4), 5); const l = today(s).map((_, i) => simulate(bout(s, i))); enter(s, l[0], false); close(s, l[1], l[2]); expect(s.day).toBe(1); expect(table(s)[0].played).toBe(1); expect(sides(s, today(s)[0]).squads[0].members).toHaveLength(9); expect(propose(s, 4)).toHaveLength(9); expect(revive(JSON.stringify(s))).toBeDefined(); expect(known(4, 4).length).toBeGreaterThan(12); expect(DAYS).toBe(10); });
});
