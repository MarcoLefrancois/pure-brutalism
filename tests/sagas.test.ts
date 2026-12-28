import { describe, expect, it } from 'vitest';
import { SAGAS, SON, chronicled, decide, foretell, heralded, pending, resting, sagaOf, tally, type Saga } from '../src/core/sagas';
import { ALL, DAYS, allowed, close, enter, honour, isFinal, mine, next, over, ours, propose, revive, sheet, start, states, type Club, type Season, type Sheet } from '../src/core/season';
import { asked, take } from '../src/core/goals';
import { asking } from '../src/core/tales';
import { crew } from '../src/core/purse';
import { choose, waiting } from '../src/core/relief';
import { give, unclaimed } from '../src/core/gear';
import { ageOf } from '../src/core/years';
import { hypeOf } from '../src/core/air';
import { CLUBS, STRONG, local } from '../src/core/squads';
import { Shelf } from '../src/game/shelf';

const nine = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, 50])), score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], goals: [1, 0], spent: [nine, nine], ...o });
/** One day. My club is written first in its own match. */
const day = (s: Season, o: Partial<Sheet> = {}): Season => { if (mine(s)) { enter(s, score(o), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); return s; };
const settle = (s: Season): Season => { for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number); for (let g = unclaimed(s); g; g = unclaimed(s)) give(s, g, g.number); return s; };
const now = (s: Season): Saga => sagaOf(s)!, him = (s: Season) => crew(s, ours(s)).find((p) => p.name === now(s).name)!, scores = (s: Season, goals: number): Partial<Sheet> => ({ scorers: [{ team: 0, number: him(s).number, goals }] });
/** The morning of the turn, with nothing else on the table. */
const turn = (s: Season, o: Partial<Sheet> = {}): Season => { while (!pending(s)) { day(s, o); expect(s.day).toBeLessThan(8); } return s; };
const whole = (s: Season) => expect(revive(JSON.stringify(s))).toEqual(JSON.parse(JSON.stringify(s)));
const year = (s: Season, word?: 'yes' | 'no', o: Partial<Sheet> = {}): Season => { while (!over(s)) { if (word && pending(s)) decide(s, word); day(s, o); } return s; };

describe('the draw', () => {
  it('takes a story that can be, before the goal is chosen, in every club', () => {
    for (let i = 0; i < 200; i++) { const s = start(i, ALL[i % 6]), g = sagaOf(s); expect(asked(s)).toBe(true); if (!g) continue; expect(SAGAS).toContain(g.plot); expect(g).toMatchObject({ year: 0 }); expect(g.said ?? g.day ?? g.end).toBeUndefined(); expect(heralded(s)).toBe(false); }
  });
  it('gives the same story to the same career, read again or not', () => { for (const i of [3, 8, 21]) { expect(start(i, 2).sagas).toEqual(start(i, 2).sagas); const s = year(start(i, 2), 'no'), a = next(s, 77), b = next(revive(JSON.stringify(s))!, 77); expect(a.sagas).toEqual(b.sagas); } });
  it('never tells the same one twice in a career, and then tells none', () => {
    let s = start(9, 2); for (let y = 0; y < 40; y++) { year(s, y % 2 ? 'yes' : 'no'); whole(s); s = settle(next(s, 500 + y)); } const l = s.sagas ?? []; expect(l.length).toBeGreaterThan(0); expect(l.length).toBeLessThanOrEqual(SAGAS.length); expect(new Set(l.map((g) => g.plot)).size).toBe(l.length);
    if (l.length === SAGAS.length && l.every((g) => g.year < (s.year ?? 0))) expect(sagaOf(s)).toBeUndefined();
  });
  it('waits for the next year in a season already begun, and begins in one that has not', () => {
    const old = start(5, 2); delete old.sagas; expect(foretell(old)).toBe(true); expect(old.sagas).toEqual(start(5, 2).sagas); expect(foretell(old)).toBe(false);
    const chosen = start(5, 2); delete chosen.sagas; take(chosen, 1); expect(foretell(chosen)).toBe(false);
    const late = start(5, 2); delete late.sagas; day(late); expect(foretell(late)).toBe(false); expect(year(late).sagas).toBeUndefined(); expect(sagaOf(next(late, 6))).toBeDefined();
  });
  it('belongs to my club alone', () => { for (const c of ALL) { const s = start(4, c), g = sagaOf(s); if (g?.name) expect(crew(s, c).some((p) => p.name === g.name)).toBe(true); for (const o of ALL) if (o !== c) expect(resting(s, o, g?.name)).toBe(false); } });
});

