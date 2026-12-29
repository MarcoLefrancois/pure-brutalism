import { describe, expect, it } from 'vitest';
import { answer, asking, type Tale } from '../src/core/tales';
import { crew } from '../src/core/purse';
import { overall } from '../src/core/overall';
import { boyOf } from '../src/core/relief';
import { DAYS, close, enter, isFinal, mine, next, over, sheet, start, type Club, type Season, type Sheet } from '../src/core/season';
import { page } from '../src/game/stories';
import { futures, life, toll } from '../src/game/word';

const nine = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, 50])), score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], goals: [1, 0], spent: [nine, nine], ...o });
/** A season lost from the first day to the last: an old man asks for one more. */
function asked(club: Club, seed = 1): Season { const s = start(seed, club); while (!over(s)) { if (mine(s)) { enter(s, score({ score: [0, 10], goals: [0, 1] }), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); if (s.day <= DAYS) delete s.tales; } return s; }
const CLUBS = ([0, 1, 2, 3, 4, 5] as Club[]).map((c) => [c, asked(c)] as const).filter(([, s]) => asking(s)?.plot === 'stand');

describe('what the page of the last stand promises', () => {
  it('has somebody to speak of in most clubs', () => expect(CLUBS.length).toBeGreaterThan(3));
  it.each(CLUBS)('comes true if he stays, club %i, whatever the next season is drawn from', (c, s) => {
    const t = asking(s)!, f = futures(s, t), mineNow = structuredClone(s); answer(mineNow, 'yes');
    for (const seed of [2, 991]) { const him = crew(next(mineNow, seed), c).find((p) => p.name === t.name)!; expect(f.legs.map((q) => q.now)).toEqual(['SPD', 'POW', 'STA'].map((k) => him.attr[k as 'SPD'])); expect(f.overall[1]).toBe(overall(him)); }
    for (const q of f.legs) expect(q.now).toBeLessThan(q.was);
  });
  it.each(CLUBS)('comes true if he goes: one of these two takes his place, club %i', (c, s) => {
    const t = asking(s)!, f = futures(s, t), gone = structuredClone(s); answer(gone, 'no'); expect(f.boys).toHaveLength(2);
    for (const seed of [2, 991]) { const n = next(gone, seed), r = n.relief!.find((q) => q.club === c && q.out === t.name)!; expect(crew(n, c).some((p) => p.name === t.name)).toBe(false); expect(f.boys.map((q) => q.man.name)).toEqual([r.number, r.other].map((k) => boyOf(c, k)!.name)); }
    for (const q of f.boys) { expect(q.age).toBeGreaterThanOrEqual(18); expect(q.age).toBeLessThanOrEqual(20); }
  });
  it('shows the two recruits bare, even when the man leaves an implant the first of them would stand in with', () => {
    const [c, s] = CLUBS[0], t = asking(s)!, bare = futures(s, t).boys.map((q) => q.overall), geared = structuredClone(s); geared.buys.push({ day: 3, club: c, deal: 'fit', number: crew(s, c).find((p) => p.name === t.name)!.number }); expect(crew(geared, c).find((p) => p.name === t.name)!.implant).toBeTruthy();
    expect(futures(geared, t).boys.map((q) => q.overall)).toEqual(bare);
  });
  it('changes nothing in the season it reads', () => { const [, s] = CLUBS[0], was = JSON.stringify(s); futures(s, asking(s)!); expect(JSON.stringify(s)).toBe(was); expect(asking(s)!.said).toBeUndefined(); });
  it('writes one figure when the winter takes the same everywhere, and none otherwise', () => {
    const f = futures(CLUBS[0][1], asking(CLUBS[0][1])!), of = (...l: number[]) => toll({ ...f, legs: f.legs.map((q, i) => ({ ...q, was: 60, now: 60 - l[i] })) });
    expect(of(6, 6, 6)).toBe('−6\u00a0each'); expect(of(6, 5, 6)).toBe(''); expect(of(0, 0, 0)).toBe('');
  });
});

describe('his life in a line', () => {
  it('adds up his seasons, leaves out what he never did, and says he has no cup only when that is the question', () => {
    const s = start(3), name = crew(s, 0)[4].name!, t = (plot: Tale['plot']) => ({ plot, name, year: 0, day: 1 }) as Tale; s.past = { [name]: [20, 1, 0] };
    expect(life(s, t('back'))).toEqual([{ n: 20, what: 'matches' }, { n: 1, what: 'goal' }]); expect(life(s, t('stand')).at(-1)).toEqual({ n: 0, what: 'cups', none: true }); delete s.past; expect(life(s, t('back'))).toEqual([{ n: 0, what: 'matches' }]);
  });
});

describe('the words of the four questions', () => {
  const q = { role: 'Tank', age: 34, old: true, steel: false, final: false }, of = (plot: Tale['plot']) => page({ plot, name: 'Garrick', other: 'Hartley', year: 0, day: 1 } as Tale, q);
  it('a man who asks speaks to both answers, a story told by others has none', () => { for (const p of ['stand', 'back'] as const) for (const w of ['yes', 'no'] as const) expect(of(p).voice![w]).toMatch(/^“.+”$/); for (const p of ['heir', 'crown'] as const) expect(of(p).voice).toBeUndefined(); });
  it('the figure in large is one the sentence beside it says too', () => { for (const p of ['back', 'heir', 'crown'] as const) for (const w of ['yes', 'no'] as const) { const { big, text } = of(p)[w]; if (big) expect(text).toContain(big.replace(/^\+(?=\d+%)/, '')); } expect(of('back').yes.big).toBeTruthy(); });
});
