import { describe, expect, it, vi } from 'vitest';
import { airOf, hypeOf } from '../src/core/air';
import { OPENING, PRICE, brings, buy, crew, honest, isOpen, market, refusal } from '../src/core/purse';
import { ALL, CLUBS, DAYS, allowed, bout, calendar, champion, close, enter, epilogue, feud, fixtures, foeOf, isFinal, mine, ours, over, press, propose, revive, rivals, sheet, sides, simulate, start, table, today, type Club, type Season, type Sheet } from '../src/core/season';
import { shooter, starOf } from '../src/core/story';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
const { portrait } = await import('../src/game/sculpt');
const score = (a: number, b: number, o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [a, b], ...o });
const day = (s: Season, a: number, b: number) => { enter(s, score(a, b), true); close(s, score(0, 0), score(0, 0)); };
const back = (s: Season) => revive(JSON.stringify(s));

describe('a season with any of the six clubs', () => {
  for (const c of ALL) {
    const name = CLUBS[c].short;
    it(`${name}: meets the five others twice, once at home, and its match comes first`, () => {
      const l = Array.from({ length: DAYS }, (_, d) => fixtures(d, c)); expect(l.flat()).toHaveLength(30);
      for (const a of ALL) for (const b of ALL) if (a !== b) expect(l.flat().filter(([h, v]) => h === a && v === b)).toHaveLength(1);
      l.forEach((f, d) => { expect(new Set(f.flat()).size).toBe(6); expect(f[0][d % 2]).toBe(c); });
    });
    it(`${name}: is mine from the first day to the cup`, () => {
      const s = start(11, c); expect(ours(s)).toBe(c); expect(s.purse[c]).toBe(OPENING); expect(s.buys.length).toBeGreaterThan(0); expect(s.buys.every((b) => b.club !== c)).toBe(true); expect(rivals(s)).toHaveLength(5);
      while (!isFinal(s)) {
        const foe = foeOf(s), [a, b] = today(s)[0]; expect([a, b].sort()).toEqual([c, foe].sort()); const m = sides(s, today(s)[0]); expect(m.clubs).toEqual([c, foe]); expect(m.squads[0].short).toBe(name);
        const f = feud(s); if (s.day >= 5) { expect(f!.first.score).toEqual([20, 5]); expect(f!.away).toBe(a !== c); expect(press(s)).toBe(true); } else expect(f).toBeUndefined();
        s.nine = propose(s, c); expect(allowed(s, c, s.nine)).toBe(true); expect(back(s)).toEqual(s); day(s, 20, 5); expect(back(s)).toEqual(back(back(s)!));
      }
      expect(table(s)[0].club).toBe(c); expect(mine(s)).toBe(true); expect(calendar(s).every((d) => d.score![0] === 20 && d.foe !== c)).toBe(true); expect(calendar(s).filter((d) => d.home)).toHaveLength(5);
      enter(s, score(12, 3), true); close(s); expect(over(s)).toBe(true); expect(champion(s)).toBe(c); expect(epilogue(s).line).toMatch(new RegExp(`${name} TAKE IT ALL, 12-3$`)); expect(back(s)).toBeDefined();
    });
    it(`${name}: buys from the others, never from itself, and nobody buys from it`, () => {
      const s = start(5, c); while (!isOpen(s)) day(s, 9, 9); s.purse[c] = 9000; const l = market(s); expect(l).toHaveLength(c ? 4 : 5); expect(l.some((q) => q.club === c)).toBe(false);
      const before = l[0], theirs = s.purse[before.club], out = crew(s, c).slice(1).find((p) => !refusal(s, c, 'transfer', before.man.number, p.number))!.number, back4 = brings(s, c, out);
      for (const o of rivals(s)) expect(refusal(s, o, 'transfer', before.man.number, 5)).toBe('gone'); expect(buy(s, c, 'transfer', before.man.number, out)).toBe(true);
      expect(s.purse[c]).toBe(9000 - PRICE.transfer + back4); expect(s.purse[before.club]).toBe(theirs + PRICE.transfer); expect(crew(s, c).some((p) => p.name === before.man.name && p.implant)).toBe(true); expect(crew(s, before.club).some((p) => p.name === before.man.name)).toBe(false);
      expect(crew(s, c)).toHaveLength(12); expect(honest(s)).toBe(true); expect(back(s)).toBeDefined(); expect(revive(JSON.stringify({ ...s, club: ((c + 1) % 6) as Club }))).toBeUndefined();
    });
    it(`${name}: talks to its own crowd`, () => {
      const s = start(3, c); while (s.day < 5) day(s, 20, 5); const l = today(s)[0], plain = airOf(s, l), loud = airOf(s, l, s.day, 'Cocky'), home = l[0] === c; expect(loud.hype - plain.hype > 0).toBe(home && plain.hype < 100); expect(feud(s)!.gauges!.hype).toBe(hypeOf(s, c));
      expect(shooter(sides(s, l).squads[0])!.role).toBe('Striker'); expect(starOf(feud(s)!)).toBe(shooter(sides(s, l).squads[0])!.name);
    });
  }
  it('is the Boilermen when nothing says otherwise, as in every season written before', () => { const s = start(4); delete s.club; expect(ours(s)).toBe(0); expect(back(s)!.club).toBe(0); expect(back({ ...s, club: 6 as Club })).toBeUndefined(); expect(back({ ...s, club: null as never })).toEqual({ ...back(s)! }); });
  it('counts the goals of the man the press names', { timeout: 30_000 }, () => {
    const s = start(2, 2), b = bout(s, 0), l = simulate(b), him = shooter(b.squads[0])!; expect(him.role).toBe('Striker'); expect(b.squads[0].members[0].star).toBe(true); expect(l.star).toBe(l.scorers.find((q) => q.team === 0 && q.number === him.number)?.goals ?? 0);
  });
});
describe('a man painted for one club', () => {
  it('never wears it in another', () => { expect(portrait('Gromov', 'ANVIL')).toBe('Gromov'); expect(portrait('Gromov', 'BOILERMEN')).toBe('Gromov_BOILERMEN'); expect(portrait('Gromov', 'VESPERA')).toBe(''); expect(portrait('Corrigan', 'BOILERMEN')).toBe('Corrigan'); expect(portrait('Corrigan', 'ANVIL')).toBe('Corrigan_ANVIL'); expect(portrait('Corrigan', 'TARRAGONA')).toBe(''); });
  it('is still there for the seventy-two of the first day', () => { for (const c of CLUBS) for (const p of [...c.members, ...c.bench!]) expect(portrait(p.name, c.short), p.name).toBe(p.name); });
});
