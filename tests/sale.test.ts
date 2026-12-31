import { describe, expect, it } from 'vitest';
import { ALL, DAYS, QUOTA, bout, close, enter, fixtures, locals, mine, next, over, ours, revive, side, simulate, start, today, type Club, type Season } from '../src/core/season';
import { BEFORE, WINDOW, WORTH, PRICE, bid, brings, buy, crew, everybody, honest, known, market, offer, raised, refusal, sell, shirt, spare, spend, worth, type Bid, type Sale } from '../src/core/purse';
import { ageOf, deeds, LAST } from '../src/core/years';
import { boys, sound } from '../src/core/relief';
import { answer, asking } from '../src/core/tales';
import { overall } from '../src/core/overall';
import { WANTED, FREE } from '../src/core/squads';
import { chemistry } from '../src/core/bond';
import { byHand, face, pictured } from '../src/game/versus';

const copy = <T>(v: T): T => structuredClone(v);
const day = (s: Season): void => { if (asking(s)) answer(s, 'no'); const res = today(s).map((_, k) => simulate(bout(s, k))); if (mine(s)) { const [f, ...r] = res; enter(s, f, false); close(s, ...r); } else close(s, ...res); };
const cache = new Map<Club, Season>();
/** The first morning of the window, with money in every club. */
const open = (c: Club = 0): Season => { let s = cache.get(c); if (!s) { s = start(11, c); while (s.day < WINDOW[0]) day(s); if (asking(s)) answer(s, 'no'); s.purse = ALL.map(() => 3000); cache.set(c, s); } return copy(s); };
const can = (s: Season) => crew(s, ours(s)).filter((p) => typeof bid(s, p.number) !== 'string');
const load = (s: Season) => revive(JSON.stringify(s));
const names = (s: Season) => ALL.flatMap((c) => crew(s, c).map((p) => p.name));
const last = (s: Season) => s.buys.filter((b): b is Sale => b.deal === 'sale').at(-1)!;

describe('the price of a man', () => {
  const at = (n: number) => ({ role: 'Tank' as const, attr: { AGR: n, ATT: n, DEF: n, SPD: n, THR: n, POW: n, STA: n, INT: n } });
  it('follows his Overall, and never falls under the least', () => { expect(worth(at(72))).toBe(400); expect(worth(at(80))).toBe(720); expect(worth(at(67))).toBe(200); expect(worth(at(40))).toBe(WORTH.least); });
  it('counts his implant', () => { const s = open(), p = crew(s, 0).find((q) => !q.implant && q.role === 'Playmaker' && !q.star)!, was = worth(p); expect(buy(s, 0, 'fit', p.number)).toBe(true); expect(worth(crew(s, 0).find((q) => q.number === p.number)!)).toBeGreaterThan(was); });
});

const files = import.meta.glob('../public/portraits/**/*.webp'), painted = (s: Season, c: Club, name: string) => { expect(pictured({ name } as never, c), name).toBe(true); expect(byHand(name, c, s), name).toBe(true); expect(face(name, c, s).replace('./', '../public/') in files, face(name, c, s)).toBe(true); };
describe('the portrait of a man I sold', () => {
  it.each(ALL)('is there whoever buys any man of club %i', (c) => { const s = open(c); for (const p of crew(s, c).filter((q) => !q.star && q.role !== 'Goalkeeper')) for (const to of ALL) painted(s, to, p.name!); });
  it.each(ALL)('is there for a boy of club %i, in a new career and in one begun before the bank', (c) => {
    for (const apart of [true, undefined]) for (const b of boys(c).slice(0, 40)) { const s = { ...copy(open(c)), apart, relief: [{ year: 0, club: c, slot: 2, out: crew(open(c), c)[2].name!, number: b.number, other: b.number, tops: [0, 0] as [number, number] }] } as Season; for (const to of ALL) painted(s, to, b.name!); }
  });
});

