import { describe, expect, it } from 'vitest';
import { defaultTactics } from '../src/core/tactics';
import { GATE, GEARED, OPENING, PRICE, WINDOW, bill, brings, buy, crew, honest, market, offer, opened, paid, pass, refusal, spare, spend } from '../src/core/purse';
import { ALL, CLUBS, DAYS, allowed, blankSeason, close, enter, epilogue, feud, foeOf, over, press, revive, sheet, side, start, states, today, type Club, type Season, type Sheet } from '../src/core/season';
import { chemistry } from '../src/core/bond';
import { ARCHETYPE, EDGE, FREE, IMPLANTS, WANTED, local } from '../src/core/squads';
import { createMatch } from '../src/core/match';
import { roll } from '../src/core/story';

const who = (c: Club, n: number) => { const p = [...CLUBS[c].members, ...CLUBS[c].bench!].find((q) => q.number === n)!; return { name: p.name!, number: n, role: p.role }; };
const hurt = (team: 0 | 1, c: Club, n: number, by: Club) => ({ team, man: who(c, n), by: who(by, 3), starter: true, grave: false });
const score = (a: number, b: number, o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [a, b], ...o });
const day = (s: Season, l = score(10, 0), other = score(0, 0)) => { enter(s, l, true); close(s, other, score(0, 0)); };
const rich = (seed = 1, v = 99_999) => { const s = blankSeason(seed); s.purse = ALL.map(() => v); return s; };
const copy = (s: Season): Season => JSON.parse(JSON.stringify(s));

describe('what the crowd pays', () => {
  const l = score(40, 20, { goals: [3, 1], hurt: [hurt(0, 0, 5, 1), hurt(1, 1, 5, 0)], turn: { half: 2, left: 12, team: 0, from: 0, how: 'goal' } });
  it('counts every line, for the winner and for the loser', () => {
    expect(bill(l, 0)).toEqual([['door', 1, 300], ['goal', 4, 160], ['hurt', 2, 100], ['late', 1, 100], ['win', 1, 200]]); expect(paid(bill(l, 0))).toBe(860); expect(paid(bill(l, 1))).toBe(660);
    expect(bill(score(0, 0), 0)).toEqual([['door', 1, GATE.door]]);
  });
  it('pays for a late turn in the second half or overtime only', () => {
    const at = (half: 1 | 2 | 3, left: number) => bill({ ...l, turn: { ...l.turn!, half, left } }, 0).some((q) => q[0] === 'late');
    expect([at(1, 5), at(2, 31), at(2, 30), at(3, 30), at(3, 31)]).toEqual([false, false, true, true, false]);
  });
  it('pays a promise kept to my club alone', () => {
    const said = { tone: 'Cocky' as const, kept: true, promise: '', line: '' }, f = (kept: boolean, at: 0 | 1) => bill({ ...l, said: { ...said, kept } }, at).some((q) => q[0] === 'promise'); expect([f(true, 0), f(false, 0), f(true, 1)]).toEqual([true, false, false]);
  });
  it('pays the same whether somebody played or not, and whoever is on the floor', () => {
    const a = blankSeason(5), b = blankSeason(5); enter(a, l, true); enter(b, l, false); a.purse = ALL.map(() => 0); b.purse = ALL.map(() => 0); close(a, l, l); close(b, l, l);
    expect(a.purse[0]).toBe(b.purse[0]); const [x, y] = [a, b].map((s) => ({ ...s.results[1], wages: undefined })); expect(paid(bill(x, 0))).toBe(paid(bill(l, 0))); expect(paid(bill(y, 1))).toBe(paid(bill(l, 1)));
  });
});

describe('the clinic', () => {
  const ill = (grave: boolean) => { const s = rich(); Object.assign(s.men[0][5], { miss: grave ? 2 : 1, grave, energy: 80 }); return s; };
  it('puts a light one back on his feet, as good as new', () => { const s = ill(false); expect(buy(s, 0, 'heal', 5)).toBe(true); expect(states(s, 0)[5]).toBe('fit'); const p = side(s, 0, [1, 2, 3, 4, 5, 6, 7, 8, 9]).members[4]; expect([p.hurt, p.energy]).toEqual([false, 80]); expect(refusal(s, 0, 'heal', 5)).toBe('needless'); });
  it('takes one match off a grave one, once', () => {
    const s = ill(true); expect(buy(s, 0, 'heal', 5)).toBe(true); expect(states(s, 0)[5]).toBe('grave'); expect(refusal(s, 0, 'heal', 5)).toBe('done'); const left = s.purse[0]; expect(buy(s, 0, 'heal', 5)).toBe(false); expect(s.purse[0]).toBe(left);
    day(s); expect(s.men[0][5]).toMatchObject({ miss: 0, grave: false }); expect(s.men[0][5].healed).toBeUndefined();
  });
  it('starts over with a new injury', () => { const s = ill(true); buy(s, 0, 'heal', 5); day(s, score(0, 10, { hurt: [hurt(0, 0, 5, 1)] })); expect(s.men[0][5].miss).toBeGreaterThan(0); expect(refusal(s, 0, 'heal', 5)).toBeUndefined(); });
});

