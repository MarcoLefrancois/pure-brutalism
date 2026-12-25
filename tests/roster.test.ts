import { describe, expect, it } from 'vitest';
import { PLAYABLE } from '../src/core/invited';
import { CLUBS, FREE, IMPLANTS, WANTED, doubled, fitted, type Role } from '../src/core/squads';
import { PRICE, crew } from '../src/core/purse';
import { SEASONED } from '../src/core/growth';
import { start } from '../src/core/season';
import { KIN, boys } from '../src/core/relief';
import { AFTER, PLACE, SLOTS, later, slots } from '../src/game/roster';
import { bareOf } from '../src/game/card';
import { face, pictured } from '../src/game/versus';

const portraits = Object.keys(import.meta.glob('../public/portraits/**/*.webp'));
describe('the men of YOUR NINE', () => {
  it('have a portrait each in the colours of every club they may play for', () => {
    const used = new Set<string>(); PLAYABLE.forEach((c, i) => { for (const p of [...c.members, ...c.bench!, ...FREE, ...WANTED.map((w, k) => (k + 1 === i ? w.boy : w.man)), ...boys(i as 0).filter((p) => p.number < KIN)]) { const file = `../public${face(p.name!, i).slice(1)}`; expect(pictured(p, i), p.name).toBe(true); expect(portraits, `${p.name}, ${c.short}`).toContain(file); used.add(file); } });
    expect(portraits.filter((f) => !used.has(f))).toEqual([]);
  });
  it('have none when they are the sons and nephews who come up after five winters', () => { for (const p of boys(0).filter((q) => q.number >= KIN)) expect(pictured(p, 0), p.name).toBe(false); });
  it('are never shown in our colours while they play for somebody else', () => { WANTED.forEach((w, i) => { expect(face(w.man.name!, i + 1)).not.toBe(face(w.man.name!)); expect(pictured(w.boy, 0), w.boy.name).toBe(false); }); expect(pictured(CLUBS[1].members[2], 2)).toBe(false); });
  it('each have one place for the implant of their trade, another for the second, and one that stays shut', () => {
    for (const role of Object.keys(IMPLANTS) as Role[]) { expect(SLOTS).toContain(PLACE[role]); expect(SLOTS).toContain(AFTER[role]); expect(AFTER[role]).not.toBe(PLACE[role]); const p = CLUBS[0].members.find((q) => q.role === role)!; expect(slots(p).map((v) => v.slot)).toEqual([...SLOTS]); expect(slots(p).filter((v) => v.word === 'Not his trade')).toHaveLength(1); }
  });
});

describe('the three places of a man', () => {
  const s = start(1); s.year = 1; const me = () => crew(s, 0).find((p) => p.name === 'Mercer')!, words = (p = me()) => slots(p, later(s, 0, p)).map((v) => `${v.slot}: ${v.state}, ${v.word}`);
  it('say one thing at a time about the second: the first, the season, what he knows, the money, then that it is on', () => {
    s.purse[0] = 0; expect(later(s, 0, me())).toEqual({ word: 'Locked', shut: 'First implant first' }); expect(words()).toEqual(['Neural: shut, Locked', 'Core: shut, Not his trade', 'Limbs: open, Empty']); expect(slots(me(), later(s, 0, me()), '600 CR')[2].word).toBe('Empty · 600 CR');
    s.buys = [{ day: 0, club: 0, deal: 'fit', number: 8 }]; expect(later(s, 0, me())).toEqual({ word: 'Locked', shut: 'Next season: one implant a season for each man' });
    s.buys[0].day = -1; expect(later(s, 0, me())).toEqual({ word: 'Locked', shut: '400 more experience' }); s.lore = { Mercer: [SEASONED - 800, 0, 0] };
    s.purse[0] = 840; expect(later(s, 0, me())).toEqual({ word: 'Open', shut: '360 credits short of 1,200' }); s.purse[0] = PRICE.second; expect(later(s, 0, me())).toEqual({ word: 'Open', price: '1,200 CR' }); expect(words()[0]).toBe('Neural: open, Open · 1,200 CR');
    s.buys.push({ day: 0, club: 0, deal: 'second', number: 8 }); expect(later(s, 0, me())).toBeUndefined(); expect(words()).toEqual(['Neural: lit, Fitted', 'Core: shut, Not his trade', 'Limbs: lit, Fitted']);
  });
  it('tell the first one overclocked, handed down or taken away, and never the second', () => {
    const p = doubled(fitted(CLUBS[0].members.find((q) => q.name === 'Mercer')!)); expect(slots({ ...p, proto: true }).map((v) => v.word)).toEqual(['Fitted', 'Not his trade', 'Overclocked']); expect(slots({ ...p, legacy: ['Ledoux'] }).map((v) => v.word)).toEqual(['Fitted', 'Not his trade', 'Legacy']); expect(slots({ ...p, implant: undefined }).map((v) => v.word)).toEqual(['Fitted', 'Not his trade', 'Empty']);
  });
  it('are said in words too, for the man without them', () => { const p = CLUBS[0].members.find((q) => q.name === 'Mercer')!; expect(bareOf(p)).toBe(''); expect(bareOf(fitted(p))).toMatch(/^ Without his implant: /); expect(bareOf(doubled(fitted(p)))).toMatch(/^ Without his implants: .*THR/); });
});