describe('a sale', () => {
  it.each(ALL)('of any man club %i may sell keeps both clubs whole, and holds on file', (c) => {
    const s = open(c), l = can(s); expect(l.length).toBeGreaterThan(3);
    for (const p of l) {
      const t = copy(s), q = bid(t, p.number) as Bid, shape = t.men[c][p.number]; t.nine = side(t, c).members.map((m) => m.number); expect(sell(t, p.number)).toBe(true); const b = last(t);
      expect(t.purse[c]).toBe(s.purse[c] + worth(p)); expect(t.purse[q.club]).toBe(s.purse[q.club] - worth(p)); expect(b.paid).toBe(worth(p));
      for (const k of ALL) { expect(crew(t, k)).toHaveLength(12); expect(locals(t, k)).toBeGreaterThanOrEqual(QUOTA.twelve); expect(Object.keys(t.men[k]).map(Number).sort()).toEqual(crew(t, k).map((m) => m.number).sort()); }
      const him = crew(t, q.club).find((m) => m.name === p.name)!; expect(him).toMatchObject({ number: shirt(p.number), attr: p.attr, role: p.role }); expect(him.implant).toBe(p.implant); expect(him.second).toBe(p.second); expect(t.men[q.club][him.number]).toEqual(shape); expect(crew(t, c).some((m) => m.name === p.name)).toBe(false); expect(new Set(names(t)).size).toBe(72);
      const boy = crew(t, c).find((m) => m.number === b.number)!; expect(boy.role).toBe(p.role); expect(ageOf(t, boy.name)).toBeLessThan(21); expect(bid(t, boy.number)).toBe('new'); expect(t.nine).not.toContain(p.number); expect(load(t)).toEqual(t);
    }
  });
  it('goes to the club that gains the most among those that can pay', () => {
    const s = open(), p = can(s)[0], q = bid(s, p.number) as Bid, gain = (b: Bid) => overall(p) - overall(b.gone); s.purse[q.club] = worth(p) - 1; const two = bid(s, p.number); if (typeof two !== 'string') { expect(two.club).not.toBe(q.club); expect(gain(two)).toBeLessThanOrEqual(gain(q)); }
    s.purse = s.purse.map((v, c) => (c ? 0 : v)); expect(bid(s, p.number)).toBe('poor'); expect(sell(s, p.number)).toBe(false); expect(s.buys.some((b) => b.deal === 'sale')).toBe(false);
  });
  it('is refused with its reason', () => {
    const s = open(), all = crew(s, 0), old = all.find((p) => !p.star && p.role !== 'Goalkeeper' && ageOf(s, p.name)! >= LAST[p.role])!, [a, b] = can(s); expect(bid(s, all[0].number)).toBe('keeper'); expect(bid(s, all.find((p) => p.star)!.number)).toBe('hero'); expect(bid(s, old.number)).toBe('last'); expect(bid(s, 999)).toBe('keeper');
    const t = copy(s); t.day = 2; expect(bid(t, a.number)).toBe('shut'); t.day = 5; expect(bid(t, a.number)).toBe('shut');
    const u = copy(s); u.scars = [{ year: 0, day: 1, club: 0, name: a.name!, foe: 1, by: 'Volkov', place: 'knee', ended: true }]; expect(bid(u, a.number)).toBe('over');
    const v = copy(s); v.under = { scrutiny: 60, worn: [], cases: [{ kind: 'raid', day: 3, odds: 80, name: a.name, said: 'yes' }] }; expect(bid(v, a.number)).toBe('banned');
    const w = copy(s); w.tales = [{ plot: 'heir', year: 0, day: 3, name: b.name!, other: a.name }]; expect(bid(w, a.number)).toBe('asked'); expect(bid(w, b.number)).toBe('asked');
    const x = copy(s), man = market(x)[0].man; expect(buy(x, 0, 'transfer', man.number, a.number)).toBe(true); expect(bid(x, man.number)).toBe('new');
    expect(sell(s, a.number)).toBe(true); expect(bid(s, b.number)).toBe('sold');
  });
  it('takes with him whatever was hanging over him', () => {
    const s = open(), p = can(s)[0], q = bid(s, p.number) as Bid; s.under = { scrutiny: 20, worn: [p.name!], stim: p.name, papers: p.name, bounty: q.gone.name, dealt: true }; expect(sell(s, p.number)).toBe(true); expect(s.under).toEqual({ scrutiny: 20, worn: [], dealt: true, papers: p.name }); expect(load(s)).toEqual(s);
  });
  it('goes with a purchase of the same morning, whichever comes first', () => {
    for (const first of [true, false]) { const s = open(), man = market(s)[0].man, [a, b] = can(s), deal = () => expect(buy(s, 0, 'transfer', man.number, b.number)).toBe(true); if (first) deal(); expect(sell(s, a.number)).toBe(true); if (!first && !refusal(s, 0, 'transfer', man.number, b.number)) deal(); expect(crew(s, 0)).toHaveLength(12); expect(new Set(names(s)).size).toBe(72); expect(load(s)).toEqual(s); }
  });
  it('lets me fit the boy, and part with him', () => { const s = open(), p = can(s)[0]; sell(s, p.number); const n = last(s).number, man = market(s)[0].man; expect(buy(s, 0, 'fit', n)).toBe(true); expect(load(s)).toEqual(s); expect(buy(s, 0, 'transfer', man.number, n)).toBe(true); expect(load(s)).toEqual(s); });
  it('gives him a number nobody else wears', () => {
    for (const me of ALL) { const l = known(me, me).map((p) => p.number); expect(new Set(l.map(shirt)).size).toBe(new Set(l).size); for (const c of ALL) if (c !== me) { const there = new Set(known(c).map((p) => p.number)); for (const n of l) expect(there.has(shirt(n)), `${me} ${n} in ${c}`).toBe(false); } }
  });
});

