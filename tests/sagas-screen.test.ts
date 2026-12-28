import page from '../src/game/season.ts?raw';
import { describe, expect, it } from 'vitest';
import { SAGAS, SON, type Saga } from '../src/core/sagas';
import { NAME, finish, herald, recall, soFar, turning } from '../src/game/sagas';

const g = (o: Partial<Saga> = {}): Saga => ({ plot: 'son', year: 2, turn: 4, name: 'Lockhart', ...o }), her = (o: Partial<Saga> = {}): Saga => g({ name: 'Guthrie', ...o }), all = (v: unknown): string => JSON.stringify(v);

describe('the words of a big story', () => {
  it('each has a name', () => { for (const k of SAGAS) expect(NAME[k]).toMatch(/^THE |^[A-Z ]+$/); });
  it('the beginning says who and what, warns of a turn, and tells neither when nor what', () => { const h = herald(g()), t = all(h); expect(t).toContain('Lockhart'); expect(h.warning).toMatch(/turn/i); expect(t).not.toMatch(/undefined|NaN|\bday\b|\bprotect|\bboo|two matches|fourth|seventh/i); for (const w of [turning(g(), { role: 'Tank', age: 20 }).yes, turning(g(), { role: 'Tank', age: 20 }).no]) expect(t.toUpperCase()).not.toContain(w.head); });
  it('the turn writes the price under each answer', () => { const p = turning(g(), { role: 'Tank', age: 20 }); expect(p.yes.text + p.yes.cost).toContain(String(SON.need.yes)); expect(p.no.text + p.no.cost).toContain(String(SON.need.no)); expect(p.no.cost).toContain(String(Math.abs(SON.boo))); for (const w of [p.yes, p.no]) { expect(w.head.length).toBeLessThan(24); expect(w.cost.length).toBeGreaterThan(10); } expect(all(p)).not.toMatch(/undefined|NaN/); });
  it('the line under the table says how far he is', () => { expect(soFar(g())).toBe('Waiting for its turn'); expect(soFar(g({ day: 4, said: 'no' }), [1, 3])).toBe('1 of 3'); expect(soFar(g({ end: 'won' }))).toBe('Answered the city'); for (const end of ['lost', 'void'] as const) expect(soFar(g({ end }))).not.toMatch(/undefined/); });
  it('each end has its own words, for a man and for a woman', () => { const l = (['won', 'lost', 'void'] as const).map((end) => finish(g({ said: 'no', end })).text); expect(new Set(l).size).toBe(3); expect(l[2]).toMatch(/nothing|nobody/i); for (const end of ['won', 'lost', 'void'] as const) expect(finish(her({ said: 'yes', end })).text).not.toMatch(/\b(he|his|him)\b/i); });
  it('his card remembers the year', () => { expect(recall(g({ end: 'won' }))).toBe('The Chosen Son, 2077: answered the city'); expect(recall(g({ end: 'lost' }))).toBe('The Chosen Son, 2077: never answered the city'); });
});
describe('its place among the pages', () => {
  it('the beginning comes before the choice of a goal, and the turn before anything is played', () => {
    const begins = page.indexOf("!heralded(this.s)) this.view = 'saga'"), goal = page.indexOf("this.view = 'goal'; this.risk = 1"), turns = page.indexOf("pending(this.s)) { this.then"); expect(begins).toBeGreaterThan(0); expect(begins).toBeLessThan(goal); expect(turns).toBeGreaterThan(goal);
  });
});
