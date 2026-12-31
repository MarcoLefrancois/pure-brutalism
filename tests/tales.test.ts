import { describe, expect, it } from 'vitest';
import { BACK, CROWN, HEIR, MOST, STAND, answer, asking, given, lived, staying, sulks, taught, type Tale } from '../src/core/tales';
import { hypeOf } from '../src/core/air';
import { chemistry } from '../src/core/bond';
import { legends } from '../src/core/awards';
import { gearOf, perks, unclaimed, give } from '../src/core/gear';
import { buy, crew, market, refusal } from '../src/core/purse';
import { harvest } from '../src/core/growth';
import { choose, leaving, waiting } from '../src/core/relief';
import { ageOf, winter } from '../src/core/years';
import { STRONG } from '../src/core/squads';
import { DAYS, allowed, champion, close, enter, isFinal, mine, next, over, propose, revive, sheet, side, start, states, type Season, type Sheet } from '../src/core/season';
import { Shelf } from '../src/game/shelf';

const nine = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, 50])), score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], goals: [1, 0], spent: [nine, nine], ...o });
/** One day. My club is written first in its own match, so this score is mine. */
const day = (s: Season, o: Partial<Sheet> = {}): Season => { if (mine(s)) { enter(s, score(o), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); return s; };
const LOSS: Partial<Sheet> = { score: [0, 10], goals: [0, 1] }, man = (s: Season, name: string) => crew(s, 0).find((p) => p.name === name)!;
/** The days go by without a question. */
const quiet = (s: Season, until: number, o: Partial<Sheet> = {}): Season => { while (s.day < until && !over(s)) { day(s, o); if (s.day <= DAYS) delete s.tales; } return s; };
const settle = (s: Season): Season => { for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number); for (let g = unclaimed(s); g; g = unclaimed(s)) give(s, g, g.number); return s; };
const whole = (s: Season) => expect(revive(JSON.stringify(s))).toEqual(JSON.parse(JSON.stringify(s)));
const put = (s: Season, t: Tale): Season => { s.tales = [t]; return s; };