describe('an implant', () => {
  it('is the one of his trade, changes what it says and nothing else, and is seen in the match', () => {
    for (const c of ALL) for (const p of crew(blankSeason(1), c)) {
      const s = rich(); expect(buy(s, c, 'fit', p.number)).toBe(true); const q = crew(s, c).find((v) => v.number === p.number)!, { name, gain, loss } = IMPLANTS[p.role]; expect(q.implant).toBe(name);
      for (const k of Object.keys(p.attr) as (keyof typeof p.attr)[]) { expect(q.attr[k]).toBe(p.attr[k] + (gain[k] ?? 0) + (loss[k] ?? 0)); expect(q.attr[k]).toBeGreaterThan(0); }
      expect(crew(s, c).filter((v) => v.implant)).toHaveLength(1); expect(refusal(s, c, 'fit', p.number)).toBe('done');
    }
    const s = rich(); buy(s, 0, 'fit', 8); const m = createMatch(1, [side(s, 0), side(s, 1)]); expect(m.players.filter((p) => p.implant).map((p) => p.number)).toEqual([8]); expect(createMatch(1).players.some((p) => p.implant)).toBe(false);
  });
});

describe('the man without a club', () => {
  it('is there before six matches and the final, the same after a reload, and a little better than his trade', () => {
    for (let k = 0; k < 40; k++) { const s = blankSeason(k), seen: number[] = []; for (s.day = 0; s.day <= DAYS; s.day++) { const p = offer(s); expect(offer(copy(s))).toEqual(p); expect(!p).toBe(s.day < DAYS && foeOf(s) > 3); if (p) seen.push(p.number); } expect([...seen].sort((a, b) => a - b)).toEqual([13, 14, 15, 16, 17, 18, 19]); for (let d = 0; d < 3; d++) expect(new Set([seen[d], seen[d + 3]])).toEqual(new Set([13 + d, 16 + d])); }
    for (const p of FREE) expect(Object.keys(p.attr).map((k) => p.attr[k as 'SPD'] - ARCHETYPE[p.role][k as 'SPD']).filter(Boolean)).toEqual([EDGE, EDGE]);
  });
  it('takes the place of the man I choose, never the keeper, who leaves with his implant', () => {
    const s = rich(), p = offer(s)!; buy(s, 0, 'fit', 5); s.nine = [1, 2, 3, 4, 5, 6, 7, 8, 9]; expect(refusal(s, 0, 'sign', p.number, 1)).toBe('keeper'); expect(buy(s, 0, 'sign', p.number)).toBe(false); expect(buy(s, 0, 'sign', p.number, 5)).toBe(true);
    const l = crew(s, 0); expect(l).toHaveLength(12); expect(l[4]).toMatchObject({ number: p.number, home: CLUBS[0].members[4].home }); expect(l[4].implant).toBeUndefined(); expect(l.some((q) => q.number === 5)).toBe(false);
    expect(s.men[0][5]).toBeUndefined(); expect(s.men[0][p.number]).toEqual({ energy: 100, miss: 0, grave: false }); expect(s.nine).toEqual([1, 2, 3, 4, p.number, 6, 7, 8, 9]); expect(allowed(s, 0, s.nine!)).toBe(true); expect(offer(s)).toBeUndefined(); expect(refusal(s, 0, 'fit', 5)).toBe('gone');
  });
  it('may leave my nine short of local men: the season still opens, and only the nine is forgotten', () => {
    const s = rich(), p = offer(s)!, l = crew(s, 0), own = l.filter((q) => local(q, CLUBS[0])), out = own.find((q) => q.number > 1)!, other = own.find((q) => q !== out)!;
    s.nine = [...new Set([l[0], out, other, ...l.filter((q) => !own.includes(q))])].slice(0, 9).map((q) => q.number); expect(local(p, CLUBS[0])).toBe(false); expect(allowed(s, 0, s.nine)).toBe(true); expect(revive(JSON.stringify(s))?.nine).toEqual(s.nine);
    expect(buy(s, 0, 'sign', p.number, out.number)).toBe(true); expect(allowed(s, 0, s.nine)).toBe(false); expect(revive(JSON.stringify(s))).toEqual({ ...copy(s), nine: undefined, tactics: defaultTactics(CLUBS[0].style) });
    for (const bad of [[1, 1], [1, 2, 3, 4, 5, 6, 7, 8, 8], [1, 2, 3, 4, 5, 6, 7, 8, 'x']]) expect(revive(JSON.stringify({ ...s, nine: bad }))).toBeUndefined();
  });
  it('goes to the club of the day when I pass, for 900 and not for 899, and never before a final', () => {
    for (const d of [0, 1, 2, 5, 6, 7]) for (const [money, ok] of [[900, true], [899, false]] as const) { const s = blankSeason(3); s.day = d; const foe = foeOf(s); s.purse[foe] = money; const b = pass(s, foe); expect(!!b).toBe(ok); expect(crew(s, foe).filter((p) => p.number > 12)).toHaveLength(ok ? 1 : 0); expect(crew(s, foe)).toHaveLength(12); }
    const s = rich(); s.day = DAYS; expect(offer(s)).toBeDefined(); expect(pass(s, 1)).toBeUndefined();
  });
  it('replaces the one hurt for longest, then the most tired, never the keeper nor the star', () => {
    const s = blankSeason(1), star = crew(s, 1).find((p) => p.star)!.number; s.men[1][1].energy = 1; s.men[1][star].energy = 1; s.men[1][4].energy = 20; expect(spare(s, 1)).toBe(4); s.men[1][9].miss = 1; expect(spare(s, 1)).toBe(9); s.men[1][7].miss = 2; expect(spare(s, 1)).toBe(7);
  });
  it('leaves the past as it was: old results, the best scorer and the press never call back a man who left', () => {
    for (let n = 2; n <= 12; n++) {
      const s = blankSeason(11); for (let d = 0; d < 5; d++) day(s, score(0, 40, { goals: [0, 4], hurt: [hurt(0, 0, 5, foeOf(s)), hurt(1, foeOf(s), n, 0)], scorers: [{ team: 1, number: n, goals: 4 }], star: 0 } as Partial<Sheet>));
      const foe = foeOf(s); s.purse[foe] = 900; if (foe === 1 && n === 2) continue; expect(buy(s, foe, 'sign', offer(s)!.number, n)).toBe(true); expect(press(s)).toBe(true); const f = feud(s)!; expect([...f.squads[1].members, ...f.squads[1].bench!].some((p) => p.number === n)).toBe(false); expect(epilogue(s).scorer).toBeDefined(); expect(revive(JSON.stringify(s))).toBeDefined();
    }
  });
});

