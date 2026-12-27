import { describe, expect, it } from 'vitest';
import { AID, ALL, CLUBS, aided, close, enter, isFinal, mine, next, over, revive, sheet, start, table, type Club, type Season, type Sheet } from '../src/core/season';
import { helped } from '../src/game/roster';
import { HEIR, KIN, NEW, SON, boyOf, boys, choose, fatherOf, sonsOf, waiting, type Relief } from '../src/core/relief';
import { buy, crew, isOpen, numbered, offer, sell } from '../src/core/purse';
import { give, unclaimed } from '../src/core/gear';
import { createMatch } from '../src/core/match';
import { shirtOf } from '../src/core/squads';
import { LAST, ageOf } from '../src/core/years';
import { face, pictured } from '../src/game/versus';
import { faceOf } from '../src/game/bank';
import { sonOf } from '../src/game/roster';

const score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], ...o });
/** A whole season, which my club wins or loses from end to end. */
const year = (s: Season, lost = false): Season => { while (!over(s)) { if (mine(s)) { enter(s, score(lost ? { score: [0, 10] } : {}), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); } return s; };

describe('the help of the league', () => {
  it('goes to the last two of the table, whoever they are, and to nobody else', () => {
    const seen: Record<number, Set<Club>> = { 3: new Set(), 4: new Set(), 5: new Set() };
    for (const me of ALL) for (let seed = 1; seed <= 12; seed++) {
      const s = year(start(seed, me), seed % 2 > 0); s.purse = ALL.map(() => 0); const rank = table(s).map((r) => r.club); expect(aided(s)).toEqual(rank.slice(4)); [3, 4, 5].forEach((k) => seen[k].add(rank[k]));
      const n = next(s, seed), spent = (c: Club) => n.purse[c];
      // Nobody had a credit left: the first four still have none, and my club has not bought anything by itself.
      for (const c of rank.slice(0, 4)) expect(spent(c), `${me}/${seed}/${c}`).toBe(0); if (rank.indexOf(me) > 3) expect(spent(me)).toBe(AID.credits);
      expect(s.purse).toEqual(ALL.map(() => 0)); expect(revive(JSON.stringify(n))).toEqual(n);
    }
    expect(AID.credits).toBe(1200); for (const k of [3, 4, 5]) expect(seen[k].size, `place ${k + 1}`).toBe(ALL.length);
  });
  it('is there before the others do their buying of the winter', () => {
    let bought = 0; for (let seed = 1; seed <= 12; seed++) { const s = year(start(seed)); s.purse = ALL.map(() => 0); const n = next(s, seed); for (const c of aided(s)) if (c && n.purse[c] < AID.credits) bought++; } expect(bought).toBeGreaterThan(0);
  });
  it('is told in the report of the winter, and why when it is my club', () => {
    let mineToo = 0, not = 0; for (let seed = 1; seed <= 12; seed++) { const s = year(start(seed), seed % 2 > 0), l = aided(s), said = helped(s, 0); expect(said).toContain('1,200'); for (const c of l) if (c) expect(said).toContain(CLUBS[c].short); if (l.includes(0)) { mineToo++; expect(said).toMatch(/^You finished (5th|6th)/); } else { not++; expect(said).not.toContain('You'); } }
    expect(mineToo).toBeGreaterThan(0); expect(not).toBeGreaterThan(0);
  });
});

const settle = (s: Season): Season => { for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number); return s; };
/** Careers of twenty-five years, one after the other: every winter of every club. */
const long = (seed: number, years = 25, seen: (n: Season, was: Season) => void = () => {}): Season => { let s = start(seed, (seed % 6) as Club); for (let y = 0; y < years; y++) { const was = year(s, seed % 2 > 0); s = settle(next(was, seed * 100 + y)); seen(s, was); } return s; };
describe('the recruits of a long career', () => {
  it('have the original names first, then the new ones, and never a number behind the name of a man', () => {
    for (let seed = 1; seed <= 6; seed++) { const s = long(seed); for (const c of ALL) { const l = s.relief!.filter((r) => r.club === c), by = new Map<string, number[]>(); for (const r of l) for (const n of [r.number, r.other]) if (n < SON) { expect(n < KIN || n >= NEW, boyOf(c, n)!.name).toBe(true); const role = boyOf(c, n)!.role; by.set(role, [...(by.get(role) ?? []), n]); } for (const q of by.values()) expect([...q].sort((a, b) => a - b)).toEqual(q); } }
  });
  it('fall back on the old names only when all the others are used', () => { for (const c of ALL) { const l = boys(c).map((p) => (p.number < KIN ? 0 : p.number < NEW ? 2 : p.number < SON ? 1 : 3)); expect([...l].sort()).toEqual(l); } });
  it('are the same when the winter is played again, and when the file is read again', () => {
    const was = year(long(2, 14), true), a = settle(next(was, 5)), b = settle(next(revive(JSON.stringify(was))!, 5)); expect(b).toEqual(a); expect(revive(JSON.stringify(a))).toEqual(a); expect(crew(revive(JSON.stringify(a))!, 0).map((p) => p.name)).toEqual(crew(a, 0).map((p) => p.name));
  });
  it('have a face each in the colours of all six clubs, and it is the face of their build', () => {
    const there = new Set(Object.keys(import.meta.glob('../public/portraits/bank/**/*.webp'))), used = new Set<string>();
    for (const c of ALL) for (const p of boys(c)) { expect(pictured(p, c), p.name).toBe(true); const f = faceOf(p.name); if (p.number < KIN) { expect(f, p.name).toBeUndefined(); continue; } expect(f!.startsWith('heavy'), p.name).toBe(['Goalkeeper', 'Tank', 'Enforcer'].includes(p.role)); if (p.number < NEW || p.number >= SON) expect(f, p.name).not.toContain('woman'); for (const o of ALL) { const file = `../public${face(p.name!, o).slice(1)}`; expect(there.has(file), file).toBe(true); used.add(file); } }
    expect([...there].filter((f) => !used.has(f))).toEqual([]);
  });
  it('are seldom two with the same face in a club', () => {
    let twins = 0, all = 0; for (let seed = 1; seed <= 2; seed++) long(seed, 25, (n) => { for (const c of ALL) { const l = crew(n, c).map((p) => faceOf(p.name)).filter((f) => f); all += l.length; twins += l.length - new Set(l).size; } });
    expect(all).toBeGreaterThan(500); expect(twins / all).toBeLessThan(0.15);
  });
});
describe('a son', () => {
  it('comes up one time in ten, after his father, of the same trade, once in five winters', () => {
    let all = 0, sons = 0; const last = new Map<string, number>();
    for (let seed = 1; seed <= 12; seed++) long(seed, 25, (n) => { for (const r of n.relief!.filter((q) => q.year === n.year)) { all++; const at = [r.number, r.other].find((v) => v >= SON); if (at === undefined) continue; if (r.number === at) sons++;
      const k = `${seed}/${r.club}`, boy = boyOf(r.club, at)!, father = fatherOf(boy.name!)!, gone = n.relief!.find((q) => q.club === r.club && q.out === father); expect(gone, boy.name).toBeDefined(); expect(gone!.year).toBeLessThan(r.year); expect(boy.role).toBe(boyOf(r.club, r.number)!.role); expect(r.year - (last.get(k) ?? -9)).toBeGreaterThanOrEqual(5); last.set(k, r.year); expect(ageOf(n, boy.name) ?? 18).toBeLessThan(LAST[boy.role]); } });
    expect(sons / all).toBeGreaterThan(0.07); expect(sons / all).toBeLessThan(0.13);
  });
  it('never comes when a II, III or IV of his father did', () => {
    const gone = (o: Partial<Relief>): Relief => ({ year: 3, club: 0, slot: 6, out: 'Priestley', number: NEW + 24, other: NEW + 25, tops: [0, 0], ...o }), names = (l: Relief[], y = 9) => sonsOf(y, 0, l).map((p) => p.name);
    expect(names([gone({})])).toEqual(['Wilf Priestley']); expect(names([gone({})], 3)).toEqual([]); expect(names([gone({ sold: true })])).toEqual([]); expect(names([])).toEqual([]);
    for (const g of [0, 1, 2, 7]) for (const k of ['number', 'other']) expect(names([gone({}), gone({ year: 4, out: 'x', [k]: KIN + g * 12 + 6 })])).toEqual([]);
    const other = gone({ year: 5, out: 'Garrick', number: SON + 1 }); expect(names([gone({}), other])).toEqual([]); expect(names([gone({}), other], 10)).toEqual(['Wilf Priestley']); expect(names([gone({}), gone({ year: 4, out: 'x', other: SON + 6 })], 20)).toEqual([]);
  });
  it('changes nothing in what the others have in them', () => {
    // The same winters without any son: only the names move.
    const winters = () => { const l: unknown[] = []; for (let seed = 1; seed <= 6; seed++) { const was = year(long(seed, 12)); for (let y = 0; y < 8; y++) { const n = next(was, 50 + y); l.push(n.relief!.filter((r) => r.year === n.year).map((r) => [r.club, r.slot, r.tops])); was.root = (was.root ?? 0) + 1; } } return l; };
    const chance = HEIR.chance; HEIR.chance = 0; const none = winters(); HEIR.chance = 1; const many = winters(); HEIR.chance = chance; expect(many).toEqual(none);
  });
  it('is told on his card and when he is picked, and nobody else is', () => { expect(sonOf('Wilf Priestley')).toBe('Son of Priestley'); for (const n of ['Priestley', 'Priestley III', 'Hartley', 'Ackroyd', undefined]) expect(sonOf(n)).toBe(''); });
});

