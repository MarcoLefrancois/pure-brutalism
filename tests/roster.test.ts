import { describe, expect, it } from 'vitest';
import { MANIACS, PLAYABLE, RHEINWERK } from '../src/core/invited';
import { CLUBS, FREE, WANTED } from '../src/core/squads';
import { PRICE, crew } from '../src/core/purse';
import { SEASONED } from '../src/core/growth';
import { allowed, propose, start } from '../src/core/season';
import { KIN, boys } from '../src/core/relief';
import { later, standIn, swapped } from '../src/game/roster';
import { face, pictured } from '../src/game/versus';

/** Who may be sold on the first day: anybody but the keeper and the star. */
const sellable = (c: (typeof CLUBS)[number]) => [...c.members, ...c.bench!].filter((p) => !p.star && p.role !== 'Goalkeeper');
const portraits = Object.keys(import.meta.glob(['../public/portraits/**/*.webp', '!../public/portraits/bank/**']));
describe('the men of the locker room', () => {
  it('have a portrait each in the colours of every club they may play for', () => {
    const used = new Set<string>(); PLAYABLE.forEach((c, i) => { for (const p of [...c.members, ...c.bench!, ...(c === MANIACS ? [] : [...FREE, ...WANTED.map((w, k) => (k + 1 === i ? w.boy : w.man))]), ...boys(i as 0).filter((p) => p.number < KIN)]) { /* Weber waits for his picture, the logo stands in. */ if (c === RHEINWERK && p.star) { expect(pictured(p, i), p.name).toBe(false); continue; } const file = `../public${face(p.name!, i, undefined).slice(1)}`; expect(pictured(p, i), p.name).toBe(true); expect(portraits, `${p.name}, ${c.short}`).toContain(file); used.add(file); } });
    CLUBS.forEach((c) => { for (const p of sellable(c)) CLUBS.forEach((d, i) => { const file = `../public${face(p.name!, i, undefined).slice(1)}`; expect(pictured(p, i), p.name).toBe(true); expect(portraits, `${p.name}, sold to ${d.short}`).toContain(file); expect(file.includes('/portraits/' + (i ? d.short.toLowerCase() + '/' : p.name!.toLowerCase())), file).toBe(true); used.add(file); }); });
    expect(portraits.filter((f) => !used.has(f))).toEqual([]);
  });
  it('are never shown in our colours while they play for somebody else', () => { WANTED.forEach((w, i) => { expect(face(w.man.name!, i + 1, undefined)).not.toBe(face(w.man.name!, 0, undefined)); expect(pictured(w.boy, 0), w.boy.name).toBe(false); }); expect(face(CLUBS[0].members[2].name!, 3, undefined)).toBe('./portraits/vespera/thackray.webp'); });
});

describe('the second implant of a man', () => {
  const s = start(1); s.year = 1; const me = () => crew(s, 0).find((p) => p.name === 'Mercer')!;
  it('waits for one thing at a time: the first, the season, what he knows, the money, then that it is on', () => {
    s.purse[0] = 0; expect(later(s, 0, me())).toEqual({ word: 'Locked', shut: 'First implant first' });
    s.buys = [{ day: 0, club: 0, deal: 'fit', number: 8 }]; expect(later(s, 0, me())).toEqual({ word: 'Locked', shut: 'Next season: one implant a season for each man' });
    s.buys[0].day = -1; expect(later(s, 0, me())).toEqual({ word: 'Locked', shut: '400 more experience' }); s.lore = { Mercer: [SEASONED - 800, 0, 0] };
    s.purse[0] = 840; expect(later(s, 0, me())).toEqual({ word: 'Open', shut: '360 credits short of 1,200' }); s.purse[0] = PRICE.second; expect(later(s, 0, me())).toEqual({ word: 'Open', price: '1,200 CR' });
    s.buys.push({ day: 0, club: 0, deal: 'second', number: 8 }); expect(later(s, 0, me())).toBeUndefined();
  });
});

describe('two men trading places in the locker room', () => {
  const s = start(1), nine = propose(s, 0), who = (n: number) => crew(s, 0).find((p) => p.number === n)!, bench = crew(s, 0).filter((p) => !nine.includes(p.number));
  it('ends the same whichever of them is chosen first, and each keeps the place of the other', () => { const [off, on] = [nine[7], bench[0].number], after = swapped(nine, off, on); expect(swapped(nine, on, off)).toEqual(after); expect(after[7]).toBe(on); expect(after.filter((n) => n !== on)).toEqual(nine.filter((n) => n !== off)); expect(swapped(after, off, on)).toEqual(nine); });
  it('begins with a change the league allows, the same trade first', () => {
    for (const p of crew(s, 0)) { const to = standIn(s, 0, nine, p.number); if (to === undefined) continue; expect(nine.includes(to)).toBe(!nine.includes(p.number)); expect(allowed(s, 0, swapped(nine, p.number, to))).toBe(true); }
    const sub = bench.find((p) => p.role === 'Striker')!, off = standIn(s, 0, nine, sub.number)!; expect(who(off).role).toBe('Striker'); expect(standIn(s, 0, nine, off)).toBe(sub.number);
  });
  it('sends the most tired of them to the bench', () => { const t = structuredClone(s), sub = bench.find((p) => p.role === 'Striker')!, tired = nine.map(who).filter((p) => p.role === 'Striker').at(-1)!; t.men[0][tired.number].energy = 5; expect(standIn(t, 0, nine, sub.number)).toBe(tired.number); });
  it('is not for a man who cannot play', () => { const t = structuredClone(s), sub = bench[0].number; t.men[0][sub] = { energy: 100, miss: 2, grave: true }; expect(standIn(t, 0, nine, sub)).toBeUndefined(); for (const n of nine) expect(standIn(t, 0, nine, n)).not.toBe(sub); });
});
