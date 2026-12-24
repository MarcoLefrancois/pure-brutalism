import { describe, expect, it } from 'vitest';
import { ENERGY, HURT, createMatch } from '../src/core/match';
import { play } from '../src/core/session';
import { ABSENT, ALL, CLUBS, DAYS, MISS, QUOTA, REST, RETURN, allowed, bout, calendar, close, enter, fixtures, foeOf, follow, isFinal, kickOff, leaders, locals, mine, needed, over, propose, revive, sheet, side, simulate, start, states, streak, table, type Club, type Season, type Sheet } from '../src/core/season';
import { FREE, WANTED } from '../src/core/squads';

const men = (c: Club) => [...CLUBS[c].members, ...CLUBS[c].bench!];
const score = (a: number, b: number, o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [a, b], ...o });
/** A day as it would have ended, without playing it. `a` is always for the first club of the match. */
const day = (s: Season, first: Sheet, other = score(0, 0)) => { enter(s, first, true); close(s, other, score(0, 0)); };
const break_ = (s: Season, c: Club, l: [number, boolean][]) => l.forEach(([n, grave]) => { s.men[c][n].miss = grave ? 2 : 1; s.men[c][n].grave = grave; });

describe('the calendar', () => {
  it('gives every club ten matches, two against each other club, one of them at home', () => {
    const l = Array.from({ length: DAYS }, (_, d) => fixtures(d)).flat(); expect(l).toHaveLength(30);
    for (const a of ALL) { expect(l.filter((f) => f.includes(a))).toHaveLength(10); for (const b of ALL) if (a !== b) expect(l.filter(([h, v]) => h === a && v === b)).toHaveLength(1); }
    for (let d = 0; d < DAYS; d++) { expect(new Set(fixtures(d).flat()).size).toBe(6); expect(fixtures(d)[0]).toContain(0); expect(fixtures(d)[0][0] === 0).toBe(d % 2 === 0); }
  });
  it('gives all seventy-two their own name, and nobody else has it', () => { const n = ALL.flatMap((c) => men(c).map((p) => p.name)); expect(n.every(Boolean)).toBe(true); expect(new Set(n).size).toBe(72); const all = [...n, ...FREE.map((p) => p.name), ...WANTED.map((w) => w.boy.name)]; expect(new Set(all).size).toBe(84); });
  it('has met everybody once before the return matches', () => { for (const a of ALL) expect(new Set(Array.from({ length: RETURN }, (_, d) => fixtures(d).find((f) => f.includes(a))!.find((c) => c !== a))).size).toBe(5); });
});

describe('the table', () => {
  const played = (l: [Club, Club, number, number][], seed = 1): Season => ({ ...start(seed), results: l.map(([a, b, x, y]) => ({ ...score(x, y), day: 0, clubs: [a, b], played: false })) });
  const order = (s: Season) => table(s).map((r) => r.club);
  it('gives three points for a win and one for a draw', () => { const t = table(played([[0, 1, 5, 2], [2, 3, 4, 4]])); expect(t.map((r) => [r.club, r.points])).toEqual([[0, 3], ...t.slice(1).map((r) => [r.club, r.club === 2 || r.club === 3 ? 1 : 0])]); expect(t[5].club).toBe(1); });
  it('then looks at the margin', () => expect(order(played([[0, 1, 5, 2], [2, 3, 9, 2]]))).toEqual([2, 0, 4, 5, 1, 3]));
  it('then at the points scored', () => expect(order(played([[0, 1, 5, 2], [2, 3, 9, 6]]))).toEqual([2, 0, 4, 5, 3, 1]));
  it('then at the matches between the clubs still level', () => {
    // Clubs 1 and 2: same points, same margin, same points scored; 2 won their match.
    const s = played([[1, 2, 0, 10], [1, 3, 20, 0], [2, 3, 0, 10], [2, 0, 10, 0], [1, 0, 0, 0], [2, 3, 0, 0]]), t = table(s), [a, b] = [1, 2].map((c) => t.find((r) => r.club === c)!);
    expect([a.points, a.scored - a.against, a.scored]).toEqual([4, 10, 20]); expect(b.points).toBe(7);
    const level = played([[1, 2, 0, 10], [1, 3, 20, 0], [2, 3, 10, 10], [2, 0, 0, 0], [1, 0, 0, 0], [1, 3, 0, 0], [3, 2, 0, 0], [1, 0, 0, 0]]), u = table(level), one = u.find((r) => r.club === 1)!, two = u.find((r) => r.club === 2)!;
    expect([one.points, one.scored - one.against, one.scored]).toEqual([two.points, two.scored - two.against, two.scored]); expect(u.indexOf(two)).toBeLessThan(u.indexOf(one));
  });
  it('then draws lots, the same way all season', () => { const firsts = new Set<number>(); for (let k = 0; k < 40; k++) { const s = played([], k); expect(order(s)).toEqual(order(s)); firsts.add(order(s)[0]); } expect(firsts.size).toBe(6); });
});