describe('the five other clubs', () => {
  it('heal a starter, then fit the star, then the others, and save once three are fitted', () => {
    const s = rich(); s.men[1][4].miss = 1; s.men[1][11].miss = 1; const star = crew(s, 1).find((p) => p.star)!.number; spend(s, 1); const l = s.buys; expect(l[0]).toMatchObject({ deal: 'heal', number: 4 }); expect(l[1]).toMatchObject({ deal: 'fit', number: star }); expect(l.filter((b) => b.deal === 'fit')).toHaveLength(GEARED); expect(l.some((b) => b.number === 11)).toBe(false); spend(s, 1); expect(l).toHaveLength(1 + GEARED);
  });
  it('leave the clinic alone when a reserve of the same trade is ready', () => { const s = blankSeason(1); s.men[1][4].miss = 1; spend(s, 1); expect(crew(s, 1).slice(9).some((p) => p.role === crew(s, 1)[3].role)).toBe(true); expect(s.buys.some((b) => b.deal === 'heal')).toBe(false); });
  it('buy nothing they cannot pay', () => { const s = blankSeason(1); s.purse[1] = 299; s.men[1][4].miss = 1; s.men[1][11].miss = 1; spend(s, 1); expect(s.buys).toEqual([]); s.purse[1] = 599; spend(s, 1); expect(s.buys).toHaveLength(1); expect(s.purse[1]).toBe(299); });
});

