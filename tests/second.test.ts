import { describe, expect, it } from 'vitest';
import { BOND, tie } from '../src/core/bond';
import { room } from '../src/core/friendly';
import { LEGACY, bare, gearOf, give, heirs, markOf, twin, unclaimed, type Gear } from '../src/core/gear';
import { ARRIVAL, SEASONED, owed, standing } from '../src/core/growth';
import { BEFORE, GEARED, PRICE, buy, crew, known, market, offer, refusal, spend, wage } from '../src/core/purse';
import { choose, waiting } from '../src/core/relief';
import { ALL, close, enter, isFinal, mine, next, ours, over, revive, rivals, sheet, start, type Club, type Season, type Sheet } from '../src/core/season';
import { IMPLANTS, SECOND, effect, type Attributes, type Role } from '../src/core/squads';
import { STAND } from '../src/core/tales';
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

/** Oakes, a Disruptor of 35, leaves with both. Ludlam (6) wears his first implant since last season, Boothroyd (4) wears none. */
const parted = (o: { four?: boolean; both?: boolean; cup?: boolean; seized?: boolean } = {}): Season => { const s = copy(second), put = (deal: 'fit' | 'second', number: number) => ({ day: BEFORE, club: 0 as Club, deal, number }); s.buys.unshift(put('fit', 11), put('second', 11), put('fit', 6), ...(o.both ? [put('second', 6)] : []), ...(o.four ? [put('fit', 4)] : [])); s.lore!.Ludlam = [0, 0, 0]; expect(him(s, 11).second).toBe('Neural Predictor'); year(s); if (o.cup) s.tales = [{ plot: 'stand', year: 0, day: 11, name: 'Oakes', said: 'yes', end: 'won', closed: 10 }]; if (o.seized) s.under = { scrutiny: 0, worn: [], seized: ['Oakes'] }; return next(s, 3); };
const picked = (s: Season): Season => { for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number); return s; };
const twins = (s: Season): [Gear, Gear] => { const g = unclaimed(s)!; return [g, twin(s, g)!]; };