describe('a man I sold', () => {
  it('meets me again the same season, and everything he does has his name', () => {
    const s = open(), p = can(s).sort((a, b) => overall(b) - overall(a))[0]; sell(s, p.number); const { to, out } = last(s), n = shirt(out), before = deeds(s)[p.name!]?.[0] ?? 0; let met = 0;
    while (!over(s)) {
      const again = mine(s) && today(s)[0].includes(to); if (again && s.day > WINDOW[1]) { const squad = side(s, to); if ([...squad.members, ...squad.bench!].some((m) => m.name === p.name)) met++; } expect(load(s)).toEqual(s); day(s); if (asking(s)) answer(s, 'no');
    }
    expect(met).toBeGreaterThan(0); const played = s.results.filter((r) => { const at = r.clubs.indexOf(to); return at >= 0 && n in r.spent[at as 0 | 1]; }).length; expect(played).toBeGreaterThan(0); expect(deeds(s)[p.name!][0]).toBe(before + played); expect(load(s)).toEqual(s);
  });
  it('is always met again: every other club is, after the window', () => { for (const me of ALL) expect([5, 6, 7, 8, 9].map((d) => fixtures(d, me)[0].find((c) => c !== me)).sort()).toEqual(ALL.filter((c) => c !== me)); });
  it('is never the one a club lets go', () => { const s = open(), p = can(s)[0]; sell(s, p.number); const { to, out } = last(s); s.men[to][shirt(out)] = { energy: 5, miss: 2, grave: true }; expect(spare(s, to)).not.toBe(shirt(out)); });
  it('knows nobody there, and leaves a boy who knows nobody here', () => { const s = open(), p = can(s).find((q) => crew(s, 0).slice(0, 9).includes(q)) ?? can(s)[0], was = chemistry(s, 0, crew(s, 0).slice(0, 9).map((q) => q.number)), i = crew(s, 0).indexOf(crew(s, 0).find((q) => q.number === p.number)!); sell(s, p.number); if (i < 9) expect(chemistry(s, 0, crew(s, 0).slice(0, 9).map((q) => q.number))).toBeLessThan(was); });
  it('is still there after the winter, and so is the boy', () => {
    for (const [c, rich] of [[0, true], [3, false]] as [Club, boolean][]) {
      const s = open(c), p = can(s)[0]; if (rich) buy(s, c, 'fit', p.number); sell(s, p.number); const b = last(s), boy = crew(s, c).find((q) => q.number === b.number)!.name; spend(s, c); while (!over(s)) day(s); if (asking(s)) answer(s, 'no');
      const n = next(s, 5); expect(sound(n)).toBe(true); expect(honest(n)).toBe(true); expect(load(n)).toEqual(n); expect(new Set(names(n)).size).toBe(72); for (const k of ALL) expect(crew(n, k)).toHaveLength(12); expect(crew(n, c).some((q) => q.name === boy)).toBe(true); expect(ageOf(n, boy)).toBe(ageOf(s, boy)! + 1);
      const him = crew(n, b.to).find((q) => q.name === p.name); expect(him, p.name).toBeDefined(); if (rich) expect(him!.implant).toBeDefined(); expect(n.buys.find((q) => q.deal === 'sale')).toMatchObject({ day: BEFORE, to: b.to });
    }
  });
});

