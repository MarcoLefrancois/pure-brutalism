import { describe, expect, it } from 'vitest';
import { room } from '../src/core/friendly';
import { bare, give, unclaimed } from '../src/core/gear';
import { ARRIVAL, SEASONED, owed, standing } from '../src/core/growth';
import { BEFORE, GEARED, PRICE, buy, crew, known, market, offer, refusal, spend, wage } from '../src/core/purse';
import { choose, waiting } from '../src/core/relief';
import { ALL, close, enter, isFinal, mine, next, ours, over, revive, rivals, sheet, start, type Club, type Season, type Sheet } from '../src/core/season';
import { IMPLANTS, SECOND, effect, type Attributes, type Role } from '../src/core/squads';
import { barred, overclock, summon } from '../src/core/underworld';
import { AGES, greenAge } from '../src/core/years';

const copy = <T>(v: T): T => JSON.parse(JSON.stringify(v)), whole = (s: Season) => expect(revive(JSON.stringify(s))).toEqual(copy(s));
const score = (s: Season, o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], spent: [Object.fromEntries(crew(s, ours(s)).slice(0, 9).map((p) => [p.number, 50])), {}], ...o }), other = (): Sheet => ({ ...sheet(), score: [10, 0] });
const day = (s: Season): Season => { delete s.tales; if (mine(s)) { enter(s, score(s), true); close(s, ...(isFinal(s) ? [] : [other(), other()])); } else close(s, other()); delete s.tales; return s; };
const year = (s: Season, each: (s: Season) => void = () => undefined): Season => { while (!over(s)) { each(s); day(s); } return s; };
const settle = (s: Season): Season => { for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number); for (let g = unclaimed(s); g; g = unclaimed(s)) give(s, g, g.number); return s; };
const him = (s: Season, n = 8, c: Club = ours(s)) => crew(s, c).find((p) => p.number === n)!;
const second = settle(next(year(start(1)), 2));
/** My second season. Mercer has worn his first implant since the last one, knows exactly enough, and I can pay exactly once. */
const ripe = (): Season => { const s = copy(second); s.buys.unshift({ day: BEFORE, club: 0, deal: 'fit', number: 8 }); s.lore!.Mercer = [SEASONED - 800, 2, 0]; s.purse[0] = PRICE.second; return s; };
const why = (s: Season, n = 8) => refusal(s, ours(s), 'second', n);

describe('what a man arrives with', () => {
  it('is 100 for each year of his age above 18, and gives no point', () => {
    const s = start(1), old = standing(s, known(1).find((p) => p.name === 'Zatvorov')!), boy = standing(s, known(2).find((p) => p.name === 'Sorley')!);
    expect([AGES.Zatvorov, old.total, old.free, old.earned]).toEqual([30, 1200, 0, 0]); expect([AGES.Sorley, boy.total, boy.free]).toEqual([18, 0, 0]); expect(ARRIVAL).toEqual({ from: 18, year: 100 });
    for (const c of ALL) for (const p of crew(s, c)) expect(standing(s, p)).toMatchObject({ xp: 0, total: (AGES[p.name!] - 18) * 100, free: 0 });
  });
  it('is counted once: a birthday adds nothing', () => { const s = year(start(3)), n = next(s, 4); for (const c of ALL) for (const p of crew(n, c)) if (Object.hasOwn(AGES, p.name!)) expect([p.name, standing(n, p).total]).toEqual([p.name, standing(s, p).total]); });
  it('is the age he comes up at, for a boy', () => { const r = second.relief!.find((q) => q.club === 0)!, p = him(second, r.number); expect(standing(second, p)).toMatchObject({ xp: 0, total: (greenAge(p.name!) - 18) * 100, free: 0 }); });
  it('goes on growing for a man without a club, until somebody signs him', () => {
    const s = start(5), free = known(0).find((p) => p.name === 'Adeyemi')!, was = standing(s, free).total; expect(was).toBe(500); const n = next(year(copy(s)), 6); expect(standing(n, free)).toMatchObject({ total: 600, free: 0, earned: 0 }); whole(n);
    s.purse[0] = 9000; const on = offer(s)!; expect(buy(s, 0, 'sign', on.number, 9)).toBe(true); year(s); const learned = standing(s, on).total; expect(standing(next(s, 6), on).total).toBe(learned);
  });
});

