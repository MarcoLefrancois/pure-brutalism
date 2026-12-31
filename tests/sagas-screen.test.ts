import page from '../src/game/season.ts?raw';
import { describe, expect, it } from 'vitest';
import { ECHO, FIX, SAGAS, SON, UNDERDOG, decide, duelDay, pending, sagaOf, stakes, tally, unread, type Plot, type Saga } from '../src/core/sagas';
import { DAYS, close, enter, isFinal, mine, next, over, revive, sheet, start, type Season, type Sheet } from '../src/core/season';
import { courted, crew } from '../src/core/purse';
import { CLUBS } from '../src/core/squads';
import { STRONG } from '../src/core/squads';
import { NAME, begins, ends, recall, soFar, turns, type Frame } from '../src/game/sagas';

const all = (v: unknown): string => JSON.stringify(v), nine = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, 50])), score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], spent: [nine, nine], ...o });
const day = (s: Season, o: Partial<Sheet> = {}): Season => { if (mine(s)) { enter(s, score(o), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); return s; };
/** The first career that opens on The Chosen Son. */
const first = (): Season => { for (let i = 0; ; i++) { const s = start(i, 2); if (sagaOf(s)?.plot === 'son') return s; } };
const him = (s: Season) => crew(s, 2).find((p) => p.name === sagaOf(s)!.name)!, turned = (): Season => { const s = first(); while (!pending(s)) day(s); return s; }, done = (word: 'yes' | 'no', goals = 0): Season => { const s = turned(); decide(s, word); while (!sagaOf(s)!.end) day(s, goals && s.day >= sagaOf(s)!.day! + 2 ? { scorers: [{ team: 0, number: him(s).number, goals }] } : {}); return s; };
const fit = (f: Frame) => { expect(all(f)).not.toMatch(/undefined|NaN|null/); expect(f.steps).toHaveLength(3); expect(f.cards).toHaveLength(2); for (const t of f.steps) expect(t.length).toBeLessThan(34); for (const c of f.cards) { expect(c.head.length).toBeLessThan(24); expect(c.text.length).toBeLessThan(60); expect(c.nums.length).toBeGreaterThan(0); } };

describe('the three moments of a big story', () => {
  it('each story has a name', () => { for (const k of SAGAS) expect(NAME[k]).toMatch(/^[A-Z ]+$/); });
  it('the beginning gives the exact figures of both ends, and hides when it turns and into what', () => {
    const s = first(), f = begins(s), t = turns(turned()), v = him(s).attr; fit(f); expect(f.moment).toBe(0);
    expect(f.cards[0].nums.map((n) => [n.from, n.to])).toEqual(STRONG[him(s).role].map((k) => [v[k], Math.min(99, v[k] + SON.gain)])); expect(f.cards[1].nums[0].to).toBe('×½');
    expect(f.lead).toMatch(/turn/i); expect(all(f)).not.toMatch(/\bprotect|\bboo\b|two matches|Day \d|matches left/i); for (const c of t.cards) expect(all(f).toUpperCase()).not.toContain(c.head);
  });
  it('the turn says what each answer asks, in how many matches, and its price', () => {
    const s = turned(), f = turns(s), left = DAYS - s.day; fit(f); expect(f.moment).toBe(1); expect(f.steps[2]).toBe(`${left} matches left`);
    expect(f.cards.map((c) => c.nums.map((n) => n.to))).toEqual([[SON.need.yes, left - SON.rest], [SON.need.no, left]]); expect(f.cards[0].cost).toContain(String(SON.rest)); expect(f.cards[1].cost).toContain(String(Math.abs(SON.boo))); expect(f.cards.map((c) => c.word)).toEqual(['yes', 'no']);
  });
  it('the end lights the one that came, and reminds me of my answer and of the count', () => {
    for (const word of ['yes', 'no'] as const) for (const goals of [0, 5]) { const s = done(word, goals), f = ends(s), won = goals > 0; fit(f); expect(f.moment).toBe(2); expect(f.cards.map((c) => !!c.off)).toEqual([!won, won]); expect(f.steps[1]).toMatch(word === 'yes' ? /protected/ : /face/); expect(f.steps[2]).toMatch(new RegExp(`of ${SON.need[word]}$`)); expect(f.is).toBe(won ? 'won' : 'lost'); for (const c of f.cards) expect(c.head).toMatch(c.off ? /^IF IT HAD ENDED/ : /^IT ENDS/); }
    const s = done('no', 5), v = him(s).attr; expect(ends(s).cards[0].nums.map((n) => n.to)).toEqual(STRONG[him(s).role].map((k) => v[k])); expect(ends(s).cards[0].nums.every((n) => Number(n.from) < Number(n.to))).toBe(true);
  });
  it('a story cut short lights neither', () => { const s = turned(); day(s); const f = ends(s); fit(f); expect(f.is).toBe('void'); expect(f.cards.every((c) => c.off)).toBe(true); });
  it('the figures leave the season as it was', () => { const s = first(), was = all(s); stakes(s); begins(s); expect(all(s)).toBe(was); });
  it('the line under the table says of what', () => { const g: Saga = { plot: 'son', year: 0, turn: 4, name: 'Lockhart' }; expect(soFar(g)).toBe('Waiting for its turn'); expect(soFar({ ...g, day: 4, said: 'no' }, [1, 3])).toBe('1 of 3 goals or men on the crane'); for (const end of ['won', 'lost', 'void'] as const) expect(soFar({ ...g, end })).not.toMatch(/undefined/); });
  it('his card remembers the year', () => { const g: Saga = { plot: 'son', year: 2, turn: 4, name: 'Lockhart', end: 'won' }; expect(recall(g)).toBe('The Chosen Son, 2077: answered the city'); expect(recall({ ...g, end: 'lost' })).toBe('The Chosen Son, 2077: never answered the city'); });
});
/** A morning when this story begins, in a career with a year behind it. */
const born = new Map<Plot, Season>(), told = (plot: Plot): Season => { for (let i = 0; !born.has(plot) && i < 200; i++) { const s = start(i, 2); s.under = { scrutiny: 30, worn: [] }; while (!over(s)) { if (pending(s)) decide(s, 'no'); day(s, { score: [0, 10] }); } const n = next(s, i + 900), k = sagaOf(n)?.plot; if (k && !born.has(k)) born.set(k, n); } return structuredClone(born.get(plot)!); };
const morning = (plot: Plot): Season => { const s = told(plot); while (!pending(s)) day(s); return s; };
describe('the same page for the four others', () => {
  const OTHERS = SAGAS.filter((k) => k !== 'son');
  for (const plot of OTHERS) it(`${plot}: begins, turns and ends four ways, in words that fit`, () => {
    const s = told(plot), f = begins(s), t = turns(morning(plot)); fit(f); fit(t); expect(f.steps).toEqual(['Today', 'One morning', 'On the floor']); expect(all(f)).not.toMatch(/Day \d|matches left|decision/i); for (const c of t.cards) { expect(all(f).toUpperCase()).not.toContain(c.head); expect(c.cost).toBeTruthy(); } expect(t.cards.map((c) => c.word)).toEqual(['yes', 'no']);
    for (const word of ['yes', 'no'] as const) for (const good of [true, false]) {
      const q = morning(plot); decide(q, word); while (!sagaOf(q)!.end) { const g = sagaOf(q)!, two = g.plot === 'snub' && [him(q).number, crew(q, g.foe!).find((p) => p.name === g.rival)!.number]; day(q, { ...(good ? {} : { score: [0, 10] }), ...(two && { marks: [{ [two[0]]: { mark: good ? 7 : 5, share: 100, did: {} } }, { [two[1]]: { mark: 6, share: 100, did: {} } }] as never }) }); }
      if (plot === 'underdog') { sagaOf(q)!.end = good ? 'won' : 'lost'; } const e = ends(q); fit(e); expect(e.is).toBe(good ? 'won' : 'lost'); expect(e.cards.map((c) => !!c.off)).toEqual([!good, good]); for (const c of e.cards) expect(c.head).toMatch(c.off ? /^IF IT HAD ENDED/ : /^IT ENDS/); expect(all(e)).not.toMatch(/none/);
      expect(soFar(sagaOf(q)!)).not.toMatch(/undefined/); expect(recall(sagaOf(q)!)).toMatch(/^[A-Z].*, 2076: /);
    }
    const v = morning(plot); day(v); const e = ends(v); fit(e); expect(e.is).toBe('void'); expect(e.cards.every((c) => c.off)).toBe(true);
  });
  it('gives the figures the rules use', () => {
    const b = morning('betrayal'), g = sagaOf(b)!; expect(turns(b).cards[0].nums[0].to).toBe(`+${courted(b, him(b).number, g.foe!)!.price}`); expect(turns(b).lead).toContain(`day ${duelDay(b, g.foe!) + 1}`); expect(begins(told('betrayal')).text).toContain(g.name); expect((turns(b).title + turns(b).lead).toUpperCase()).toContain(CLUBS[g.foe!].short);
    const u = morning('underdog'); expect(turns(u).cards[0].nums[0].to).toBe(UNDERDOG.energy); expect(begins(told('underdog')).cards.map((c) => c.nums[0].to)).toEqual([`+${ECHO}`, `−${ECHO}`]);
    const x = morning('fix'), had = x.under!.scrutiny; expect(turns(x).cards[0].cost).toBe(`Scrutiny ${had} › ${had + FIX.watch}.`); decide(x, 'yes'); expect(x.under!.scrutiny).toBe(had + FIX.watch);
  });
  it('the line under the table says what is left to do', () => {
    const say = (s: Season) => { const g = sagaOf(s)!; return soFar(g, tally(s), g.foe === undefined ? undefined : duelDay(s, g.foe)); }, at = (p: Plot) => { const s = morning(p); expect(say(s)).toBe('Waiting for its turn'); decide(s, 'no'); return say(s); };
    expect(at('betrayal')).toMatch(/^beat [A-Z][a-z]+ on day \d+$/); expect(at('underdog')).toMatch(/^\d.. today, 4th or better wanted$/); expect(at('snub')).toMatch(/^the duel with .+ on day \d+$/); expect(at('fix')).toBe('Win tonight');
  });
});
describe('its place among the pages', () => {
  it('the beginning comes before the choice of a goal, and the turn before anything is played', () => {
    const first = page.indexOf("!heralded(this.s)) this.view = 'saga'"), goal = page.indexOf("this.view = 'goal'; this.risk = 1"), turn = page.indexOf('pending(this.s) || unread(this.s)'); expect(first).toBeGreaterThan(0); expect(first).toBeLessThan(goal); expect(turn).toBeGreaterThan(goal);
  });
  it('the end waits to be read, once, even after a reload', () => { const s = done('no'); expect(unread(s)).toBe(true); expect(unread(revive(JSON.stringify(s))!)).toBe(true); sagaOf(s)!.seen = true; expect(unread(s)).toBe(false); expect(unread(revive(JSON.stringify(s))!)).toBe(false); const w = turned(); expect(unread(w)).toBe(false); sagaOf(w)!.seen = true; expect(revive(JSON.stringify(w))).toBeUndefined(); expect(over(s)).toBeDefined(); });
});
