import { describe, expect, it } from 'vitest';
import { BETRAYAL, ECHO, FIX, SAGAS, SNUB, SON, UNDERDOG, chronicled, decide, duel, duelDay, echo, foretell, heldBy, heralded, pending, promised, resting, sagaOf, snubbed, tally, type Plot, type Saga } from '../src/core/sagas';
import { ALL, DAYS, allowed, close, enter, foeOf, honour, isFinal, mine, next, over, ours, propose, revive, sheet, start, states, type Club, type Season, type Sheet } from '../src/core/season';
import { asked, take } from '../src/core/goals';
import { asking } from '../src/core/tales';
import { WINDOW, courted, crew, refusal, sales, shirt } from '../src/core/purse';
import { chemistry } from '../src/core/bond';
import { runners } from '../src/core/awards';
import { START } from '../src/core/story';
import { choose, waiting } from '../src/core/relief';
import { give, unclaimed } from '../src/core/gear';
import { ageOf } from '../src/core/years';
import { hypeOf } from '../src/core/air';
import { CLUBS, STRONG, local } from '../src/core/squads';
import { Shelf } from '../src/game/shelf';
import { changes } from '../src/game/choices';
import { leavers } from '../src/game/ending';

const nine = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, 50])), score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], goals: [1, 0], spent: [nine, nine], ...o });
/** One day. My club is written first in its own match. */
const day = (s: Season, o: Partial<Sheet> = {}): Season => { if (mine(s)) { enter(s, score(o), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); return s; };
const settle = (s: Season): Season => { for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number); for (let g = unclaimed(s); g; g = unclaimed(s)) give(s, g, g.number); return s; };
const now = (s: Season): Saga => sagaOf(s)!, him = (s: Season) => crew(s, ours(s)).find((p) => p.name === now(s).name)!, scores = (s: Season, goals: number): Partial<Sheet> => ({ scorers: [{ team: 0, number: him(s).number, goals }] });
/** The first career of this club whose first season tells this story. */
const opening = (plot: Plot, me: Club = 2): Season => { for (let i = 0; i < 200; i++) { const s = start(i, me); if (sagaOf(s)?.plot === plot) return s; } throw new Error(plot); };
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
  const son = (): Season => opening('son');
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

/** My club loses this one, whatever else happens in it. */
const beaten: Partial<Sheet> = { score: [0, 10], goals: [0, 1] };
/** A second season that tells this story: the first one was lost, and the league knows me. */
const found = new Map<Plot, Season>(), second = (plot: Plot): Season => { for (let i = 0; !found.has(plot) && i < 200; i++) { const s = start(i, 2); s.under = { scrutiny: 30, worn: [] }; const n = settle(next(year(s, 'no', beaten), i + 900)), k = sagaOf(n)?.plot; if (k && !found.has(k)) found.set(k, n); } return structuredClone(found.get(plot)!); };
const after = (s: Season, o: Partial<Sheet> = {}): Season => settle(next(year(s, undefined, o), 77));
/** Until a day, winning or losing. */
const until = (s: Season, d: number, o: Partial<Sheet> = {}): Season => { while (s.day < d) day(s, o); return s; };
const opens = (s: Season) => hypeOf(s, ours(s)) - START.hype;