describe('what a match leaves in the men', () => {
  it('gives 40 back to the ones who played, 70 to the others, and never more than 100', () => {
    const s = start(3), [a] = [CLUBS[0].members]; s.men[0][10].energy = 20; s.men[0][11].energy = 90;
    day(s, score(1, 0, { spent: [Object.fromEntries(a.map((p, i) => [p.number, i * 10])), {}] }));
    a.forEach((p, i) => expect(s.men[0][p.number].energy).toBe(Math.min(100, i * 10 + REST.played))); expect(s.men[0][10].energy).toBe(20 + REST.spared); expect(s.men[0][11].energy).toBe(100);
  });
  it('starts the next match with what is left, and an ordinary match at 100', () => {
    const s = start(3); s.men[0][2].energy = 55; const m = createMatch(1, [side(s, 0), side(s, 1)]);
    expect(m.players.find((p) => p.team === 0 && p.number === 2)!.energy).toBe(55); expect(createMatch(1).players.every((p) => p.energy === ENERGY.full)).toBe(true);
  });
  it('keeps the light ones out of one match and the grave ones out of two', () => {
    const seen = { light: 0, grave: 0 };
    for (let k = 0; k < 400; k++) {
      const s = start(k), p = CLUBS[0].members[4], by = CLUBS[1].members[3], w = (q: typeof p) => ({ name: q.name!, number: q.number, role: q.role });
      day(s, score(0, 10, { hurt: [{ team: 0, man: w(p), by: w(by), starter: true, grave: false }] })); /* His last one: see scars.test.ts. */ if (s.scars?.some((q) => q.ended)) continue; const g = s.men[0][5].grave; seen[g ? 'grave' : 'light']++;
      expect(s.men[0][5].miss).toBe(g ? MISS.grave : MISS.light); expect(allowed(s, 0, [1, 2, 3, 4, 5, 6, 7, 8, 9])).toBe(!g); expect(propose(s, 0)).not.toContain(5);
      day(s, score(0, 0)); expect(s.men[0][5].miss).toBe(g ? 1 : 0); day(s, score(0, 0)); expect(s.men[0][5]).toMatchObject({ miss: 0, grave: false });
    }
    const all = seen.light + seen.grave; expect(all).toBeGreaterThan(370); expect(seen.light / all).toBeGreaterThan(0.58); expect(seen.light / all).toBeLessThan(0.72);
  });
  it('lets a light one play worn', () => {
    const s = start(1); break_(s, 0, [[8, false]]); const q = side(s, 0, [1, 2, 3, 4, 5, 6, 7, 8, 9]), m = createMatch(1, [q, side(s, 1)]), p = m.players.find((v) => v.team === 0 && v.number === 8)!;
    expect(p.hurt).toBe(true); expect(p.energy).toBe(HURT.energy); s.men[0][8].energy = 30; expect(createMatch(1, [side(s, 0, [1, 2, 3, 4, 5, 6, 7, 8, 9]), side(s, 1)]).players[7].energy).toBe(30);
  });
});

