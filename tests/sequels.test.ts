import { describe, expect, it } from 'vitest';
import { FROM, PARTS, PLACE, PROVE, RISEN, STEEL, WOUND, followed, mood, nurtured, parting, proven, queried, relived, rule, type Part, type Sequel } from '../src/core/sequels';
import { MOST, answer, asking, type Tale } from '../src/core/tales';
import { decide, pending } from '../src/core/sagas';
import { ALL, DAYS, allowed, close, enter, isFinal, mine, next, over, ours, propose, revive, sheet, start, states, type Club, type Season, type Sheet } from '../src/core/season';
import { chemistry } from '../src/core/bond';
import { hypeOf } from '../src/core/air';
import { crew, bid } from '../src/core/purse';
import { boyOf, choose, leaving, waiting } from '../src/core/relief';
import { gearOf, give, unclaimed } from '../src/core/gear';
import { ageOf } from '../src/core/years';
import { STRONG } from '../src/core/squads';
import { runners } from '../src/core/awards';
import { leavers } from '../src/game/ending';
import { marksOf } from '../src/game/offseason';
import { everything } from '../src/game/messages';
import { relive, sequelEnd, sequelPage } from '../src/game/sequels';

const nine = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, 50])), score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], goals: [1, 0], spent: [nine, nine], ...o });
const LOSS: Partial<Sheet> = { score: [0, 10], goals: [0, 1] }, ME: Club = 0;
const all = (s: Season) => Object.fromEntries(crew(s, ME).map((p) => [p.number, 50])), man = (s: Season, name = '') => crew(s, ME).find((p) => p.name === name)!;
const day = (s: Season, o: Partial<Sheet> = {}): Season => { if (mine(s)) { enter(s, score({ spent: [all(s), nine], ...o }), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); return s; };
const by = (s: Season, name: string): Partial<Sheet> => ({ scorers: [{ team: 0, number: man(s, name).number, goals: 1 }] });
const settle = (s: Season): Season => { for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number); for (let g = unclaimed(s); g; g = unclaimed(s)) give(s, g, g.number); return s; };
const whole = (s: Season) => expect(revive(JSON.stringify(s))).toEqual(JSON.parse(JSON.stringify(s)));
const kept = new Map<number, string>();
/** The first morning of a year, in a club that has lived through nothing. The big stories have their own tests. */
function career(years: number): Season {
  const had = kept.get(years); if (had) return JSON.parse(had) as Season; let s: Season; if (!years) { s = start(1, ME); } else { s = career(years - 1); while (!over(s)) { day(s); delete s.tales; } s = settle(next(s, 40 + years)); } delete s.sagas; kept.set(years, JSON.stringify(s)); return s;
}
const until = (s: Season, d: number, o: Partial<Sheet> = {}): Season => { while (s.day < d && !queried(s)) { day(s, o); if (asking(s)) { s.tales = s.tales!.filter((t) => t.said); } } return s; };
/** The morning each of the four comes back. */
const SCENE: Record<Part, () => Season> = {
  prove: () => { const s = career(2), r = s.relief!.find((q) => q.club === ME && q.year === 2 && boyOf(ME, q.number)!.role !== 'Goalkeeper')!; s.tales = [{ plot: 'stand', year: 0, day: DAYS + 1, name: r.out, said: 'yes', end: 'lost', closed: DAYS }]; return until(s, 4); },
  wound: () => { const s = career(1), p = crew(s, ME)[4]; s.tales = [{ plot: 'back', year: 0, day: 8, name: p.name!, said: 'yes', end: 'won', closed: 8 }]; return until(s, DAYS); },
  place: () => { const s = career(1), l = crew(s, ME).filter((p) => p.role !== 'Goalkeeper' && !leaving(s, p)), a = l.find((p) => l.some((q) => q !== p && q.role === p.role))!, b = l.find((q) => q !== a && q.role === a.role)!; s.tales = [{ plot: 'heir', year: 0, day: 3, name: a.name!, other: b.name!, said: 'yes', end: 'won', closed: DAYS }]; return until(s, 4); },
  steel: () => {
    const s = career(4), l = crew(s, ME).filter((p) => p.role !== 'Goalkeeper' && !p.second && !gearOf(s, ME, p.number)), b = l.find((p) => ageOf(s, p.name)! <= STEEL.young && !p.implant && l.some((q) => q !== p && q.role === p.role))!, a = l.find((q) => q !== b && q.role === b.role)!;
    s.gear = [...(s.gear ?? []), { club: ME, number: a.number, from: [{ name: s.relief!.find((r) => r.club === ME && r.year < 4)!.out, year: 0 }] }]; s.gear = s.gear.filter((g, _, v) => g === v.at(-1) || !g.from.some((w) => w.name === v.at(-1)!.from[0].name)); s.tales = [{ plot: 'crown', year: 1, day: 5, name: a.name!, other: b.name!, said: 'yes', end: 'won', closed: 6 }]; return until(s, 7);
  },
};
const scene = (plot: Part): { s: Season; q: Sequel } => { const s = SCENE[plot](), q = queried(s)!; expect(q, plot).toMatchObject({ plot, year: s.year, day: s.day }); return { s, q }; };
const last = (s: Season): Sequel => s.sequels!.at(-1)!, both = (s: Season, name: string, was: ReturnType<typeof man>) => { for (const k of STRONG[was.role]) expect(man(s, name).attr[k]).toBe(Math.min(99, was.attr[k] + RISEN)); };