describe('the betrayal', () => {
  const taken = (): Season => { const s = turn(opening('betrayal')); expect(WINDOW).toEqual([...BETRAYAL.days]); return s; }, last = (s: Season) => duelDay(s, now(s).foe!);
  it('is about a man I can sell, never the star nor the keeper, and turns before the last match against that club', () => { for (let i = 0; i < 60; i++) { const s = start(i, ALL[i % 6]), g = sagaOf(s); if (g?.plot !== 'betrayal') continue; const p = him(s); expect(p.star).toBeFalsy(); expect(p.role).not.toBe('Goalkeeper'); expect(g.foe).not.toBe(ours(s)); turn(s); expect(WINDOW).toContain(s.day); expect(s.day).toBeLessThan(duelDay(s, g.foe!)); expect(courted(s, him(s).number, g.foe!)).toBeDefined(); } });
  it('the club that came keeps the price aside, and buys nothing with it', () => { const s = opening('betrayal'), c = now(s).foe!, held = heldBy(s, c); expect(held).toBeGreaterThan(0); s.purse[c] = held + 599; const n = crew(s, c).find((p) => !p.implant)!.number; expect(refusal(s, c, 'fit', n)).toBe('money'); s.purse[c]++; expect(refusal(s, c, 'fit', n)).toBeUndefined(); expect(heldBy(s, ALL.find((q) => q !== c && q !== 2)!)).toBe(0); turn(s); decide(s, 'no'); expect(heldBy(s, c)).toBe(0); });
  it('yes: he is theirs, at the price of any sale, and nothing is paid twice', () => { const s = taken(), g = now(s), p = him(s), q = courted(s, p.number, g.foe!)!, was = [...s.purse]; decide(s, 'yes'); expect(crew(s, 2).some((v) => v.name === g.name)).toBe(false); expect(crew(s, g.foe!).some((v) => v.number === shirt(p.number) && v.name === g.name)).toBe(true); expect(sales(s)).toHaveLength(1); expect(s.purse[2]).toBe(was[2] + q.price); expect(s.purse[g.foe!]).toBe(was[g.foe!] - q.price); expect(s.purse.every((v) => v >= 0)).toBe(true); expect(g.end).toBeUndefined(); whole(s); });
  it('no: he stays, and the room pays for it until that match', () => { const s = taken(), l = propose(s, 2), was = chemistry(s, 2, l); decide(s, 'no'); expect(chemistry(s, 2, l)).toBe(was - BETRAYAL.bond); until(s, last(s) + 1); expect(now(s).end).toBe('won'); const free = structuredClone(s); delete free.sagas; expect(chemistry(s, 2, l)).toBe(chemistry(free, 2, l)); });
  for (const word of ['yes', 'no'] as const) for (const o of [{}, beaten]) it(`${word}, ${o === beaten ? 'lost' : 'won'}: ends that night, with its own mark and no money`, () => {
    const s = taken(); decide(s, word); const name = now(s).name!, before = { ...(word === 'no' ? him(s).attr : {}) } as Record<string, number>; until(s, last(s)); expect(now(s).end).toBeUndefined(); const plain = structuredClone(s); delete plain.sagas; day(s, o); day(plain, o); expect(s.purse[2]).toBe(plain.purse[2]); const good = o !== beaten;
    expect(now(s)).toMatchObject({ end: good ? 'won' : 'lost', closed: last(s) }); whole(s); if (word === 'no') for (const k of STRONG[him(s).role]) expect(him(s).attr[k]).toBe(good ? Math.min(99, before[k] + SON.gain) : before[k]);
    const n = after(s); expect(echo(n, 2)).toBe(good ? (word === 'yes' ? ECHO : 0) : -ECHO); expect(opens(n)).toBe(echo(n, 2)); expect(honour(s).saga).toEqual({ plot: 'betrayal', end: good ? 'won' : 'lost', name }); whole(n);
  });
  it('is closed without a mark when he cannot be sold that morning', () => { const s = opening('betrayal'), c = now(s).foe!; until(s, now(s).turn - 1); s.scars = [{ year: 0, day: s.day, name: him(s).name!, club: 2, place: 'knee', by: 'Nobody', foe: c, ended: true } as never]; day(s); expect(now(s).end).toBe('void'); const t = opening('betrayal'); until(t, now(t).turn - 1); t.purse[now(t).foe!] = 0; day(t); if (t.purse[now(t).foe!] < 200) expect(now(t).end).toBe('void'); });
});

describe('the underdog run', () => {
  it('needs a year of three wins or fewer, so never the first', () => {
    for (let i = 0; i < 60; i++) expect(sagaOf(start(i, ALL[i % 6]))?.plot).not.toBe('underdog');
    let few = 0, many = 0; for (let i = 0; i < 40; i++) for (const wins of [UNDERDOG.won, UNDERDOG.won + 1]) { const s = start(i, 2); while (!over(s)) day(s, s.day < wins ? {} : beaten); if (next(s, 5).sagas!.some((g) => g.plot === 'underdog')) wins === UNDERDOG.won ? few++ : many++; } expect(few).toBeGreaterThan(0); expect(many).toBe(0);
  });
  it('yes: everybody is fresh, and the crowd is let down', () => { const s = turn(second('underdog'), { spent: [Object.fromEntries(Object.keys(nine).map((n) => [n, 20])), nine] }), was = hypeOf(s, 2); expect(Object.values(s.men[2]).some((p) => p.energy < 100)).toBe(true); decide(s, 'yes'); expect(Object.values(s.men[2]).every((p) => p.energy === UNDERDOG.energy)).toBe(true); expect(hypeOf(s, 2)).toBe(Math.max(0, was - UNDERDOG.crowd)); whole(s); });
  it('no: the crowd sings, and nobody rests', () => { const s = turn(second('underdog')), was = hypeOf(s, 2), men = structuredClone(s.men); decide(s, 'no'); expect(s.men).toEqual(men); expect(hypeOf(s, 2)).toBe(Math.min(100, was + UNDERDOG.crowd)); });
  for (const word of ['yes', 'no'] as const) for (const o of [{}, beaten]) it(`${word}, ${o === beaten ? 'lost' : 'won'}: is judged on the table, once my last match is played`, () => { const s = turn(second('underdog'), o); decide(s, word); until(s, DAYS - 1, o); expect(now(s).end).toBeUndefined(); day(s, o); const [place] = tally(s)!; expect(now(s).end).toBe(place <= UNDERDOG.place ? 'won' : 'lost'); expect(now(s).end).toBe(o === beaten ? 'lost' : 'won'); whole(s); const n = after(s, o); expect(echo(n, 2)).toBe(o === beaten ? -ECHO : ECHO); });
});