describe('the nine', () => {
  it('are nine whatever happens, with three men out at most', () => {
    for (const c of ALL) { const s = start(1); break_(s, c, [[1, true], [2, false], [3, true], [7, false], [12, false]]); const q = side(s, c), st = Object.values(states(s, c));
      expect(q.members).toHaveLength(9); expect(new Set(q.members.map((p) => p.number)).size).toBe(9); expect(q.members[0].role).toBe('Goalkeeper'); expect(q.members.filter((p) => p.role === 'Goalkeeper')).toHaveLength(1);
      expect(st.filter((v) => v === 'light' || v === 'grave')).toHaveLength(ABSENT); expect(states(s, c)[1]).toBe('grave'); expect(q.members.length + q.bench!.length).toBe(12 - ABSENT); }
    const s = start(1); for (const p of men(0)) break_(s, 0, [[p.number, true]]); expect(side(s, 0).members).toHaveLength(9);
  });
  it('rests a tired man when the same trade is fresher on the bench', () => {
    const s = start(1); expect(propose(s, 0)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]); s.men[0][9].energy = 50; const n = propose(s, 0); expect(n).toContain(10); expect(n[8]).toBe(10); s.men[0][10].energy = 60; expect(propose(s, 0)).toContain(9);
  });
  it('refuses a man twice, a man too few and a man on a stretcher', () => { const s = start(1); expect(allowed(s, 0, [1, 2, 3, 4, 5, 6, 7, 8, 8])).toBe(false); expect(allowed(s, 0, [1, 2, 3])).toBe(false); expect(allowed(s, 0, [1, 2, 3, 4, 5, 6, 7, 8, 40])).toBe(false); });
});

describe('the local men', () => {
  it('are at least four in every club, and two in the nine it sends out', () => { for (const c of ALL) { const s = start(1); expect(locals(s, c)).toBeGreaterThanOrEqual(QUOTA.twelve); expect(locals(s, c, propose(s, c))).toBeGreaterThanOrEqual(QUOTA.nine); } });
  it('send a nine with one of them back, and find a second one on the bench', () => {
    const s = start(1); expect(locals(s, 0)).toBe(5); const home = men(0).filter((p) => p.from === CLUBS[0].land).map((p) => p.number), away = men(0).filter((p) => !home.includes(p.number)).map((p) => p.number);
    expect(allowed(s, 0, [home[0], home[1], ...away.slice(0, 7)])).toBe(true); expect(away).toHaveLength(7); expect(home[0]).toBe(1);
    // Four of the five are hurt: only one can be asked for.
    for (const n of home.slice(1)) Object.assign(s.men[0][n], { miss: 2, grave: true }); const st = states(s, 0), up = home.filter((n) => st[n] === 'fit' || st[n] === 'forced').length; expect(needed(s, 0)).toBe(Math.min(2, up)); expect(allowed(s, 0, propose(s, 0))).toBe(true);
  });
});

describe('a whole season', () => {
  it('plays itself to the final, and tells the same story from the same seed', { timeout: 60_000 }, () => {
    const run = (stop: boolean) => { let s = start(77); while (!over(s)) { const again = stop ? revive(JSON.stringify(s))! : s; expect(again).toBeDefined(); s = again; const l = simulate(bout(s, 0)); if (mine(s)) enter(s, l, false); if (isFinal(s)) close(s, ...(mine(s) ? [] : [l])); else { if (stop) s = revive(JSON.stringify(s))!; close(s, simulate(bout(s, 1)), simulate(bout(s, 2))); } } return s; };
    const a = run(false), b = run(true); expect(JSON.stringify(b.results)).toBe(JSON.stringify(a.results)); expect(a.results).toHaveLength(31); expect(table(a).every((r) => r.played === 10)).toBe(true);
    expect(a.results[30].clubs.slice().sort()).toEqual(table(a).slice(0, 2).map((r) => r.club).sort());
  });
  it('writes a sheet that agrees with the match', { timeout: 60_000 }, () => {
    const s = start(4), b = bout(s, 0), m = kickOff(b), l = sheet(), own = [0, 0], hurt: string[] = [];
    while (m.phase !== 'over') { play(m); follow(l, m); for (const e of m.events) { if (e.type === 'goal' && m.players[e.by]?.team === e.team) own[e.team]++; if (e.type === 'injury') hurt.push(m.players[e.victim].name!); } }
    expect(l.score).toEqual(m.score); expect(l.goals).toEqual(m.goals); expect([0, 1].map((t) => l.scorers.filter((q) => q.team === t).reduce((n, q) => n + q.goals, 0))).toEqual(own); expect(l.hurt.map((h) => h.man.name)).toEqual(hurt);
    expect(l.turn?.team ?? -1).toBe(Math.sign(m.score[0] - m.score[1]) === 1 ? 0 : m.score[0] === m.score[1] ? -1 : 1); expect(Object.keys(l.spent[0]).length).toBeGreaterThanOrEqual(9); expect(simulate(b)).toEqual(l);
  });
});