describe('the second implant', () => {
  it('goes to a man who wears the first, was fitted nothing this season and knows enough, when the club can pay', () => {
    const s = ripe(); expect(standing(s, him(s)).total).toBe(SEASONED); expect(why(s)).toBeUndefined(); expect(buy(s, 0, 'second', 8)).toBe(true); expect(s.purse[0]).toBe(0); expect(him(s)).toMatchObject({ implant: 'Reflex Boosters', second: 'Curve Stabilizers' }); whole(s); expect(why(s)).toBe('done'); expect(buy(s, 0, 'second', 8)).toBe(false);
    const not = (f: (q: Season) => void) => { const q = ripe(); f(q); const r = why(q), n = q.buys.length, purse = q.purse[0]; expect(buy(q, 0, 'second', 8)).toBe(false); expect([q.buys.length, q.purse[0]]).toEqual([n, purse]); return r; };
    expect(not((q) => { q.buys.shift(); })).toBe('first'); expect(not((q) => { q.buys[0].day = 0; })).toBe('season'); expect(not((q) => { q.lore!.Mercer[0]--; })).toBe('green'); expect(not((q) => { q.purse[0]--; })).toBe('money');
    expect(not((q) => { q.scars = [{ name: 'Mercer', club: 0, by: 'Volkov', foe: 1, year: 1, day: 0, place: 'knee', ended: true }]; })).toBe('over'); expect(why(ripe(), 99)).toBe('gone');
  });
  it('says one thing at a time: the first implant, the season, what he knows, then the money', () => {
    const s = ripe(); s.buys.shift(); s.lore!.Mercer = [0, 0, 0]; s.purse[0] = PRICE.fit; expect(why(s)).toBe('first'); buy(s, 0, 'fit', 8); expect(why(s)).toBe('season'); s.buys.find((b) => b.club === 0 && b.number === 8)!.day = BEFORE; expect(why(s)).toBe('green'); s.lore!.Mercer = [SEASONED, 0, 0]; expect(why(s)).toBe('money'); s.purse[0] = PRICE.second; expect(why(s)).toBeUndefined();
  });
  it('waits a season for a man who arrives with his first, or who was handed one', () => {
    const s = copy(second); while (s.day < 3) day(s); s.purse[0] = 99999; const { man } = market(s)[0]; expect(buy(s, 0, 'transfer', man.number, 9)).toBe(true); s.lore![man.name!] = [5000, 0, 0]; expect(him(s, man.number).implant).toBeDefined(); expect(why(s, man.number)).toBe('season'); const n = settle(next(year(s), 3)); n.purse[0] = 9999; if (crew(n, 0).some((p) => p.number === man.number)) expect(why(n, man.number)).toBeUndefined();
    const g = ripe(); g.buys.shift(); g.gear = [{ club: 0, number: 8, from: [{ name: 'Ledoux', year: 0 }] }]; expect(why(g)).toBe('season'); g.year = 2; expect(why(g)).toBeUndefined();
  });
  it('is one for each trade, and does what the table says and nothing else', () => {
    const TABLE: Record<Role, [string, Partial<Attributes>]> = { Goalkeeper: ['Impact Visor', { INT: 18, THR: -8 }], Tank: ['Shock Gauntlets', { ATT: 16, AGR: 8, STA: -10 }], Enforcer: ['Shock Gauntlets', { DEF: 14, SPD: 10, STA: -10 }], Disruptor: ['Neural Predictor', { INT: 14, SPD: 12, DEF: -6 }], Playmaker: ['Mag-Grip Gloves', { ATT: 20, DEF: 10, POW: -8 }], Striker: ['Curve Stabilizers', { THR: 12, INT: 10, STA: -10 }] };
    const s = start(1, 3); s.year = 1; s.purse[3] = 1e6; const men = crew(s, 3); s.buys = men.map((p) => ({ day: BEFORE, club: 3 as Club, deal: 'fit' as const, number: p.number })); s.lore = Object.fromEntries(men.map((p) => [p.name!, [5000, 0, 0]])); const roles = new Set<Role>();
    for (const { number, role } of men) { const was = him(s, number), pay = wage(s, was); expect(buy(s, 3, 'second', number)).toBe(true); const now = him(s, number), [name, d] = TABLE[role]; roles.add(role); expect(now.second).toBe(name); expect(now.implant).toBe(IMPLANTS[role].name); expect(bare(now)).toEqual(bare(was)); expect(wage(s, now)).toBeGreaterThan(pay);
      expect(Object.fromEntries(Object.entries(now.attr).map(([k, v]) => [k, v - was.attr[k as 'SPD']]).filter(([, v]) => v))).toEqual(d); expect(SECOND[role].says).toMatch(/^[A-Z].*\.$/); }
    expect(roles.size).toBe(6);
  });
  it('is there the season after, and the first with it', () => { const s = ripe(); buy(s, 0, 'second', 8); const n = settle(next(year(s), 3)); expect(him(n)).toMatchObject({ implant: 'Reflex Boosters', second: 'Curve Stabilizers' }); expect(n.buys.filter((b) => b.club === 0 && b.number === 8).map((b) => [b.day, b.deal])).toEqual([[BEFORE, 'fit'], [BEFORE, 'second']]); expect(why(n)).toBe('done'); whole(n); });
  it('stays when a better first one is handed to him, even the same season', () => {
    for (const late of [false, true]) { const s = ripe(); buy(s, 0, 'second', 8); if (!late) s.buys.find((b) => b.deal === 'second')!.day = BEFORE; s.buys.sort((a, b) => a.day - b.day); s.gear = [...(s.gear ?? []), { club: 0, number: 10, from: [{ name: 'Ledoux', year: 0 }], open: true }]; give(s, unclaimed(s)!, 8); expect(him(s)).toMatchObject({ second: 'Curve Stabilizers', legacy: ['Ledoux'] }); expect(him(s, 10).implant).toBeUndefined(); whole(s); }
  });
});