describe('a sale on file', () => {
  const sold = (): Season => { const s = open(); sell(s, can(s)[0].number); return s; }, turned = (f: (b: Sale, s: Season) => void): Season | undefined => { const s = sold(); f(last(s), s); return load(s); };
  it('is refused when it cannot have been', () => {
    expect(load(sold())).toBeDefined(); const star = crew(open(), 0).find((p) => p.star)!.number;
    for (const f of [(b) => { b.out = star; }, (b) => { b.out = 1; }, (b) => { b.day = 2; }, (b) => { b.to = 0; }, (b) => { b.club = 1; }, (b) => { b.gone = 1; }, (b) => { b.gone = 99; }, (b) => { b.paid = 401; }, (b) => { b.paid = 9000; }, (b) => { b.top = 4; }, (b) => { b.number = 5; }, (b) => { b.number = boys(0).find((q) => q.role === 'Goalkeeper')!.number; }, (b) => { b.kit = ['fit', 'fit']; }, (b) => { b.gone = WANTED[b.to - 1].was; }, (b, s) => { s.buys.push({ ...b }); }, (b, s) => { const o = can(open()).find((p) => p.number !== b.out)!; s.buys.push({ ...b, out: o.number, number: boys(0).filter((q) => q.role === o.role).at(-1)!.number }); }] as ((b: Sale, s: Season) => void)[]) expect(turned(f), String(f)).toBeUndefined();
  });
  it('leaves a boy with no rival in the house, once the winter is over, and nobody else may have none', () => { const s = open(), p = can(s)[0]; sell(s, p.number); const l = raised(s)!; expect(l).toEqual([{ year: 0, club: 0, slot: crew(open(), 0).findIndex((q) => q.number === p.number), out: p.name, number: last(s).number, other: last(s).number, tops: [last(s).top, last(s).top], sold: true }]); const n = { ...s, year: 1, relief: l }; expect(sound(n)).toBe(true); expect(sound({ ...n, relief: [{ ...l[0], sold: undefined }] })).toBe(false); expect(sound({ ...n, relief: [{ ...l[0], club: 1 }] })).toBe(false); });
  it('pays the same in a transfer, and nothing for a man of this season', () => { const s = open(), p = can(s)[0], q = market(s).find((v) => !refusal(s, 0, 'transfer', v.man.number, p.number))!, was = s.purse[0]; expect(brings(s, 0, p.number)).toBe(worth(p)); expect(buy(s, 0, 'transfer', q.man.number, p.number)).toBe(true); expect(s.purse[0]).toBe(was - PRICE.transfer + worth(p)); expect(brings(s, 0, q.man.number)).toBe(0);
    const t = open(), o = can(t)[0]; sell(t, o.number); expect(brings(t, 0, last(t).number)).toBe(0); });
  it('names him under his new number, and nobody under one that is free', () => { const s = sold(), b = last(s); expect(everybody(s, b.to).find((p) => p.number === shirt(b.out))?.name).toBe(known(0, 0).find((p) => p.number === b.out)!.name); expect(everybody(s, (b.to % 5 + 1) as Club).some((p) => p.number === shirt(b.out))).toBe(false); });
  it('leaves the free agents and the window as they were', () => { const s = open(), was = [offer(s)?.name, market(s).map((q) => q.man.name)]; sell(s, can(s)[0].number); expect([offer(s)?.name, market(s).map((q) => q.man.name)]).toEqual(was); expect(FREE.length).toBe(7); expect(DAYS).toBe(10); });
});
