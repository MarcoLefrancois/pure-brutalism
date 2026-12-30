import { describe, expect, it } from 'vitest';
import { MISS, close, enter, foeOf, mine, ours, sheet, side, start, states, type Club, type Season } from '../src/core/season';
import { buy, everybody } from '../src/core/purse';
import type { Man } from '../src/core/story';
import { MOST, everything, messagesOf, momentOf, type Kind } from '../src/game/messages';

type Won = ReturnType<typeof sheet>;
/** A day of the league. My club is always the first of its match. */
const day = (s: Season, us = 30, them = 10, also?: (r: Won) => void) => { const other = (): Won => ({ ...sheet(), score: [30, 10] }), r: Won = { ...sheet(), score: [us, them] }; also?.(r); enter(s, r, true); close(s, other(), other()); };
const man = (s: Season, c: Club, n: number): Man => { const p = everybody(s, c).find((q) => q.number === n)!; return { name: p.name!, number: n, role: p.role }; }, find = (s: Season, k: Kind) => everything(s).find((m) => m.kind === k);
/** A season where one of mine was hurt on the first day, for one match or for two: the league draws which, so the first season that does is taken. */
function hurt(grave: boolean): { s: Season; n: number; name: string } {
  for (let seed = 1; seed < 60; seed++) {
    const s = start(seed), me = ours(s), foe = foeOf(s), n = side(s, me).members[4].number, name = man(s, me, n).name; day(s, 30, 10, (r) => { r.hurt.push({ team: 0, man: man(s, me, n), by: man(s, foe, side(s, foe).members[3].number), starter: true, grave: false }); });
    if (s.men[me][n].miss === (grave ? MISS.grave : MISS.light) && !s.scars?.length) { s.purse[me] = 5000; return { s, n, name }; }
  }
  throw new Error('nobody was hurt that way');
}

describe('what MESSAGES has to say', () => {
  it('changes nothing in the season, and says the same twice', () => { const s = start(4); day(s); const was = JSON.stringify(s), l = messagesOf(s); expect(messagesOf(s)).toEqual(l); expect(JSON.stringify(s)).toBe(was); });
  it('keeps six at most, one of them about the league, under the headings in order', () => {
    for (let seed = 1; seed < 9; seed++) { const s = start(seed); while (mine(s) && s.day < 10) { const l = messagesOf(s); expect(l.length).toBeLessThanOrEqual(MOST); expect(l.filter((m) => m.part === 3).length).toBeLessThanOrEqual(1); expect(l.map((m) => m.part)).toEqual(l.map((m) => m.part).sort()); for (const m of l) expect(m.head, m.kind).toBeTruthy(); day(s, seed % 2 ? 30 : 10, seed % 2 ? 10 : 30); } }
  });
  it('never drops what asks for a gesture to make room for the spending of a rival', () => {
    const s = start(4); day(s); s.under = { scrutiny: 0, worn: [], fresh: true }; const all = everything(s), kept = messagesOf(s); expect(kept.some((m) => m.kind === 'terminal')).toBe(true);
    if (all.length > MOST) expect(kept.some((m) => m.kind === 'spent')).toBe(false);
  });
});

describe('a man who is hurt', () => {
  it('can be healed when one match is all he misses, and is not told twice', () => { const { s, name } = hurt(false), m = find(s, 'heal')!; expect(m.men.map((q) => q.man.name)).toContain(name); expect(m.text).toContain('Hurt by'); expect(m.to).toBe('locker'); expect(find(s, 'down')).toBeUndefined(); });
  it('is down when the clinic cannot give him back for this match', () => { const { s, name } = hurt(true); expect(find(s, 'down')).toMatchObject({ head: `${name} is down`, to: 'locker' }); expect(find(s, 'down')!.text).toContain(`${MISS.grave} matches to miss`); });
  it.each([[false, MISS.light], [true, MISS.grave]] as const)('is back on one morning and only that one, even when he stays on the bench (%s)', (grave, miss) => {
    const { s, n, name } = hurt(grave), back: number[] = []; for (let i = 0; i < 6; i++) { if (find(s, 'back')?.men.some((q) => q.man.name === name)) { back.push(s.day); expect(states(s, ours(s))[n]).toBe('fit'); } day(s); } expect(back).toEqual([1 + miss]);
  });
  it('is back a match sooner when the clinic had him', () => { const { s, n, name } = hurt(true); expect(buy(s, ours(s), 'heal', n)).toBe(true); day(s); expect(find(s, 'back')?.men.map((q) => q.man.name)).toContain(name); });
});

describe('the season so far', () => {
  it('counts a run on its third match, once', () => { const s = start(4), l: string[] = []; for (let i = 0; i < 5; i++) { day(s); l.push(find(s, 'run')?.head ?? ''); } expect(l).toEqual(['', '', 'Three wins in a row', '', '']); });
  it('says when I leave the top two, and not before the fourth match', () => {
    const s = start(4); let said = ''; for (let i = 0; i < 9 && mine(s); i++) { i < 4 ? day(s) : day(s, 0, 60); const m = find(s, 'gate'); if (s.day <= 3) expect(m).toBeUndefined(); if (m) said += m.head; } expect(said).toContain('out of the top two');
  });
  it('tells a match that turned on nobody', () => { const s = start(4); day(s); const r = s.results.find((q) => q.clubs.includes(ours(s)))!; delete r.turn; expect(momentOf(s, r)).toMatchObject({ head: 'Nobody ever led', text: '' }); });
});