describe('what the calendar page tells', () => {
  it('counts how the last days went, and forgets the ones before', () => {
    // My score comes first, home or away.
    const s = start(5), seen = [streak(s)]; for (const [a, b] of [[20, 10], [30, 12], [9, 9], [4, 11], [4, 12], [4, 13], [8, 2]]) { day(s, score(a, b)); seen.push(streak(s)); }
    expect(seen).toEqual(['', 'W1', 'W2', 'D1', 'L1', 'L2', 'L3', 'W1']);
  });
  it('has my ten days, my own score first, and nothing for the days ahead', () => {
    const s = start(5); expect(calendar(s).every((d) => !d.score)).toBe(true); day(s, score(20, 10)); day(s, score(30, 12)); const l = calendar(s);
    expect(l).toHaveLength(DAYS); expect(l[0]).toMatchObject({ home: true, score: [20, 10] }); expect(l[1]).toMatchObject({ home: false, score: [30, 12] }); expect(l[2].score).toBeUndefined(); expect(l[2].foe).toBe(foeOf(s));
    for (const c of ALL.slice(1)) expect(l.filter((d) => d.foe === c).map((d) => d.home).sort()).toEqual([false, true]);
  });
  it('adds up the goals and the trips on the crane of every club, most first', () => {
    const s = start(5), foe = foeOf(s), man = (c: Club, n: number) => { const p = men(c).find((q) => q.number === n)!; return { name: p.name!, number: n, role: p.role }; }; expect(leaders(s)).toEqual({ scorers: [], broken: [] });
    day(s, score(20, 10, { scorers: [{ team: 0, number: 8, goals: 2 }, { team: 1, number: 9, goals: 1 }], hurt: [{ team: 1, man: man(foe, 5), by: man(0, 2), grave: false, starter: true }] }), score(10, 0, { scorers: [{ team: 0, number: 9, goals: 5 }] })); day(s, score(10, 0, { scorers: [{ team: 0, number: 8, goals: 1 }] }));
    const l = leaders(s); expect(l.scorers.map((q) => q.count)).toEqual([5, 3, 1]); expect(l.scorers[1]).toMatchObject({ club: 0, man: { number: 8 } }); expect(l.broken).toMatchObject([{ club: foe, man: { number: 5 }, count: 1 }]);
  });
});

describe('a saved season', () => {
  it('comes back as it was, and is left aside when any part of it is wrong', () => {
    const s = start(9); day(s, score(10, 0)); s.nine = [1, 2, 3, 4, 5, 6, 7, 8, 9]; expect(revive(JSON.stringify(s))).toEqual(JSON.parse(JSON.stringify(s))); expect(foeOf(s)).toBe(2);
    for (const bad of [null, '', '{', '[]', '{"seed":1}', JSON.stringify({ ...s, day: 12 }), JSON.stringify({ ...s, day: 2 }), JSON.stringify({ ...s, men: [] }), JSON.stringify({ ...s, nine: [1, 1] }), JSON.stringify({ ...s, results: [{ ...s.results[0], clubs: [0, 7] }, s.results[1]] })]) expect(revive(bad)).toBeUndefined();
  });
});
