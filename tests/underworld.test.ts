import { heatOf, hypeOf } from '../src/core/air';
import { describe, expect, it } from 'vitest';
import { LAW, banned, believed, called, docked, fine, heel, reply, shame, sold, stripped, summon, PRINTED, SILENCE, burned, silences, speak, trap, BOUNTY, LEAK, PAPERS, PROTO, SCRUTINY, STIM, barred, clean, hire, hunter, inject, leak, overclock, quiet, safe, settled, smuggle, stage, type Under } from '../src/core/underworld';
import { WINDOW, bid, buy, crew, market, offer, refusal, sell } from '../src/core/purse';
import { winter } from '../src/core/years';
import { bill } from '../src/core/purse';
import { chemistry } from '../src/core/bond';
import { legends } from '../src/core/awards';
import { choose, waiting } from '../src/core/relief';
import { effect } from '../src/core/squads';
import { play } from '../src/core/session';
import { ALL, QUOTA, RETURN, feud, bout, close, enter, foeOf, kickOff, locals, isFinal, mine, next, over, propose, revive, sheet, side, start, states, table, allowed, today, type Season, type Sheet } from '../src/core/season';

const nine = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, 50])), score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], goals: [1, 0], spent: [nine, nine], ...o });
const day = (s: Season, o: Partial<Sheet> = {}): Season => { if (mine(s)) { enter(s, score(o), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); return s; };
const man = (s: Season, n: number) => crew(s, 0).find((p) => p.number === n)!;
/** Mercer (8) wears his implant, and they have written. */
const open = (seed = 1, under: Under = { scrutiny: 0, worn: [] }): Season => { const s = start(seed); s.purse[0] = 9000; buy(s, 0, 'fit', 8); s.under = under; return s; };
const same = (s: Season) => expect(revive(JSON.stringify(s))).toEqual(JSON.parse(JSON.stringify(s)));

describe('the terminal', () => {
  it('stays shut until a man of mine is gravely hurt', () => {
    let grave = 0, light = 0; for (let i = 0; i < 60; i++) { const s = start(i), foe = today(s)[0].find((c) => c !== 0)!, by = crew(s, foe)[3]; day(s, { hurt: [{ team: 0, man: { name: 'Mercer', number: 8, role: 'Striker' }, by: { name: by.name!, number: by.number, role: by.role }, starter: true, grave: false }] }); const g = s.results[0].hurt[0].grave; expect(!!s.under).toBe(g); if (g) { grave++; expect(s.under).toEqual({ scrutiny: 0, worn: [], fresh: true }); same(s); } else light++; } expect(grave).toBeGreaterThan(0); expect(light).toBeGreaterThan(0);
    const theirs = start(1); day(theirs); expect(theirs.under).toBeUndefined();
  });
  it('doubles what an implant does, good and bad, and takes it into the match', () => {
    const s = open(), was = man(s, 8), purse = s.purse[0]; expect(overclock(s, 8)).toBe(true); const now = side(s, 0).members.find((p) => p.number === 8)!, { gain, loss } = effect(was); expect(now.proto).toBe(true); expect(now.implant).toBe(was.implant);
    for (const [k, v] of [...Object.entries(gain), ...Object.entries(loss)]) expect(now.attr[k as 'SPD']).toBe(was.attr[k as 'SPD'] + v); expect(s.purse[0]).toBe(purse - PROTO.price); expect(s.under!.scrutiny).toBe(SCRUTINY.deal); same(s);
  });
  it('refuses a man without an implant, a second time, a second deal and an empty purse', () => {
    const s = open(); buy(s, 0, 'fit', 9); expect(barred(s, 2)).toBe('bare'); expect(barred(start(1), 8)).toBe('bare'); overclock(s, 8); expect(barred(s, 8)).toBe('done'); expect(barred(s, 9)).toBe('today'); expect(overclock(s, 9)).toBe(false); day(s); expect(barred(s, 9)).toBeUndefined(); s.purse[0] = PROTO.price - 1; expect(barred(s, 9)).toBe('money');
  });
});
describe('the scrutiny', () => {
  it('rises with every overclocked man on the floor, and falls when there is none', () => {
    const s = open(); overclock(s, 8); day(s); expect(s.under!.scrutiny).toBe(SCRUTINY.deal + SCRUTINY.match); const { 8: _, ...without } = nine; day(s, { spent: [without, nine] }); expect(s.under!.scrutiny).toBe(SCRUTINY.deal + SCRUTINY.match - SCRUTINY.quiet);
    s.under!.scrutiny = 99; day(s); expect(called(s)!.odds).toBe(SCRUTINY.most); s.under = { scrutiny: 2, worn: [] }; day(s); expect(s.under.scrutiny).toBe(0);
  });
  it('is halved by the winter, and the implant is still open', () => {
    const s = open(); overclock(s, 8); while (!over(s)) day(s); const v = s.under!.scrutiny, n = next(s, 2); for (let r = waiting(n); r; r = waiting(n)) choose(n, r, r.number); expect(n.under).toEqual({ scrutiny: Math.floor(v / 2), worn: ['Mercer'] }); expect(man(n, 8).proto).toBe(true); same(n);
  });
  it('has three stages', () => expect([0, 39, 40, 74, 75, 100].map(stage)).toEqual(['low', 'low', 'press', 'press', 'league', 'league']));
});
describe('the price of it', () => {
  it('ages a man faster', () => { const run = (worn: string[]) => { const s = open(1, { scrutiny: 0, worn }); buy(s, 0, 'fit', 9); while (!over(s)) day(s); return winter(s).drift.Ramsden.SPD!; }; expect(run(['Ramsden']) / run([])).toBeGreaterThan(1.1); });
  it('marks him about twice as often', () => {
    const rate = (worn: string[]) => { let n = 0, g = 0; for (let i = 0; i < 1200; i++) { const s = open(i, { scrutiny: 0, worn }), foe = today(s)[0].find((c) => c !== 0)!, by = crew(s, foe)[3]; day(s, { hurt: [{ team: 0, man: { name: 'Mercer', number: 8, role: 'Striker' }, by: { name: by.name!, number: by.number, role: by.role }, starter: true, grave: false }] }); if (s.results[0].hurt[0].grave) { g++; if (s.scars?.length) n++; } } return n / g; }, r = rate(['Mercer']) / rate([]); expect(r).toBeGreaterThan(1.5); expect(r).toBeLessThan(2.6);
  });
});
describe('a file from the shelf', () => {
  it('is refused with a gauge or a man that cannot be', () => { for (const u of [{ scrutiny: 101, worn: [] }, { scrutiny: 1.5, worn: [] }, { scrutiny: 0, worn: ['Nobody'] }, { scrutiny: 0, worn: ['Mercer', 'Mercer'] }, { scrutiny: 0 }, null]) { const s = open(); s.under = u as Under; expect(revive(JSON.stringify(s))).toBeUndefined(); } });
  it('changes nothing for whoever never dealt', () => { const a = start(3), b = start(3); b.under = { scrutiny: 0, worn: [] }; for (const c of ALL) expect(side(a, c)).toEqual(side(b, c)); });
});
describe('Stims', () => {
  const hit = (s: Season, n = 8) => { const foe = today(s)[0].find((c) => c !== 0)!, by = crew(s, foe)[3], p = man(s, n); return day(s, { hurt: [{ team: 0, man: { name: p.name!, number: n, role: p.role }, by: { name: by.name!, number: by.number, role: by.role }, starter: true, grave: false }] }); };
  it('put a hurt man on his feet for one match, and what he had is still there', () => {
    const s = open(); Object.assign(s.men[0][8], { miss: 2, grave: true, energy: 40 }); expect(states(s, 0)[8]).toBe('grave'); expect(inject(s, 8)).toBe(true); expect(states(s, 0)[8]).toBe('fit'); expect(propose(s, 0)).toContain(8); const p = side(s, 0).members.find((q) => q.number === 8)!; expect([p.energy, p.hurt]).toEqual([100, false]); same(s);
    expect(s.under).toEqual({ scrutiny: SCRUTINY.stim, worn: [], dealt: true, stim: 'Mercer' }); day(s); expect(s.under).toEqual({ scrutiny: SCRUTINY.stim, worn: [] }); expect(s.men[0][8].miss).toBe(1); expect(states(s, 0)[8]).not.toBe('fit');
  });
  it('are refused to a fresh man, a second time, a second deal and an empty purse', () => {
    const s = open(); expect(clean(s, 8)).toBe('fresh'); s.men[0][8].energy = 60; s.men[0][9].energy = 60; expect(clean(start(1), 8)).toBe('bare'); s.purse[0] = STIM.price - 1; expect(clean(s, 8)).toBe('money'); s.purse[0] = 5000; inject(s, 8); expect(clean(s, 8)).toBe('done'); expect(clean(s, 9)).toBe('today'); expect(barred(s, 8)).toBe('today');
  });
  it('make every injury a grave one, and one in four the last, at any age', () => {
    let ended = 0; for (let i = 0; i < 1200; i++) { const s = open(i); s.men[0][8].energy = 50; inject(s, 8); hit(s); expect(s.results[0].hurt[0].grave).toBe(true); const e = s.scars?.find((q) => q.ended); if (e) { ended++; expect(e.stims).toBe(true); expect(states(s, 0)[8]).toBe('over'); if (ended < 4) same(s); } } expect(ended / 1200).toBeCloseTo(STIM.end, 1);
    let plain = 0; for (let i = 0; i < 300; i++) if (hit(open(i)).scars?.some((q) => q.ended)) plain++; expect(plain).toBe(0);
  });
  it('are only for the man who took them', () => { const l = Array.from({ length: 200 }, (_, i) => { const s = open(i); s.men[0][8].energy = 50; inject(s, 8); return hit(s, 7); }); expect(l.some((s) => !s.results[0].hurt[0].grave)).toBe(true); expect(l.some((s) => s.scars?.some((q) => q.stims))).toBe(false); });
  it('leave a season that can be read when he is let go the same day', () => { const s = open(); s.men[0][7].energy = 50; inject(s, 7); const p = offer(s)!; expect(buy(s, 0, 'sign', p.number, 7)).toBe(true); same(s); day(s); same(s); });
  it('cannot be on file for a stranger, nor without a deal', () => { const s = open(); s.under = { scrutiny: 0, worn: [], dealt: true, stim: 'Nobody' }; expect(revive(JSON.stringify(s))).toBeUndefined(); s.under = { scrutiny: 0, worn: [], stim: 'Mercer' }; expect(revive(JSON.stringify(s))).toBeUndefined(); });
});
describe('dirty ops', () => {
  const theirs = (s: Season) => side(s, foeOf(s)).members;
  it('send my Enforcer after one man, for one match, beside whatever quarrel there was', () => {
    const s = open(), prey = theirs(s)[7], by = hunter(side(s, 0).members)!, purse = s.purse[0]; expect(by.role).toBe('Enforcer'); expect(hire(s, prey.number)).toBe(true); expect(s.purse[0]).toBe(purse - BOUNTY.price); expect(s.under!.scrutiny).toBe(SCRUTINY.bounty); same(s);
    const b = bout(s, 0); expect(b.bounty).toMatchObject({ team: 0, number: by.number, on: prey.number }); expect(bout(s, 1).bounty).toBeUndefined(); expect(kickOff(b).bounty).toEqual(b.bounty); expect(b.grudge).toEqual(bout(open(), 0).grudge); day(s); expect(bout(s, 0).bounty).toBeUndefined(); expect(s.under!.bounty).toBeUndefined();
  });
  it('make him charge that man far more often', () => {
    const near = (paid: boolean) => { let sum = 0, k = 0; for (let i = 0; i < 3; i++) { const s = open(i), prey = theirs(s)[7], by = hunter(side(s, 0).members)!; if (paid) hire(s, prey.number); const m = kickOff(bout(s, 0)); if (m.bounty) Object.assign(m.bounty, { wait: 0, every: 0 }); for (let t = 0; t < 2400; t++) { play(m); const a = m.players.find((p) => !p.team && p.number === by.number), o = m.players.find((p) => p.team === 1 && p.number === prey.number); if (m.phase === 'play' && a && o && !a.out && !o.out) { sum += Math.hypot(a.x - o.x, a.y - o.y); k++; } } } return sum / k; }; expect(near(true)).toBeLessThan(near(false) * 0.8);
  });
  it('leave the keeper alone, and need somebody to do it', () => { const s = open(); expect(safe(s, theirs(s)[0].number)).toBe('keeper'); const l = side(s, 0).members, hurt = (...roles: string[]) => hunter(l.map((p) => ({ ...p, hurt: roles.includes(p.role) }))); expect(hurt()!.role).toBe('Enforcer'); expect(hurt('Enforcer')!.role).toBe('Tank'); expect(hurt('Enforcer', 'Tank')).toBeUndefined(); });
  it('put their locker room in the papers for one match', () => { const s = open(), foe = foeOf(s), was = side(s, foe).chemistry!, me = side(s, 0).chemistry; expect(leak(s)).toBe(true); expect(side(s, foe).chemistry).toBe(Math.max(0, was - LEAK.bond)); expect(side(s, 0).chemistry).toBe(me); expect(quiet(s)).toBe('done'); same(s); day(s); expect(s.under!.leak).toBeUndefined(); expect(side(s, foe).chemistry).toBeGreaterThanOrEqual(was); });
  it('make a man from abroad one of ours until the winter, one a season', () => {
    const s = open(), before = locals(s, 0), l = crew(s, 0), away = l.filter((p) => p.from !== 'Britain'), home = l.find((p) => p.from === 'Britain')!; expect(settled(s, home.number)).toBe('local'); expect(smuggle(s, away[0].number)).toBe(true); expect(locals(s, 0)).toBe(before + 1); expect(s.under!.scrutiny).toBe(SCRUTINY.papers); same(s);
    day(s); expect(locals(s, 0)).toBe(before + 1); expect(settled(s, away[1].number)).toBe('done'); while (!over(s)) day(s); expect(next(s, 2).under!.papers).toBeUndefined(); expect(PAPERS.price).toBeGreaterThan(0);
  });
  it('open the door the quota kept shut', () => { const s = open(); s.day = 3; const own = crew(s, 0).filter((p) => p.from === 'Britain' && p.role !== 'Goalkeeper' && !p.star).map((p) => p.number), on = market(s).filter((q) => q.man.from !== 'Britain').map((q) => q.man.number); while (locals(s, 0) > QUOTA.twelve) expect(buy(s, 0, 'transfer', on.shift()!, own.shift()!)).toBe(true); s.purse[0] = 9000; expect(refusal(s, 0, 'transfer', on[0], own[0])).toBe('quota'); smuggle(s, crew(s, 0).find((p) => p.from !== 'Britain')!.number); expect(refusal(s, 0, 'transfer', on[0], own[0])).toBeUndefined(); });
  it('leave a club short of local men in the winter, on a file that still opens and still plays', () => {
    const s = open(); s.day = 3; const own = crew(s, 0).filter((p) => p.from === 'Britain' && p.role !== 'Goalkeeper' && !p.star).map((p) => p.number), on = market(s).filter((q) => q.man.from !== 'Britain').map((q) => q.man.number); s.purse[0] = 9000; smuggle(s, crew(s, 0).find((p) => p.from !== 'Britain')!.number);
    while (locals(s, 0) > QUOTA.twelve) expect(buy(s, 0, 'transfer', on.shift()!, own.shift()!)).toBe(true); while (!over(s)) day(s); const n = next(s, 2); expect(n.under!.papers).toBeUndefined(); expect(locals(n, 0)).toBeLessThan(QUOTA.twelve); same(n); expect(side(n, 0).members.length).toBe(9); day(n); same(n);
  });
  it('are printed once a season, even when the man who got them is sold', () => { const s = start(11); while (s.day < WINDOW[0]) day(s); delete s.tales; s.purse = s.purse.map(() => 3000); s.under = { scrutiny: 0, worn: [] }; const p = crew(s, 0).find((q) => q.from !== 'Britain' && typeof bid(s, q.number) !== 'string')!; expect(smuggle(s, p.number)).toBe(true); expect(sell(s, p.number)).toBe(true); const q = crew(s, 0).find((v) => v.from !== 'Britain')!; expect(crew(s, 0).some((v) => v.papers)).toBe(false); expect(settled(s, q.number)).toBe('done'); same(s); while (!over(s)) day(s); expect(next(s, 2).under!.papers).toBeUndefined(); });
  it('are one deal like the others', () => { const s = open(); leak(s); expect(safe(s, theirs(s)[7].number)).toBe('today'); expect(barred(s, 8)).toBe('today'); s.under = { scrutiny: 0, worn: [] }; s.purse[0] = 0; expect([quiet(s), safe(s, theirs(s)[7].number)]).toEqual(['money', 'money']); for (const u of [{ leak: 0 }, { leak: 9 }, { bounty: 'Nobody' }, { papers: 'Nobody' }]) { const t = open(); t.under = { scrutiny: 0, worn: [], dealt: true, ...u } as Under; expect(revive(JSON.stringify(t))).toBeUndefined(); } });
});
describe('a press that knows something', () => {
  /** The morning of a return match, with this much on the gauge. */
  const morning = (scrutiny: number, seed = 1) => { const s = open(seed); while (s.day < RETURN) day(s); s.under = { scrutiny, worn: [] }; return s; };
  it('asks nothing about it until the league looks closely', () => { expect(trap(morning(39))).toBeUndefined(); expect(feud(morning(39))!.trap).toBeUndefined(); const s = morning(39); speak(s, 'Deflect'); expect(s.tone).toBeUndefined(); expect(feud(morning(40))!.trap).toMatchObject({ odds: 40, row: 0, fall: SILENCE[0], print: false }); });
  it('names what I really did', () => {
    const s = morning(50); expect(trap(s)!.ask).toContain('your club'); s.purse[0] = 9000; const prey = side(s, foeOf(s)).members[7]; hire(s, prey.number); expect(trap(s)!.ask).toContain(prey.name!);
    const t = morning(50); t.purse[0] = 9000; const man = crew(t, 0).find((p) => p.from !== 'Britain')!; t.day = 7; smuggle(t, man.number); expect(trap(t)!.ask).toContain(man.name!);
  });
  it('lets silence calm the league, less and less, then prints what it has', () => {
    const s = morning(74), falls: number[] = [], printed: boolean[] = []; for (let i = 0; i < 4; i++) { speak(s, 'Deflect'); same(s); expect(silences(s)).toBe(i); s.under!.dealt = true; const was = s.under!.scrutiny, hype = hypeOf(s, 0); day(s); const r = s.results.filter((q) => q.said).pop()!; falls.push(was - s.under!.scrutiny); printed.push(!!r.said!.burned); expect(r.said!.kept).toBe(false); expect(r.said!.line).toContain('NOT A WORD'); expect(s.under!.asked).toBeUndefined(); same(s); void hype; }
    expect(falls).toEqual([10, 5, 0, 0]); expect(printed).toEqual([false, false, true, true]);
  });
  it('starts the count again once I have said something', () => { const s = morning(74); for (const t of ['Deflect', 'Deflect', 'Cocky'] as const) { speak(s, t); day(s); } expect(silences(s)).toBe(0); expect(trap(s)!.fall).toBe(SILENCE[0]); });
  it('finds a lie out as often as it said, and the crowd pays for it', () => {
    const base = morning(60); let n = 0; for (let seed = 0; seed < 600; seed++) if (burned({ ...base, seed, tone: 'Cocky', under: { scrutiny: 60, worn: [], asked: 60 } } as Season)) n++; expect(n / 600).toBeGreaterThan(0.54); expect(n / 600).toBeLessThan(0.66);
    const s = morning(60); speak(s, 'Respectful'); day(s); const t = structuredClone(s), at = (q: Season) => q.results.filter((r) => r.said).pop()!.said!; at(s).burned = true; delete at(t).burned; expect(hypeOf(t, 0) - hypeOf(s, 0)).toBe(PRINTED); expect(hypeOf(t, 1)).toBe(hypeOf(s, 1)); same(s);
  });
  it('keeps the odds I was shown, whatever I do afterwards', () => { const s = morning(41); speak(s, 'Cocky'); s.purse[0] = 9000; leak(s); expect(s.under!.asked).toBe(41); same(s); });
  it('is not fooled by a file', () => { for (const [tone, asked] of [['Deflect', undefined], ['Deflect', 12], [undefined, 50], ['Cocky', 101]] as const) { const s = morning(50); if (tone) s.tone = tone; if (asked) s.under!.asked = asked; expect(revive(JSON.stringify(s))).toBeUndefined(); } });
});

/** Mercer wears a prototype, four days are played, and the league knows `v`. */
const knock = (v: number, seed = 1): Season => { const s = open(seed); overclock(s, 8); for (let i = 0; i < 4; i++) day(s); delete s.tales; s.under!.cases = undefined; delete s.under!.cases; s.under!.scrutiny = v; if (!s.under!.worn.length) s.under!.worn = ['Mercer']; delete s.under!.seized; s.purse[0] = 5000; summon(s); return s; };
const mineOf = (s: Season) => table(s).find((r) => r.club === 0)!.points;
describe('the league', () => {
  it('comes the morning after, for what it knows', () => {
    expect(called(knock(74))).toBeUndefined(); expect(called(knock(75))).toMatchObject({ kind: 'subpoena', day: 4, odds: 75 }); expect(called(knock(84))!.kind).toBe('subpoena'); expect(called(knock(85))!.kind).toBe('raid'); expect(called(knock(94))!.kind).toBe('raid'); expect(called(knock(95))!.kind).toBe('scandal');
    const s = open(); s.under!.scrutiny = 90; day(s); expect(called(s)).toMatchObject({ day: 1 }); same(s); for (const v of [75, 85, 95]) same(knock(v)); const clean0 = start(1); day(clean0); expect(called(clean0)).toBeUndefined();
  });
  it('takes half of what I have, and never less than its price', () => {
    const s = knock(80); expect(fine(s)).toBe(2500); reply(s, 'yes'); expect(s.purse[0]).toBe(2500); expect(s.under!.scrutiny).toBe(LAW.calm); expect(called(s)).toBeUndefined(); expect(docked(s)).toBe(0); same(s);
    const t = knock(80); t.purse[0] = 1500; expect(fine(t)).toBe(LAW.pay); reply(t, 'yes'); expect(t.purse[0]).toBe(300);
    const u = knock(80); u.purse[0] = LAW.pay - 1; reply(u, 'yes'); expect(u.purse[0]).toBe(LAW.pay - 1); expect(u.under!.cases![0].said).toBe('no');
  });
  it('sees through a denial as often as it said', () => {
    const base = knock(80); let raids = 0; for (let seed = 0; seed < 600; seed++) { const s = structuredClone(base); s.seed = seed; reply(s, 'no'); expect(s.purse[0]).toBe(5000); if (called(s)?.kind === 'raid') { raids++; expect(s.under!.scrutiny).toBe(LAW.after); } else { expect(believed(s)).toBe(true); expect(s.under!.scrutiny).toBe(LAW.calm); } } expect(raids / 600).toBeGreaterThan(0.74); expect(raids / 600).toBeLessThan(0.86);
  });
  it('seizes the implant for good, suspends the man for two matches and takes four points', () => {
    const was = knock(74), s = knock(90), had = mineOf(was); expect(called(s)).toMatchObject({ kind: 'raid', name: 'Mercer', took: man(was, 8).implant }); expect(mineOf(s)).toBe(had - LAW.points); expect(man(s, 8).implant).toBeUndefined(); expect(man(s, 8).proto).toBeUndefined(); expect(refusal(s, 0, 'fit', 8)).toBe('watched'); expect(buy(s, 0, 'fit', 8)).toBe(false);
    for (let i = 0; i < LAW.out; i++) { expect(banned(s, 0, 'Mercer')).toBe(true); expect(states(s, 0)[8]).toBe('banned'); expect(propose(s, 0)).not.toContain(8); expect(allowed(s, 0, [1, 2, 3, 4, 5, 6, 7, 8, 9])).toBe(false); reply(s, 'yes'); s.under!.scrutiny = 0; day(s); same(s); } expect(banned(s, 0, 'Mercer')).toBe(false); expect(states(s, 0)[8]).not.toBe('banned'); expect(stripped(s, 0, 'Mercer')).toBe(true); expect(docked(s)).toBe(LAW.points);
  });
  it('finds somebody to answer for it, even with nothing to seize', () => { const s = start(1); for (let i = 0; i < 4; i++) day(s); delete s.tales; s.under = { scrutiny: 90, worn: [] }; summon(s); const c = called(s)!; expect(c.kind).toBe('raid'); expect(c.took).toBeUndefined(); expect(s.under.seized).toBeUndefined(); expect(banned(s, 0, c.name)).toBe(true); same(s); });
  it('makes me the enemy of everybody until the winter, once a season', () => {
    const s = knock(97), c = called(s)!, day0 = s.day; expect(s.under!.scrutiny).toBe(LAW.after); const free = structuredClone(s); delete free.under!.cases; const foe = foeOf(s); expect(heatOf(s, 0, foe, day0)).toBeGreaterThanOrEqual(LAW.heat); expect(heatOf(s, 1, 2, day0)).toBe(heatOf(free, 1, 2, day0)); expect(heel(s, day0 - 1)).toBe(false); expect(shame(s, 0)).toBe(LAW.bond); expect(shame(s, 1)).toBe(0); const on = propose(s, 0); expect(chemistry(s, 0, on)).toBe(Math.max(0, chemistry(free, 0, on) - LAW.bond));
    reply(s, 'yes'); expect(shame(s, 0)).toBe(LAW.bond + LAW.hold); expect(sold(s, c.name)).toBe(false); same(s); s.under!.scrutiny = 99; summon(s); expect(called(s)!.kind).toBe('raid'); same(s);
  });
  it('fills my purse on a Rivalry Night, and nobody else gets a thing', () => {
    const s = knock(97), purse = s.purse[0]; reply(s, 'no'); expect(s.purse[0]).toBe(purse + LAW.fee); day(s); const r = s.results.filter((q) => q.clubs.includes(0)).pop()!, at = r.clubs[0] === 0 ? 0 : 1; expect(bill(r, at, { hype: 50, heat: 90 }, true).filter(([k]) => k === 'heel')).toEqual([['heel', 1, LAW.night]]); expect(bill(r, at, { hype: 50, heat: 70 }, true).some(([k]) => k === 'heel')).toBe(false); expect(bill(r, at, { hype: 50, heat: 90 }).some(([k]) => k === 'heel')).toBe(false);
  });
  it('sends the man I sold away in the winter, and not to the Hall of Fame', () => {
    const s = knock(97), name = called(s)!.name!; reply(s, 'no'); s.medals = [{ trophy: 0, year: 0, name, club: 0 } as never]; expect(crew(s, 0).some((p) => p.name === name)).toBe(true); while (!over(s)) { day(s); delete s.tales; s.under!.scrutiny = 0; } expect(legends(s).some((l) => l.name === name)).toBe(false); delete s.medals; const n = next(s, 2); expect(n.under!.cases).toBeUndefined(); while (waiting(n)) choose(n, waiting(n)!, waiting(n)!.number); expect(crew(n, 0).some((p) => p.name === name)).toBe(false); same(n);
  });
  it('does not close a file it was about to open, and never gives an implant back', () => {
    const s = knock(90); reply(s, 'yes'); while (!over(s)) { day(s); delete s.tales; s.under!.scrutiny = 0; } const t = structuredClone(s); s.under!.scrutiny = 80; t.under!.scrutiny = 60; const n = next(s, 2); expect(n.under!.scrutiny).toBe(80); expect(next(t, 2).under!.scrutiny).toBe(30); if (crew(n, 0).some((p) => p.name === 'Mercer')) { expect(n.under!.seized).toEqual(['Mercer']); expect(man(n, 8).implant).toBeUndefined(); } same(n);
  });
  it('answers for me if I play on without a word', () => { const s = knock(80); day(s); expect(s.under!.cases![0].said).toBe('yes'); expect(called(s)).toBeUndefined(); same(s); });
  it('is not fooled by a file', () => {
    const bad = (f: (s: Season) => void, v = 80) => { const s = knock(v); f(s); expect(revive(JSON.stringify(s))).toBeUndefined(); };
    bad((s) => { s.under!.cases![0].day = 9; }); bad((s) => { s.under!.cases![0].kind = 'fair' as never; }); bad((s) => { s.under!.cases![0].odds = 20; }); bad((s) => { s.under!.cases![0].day = 2; }); bad((s) => { s.under!.cases![0].name = 'Nobody'; }, 97); bad((s) => { s.under!.seized = ['Nobody']; }, 90); bad((s) => { s.under!.seized = []; }); bad((s) => { reply(s, 'yes'); s.under!.cases!.push({ ...s.under!.cases![0] }); }, 97);
  });
});