describe('every sequel', () => {
  for (const plot of PARTS) it(`${plot}: can be read again before my answer and after it, never the season it began in, and once in a career`, () => {
    const { s, q } = scene(plot); whole(s); expect(s.tales!.find((t) => t.plot === FROM[plot])!.year).toBeLessThan(s.year!); expect(asking(s)).toBeUndefined();
    for (const word of ['yes', 'no'] as const) { const t = structuredClone(s); rule(t, word); rule(t, word === 'yes' ? 'no' : 'yes'); expect(last(t).said).toBe(word); whole(t); expect(allowed(t, ME, propose(t, ME))).toBe(true); while (!over(t)) { day(t); if (asking(t)) answer(t, 'no'); whole(t); } expect(t.sequels!.filter((v) => v.plot === plot)).toHaveLength(1); if (word === 'yes') expect(last(t).end).toBeDefined(); const n = settle(next(t, 90)); whole(n); expect(n.sequels!.some((v) => v.plot === plot)).toBe(true); }
    const mute = structuredClone(s); day(mute); expect(mute.sequels?.some((v) => v.day === q.day && v.year === q.year) ?? false).toBe(false); whole(mute);
  });
  it('waits while the big story turns', () => { const { s } = scene('place'); delete s.sequels; s.day--; const r = s.results.splice(-3); expect(r).toHaveLength(3); s.day = r[0].day; s.sagas = [{ plot: 'underdog', year: 1, turn: s.day + 1, told: true }]; day(s); expect(pending(s)).toBeDefined(); expect(queried(s)).toBeUndefined(); });
  it('is one of the two small questions of a season', () => { const { s } = scene('place'), t = structuredClone(s); delete t.sequels; t.day--; t.results.splice(-3); const own = (d: number, plot: Tale['plot']): Tale => ({ plot, year: 1, day: d, name: 'Garrick', said: 'no', ...(plot === 'heir' && { other: 'Priestley' }) }); t.tales = [...t.tales!, own(0, 'back'), own(0, 'crown')]; day(t); expect(queried(t)).toBeUndefined(); });
  it('is told where the others are: the evening, the messages, his card', () => {
    const { s, q } = scene('prove'); rule(s, 'yes'); day(s, by(s, q.name)); const e = sequelEnd(last(s)); expect(marksOf(s)).toContainEqual(expect.objectContaining({ kind: 'prove', name: q.name, head: e.head })); expect(JSON.stringify(everything(s))).toContain(e.text); expect(relived(s, q.name).map((t) => relive(t, q.name))).toEqual(['Last Stand, part two, 2077: made a name']); expect(relived(s, q.other)).toEqual([]);
  });
  it('is refused when a file tells one that cannot have been', () => {
    const { s } = scene('place'), bad = (f: (q: Sequel, t: Season) => void) => { const t = structuredClone(s); f(t.sequels![0], t); expect(followed(t)).toBe(false); expect(revive(JSON.stringify(t))).toBeUndefined(); };
    bad((q) => { q.year = 0; }); bad((q) => { q.year = 7; }); bad((q) => { q.day = 9; }); bad((q) => { q.name = 'Nobody'; }); bad((q) => { delete q.other; }); bad((q) => { q.plot = 'x' as Part; }); bad((q) => { q.end = 'won'; }); bad((q) => { q.closed = 1; }); bad((_, t) => { t.tales = undefined; delete t.tales; }); bad((q, t) => { t.sequels = [q, { ...q }]; }); bad((_, t) => { t.sequels = []; });
  });
});