describe('what they do to a man in the dark', () => {
  const deep = (): Season => { const s = ripe(); buy(s, 0, 'second', 8); s.under = { scrutiny: 0, worn: [] }; s.purse[0] = 9000; for (let i = 0; i < 4; i++) day(s); return s; };
  it('overclocks the first one only', () => {
    const s = deep(), was = him(s); expect(barred(s, 8)).toBeUndefined(); expect(overclock(s, 8)).toBe(true); const now = him(s), { gain, loss } = effect(was); expect(now).toMatchObject({ proto: true, second: 'Curve Stabilizers' }); expect(Object.fromEntries(Object.entries(now.attr).map(([k, v]) => [k, v - was.attr[k as 'SPD']]).filter(([, v]) => v))).toEqual({ ...gain, ...loss }); expect(bare(now)).toEqual(bare(was)); whole(s);
  });
  it('and The Raid takes nothing else', () => {
    const s = deep(), own = bare(him(s)); overclock(s, 8); s.under!.scrutiny = 90; summon(s); const now = him(s), { gain, loss } = SECOND.Striker, left = { ...own }; for (const [k, v] of [...Object.entries(gain), ...Object.entries(loss)]) left[k as 'THR'] += v; expect(now.implant).toBeUndefined(); expect(now.second).toBe('Curve Stabilizers'); expect(now.attr).toEqual(left); expect(bare(now)).toEqual(own); whole(s);
    const n = settle(next(year(s, (q) => { q.under!.scrutiny = 0; }), 3)); expect(him(n).second).toBe('Curve Stabilizers'); expect(him(n).implant).toBeUndefined(); expect(refusal(n, 0, 'fit', 8)).toBe('watched'); expect(why(n)).toBe('done'); whole(n);
  });
});