describe('the turn', () => {
  it('comes between the fourth and the seventh match, and never twice', () => { for (let i = 0; i < 40; i++) { const s = start(i, ALL[i % 6]); if (!sagaOf(s)) continue; turn(s); expect(s.day).toBeGreaterThanOrEqual(3); expect(s.day).toBeLessThanOrEqual(6); decide(s, 'no'); expect(pending(s)).toBeUndefined(); } });
  it('takes one answer, for good', () => { const s = turn(start(5, 2)); decide(s, 'yes'); decide(s, 'no'); expect(now(s).said).toBe('yes'); });
  it('has the morning to itself: a small story waits', () => { for (let i = 0; i < 30; i++) { const s = start(i, ALL[i % 6]); while (!over(s)) { expect(pending(s) && asking(s)).toBeFalsy(); if (pending(s)) decide(s, 'no'); day(s); } } });
  it('is over without a mark when nobody answers', () => { const s = turn(start(5, 2)); day(s); expect(now(s).end).toBe('void'); whole(s); });
});

describe('the chosen son', () => {
  const son = (seed = 5, me: Club = 2): Season => { const s = start(seed, me); expect(now(s).plot).toBe('son'); return s; };
  it('is a boy of the country, 24 at most, who is no keeper and has not just come', () => { for (let i = 0; i < 60; i++) { const s = start(i, ALL[i % 6]), g = sagaOf(s); if (g?.plot !== 'son') continue; const p = him(s); expect(p.role).not.toBe('Goalkeeper'); expect(ageOf(s, p.name)!).toBeLessThanOrEqual(SON.young); expect(local(p, CLUBS[ours(s)])).toBe(true); } });
  it('protected, he misses two matches, and nobody can send him out', () => {
    const s = turn(son()), n = him(s).number, usual = propose(s, 2); s.nine = usual.includes(n) ? usual : undefined; decide(s, 'yes');
    for (let k = 0; k < SON.rest; k++) { expect(states(s, 2)[n]).toBe('kept'); expect(s.nine).toBeUndefined(); expect(propose(s, 2)).not.toContain(n); expect(allowed(s, 2, propose(s, 2))).toBe(true); expect(allowed(s, 2, [...propose(s, 2).slice(0, 8), n])).toBe(false); whole(s); day(s); } expect(states(s, 2)[n]).not.toBe('kept');
  });
  it('sent out, he hears the crowd that morning', () => { const s = turn(son()), was = hypeOf(s, 2); decide(s, 'no'); expect(hypeOf(s, 2)).toBe(Math.max(0, was + SON.boo)); expect(states(s, 2)[him(s).number]).not.toBe('kept'); });
  for (const word of ['yes', 'no'] as const) {
    it(`${word}: he answers, and is better for good`, () => {
      const s = turn(son()), before = { ...him(s).attr }; decide(s, word); while (s.day < now(s).day! + SON.rest) day(s); day(s, scores(s, SON.need[word] - 1)); expect(now(s).end).toBeUndefined(); expect(tally(s)).toEqual([SON.need[word] - 1, SON.need[word]]);
      const cash = structuredClone(s); day(s, scores(s, 1)); expect(now(s)).toMatchObject({ end: 'won', closed: s.day - 1 }); const plain = structuredClone(cash); delete plain.sagas; day(plain, scores(s, 1)); expect(s.purse).toEqual(plain.purse);
      for (const k of STRONG[him(s).role]) expect(him(s).attr[k]).toBe(Math.min(99, before[k] + SON.gain)); whole(s); year(s); expect(honour(s).saga).toEqual({ plot: 'son', end: 'won', name: now(s).name });
    });
    it(`${word}: he never does, and learns half as fast the year after`, () => {
      const s = year(turn(son()), word); expect(now(s).end).toBe('lost'); whole(s); const n = settle(next(s, 88)), name = s.sagas![0].name!, p = crew(n, 2).find((q) => q.name === name)!; expect(p).toBeDefined();
      const night = (t: Season) => { const m = { [p.number]: { mark: 7, share: 100 } } as unknown as never; day(t, { marks: [m, {}] } as unknown as Partial<Sheet>); return (t.results.find((r) => r.clubs.includes(2))!.marks![0] as Record<number, { xp: number; extra?: number }>)[p.number]; };
      const free = structuredClone(n); free.sagas = undefined; delete free.sagas; const slow = night(n), full = night(free); const own = (q: { xp: number; extra?: number }) => q.xp - (q.extra ?? 0); expect(own(full)).toBeGreaterThan(20); expect(Math.abs(own(slow) - own(full) * SON.slow)).toBeLessThanOrEqual(1);
    });
  }
  it('is over at my last match, whether there is a final or not', () => { for (const o of [{}, { score: [0, 10] as [number, number] }]) { const s = turn(son(), o); decide(s, 'no'); while (s.day < DAYS) day(s, o); expect(!!now(s).end).toBe(!mine(s)); year(s, undefined, o); expect(now(s).end).toBe('lost'); } });
  it('is over without a mark when he is gone', () => { const s = turn(son()); decide(s, 'no'); const p = him(s); s.scars = [...(s.scars ?? []), { year: 0, day: s.day, name: p.name!, club: 2, place: 'knee', by: 'Nobody', foe: 1, ended: true } as never]; const attr = { ...him(s).attr }; day(s); expect(now(s).end).toBe('void'); expect(him(s).attr).toEqual(attr); year(s); expect(honour(s).saga).toBeUndefined(); });
});