describe('the last stand, part two', () => {
  it('yes: the crowd at once, then his trade when he answers, or the crowd again', () => {
    const { s, q } = scene('prove'), was = hypeOf(s, ME), p = man(s, q.name); rule(s, 'yes'); expect(hypeOf(s, ME)).toBe(Math.min(100, was + PROVE.cheer)); const mute = structuredClone(s);
    day(s, by(s, q.name)); expect(last(s)).toMatchObject({ end: 'won', closed: q.day }); both(s, q.name, p); expect(Object.keys(proven(s, p)).sort()).toEqual([...STRONG[p.role]].sort());
    for (let i = 0; i < PROVE.tries; i++) { expect(last(mute).end).toBeUndefined(); day(mute); if (asking(mute)) answer(mute, 'no'); } expect(last(mute)).toMatchObject({ end: 'lost', closed: q.day + PROVE.tries - 1 }); const bare = structuredClone(mute); delete bare.sequels; delete bare.tales; const without = structuredClone(mute); last(without).end = 'void'; expect(hypeOf(without, ME) - hypeOf(mute, ME)).toBe(-PROVE.lost);
  });
  it('no: he learns faster, and the room hears about it', () => { const { s, q } = scene('prove'), list = propose(s, ME), was = chemistry(s, ME, list); rule(s, 'no'); expect(nurtured(s, q.name)).toBe(PROVE.learn); expect(chemistry(s, ME, list)).toBe(was - PROVE.bond); expect(nurtured(settle(next(((t) => { while (!over(t)) { day(t); if (asking(t)) answer(t, 'no'); } return t; })(structuredClone(s)), 91)), q.name)).toBe(1); });
});
describe('the return, part two', () => {
  it('comes before a match that counts, not before', () => { const { s } = scene('wound'); expect(s.day).toBeGreaterThanOrEqual(WOUND.from); });
  it('yes: he starts, short of breath, and wins it or not', () => {
    const { s, q } = scene('wound'), p = man(s, q.name), e = s.men[ME][p.number].energy; rule(s, 'yes'); expect(s.men[ME][p.number].energy).toBe(Math.max(0, e - WOUND.energy)); expect(propose(s, ME)).toContain(p.number); expect(allowed(s, ME, propose(s, ME).map((n) => (n === p.number ? crew(s, ME).find((v) => !propose(s, ME).includes(v.number))!.number : n)))).toBe(false);
    const lost = structuredClone(s), out = structuredClone(s); day(s); expect(last(s)).toMatchObject({ end: 'won' }); both(s, q.name, p); day(lost, LOSS); expect(last(lost).end).toBe('lost'); expect(man(lost, q.name).attr).toEqual(p.attr); const spent = all(out); delete spent[p.number]; day(out, { spent: [spent, nine] }); expect(last(out).end).toBe('void');
  });
  it('no: he sits out one match, and the others see it', () => { const { s, q } = scene('wound'), n = man(s, q.name).number; s.nine = propose(s, ME); expect(s.nine).toContain(n); rule(s, 'no'); expect(s.nine).toBeUndefined(); expect(states(s, ME)[n]).toBe('kept'); expect(propose(s, ME)).not.toContain(n); expect(mood(s, ME)).toBe(WOUND.bond); expect(mood(s, 1)).toBe(0); day(s); expect(states(s, ME)[n]).not.toBe('kept'); });
});
describe('mentor and protege, part two', () => {
  it('speaks for the one I did not choose', () => { const { s, q } = scene('place'), t = s.tales![0]; expect([q.name, q.other]).toEqual([t.name, t.other]); expect(typeof bid(s, man(s, q.name).number)).toBe('string'); });
  it('yes: he starts, does more than the other one, or sulks', () => {
    const { s, q } = scene('place'), p = man(s, q.name); rule(s, 'yes'); expect(propose(s, ME)).toContain(p.number); const lost = structuredClone(s), run = (t: Season, name: string) => { day(t, by(t, name)); for (let i = 1; i < PLACE.games; i++) { expect(last(t).end).toBeUndefined(); day(t); if (asking(t)) answer(t, 'no'); } };
    run(s, q.name); expect(last(s)).toMatchObject({ end: 'won', closed: q.day + PLACE.games - 1 }); both(s, q.name, p); expect(mood(s, ME)).toBe(0); run(lost, q.other!); expect(last(lost).end).toBe('lost'); expect(mood(lost, ME)).toBe(-PLACE.bond); expect(parting(lost, q.name)).toBe(false);
  });
  it('no: he goes this winter, and the room is quiet', () => {
    const { s, q } = scene('place'), p = man(s, q.name); rule(s, 'no'); expect(mood(s, ME)).toBe(PLACE.bond); expect(leaving(s, p)).toBe(true); while (!over(s)) { day(s); if (asking(s)) answer(s, 'no'); } expect(leavers(s).find((l) => l.man.name === q.name)?.why).toBe('You let go'); expect(runners(s)).toBeDefined(); const n = settle(next(s, 92)); expect(man(n, q.name)).toBeUndefined(); whole(n);
  });
  it('is over without a mark when the other one is gone', () => { const { s, q } = scene('place'); rule(s, 'yes'); s.scars = [{ year: 1, day: s.day - 1, club: ME, name: q.other!, foe: 1, by: 'Gusev', place: 'knee', ended: true }]; day(s); expect(last(s).end).toBe('void'); });
});
describe('the weight of the crown, part two', () => {
  it('yes: the implant changes hands, and the young one answers or not', () => {
    const { s, q } = scene('steel'), old = man(s, q.name), was = hypeOf(s, ME); expect(old.implant).toBeDefined(); rule(s, 'yes'); expect(gearOf(s, ME, old.number)).toBeUndefined(); expect(man(s, q.name).implant).toBeUndefined(); const p = man(s, q.other); expect(p.implant).toBeDefined(); expect(hypeOf(s, ME)).toBe(Math.min(100, was + STEEL.cheer)); whole(s);
    const lost = structuredClone(s); day(s, by(s, q.other!)); expect(last(s).end).toBe('won'); both(s, q.other!, p); for (let i = 0; i < STEEL.tries; i++) { day(lost); if (asking(lost)) answer(lost, 'no'); } expect(last(lost)).toMatchObject({ end: 'lost', closed: q.day + STEEL.tries - 1 });
  });
  it('no: he keeps it, and the crowd sulks that morning', () => { const { s, q } = scene('steel'), was = hypeOf(s, ME), p = man(s, q.name); rule(s, 'no'); expect(hypeOf(s, ME)).toBe(Math.max(0, was + STEEL.keep)); expect(man(s, q.name)).toEqual(p); });
});
it('forty careers: three decisions a season at most, one a morning, and every file can be read again', () => {
  const seen = new Set<string>(); for (let i = 0; i < 40; i++) { let s = start(i, ALL[i % 6]); for (let y = 0; y < 3; y++) { let n = 0; for (;;) { const l = [pending(s), asking(s), queried(s)].filter(Boolean); expect(l.length).toBeLessThanOrEqual(1); n += l.length; if (queried(s)) seen.add(queried(s)!.plot); const w = (i + y + s.day) % 3 ? 'yes' : 'no'; decide(s, w); if (asking(s)) answer(s, w); rule(s, w); if (over(s)) break; const c = ours(s), sp = Object.fromEntries(propose(s, c).map((v) => [v, 50])); expect(allowed(s, c, propose(s, c))).toBe(true); if (mine(s)) { enter(s, score({ spent: [sp, nine], ...(s.day % 3 ? {} : LOSS) }), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); } expect(n).toBeLessThanOrEqual(MOST + 1); if (y % 2) whole(s); s = settle(next(s, i * 10 + y)); } } expect(seen.size).toBeGreaterThan(0);
}, 120000);
describe('the words', () => {
  const HIM = /\b(he|his|him|himself)\b/i, SHE = /\b(she|her|herself)\b/i, words = (v: unknown): string => (typeof v === 'object' && v ? Object.values(v).map(words).join(' | ') : String(v ?? '')), t = (plot: Part, name: string, other: string, end?: 'won' | 'lost'): Sequel => ({ plot, year: 1, day: 2, name, ...(plot !== 'wound' && { other }), said: 'yes', ...(end && { end, closed: 3 }) }), q = { role: 'Striker', age: 24, final: false };
  it.each(PARTS)('%s: a woman is she, a man is he', (plot) => { expect(words(sequelPage(t(plot, 'Lindqvist', 'Lindqvist'), q))).not.toMatch(HIM); expect(words(sequelPage(t(plot, 'Mercer', 'Mercer'), q))).not.toMatch(SHE); for (const e of ['won', 'lost'] as const) { expect(words(sequelEnd(t(plot, 'Lindqvist', 'Lindqvist', e)))).not.toMatch(HIM); expect(words(sequelEnd(t(plot, 'Mercer', 'Mercer', e)))).not.toMatch(SHE); } });
});