describe('the transfer window', () => {
  const open = (d = WINDOW[0]) => { const s = blankSeason(1); while (s.day < d) { if (today(s)[0].includes(0)) day(s, score(0, 0)); else close(s, score(0, 0)); } s.purse = ALL.map(() => 99_999); s.buys = []; s.men = rich().men; return s; };
  it('is open for two days, and every other club sells one man', () => { for (let d = 0; d <= DAYS; d++) expect(market(open(d))).toHaveLength(d === 3 || d === 4 ? 5 : 0); for (const { club, man, was } of market(open())) expect(man.name).toBe(CLUBS[club].members[was - 1].name); expect(refusal(open(5), 0, 'transfer', 21, 7)).toBe('gone'); });
  it('brings him as he is, sends mine away for money, and gives his club a boy', () => {
    const s = open(); s.nine = [1, 2, 3, 4, 5, 6, 7, 8, 9]; Object.assign(s.men[2][7], { energy: 63, miss: 1 }); const [mine, theirs] = [s.purse[0], s.purse[2]], paid7 = brings(s, 0, 7); expect(buy(s, 0, 'transfer', 22, 7)).toBe(true);
    expect(s.purse[0]).toBe(mine - PRICE.transfer + paid7); expect(s.purse[2]).toBe(theirs + PRICE.transfer); expect(crew(s, 0)[6]).toMatchObject({ name: 'Lockhart', number: 22, implant: IMPLANTS.Striker.name, home: CLUBS[0].members[6].home }); expect(s.men[0][22]).toMatchObject({ energy: 63, miss: 1 }); expect(s.men[0][7]).toBeUndefined(); expect(s.nine).toContain(22);
    expect(crew(s, 2)[6]).toMatchObject({ name: 'Sorley', number: 22 }); expect(s.men[2][7]).toBeUndefined(); expect(market(s)).toHaveLength(4); expect(revive(JSON.stringify(s))).toBeDefined(); expect(chemistry(s, 0, [1, 2, 3, 4, 5, 6, 22, 8, 9])).toBeLessThan(chemistry(rich(), 0, [1, 2, 3, 4, 5, 6, 7, 8, 9]));
    // A man bought may be sold on for another, and nobody is bought twice.
    expect(refusal(s, 0, 'transfer', 22, 9)).toBe('gone'); expect(buy(s, 0, 'transfer', 21, 22)).toBe(true); expect(crew(s, 0)).toHaveLength(12); expect(revive(JSON.stringify(s))).toBeDefined();
  });
  it('never takes the keeper nor the star, and leaves four local men', () => {
    const s = open(); expect(refusal(s, 0, 'transfer', 21, 1)).toBe('keeper'); expect(refusal(s, 0, 'transfer', 21, 8)).toBe('hero'); expect(refusal(s, 0, 'transfer', 21)).toBeUndefined();
    expect(buy(s, 0, 'transfer', 21, 2)).toBe(true); expect(refusal(s, 0, 'transfer', 23, 3)).toBe('quota'); expect(refusal(s, 0, 'transfer', 22, 3)).toBeUndefined(); expect(refusal(s, 0, 'transfer', 23, 9)).toBeUndefined();
  });
  it('is for my club only, and a club never lets its man go for a free one', () => { const s = open(); expect(refusal(s, 1, 'transfer', 22, 7)).toBe('gone'); for (const c of ALL.slice(1)) { const t = rich(); t.men[c][WANTED[c - 1].was].miss = 2; expect(spare(t, c)).not.toBe(WANTED[c - 1].was); } });
  it('is left aside on file outside its two days', () => { const s = open(); buy(s, 0, 'transfer', 21, 7); const t = copy(s); t.day = 5; t.buys[t.buys.length - 1].day = 5; expect(honest(t)).toBe(false); expect(honest(s)).toBe(true); });
});