describe('on the shelf', () => {
  it('a career written before the stories opens as it was', () => { const s = start(5, 2); delete s.sagas; whole(s); expect(chronicled(s)).toBe(true); });
  it('a story that cannot be is refused', () => {
    const s = turn(start(5, 2)); decide(s, 'no'); const bad = (o: object) => { const c = structuredClone(s); Object.assign(c.sagas![0], o); return revive(JSON.stringify(c)); }; whole(s);
    for (const o of [{ plot: 'moon' }, { year: 4 }, { name: 'Nobody At All' }, { turn: 12 }, { day: 9 }, { said: 'maybe' }, { end: 'won' }, { end: 'draw', closed: 3 }, { closed: 3 }]) expect(bad(o), JSON.stringify(o)).toBeUndefined();
    const twice = structuredClone(s); twice.sagas = [...twice.sagas!, ...twice.sagas!]; expect(revive(JSON.stringify(twice))).toBeUndefined(); const no = structuredClone(s) as unknown as Record<string, unknown>; no.sagas = 'x'; expect(revive(JSON.stringify(no))).toBeUndefined();
  });
  it('the honours keep how it ended, and leave out a line that does not hold', () => {
    const box = new Map<string, string>(), store = { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => void box.set(k, v), removeItem: (k: string) => void box.delete(k) } as unknown as Storage, shelf = new Shelf(() => store), s = year(start(5, 2), 'no'); shelf.engrave(s); expect(shelf.honours()[0].saga).toMatchObject({ plot: 'son', end: 'lost' });
    const [k, v] = [...box].find(([, q]) => q.includes('"saga"'))!; box.set(k, v.replace('"son"', '"moon"')); expect(shelf.honours()).toEqual([]);
  });
});