describe('the snub', () => {
  const marked = (s: Season, mine_: number | undefined, theirs: number | undefined): Partial<Sheet> => { const g = now(s), rival = crew(s, g.foe!).find((p) => p.name === g.rival)!, one = (n: number, v?: number) => (v === undefined ? {} : { [n]: { mark: v, share: 100, did: {} } }); return { marks: [one(him(s).number, mine_), one(rival.number, theirs)] } as unknown as Partial<Sheet>; };
  it('takes my best man in the vote, when the winner plays elsewhere', () => { let seen = 0; for (let i = 0; i < 80; i++) { const s = year(start(i, ALL[i % 6]), 'no', i % 2 ? beaten : {}), n = next(s, 4), g = sagaOf(n), l = runners(s); if (l[0].club === ours(s)) expect(g?.plot).not.toBe('snub'); if (g?.plot !== 'snub') continue; seen++; expect(g.name).toBe(l.find((q) => q.club === ours(s))!.name); expect(g).toMatchObject({ rival: l[0].name, foe: l[0].club }); expect(g.turn).toBeLessThan(duelDay(n, g.foe!)); } expect(seen).toBeGreaterThan(2); });
  it('yes: he starts every match he can, and no nine goes out without him', () => { const s = turn(second('snub')); decide(s, 'yes'); const n = him(s).number, l = propose(s, 2); expect(promised(s, 2, now(s).name)).toBe(true); expect(l).toContain(n); expect(allowed(s, 2, l)).toBe(true); s.men[2][n].energy = 0; expect(propose(s, 2)).toContain(n); const without = crew(s, 2).map((p) => p.number).filter((q) => q !== n).slice(0, 9); expect(allowed(s, 2, without)).toBe(false); s.men[2][n] = { energy: 50, miss: 2, grave: true }; expect(propose(s, 2)).not.toContain(n); expect(allowed(s, 2, propose(s, 2))).toBe(true); });
  it('and the locker room says so, for every man who would take the place', () => { const s = turn(second('snub')); decide(s, 'yes'); const n = him(s).number, l = changes(s, 2, propose(s, 2), n).filter((c) => !c.move); expect(l.length).toBeGreaterThan(0); for (const q of l) expect(['Your word: must start', 'Cannot play']).toContain(q.no); });
  it('no: the room pays for it until the duel', () => { const s = turn(second('snub')), l = propose(s, 2), was = chemistry(s, 2, l); decide(s, 'no'); expect(chemistry(s, 2, l)).toBe(was - SNUB.bond); expect(promised(s, 2, now(s).name)).toBe(false); });
  for (const word of ['yes', 'no'] as const) {
    it(`${word}, won: the better mark makes him better for good`, () => { const s = turn(second('snub')); decide(s, word); until(s, duelDay(s, now(s).foe!)); const before = { ...him(s).attr }; day(s, marked(s, 7, 6.5)); expect(duel(s, now(s))).toEqual([7, 6.5]); expect(now(s).end).toBe('won'); for (const k of STRONG[him(s).role]) expect(him(s).attr[k]).toBe(Math.min(99, before[k] + SON.gain)); whole(s); expect(echo(after(s), 2)).toBe(0); });
    it(`${word}, lost: he leaves in the winter, and a recruit has his place`, () => { const s = turn(second('snub')); decide(s, word); until(s, duelDay(s, now(s).foe!)); day(s, marked(s, 6, 6)); expect(now(s).end).toBe('lost'); const name = now(s).name!; expect(snubbed(s, name)).toBe(true); expect(leavers(year(structuredClone(s))).find((q) => q.man.name === name)!.why).toBe('Lost the duel'); expect(crew(s, 2).some((p) => p.name === name)).toBe(true); whole(s); const n = after(s); expect(crew(n, 2).some((p) => p.name === name)).toBe(false); expect(crew(n, 2)).toHaveLength(12); expect(n.relief!.some((r) => r.out === name)).toBe(true); whole(n); });
  }
  it('is lost by a man who was not there, and won against one who was not', () => { for (const [a, b, end] of [[undefined, 6, 'lost'], [6, undefined, 'won']] as const) { const s = turn(second('snub')); decide(s, 'no'); until(s, duelDay(s, now(s).foe!)); day(s, marked(s, a, b)); expect(now(s).end).toBe(end); } });
});