describe('money on file', () => {
  /** A season with made-up scores, where everybody buys whatever comes to mind. */
  const wild = (seed: number, at?: (s: Season) => void): Season => {
    const s = start(seed), r = roll(seed * 7 + 1), pick = (n: number) => Math.floor(r() * n);
    while (!over(s)) {
      for (let k = 0; k < 4; k++) { const all = crew(s, 0), n = all[pick(12)].number, deal = (['heal', 'fit', 'sign', 'transfer'] as const)[pick(4)], moves = deal === 'sign' || deal === 'transfer'; buy(s, 0, deal, deal === 'sign' ? offer(s)?.number ?? 13 : deal === 'transfer' ? 21 + pick(5) : n, moves ? n : undefined); at?.(s); }
      const [a, b] = today(s)[0], foe = a ? a : b; pass(s, foe); at?.(s); const g = pick(6), h = pick(6), clubs = today(s)[0].includes(0) ? [0, foe] as [Club, Club] : today(s)[0], some = (c: Club) => { const p = crew(s, c)[pick(12)]; return { name: p.name!, number: p.number, role: p.role }; };
      const l = score(g * 10, h * 10 + 2, { goals: [g, h], hurt: ([0, 1, 0] as const).map((team) => ({ team, man: some(clubs[team]), by: some(clubs[1 - team]), starter: true, grave: false })) }); if (today(s)[0].includes(0)) { enter(s, l, true); close(s, ...(s.day < DAYS ? [score(10, 0, { goals: [1, 0] }), score(0, 0)] : [])); } else close(s, l); at?.(s);
    }
    return s;
  };
  it('sees every kind of purchase in these seasons', () => { const n: Record<string, number> = { heal: 0, fit: 0, sign: 0, transfer: 0 }; for (let k = 0; k < 120; k++) for (const b of wild(k, (s) => { s.purse[0] += 40; }).buys) n[b.deal]++; expect(Math.min(...Object.values(n))).toBeGreaterThan(15); });
  it('opens at 600, is never below zero over 200 seasons, and starts again from nothing', () => {
    expect(blankSeason(1).purse).toEqual(ALL.map(() => OPENING)); let n = 0; for (let k = 0; k < 200; k++) { const s = wild(k, (q) => { n++; expect(Math.min(...q.purse)).toBeGreaterThanOrEqual(0); ALL.forEach((c) => { expect(crew(q, c)).toHaveLength(12); expect(new Set(crew(q, c).map((p) => p.number)).size).toBe(12); }); }); expect(s.day).toBe(DAYS + 1); } expect(n).toBeGreaterThan(5000); expect(start(4)).toEqual(start(4)); expect(start(4).purse[0]).toBe(OPENING);
  });
  it('comes back to the credit after every purchase', () => { for (let k = 0; k < 40; k++) wild(k, (s) => { const b = revive(JSON.stringify(s))!; expect(b.purse).toEqual(s.purse); expect(b.buys).toEqual(s.buys); expect(b.men).toEqual(s.men); expect(offer(b)).toEqual(offer(s)); }); });
  it('lets a season from before the money go on, without a credit, from any day', () => {
    const s = blankSeason(8), old = () => { const { purse: _p, buys: _b, ...rest } = copy(s); return JSON.stringify(rest); };
    for (let d = 0; d <= DAYS; d++) { const b = revive(old())!; expect(b.day).toBe(d); expect(b.purse).toEqual(ALL.map(() => 0)); expect(b.buys).toEqual([]); expect(b.results).toHaveLength(d * 3); s.buys = []; s.purse = ALL.map(() => 0); if (d < DAYS) { day(s); s.buys = []; } }
    expect(opened(s)).toBe(s);
  });
  it('is left aside when a purchase does not hold, and never breaks on a damaged file', () => {
    const s = rich(); buy(s, 0, 'fit', 8); buy(s, 0, 'sign', offer(s)!.number, 5); const bad = (f: (q: Season) => void) => { const q = copy(s); f(q); expect(revive(JSON.stringify(q))).toBeUndefined(); }; expect(revive(JSON.stringify(s))).toBeDefined();
    bad((q) => { q.purse[1] = -1; }); bad((q) => { q.purse.pop(); }); bad((q) => { delete (q as Partial<Season>).purse; }); bad((q) => { q.buys.push(q.buys[0]); }); bad((q) => { q.buys[1].out = 1; }); bad((q) => { q.buys[1].number = 40; }); bad((q) => { q.buys[0].day = 3; }); bad((q) => { q.buys[0].deal = 'gift' as 'fit'; }); bad((q) => { q.buys.push({ day: 0, club: 0, deal: 'fit', number: 5 }); });
    const text = JSON.stringify(wild(3)), r = roll(9); let back = 0;
    for (let k = 0; k < 40_000; k++) { const at = Math.floor(r() * text.length), cut = Math.floor(r() * 4), t = text.slice(0, at) + '0{]"-9,n}'[Math.floor(r() * 9)] + text.slice(at + cut), q = revive(t); if (q) { back++; for (const c of ALL) if (crew(q, c).length !== 12) throw new Error('short club'); if (!over(q)) side(q, 0); epilogue(q); } }
    expect(back).toBeLessThan(40_000);
  });
});