describe('the last stand', () => {
  it('may be asked by a man I bought: the year he stays for still opens', () => {
    let s = start(5), bought = false; const lose = () => { enter(s, score(LOSS), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); };
    for (let y = 0; !asking(s) && y < 15; y++) { if (y) s = next(s, 100 + y); while (!over(s)) { s.purse[0] = 9999; const m = bought ? undefined : market(s).find((q) => q.man.name === 'Lockhart'); if (m) bought = buy(s, 0, 'transfer', m.man.number, crew(s, 0).slice(1).find((p) => !p.star)!.number); if (mine(s)) lose(); else close(s, score()); } s.tales = s.tales?.filter((t) => t.name === 'Lockhart'); if (!s.tales?.length) delete s.tales; }
    expect(asking(s)).toMatchObject({ plot: 'stand', name: 'Lockhart' }); answer(s, 'yes'); const n = next(s, 200); expect(man(n, 'Lockhart')).toBeDefined(); expect(revive(JSON.stringify(n))?.seed).toBe(200);
  });
  it('is asked by a man I bought after my cup, and not by one who was there to win it', () => {
    const career = (won: number) => { let s = start(5), bought = false; for (let y = 0; y < 12; y++) { if (y) s = settle(next(s, 100 + y)); while (!over(s)) { s.purse[0] = 9999; const m = bought || !y ? undefined : market(s).find((q) => q.man.name === 'Lockhart'); if (m) bought = buy(s, 0, 'transfer', m.man.number, crew(s, 0).slice(1).find((p) => !p.star)!.number); day(s, y === won ? {} : LOSS); } if (s.tales) { s.tales = s.tales.filter((t) => t.name === 'Lockhart' && t.plot === 'stand'); if (!s.tales.length) delete s.tales; } if (asking(s)) break; } expect(bought).toBe(true); expect(s.cups).toEqual([won]); whole(s); return s; };
    const s = career(0); expect(asking(s)).toMatchObject({ plot: 'stand', name: 'Lockhart' }); expect(asking(career(3))).toBeUndefined();
    const b = s.buys.find((q) => q.deal === 'transfer')! as { year?: number }; expect(b.year).toBe(1); b.year = 99; expect(revive(JSON.stringify(s))).toBeUndefined(); delete b.year; whole(s);
  });
  const asked = (o: Partial<Sheet> = LOSS) => quiet(start(1), DAYS + 1, o);
  it('is asked by a man of the country who leaves without a cup, once the final is over', () => {
    const s = asked(), t = asking(s)!; expect(champion(s)).not.toBe(0); expect(t).toMatchObject({ plot: 'stand', year: 0, day: DAYS + 1 }); expect(man(s, t.name).from).toBe('Britain'); expect(leaving(s, man(s, t.name))).toBe(true); whole(s);
    const w = asked({}); expect(champion(w)).toBe(0); expect(asking(w)).toBeUndefined();
  });
  it('keeps him one year, at a price, then he leaves whatever happens', () => {
    const s = asked(), name = asking(s)!.name, no = structuredClone(s); answer(no, 'no'); expect(crew(next(no, 2), 0).some((p) => p.name === name)).toBe(false);
    answer(s, 'yes'); expect(staying(s, name)).toBe(true); expect(leaving(s, man(s, name))).toBe(false); const lost = (q: Season) => -(winter(q).drift[name].SPD ?? 0); expect(lost(s) / lost(no)).toBeCloseTo(STAND.wear, 0);
    const n = settle(next(s, 2)); whole(n); expect(ageOf(n, name)).toBe(ageOf(s, name)! + 1); expect(leaving(n, man(n, name))).toBe(true); quiet(n, 0); while (!over(n)) { day(n, LOSS); const t = asking(n); if (t) answer(n, 'no'); }
    expect(asking(n)?.name).not.toBe(name); expect(lived(n, name).find((t) => t.plot === 'stand')).toMatchObject({ end: 'lost', closed: DAYS }); expect(crew(next(n, 3), 0).some((p) => p.name === name)).toBe(false);
  });
  it('ends with the cup: the Hall of Fame, and more points in the steel', () => {
    const s = asked(), name = asking(s)!.name, p = man(s, name); answer(s, 'yes'); const n = settle(next(s, 2)); n.purse[0] = 9999; expect(man(n, name).implant || buy(n, 0, 'fit', p.number)).toBeTruthy(); while (!over(n)) { day(n); if (asking(n)) answer(n, 'no'); }
    expect(champion(n)).toBe(0); expect(legends(n).find((g) => g.name === name)?.stood).toBe(true); const z = next(n, 3); expect(z.cups).toEqual([1]); whole(z); const g = z.gear!.find((q) => q.from.some((w) => w.name === name))!; expect(g.from[0].cup).toBe(true);
    const sum = (l: object) => Object.values(l).reduce((a: number, b: number) => a + b, 0); expect(sum(perks([name], p.role, [name]))).toBe(STAND.perk); expect(crew(z, 0).find((q) => q.number === g.number)!.glory).toEqual([name]);
  });
  it('is out of the Hall of Fame until I have spoken', () => { const s = asked(), name = asking(s)!.name; s.year = 0; s.results.forEach((r) => { if (r.clubs[0] === 0) r.scorers = [{ team: 0, number: man(s, name).number, goals: 9 }]; }); expect(legends(s).some((g) => g.name === name)).toBe(false); const no = structuredClone(s); answer(no, 'no'); expect(legends(no).some((g) => g.name === name)).toBe(true); answer(s, 'yes'); expect(legends(s).some((g) => g.name === name)).toBe(false); });
});
describe('the return', () => {
  const broken = (d: number = BACK.from): Season => { const s = quiet(start(1), d - 1); Object.assign(s.men[0][9], { miss: 2, grave: true }); s.nine = propose(s, 0); return day(s); };
  it('is asked before a match that counts, and never before', () => {
    const s = broken(); expect(asking(s)).toMatchObject({ plot: 'back', name: 'Ramsden', day: BACK.from }); expect(states(s, 0)[9]).toBe('grave'); s.purse[0] = 9999; expect(refusal(s, 0, 'heal', 9)).toBe('late'); expect(asking(broken(BACK.from - 1))?.plot).not.toBe('back');
    const f = broken(DAYS); expect(isFinal(f) && mine(f)).toBe(true); expect(asking(f)?.plot).toBe('back'); const l = quiet(start(1), BACK.from, LOSS); Object.assign(l.men[0][9], { miss: 2, grave: true }); day(l, LOSS); expect(asking(l)?.plot).not.toBe('back');
  });
  it('puts him on the floor, hurt, with the crowd up while he starts', () => {
    const s = broken(), was = hypeOf(s, 0), no = structuredClone(s); answer(no, 'no'); expect(states(no, 0)[9]).toBe('grave'); expect(hypeOf(no, 0)).toBe(was);
    answer(s, 'yes'); whole(s); expect(s.nine).toContain(9); expect(allowed(s, 0, s.nine!)).toBe(true); expect(side(s, 0, s.nine).members.find((p) => p.number === 9)!.hurt).toBe(true); expect(hypeOf(s, 0)).toBe(Math.min(100, was + BACK.hype)); const out = structuredClone(s); delete out.nine; expect(hypeOf(out, 0)).toBe(was);
    day(s); whole(s); expect(s.tales!.find((t) => t.plot === 'back')).toMatchObject({ said: 'yes', end: 'won', closed: BACK.from }); expect(states(s, 0)[9]).toBe('fit');
  });
  it('is no story when he stays on the bench', () => { const s = broken(); answer(s, 'yes'); delete s.nine; const spent = { ...nine } as Record<number, number>; delete spent[9]; day(s, { spent: [spent, nine] }); const t = s.tales!.find((q) => q.plot === 'back')!; expect(t.said).toBe('no'); expect(t.end).toBeUndefined(); });
});
/** Two years on, Ramsden is thirty and Wragg, 23, has caught up with him. */
const caught = (): Season => { const s = start(1); delete s.sagas; s.year = 2; s.drift = { Ramsden: { THR: -20, SPD: -20, ATT: -20, POW: -20 } }; return day(quiet(s, HEIR.days[0] - 1)); };
describe('mentor and protege', () => {
  it('is asked once the boy is as good, and changes what he learns and how the room feels', () => {
    const s = caught(), t = asking(s)!; expect(t).toMatchObject({ plot: 'heir', name: 'Ramsden', other: 'Wragg' }); whole(s); const list = propose(s, 0), was = chemistry(s, 0, list), head = man(s, t.name).attr.INT, yes = structuredClone(s), no = structuredClone(s); answer(yes, 'yes'); answer(no, 'no');
      expect([taught(yes, t.other!), taught(no, t.other!)]).toEqual([HEIR.learn, HEIR.slow]); expect(sulks(yes, 0)).toBe(HEIR.sulk); expect(chemistry(yes, 0, list)).toBe(was - HEIR.sulk); expect(chemistry(no, 0, list)).toBe(was); expect(man(no, t.name).attr.INT).toBe(head + HEIR.head); expect(man(yes, t.name).attr.INT).toBe(head); whole(yes); whole(no);
      const learned = (z: Season) => { const q = structuredClone(z); enter(q, score(), true); q.mine!.marks = [{ 10: { mark: 6, share: 100, did: {} } }, {}]; close(q, score(), score()); return harvest(q)[t.other!]; }; expect(learned(yes)).toBeGreaterThan(learned(no));
      for (const q of [yes, no]) { while (!over(q)) { day(q, { spent: [{ ...nine, 10: 50 }, nine] }); if (asking(q)) answer(q, 'no'); } expect(q.tales![0].end).toBeDefined(); }
  });
});
describe('the weight of the crown', () => {
  /** The third season of a club whose disruptor came up in the steel of a man who left. */
  const heavy = (): { s: Season; name: string } => { let n = start(1); for (let y = 0; y < 2; y++) { while (!over(n)) { day(n); if (asking(n)) answer(n, 'no'); } n = settle(next(n, 2 + y)); } const r = n.relief!.find((q) => q.club === 0 && q.year === 2 && crew(n, 0).find((p) => p.number === q.number)!.role === 'Disruptor')!; n.gear = [{ club: 0, number: r.number, from: [{ name: r.out, year: 0 }] }]; const name = crew(n, 0).find((p) => p.number === r.number)!.name!; return { s: n, name }; };
  const all = (s: Season) => Object.fromEntries(crew(s, 0).map((p) => [p.number, 50])), play = (s: Season, o: Partial<Sheet> = {}) => day(s, { spent: [all(s), nine], ...o });
  const asked = () => { const q = heavy(); while (q.s.day < CROWN.days[0]) { play(q.s); if (q.s.day < CROWN.days[0]) delete q.s.tales; } return q; };
  it('is asked of a boy who has done nothing in five days', () => { const { s, name } = asked(); expect(asking(s)).toMatchObject({ plot: 'crown', name }); whole(s); });
  it('turns the crowd, and lifts him for good when he answers them', () => {
    const { s, name } = asked(), was = hypeOf(s, 0), p = man(s, name), no = structuredClone(s); answer(s, 'yes'); expect(hypeOf(s, 0)).toBe(was + CROWN.boo); const lost = structuredClone(s); play(s, { scorers: [{ team: 0, number: p.number, goals: 1 }] }); expect(s.tales!.find((t) => t.plot === 'crown')).toMatchObject({ end: 'won', closed: CROWN.days[0] }); whole(s);
    expect(Object.keys(given(s, p)).sort()).toEqual([...STRONG[p.role]].sort()); for (const k of STRONG[p.role]) expect(man(s, name).attr[k]).toBe(Math.min(99, p.attr[k] + CROWN.gain) > 99 ? 99 : p.attr[k] + CROWN.gain);
    for (let i = 0; i < CROWN.tries; i++) { play(lost); if (asking(lost)) answer(lost, 'no'); } expect(lost.tales!.find((t) => t.plot === 'crown')).toMatchObject({ end: 'lost', closed: CROWN.days[0] + CROWN.tries - 1 }); whole(lost);
    const t = asking(no)!, to = man(no, t.other!); answer(no, 'no'); expect(gearOf(no, 0, p.number)).toBeUndefined(); expect(gearOf(no, 0, to.number)).toBeDefined(); expect(man(no, name).implant).toBeUndefined(); expect(hypeOf(no, 0)).toBe(was); whole(no);
  });
});
it('a question nobody answers changes nothing, and is gone the next day', () => { const s = caught(), t = asking(s); expect(t).toBeDefined(); const bare = structuredClone(s); delete bare.tales; expect(side(s, 0)).toEqual(side(bare, 0)); expect(hypeOf(s, 0)).toBe(hypeOf(bare, 0)); day(s); expect(s.tales?.some((q) => q.day === t!.day) ?? false).toBe(false); });
it('the file refuses stories that cannot have been', () => {
  const ok: Tale = { plot: 'heir', year: 0, day: 2, name: 'Garrick', other: 'Wragg', said: 'yes' }, base = () => quiet(start(1), 4); whole(put(base(), ok)); expect(MOST).toBe(2);
  for (const bad of [{ plot: 'x' }, { year: 1 }, { day: 9 }, { name: 'Nobody' }, { other: undefined }, { said: 'maybe' }, { said: undefined }, { end: 'won' }, { closed: 3 }]) expect(revive(JSON.stringify(put(base(), { ...ok, ...bad } as Tale))), JSON.stringify(bad)).toBeUndefined();
  const twice = base(); twice.tales = [ok, ok]; expect(revive(JSON.stringify(twice))).toBeUndefined(); const cup = base(); cup.cups = [0]; expect(revive(JSON.stringify(cup))).toBeUndefined();
});
it('the cups of a career begun before are read in the honours, and an old man who stays is taken out of the Hall', () => {
  const box = new Map<string, string>(), shelf = new Shelf(() => ({ getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => void box.set(k, v) })); const s = quiet(start(1), DAYS + 1); shelf.engrave(s); shelf.engrave(s); expect(shelf.honours()).toHaveLength(1);
  const n = next(s, 2); delete n.cups; expect(shelf.cups(n)).toEqual([0]); expect(shelf.cups({ ...n, root: 99 })).toEqual([]); expect(shelf.cups({ ...n, club: 3 })).toEqual([]);
});