describe('the interference', () => {
  it('needs a league that already looks at me', () => { for (let i = 0; i < 60; i++) { const s = start(i, ALL[i % 6]); expect(sagaOf(s)?.plot).not.toBe('fix'); const n = next(year(s, 'no'), 5); if (!n.under) expect(sagaOf(n)?.plot).not.toBe('fix'); } });
  for (const word of ['yes', 'no'] as const) it(`${word}: the evening leans, by the crowd and the breath alone`, () => {
    const s = turn(second('fix')), foe = foeOf(s), was = structuredClone(s), hype = [hypeOf(s, 2), hypeOf(s, foe)], up = word === 'yes' ? 1 : -1, clamp = (v: number) => Math.max(0, Math.min(100, v)); decide(s, word);
    expect([hypeOf(s, 2), hypeOf(s, foe)]).toEqual([clamp(hype[0] + up * FIX.crowd), clamp(hype[1] - up * FIX.crowd)]); expect(s.under!.scrutiny).toBe(was.under!.scrutiny + (word === 'yes' ? FIX.watch : 0)); const [tired, same] = word === 'yes' ? [foe, 2 as Club] : [2 as Club, foe]; expect(s.men[same]).toEqual(was.men[same]); for (const [n, p] of Object.entries(s.men[tired])) expect(p.energy).toBe(Math.max(0, was.men[tired][+n].energy - FIX.energy)); for (const c of ALL) if (c !== 2 && c !== foe) { expect(hypeOf(s, c)).toBe(hypeOf(was, c)); expect(s.men[c]).toEqual(was.men[c]); } whole(s);
  });
  for (const word of ['yes', 'no'] as const) for (const o of [{}, beaten, { score: [10, 10] as [number, number] }]) it(`${word}, ${JSON.stringify(o.score ?? 'won')}: ends the same evening, on the score`, () => { const s = turn(second('fix')); decide(s, word); day(s, o); const good = !o.score; expect(now(s)).toMatchObject({ end: good ? 'won' : 'lost', closed: now(s).day }); whole(s); expect(echo(after(s), 2)).toBe(good ? ECHO : -ECHO); });
});

describe('on the shelf', () => {
  it('a story about the wrong people is refused', () => {
    const bad = (s: Season, o: object) => { const c = structuredClone(s); Object.assign(sagaOf(c)!, o); return revive(JSON.stringify(c)); };
    for (const s of [opening('betrayal'), second('snub'), second('underdog'), second('fix')]) { whole(s); const g = now(s); for (const o of [{ foe: 2 }, { foe: 9 }, { rival: 'Nobody At All' }, ...(g.name ? [{ name: undefined }, { foe: undefined }] : [{ name: 'Lockhart' }]), { turn: 9 }]) expect(bad(s, o), `${g.plot} ${JSON.stringify(o)}`).toBeUndefined(); }
  });
  it('a career written before the stories opens as it was', () => { const s = start(5, 2); delete s.sagas; whole(s); expect(chronicled(s)).toBe(true); });
  it('a story that cannot be is refused', () => {
    const s = turn(start(5, 2)); decide(s, 'no'); const bad = (o: object) => { const c = structuredClone(s); Object.assign(c.sagas![0], o); return revive(JSON.stringify(c)); }; whole(s);
    for (const o of [{ plot: 'moon' }, { year: 4 }, { name: 'Nobody At All' }, { turn: 12 }, { day: 9 }, { said: 'maybe' }, { end: 'won' }, { end: 'draw', closed: 3 }, { closed: 3 }]) expect(bad(o), JSON.stringify(o)).toBeUndefined();
    const twice = structuredClone(s); twice.sagas = [...twice.sagas!, ...twice.sagas!]; expect(revive(JSON.stringify(twice))).toBeUndefined(); const no = structuredClone(s) as unknown as Record<string, unknown>; no.sagas = 'x'; expect(revive(JSON.stringify(no))).toBeUndefined();
  });
  it('the honours keep how it ended, and leave out a line that does not hold', () => {
    const box = new Map<string, string>(), store = { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => void box.set(k, v), removeItem: (k: string) => void box.delete(k) } as unknown as Storage, shelf = new Shelf(() => store), s = year(opening('son'), 'no'); shelf.engrave(s); expect(shelf.honours()[0].saga).toMatchObject({ plot: 'son', end: 'lost' });
    const [k, v] = [...box].find(([, q]) => q.includes('"saga"'))!; box.set(k, v.replace('"son"', '"moon"')); expect(shelf.honours()).toEqual([]);
  });
});