describe('the five other clubs', () => {
  /** Club 2 after `y` winters, its nine in their first implants, every man old enough. */
  const club = (y: number, on: number, purse = 1e6, xp = 2000): Season => { const s = start(1); s.year = y; s.day = on; const men = crew(s, 2); s.buys = men.slice(0, 9).map((p) => ({ day: BEFORE, club: 2 as Club, deal: 'fit' as const, number: p.number })); s.lore = Object.fromEntries(men.map((p) => [p.name!, [xp, 0, 0]])); s.purse[2] = purse; return s; };
  const got = (s: Season) => { spend(s, 2); return crew(s, 2).filter((p) => p.second); };
  it('keep the pace they had: three a season, one more every three days, first ones included', () => { expect(GEARED).toBe(3); expect([got(club(1, 0)), got(club(1, 9)), got(club(2, 0)), got(club(2, 3)), got(club(2, 9)), got(club(3, 0)), got(club(3, 9))].map((l) => l.length)).toEqual([0, 0, 0, 1, 3, 3, 6]); const s = club(2, 3), [p] = got(s); expect(p.star).toBe(true); expect(got(s)).toHaveLength(1); });
  it('buy none while one of the nine who start has not had his first', () => { const s = club(3, 9), out = crew(s, 2)[4].number; s.buys = s.buys.filter((b) => b.number !== out); Object.assign(s.men[2][out], { miss: 2, healed: true }); expect(got(s)).toHaveLength(0); });
  it('buy none they cannot pay, nor for a man who does not know enough', () => { expect(got(club(3, 9, PRICE.second - 1))).toHaveLength(0); expect(got(club(3, 9, PRICE.second))).toHaveLength(1); const s = club(3, 9, 1e6, 0), l = got(s); expect(l.length).toBeGreaterThan(0); for (const p of l) expect(standing(s, p).total).toBeGreaterThanOrEqual(SEASONED); expect(crew(s, 2).slice(0, 9).some((p) => standing(s, p).total < SEASONED)).toBe(true); });
});

describe('a file with second implants in it', () => {
  it('holds over whole careers, whatever is bought', () => {
    let theirs = 0, ours2 = 0; for (const c of [0, 2, 5] as Club[]) { let s = start(30 + c, c); for (let i = 0; i < 6; i++) { s.purse = s.purse.map(() => 9000); year(s, (q) => { for (const p of crew(q, c)) { buy(q, c, 'fit', p.number); buy(q, c, 'second', p.number); } }); whole(s); for (const k of ALL) { const l = s.buys.filter((b) => b.club === k && b.deal === 'second').map((b) => b.number); expect(new Set(l).size).toBe(l.length); for (const p of crew(s, k)) if (p.second) { expect(p.implant).toBeDefined(); if (k === c) ours2++; else theirs++; } } s = settle(next(s, i)); whole(s); } }
    expect(ours2).toBeGreaterThan(20); expect(theirs).toBeGreaterThan(20);
  });
  it('is refused when it cannot be', () => {
    const s = ripe(); buy(s, 0, 'second', 8); const bad = (f: (q: Season) => void) => { const q = copy(s); f(q); expect(revive(JSON.stringify(q))).toBeUndefined(); }, it = (q: Season) => q.buys.find((b) => b.deal === 'second')!; whole(s);
    bad((q) => { q.buys = q.buys.filter((b) => b.deal !== 'fit' || b.club !== 0 || b.number !== 8); }); bad((q) => { q.buys.push({ ...it(q) }); }); bad((q) => { it(q).number = 7; }); bad((q) => { it(q).number = 99; }); bad((q) => { it(q).out = 9; }); bad((q) => { const b = q.buys.shift()!; q.buys.splice(q.buys.length - 1, 0, { ...b, day: 0 }); });
    const young = start(1); young.purse[0] = 9999; buy(young, 0, 'fit', 8); young.buys.push({ day: 0, club: 0, deal: 'second', number: 8 }); expect(revive(JSON.stringify(young))).toBeUndefined();
  });
});

describe('the locker room of a single match', () => {
  it('has no second implant and no points', () => { for (const me of ALL) { const s = room(4, me); s.purse[me] = 1e6; for (const p of crew(s, me)) { expect(refusal(s, me, 'second', p.number)).toBe('first'); buy(s, me, 'fit', p.number); expect(refusal(s, me, 'second', p.number)).toBe('season'); expect(buy(s, me, 'second', p.number)).toBe(false); } expect(owed(s, me)).toBe(0); for (const c of rivals(s)) { s.purse[c] = 1e6; spend(s, c); expect(crew(s, c).some((p) => p.second)).toBe(false); } } });
});