describe('a very long career', () => {
  it('still opens after forty winters', () => { let n = 0; long(4, 40, (s) => { n++; expect(revive(JSON.stringify(s)), `year ${s.year}`).toEqual(s); }); expect(n).toBe(40); });
});

describe('the number on his back', () => {
  const settle = (s: Season, k: number): Season => { for (let r = waiting(s), i = k; r; r = waiting(s), i++) { for (const n of [r.number, r.other]) { const v = shirtOf(numbered(s, r.club, boyOf(r.club, n)!)); expect(v).toBeGreaterThan(0); expect(v).toBeLessThan(100); } choose(s, r, i % 2 ? r.other : r.number); } for (let g = unclaimed(s); g; g = unclaimed(s)) give(s, g, g.number); return s; };
  it('is from 1 to 99, his own in the twelve, and the same as long as he stays', () => {
    let high = 0, sold = 0, signed = 0, home = 0; for (const [seed, me] of [[1, 0], [2, 3], [3, 5]] as [number, Club][]) {
      let s = start(seed, me); const wore = new Map<string, number>(), look = () => { for (const c of ALL) { const l = crew(s, c), worn = l.map(shirtOf); expect(new Set(worn).size, `${seed}/${s.year}/${c}: ${worn}`).toBe(12); l.forEach((p, i) => { const k = `${c}/${p.number}/${p.name}`; expect(worn[i]).toBeGreaterThan(0); expect(worn[i]).toBeLessThan(100); expect(wore.get(k) ?? worn[i], k).toBe(worn[i]); wore.set(k, worn[i]); if (p.number > 99) { high++; if (p.number < NEW) home++; expect(shirtOf(numbered(s, c, boyOf(c, p.number) ?? p))).toBe(worn[i]); } else expect(worn[i]).toBe(p.number); }); } };
      for (let y = 0; y < 22; y++) {
        s.purse[me] = 99999; const on = offer(s), out = crew(s, me)[8]; if (on && y % 3 === 0 && buy(s, me, 'sign', on.number, out.number)) signed++; look();
        while (!over(s)) { if (isOpen(s)) for (const p of [...crew(s, me)].reverse()) if (sell(s, p.number)) { sold++; look(); break; } if (mine(s)) { enter(s, score(), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); delete s.tales; }
        look(); s = settle(next(s, y), y); look(); expect(revive(JSON.stringify(s))).toEqual(s);
      }
    }
    expect(high).toBeGreaterThan(100); expect(sold).toBeGreaterThan(3); expect(signed).toBeGreaterThan(2); expect(home).toBeGreaterThan(0);
  });
  it('goes on the floor with him, and into the feud', () => {
    const p = { ...crew(start(1), 0)[3], number: 410, back: 6 }, m = createMatch(1, [{ ...CLUBS[0], members: CLUBS[0].members.map((q, i) => (i === 3 ? p : q)) }, CLUBS[1]]); const q = m.players.find((v) => v.number === 410)!; expect(shirtOf(q)).toBe(6); expect(shirtOf({ number: 410 })).toBeLessThan(100); expect(shirtOf({ number: 99 })).toBe(99);
  });
});
