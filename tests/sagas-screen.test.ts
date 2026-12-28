import page from '../src/game/season.ts?raw';
import { describe, expect, it } from 'vitest';
import { SAGAS, SON, decide, pending, sagaOf, stakes, unread, type Saga } from '../src/core/sagas';
import { DAYS, close, enter, isFinal, mine, over, revive, sheet, start, type Season, type Sheet } from '../src/core/season';
import { crew } from '../src/core/purse';
import { STRONG } from '../src/core/squads';
import { NAME, begins, ends, recall, soFar, turns, type Frame } from '../src/game/sagas';

const all = (v: unknown): string => JSON.stringify(v), score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], ...o });
const day = (s: Season, o: Partial<Sheet> = {}): Season => { if (mine(s)) { enter(s, score(o), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); return s; };
const him = (s: Season) => crew(s, 2).find((p) => p.name === sagaOf(s)!.name)!, turned = (): Season => { const s = start(5, 2); while (!pending(s)) day(s); return s; }, done = (word: 'yes' | 'no', goals = 0): Season => { const s = turned(); decide(s, word); while (!sagaOf(s)!.end) day(s, goals && s.day >= sagaOf(s)!.day! + 2 ? { scorers: [{ team: 0, number: him(s).number, goals }] } : {}); return s; };
const fit = (f: Frame) => { expect(all(f)).not.toMatch(/undefined|NaN|null/); expect(f.steps).toHaveLength(3); expect(f.cards).toHaveLength(2); for (const t of f.steps) expect(t.length).toBeLessThan(34); for (const c of f.cards) { expect(c.head.length).toBeLessThan(24); expect(c.text.length).toBeLessThan(60); expect(c.nums.length).toBeGreaterThan(0); } };

describe('the three moments of a big story', () => {
  it('each story has a name', () => { for (const k of SAGAS) expect(NAME[k]).toMatch(/^[A-Z ]+$/); });
  it('the beginning gives the exact figures of both ends, and hides when it turns and into what', () => {
    const s = start(5, 2), f = begins(s), t = turns(turned()), v = him(s).attr; fit(f); expect(f.moment).toBe(0);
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
  it('the figures leave the season as it was', () => { const s = start(5, 2), was = all(s); stakes(s); begins(s); expect(all(s)).toBe(was); });
  it('the line under the table says of what', () => { const g: Saga = { plot: 'son', year: 0, turn: 4, name: 'Lockhart' }; expect(soFar(g)).toBe('Waiting for its turn'); expect(soFar({ ...g, day: 4, said: 'no' }, [1, 3])).toBe('1 of 3 goals or men on the crane'); for (const end of ['won', 'lost', 'void'] as const) expect(soFar({ ...g, end })).not.toMatch(/undefined/); });
  it('his card remembers the year', () => { const g: Saga = { plot: 'son', year: 2, turn: 4, name: 'Lockhart', end: 'won' }; expect(recall(g)).toBe('The Chosen Son, 2077: answered the city'); expect(recall({ ...g, end: 'lost' })).toBe('The Chosen Son, 2077: never answered the city'); });
});
describe('its place among the pages', () => {
  it('the beginning comes before the choice of a goal, and the turn before anything is played', () => {
    const first = page.indexOf("!heralded(this.s)) this.view = 'saga'"), goal = page.indexOf("this.view = 'goal'; this.risk = 1"), turn = page.indexOf('pending(this.s) || unread(this.s)'); expect(first).toBeGreaterThan(0); expect(first).toBeLessThan(goal); expect(turn).toBeGreaterThan(goal);
  });
  it('the end waits to be read, once, even after a reload', () => { const s = done('no'); expect(unread(s)).toBe(true); expect(unread(revive(JSON.stringify(s))!)).toBe(true); sagaOf(s)!.seen = true; expect(unread(s)).toBe(false); expect(unread(revive(JSON.stringify(s))!)).toBe(false); const w = turned(); expect(unread(w)).toBe(false); sagaOf(w)!.seen = true; expect(revive(JSON.stringify(w))).toBeUndefined(); expect(over(s)).toBeDefined(); });
});