describe('a man who leaves with two', () => {
  it('leaves both on the table, and the boy holds the first until I have spoken', () => {
    const s = parted(), [g, t] = twins(s), r = waiting(s)!, year = 1; expect(g).toEqual({ club: 0, number: r.number, from: [{ name: 'Oakes', year }], open: true }); expect(t).toEqual({ ...g, second: true }); whole(s);
    choose(s, r, r.other); expect([g.number, t.number]).toEqual([r.number, r.number]); expect(him(s, r.number)).toMatchObject({ implant: 'Servo-Knee Slides', legacy: ['Oakes'] }); expect(him(s, r.number).second).toBeUndefined(); whole(s);
  });
  it('leaves one of them: the first, and nobody wears the other', () => {
    const s = picked(parted()), [g] = twins(s); give(s, g, g.number); expect(unclaimed(s)).toBeUndefined(); expect(s.gear!.some((q) => q.second)).toBe(false); expect(him(s, g.number).implant).toBe('Servo-Knee Slides'); expect(crew(s, 0).some((p) => p.second)).toBe(false); whole(s);
  });
  it('leaves one of them: the second, with his name on it, and the boy has nothing', () => {
    const s = picked(parted()), [g, t] = twins(s), was = him(s, 6), boy = g.number; expect(standing(s, was).total).toBeLessThan(5000); give(s, t, 6); expect(unclaimed(s)).toBeUndefined(); expect(s.gear!.filter((q) => q.club === 0)).toEqual([{ club: 0, number: 6, from: [{ name: 'Oakes', year: 1 }], second: true }]); expect(him(s, boy).implant).toBeUndefined();
    const now = him(s, 6), k = markOf({ name: 'Oakes', role: 'Disruptor' }), { gain, loss } = SECOND.Disruptor; expect(now).toMatchObject({ implant: was.implant, second: 'Neural Predictor', heirloom: { from: ['Oakes'], cups: [] } }); expect(now.legacy).toBeUndefined(); expect(bare(now)).toEqual(bare(was)); for (const a of Object.keys(now.attr) as (keyof Attributes)[]) expect([a, now.attr[a] - was.attr[a]]).toEqual([a, (gain[a] ?? 0) + (loss[a] ?? 0) + (a === k ? LEGACY.perk : 0)]); whole(s);
  });
  it('asks nothing of what the heir knows, but he wears his first or takes the empty place, has no second, and was fitted nothing this winter', () => {
    const s = picked(parted({ four: true })), [g, t] = twins(s); s.lore!.Ludlam = [0, 0, 0]; expect(heirs(s, t).map((p) => p.number)).toEqual([4, 6, g.number]); expect(heirs(s, g).map((p) => p.number)).toEqual([4, 6, g.number]);
    const bald = picked(parted()), [, u] = twins(bald); expect(heirs(bald, u).map((p) => p.number)).toEqual([6, u.number]); const full = picked(parted({ both: true })), [, v] = twins(full); expect(heirs(full, v).map((p) => p.number)).toEqual([v.number]);
    for (const n of [4, 6, 8]) { const was = copy(full); give(full, v, n); expect(full).toEqual(was); } const late = picked(parted()); late.gear!.push({ club: 0, number: 6, from: [{ name: 'Oakes', year: 1 }] }); expect(heirs(late, twins(late)[1]).map((p) => p.number)).toEqual([twins(late)[1].number]);
  });
  it('goes to the boy in the empty place too, who wears it alone and waits a season for his first', () => {
    const s = picked(parted()), [, t] = twins(s), boy = t.number, own = bare(him(s, boy)); s.purse[0] = 9999; give(s, t, boy); const now = him(s, boy); expect(now.implant).toBeUndefined(); expect(now).toMatchObject({ second: 'Neural Predictor', heirloom: { from: ['Oakes'], cups: [] } }); expect(bare(now)).toEqual(own); expect(unclaimed(s)).toBeUndefined(); expect(tie(s, 0, boy, 1)).toBe(BOND.bench); whole(s);
    expect([refusal(s, 0, 'fit', boy), why(s, boy)]).toEqual(['season', 'done']); expect(buy(s, 0, 'fit', boy)).toBe(false); const early = copy(s); early.buys.push({ day: 0, club: 0, deal: 'fit', number: boy }); expect(revive(JSON.stringify(early))).toBeUndefined();
    const n = settle(next(year(s), 4)); expect(him(n, boy)).toMatchObject({ second: 'Neural Predictor' }); expect(him(n, boy).implant).toBeUndefined(); whole(n); n.purse[0] = 9999; expect(buy(n, 0, 'fit', boy)).toBe(true); expect(him(n, boy)).toMatchObject({ implant: 'Servo-Knee Slides', second: 'Neural Predictor' }); whole(n); const z = settle(next(year(n), 5)); expect(him(z, boy)).toMatchObject({ implant: 'Servo-Knee Slides', second: 'Neural Predictor' }); whole(z);
  });
  it('is left alone by a man who wears nothing else', () => {
    const s = parted({ seized: true }), g = unclaimed(s)!; expect(g).toMatchObject({ club: 0, second: true, open: true, from: [{ name: 'Oakes' }] }); expect(twin(s, g)).toBeUndefined(); expect(s.gear!.filter((q) => q.club === 0)).toHaveLength(1); whole(s); picked(s); whole(s); expect(him(s, g.number).second).toBeUndefined(); expect(heirs(s, g).map((p) => p.number)).toEqual([6, g.number]);
    for (const to of [6, g.number]) { const q = copy(s); give(q, unclaimed(q)!, to); expect(unclaimed(q)).toBeUndefined(); expect(him(q, to).second).toBe('Neural Predictor'); whole(q); }
  });
  it('is not one of two that the same boy gets in one winter, from two men', () => {
    const s = picked(parted({ seized: true })), g = unclaimed(s)!, other = crew(s, 0).find((p) => p.number === 4)!; s.gear!.unshift({ club: 0, number: 4, from: [{ name: 'Garrick', year: 1 }], open: true }); const first = unclaimed(s)!; expect(first.number).toBe(other.number); expect(heirs(s, first).map((p) => p.number)).toEqual([4, 6]); expect(heirs(s, g).map((p) => p.number)).toContain(g.number);
  });
  it('is the fitting of the season for the man who gets it', () => {
    const s = picked(parted({ four: true })), [, t] = twins(s); give(s, t, 6); s.gear!.push({ club: 0, number: crew(s, 0).find((p) => p.role === 'Disruptor' && p.number > 25)!.number, from: [{ name: 'Garrick', year: 1 }], open: true }); const g = unclaimed(s)!; expect(heirs(s, g).map((p) => p.number)).toEqual([4, g.number]); s.year!++; expect(heirs(s, g).map((p) => p.number)).toEqual([4, 6, g.number]);
  });
  it('is still there the season after, once, and goes on with every name', () => {
    const s = picked(parted()), [, t] = twins(s); give(s, t, 6); let n = settle(next(year(s), 4)); expect(him(n, 6)).toMatchObject({ second: 'Neural Predictor', heirloom: { from: ['Oakes'] } }); expect(n.buys.filter((b) => b.number === 6 && b.club === 0).map((b) => b.deal)).toEqual(['fit']); expect(why(n, 6)).toBe('done'); whole(n);
    for (let i = 5; crew(n, 0).some((p) => p.number === 6); i++) { n = picked(next(year(n), i)); if (!crew(n, 0).some((p) => p.number === 6)) break; settle(n); } const [, u] = twins(n); expect(u.from.map((w) => w.name)).toEqual(['Oakes', 'Ludlam']); whole(n);
  });
  it('leaves his first one, and only that, in the five other clubs', () => {
    const s = copy(second); /* What the others bought on the first morning is forgotten. */ s.buys = s.buys.filter((b) => b.day === BEFORE); s.buys = [...ALL.flatMap((c) => crew(s, c).filter((p) => !p.implant).map((p) => ({ day: BEFORE, club: c, deal: 'fit' as const, number: p.number }))), ...s.buys.filter((b) => b.day === BEFORE), ...rivals(s).flatMap((c) => crew(s, c).filter((p) => !p.second).map((p) => ({ day: BEFORE, club: c, deal: 'second' as const, number: p.number })))]; whole(s);
    let left = 0, n = s; for (let i = 3; i < 6; i++) { const was = n; n = settle(next(year(copy(n)), i)); for (const r of n.relief!.filter((q) => q.year === n.year && q.club !== 0)) { left++; expect(gearOf(n, r.club, r.number)?.from.at(-1)?.name).toBe(r.out); expect(him(n, r.number, r.club).second).toBeUndefined(); } expect(n.gear!.some((g) => g.second && g.club !== 0)).toBe(false); expect(was).not.toBe(n); whole(n); } expect(left).toBeGreaterThan(2);
  });
  it('brings his first one only when I buy him from another club', () => {
    const s = copy(second); while (s.day < 3) day(s); s.purse[0] = 99999; const { man, club, was } = market(s)[0]; s.buys = s.buys.filter((b) => b.club !== club || b.number !== was); s.buys.unshift({ day: BEFORE, club, deal: 'fit', number: was }, { day: BEFORE, club, deal: 'second', number: was }); expect(him(s, was, club).second).toBeDefined(); expect(buy(s, 0, 'transfer', man.number, 9)).toBe(true); expect(him(s, man.number).implant).toBeDefined(); expect(him(s, man.number).second).toBeUndefined(); whole(s);
  });
  it('holds over whole careers, whichever one I keep', () => {
    let seconds = 0; const roles = new Set<Role>(); for (const c of [0, 2, 4] as Club[]) { let s = start(7, c); for (let i = 0; i < 12; i++) { s.purse[c] = 99999; for (const p of crew(s, c)) { buy(s, c, 'fit', p.number); buy(s, c, 'second', p.number); } s = picked(next(year(s), i)); whole(s); for (let g = unclaimed(s); g; g = unclaimed(s)) { const t = twin(s, g), l = t ? heirs(s, t) : []; if (t) expect(l.map((p) => p.number)).toContain(g.number); if (t && i % 3) { give(s, t, l[i % l.length].number); seconds++; roles.add(l[0].role); } else give(s, g, g.number); whole(s); } expect(s.gear?.some((g) => g.open) ?? false).toBe(false); } } expect(seconds).toBeGreaterThan(5); expect([...roles]).toEqual(expect.arrayContaining(['Goalkeeper', 'Playmaker']));
  });
  it('holds more from a man who stayed for a cup and won it, in the one that stays', () => {
    const s = picked(parted({ cup: true })), [, t] = twins(s), was = him(s, 6), k = markOf({ name: 'Oakes', role: 'Disruptor' }), { gain, loss } = SECOND.Disruptor; give(s, t, 6); const now = him(s, 6); expect(now.heirloom).toEqual({ from: ['Oakes'], cups: ['Oakes'] }); expect(now.glory).toBeUndefined(); expect(now.attr[k] - was.attr[k]).toBe((gain[k] ?? 0) + (loss[k] ?? 0) + STAND.perk); expect(bare(now)).toEqual(bare(was)); whole(s);
  });
  it('stays on him after The Raid, and goes with him if I let him go', () => {
    const s = picked(parted()), [, t] = twins(s); give(s, t, 6); s.under = { scrutiny: 0, worn: [] }; s.purse[0] = 99999; for (let i = 0; i < 4; i++) day(s); const own = bare(him(s, 6)), away = copy(s);
    expect(overclock(s, 6)).toBe(true); expect(bare(him(s, 6))).toEqual(own); s.under!.scrutiny = 90; summon(s); expect(him(s, 6).implant).toBeUndefined(); expect(him(s, 6)).toMatchObject({ second: 'Neural Predictor', heirloom: { from: ['Oakes'] } }); expect(bare(him(s, 6))).toEqual(own); whole(s); whole(settle(next(year(s, (q) => { q.under!.scrutiny = 0; }), 4)));
    while (!offer(away)) day(away); expect(buy(away, 0, 'sign', offer(away)!.number, 6)).toBe(true); whole(away); const n = settle(next(year(away), 4)); expect(crew(n, 0).some((p) => p.second)).toBe(false); expect(n.gear?.some((g) => g.club === 0 && g.number === 6) ?? false).toBe(false); whole(n);
  });
  it('is refused in a file when nobody can have worn it', () => {
    const s = picked(parted()), open = copy(s), [, t] = twins(s); give(s, t, 6); const g = s.gear!.find((q) => q.club === 0)!, bad = (gear: unknown[], from = s) => expect(revive(JSON.stringify({ ...copy(from), gear }))).toBeUndefined(); whole(s);
    bad([{ ...g, second: 1 }]); bad([{ ...g, club: 1 }]); bad([{ ...g, number: 4 }]); bad([g, g]); bad([{ ...g, open: true }]); const [o, u] = twins(open); whole(open); bad([{ ...u, number: 6 }], open); bad([o, { ...u, number: 6 }], open); bad([o, { ...u, open: undefined }], open); bad([o, { ...u, from: [{ name: 'Garrick', year: 0 }] }], open);
    const twice = copy(s); twice.buys.push({ day: BEFORE, club: 0, deal: 'second', number: 6 }); twice.buys.sort((a, b) => a.day - b.day); expect(revive(JSON.stringify(twice))).toBeUndefined();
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
