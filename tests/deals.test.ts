import { describe, expect, it } from 'vitest';
import { PACTS, closed, first, held, looked, marks, outcome, strike, type Kind } from '../src/game/deals';
import { overall } from '../src/core/overall';
import { crew } from '../src/core/purse';
import { DAYS, foeOf, locals, side, start, type Season } from '../src/core/season';
import { fitted } from '../src/core/squads';

const copy = <T>(v: T): T => structuredClone(v);
/** Let in, with money, one man tired, one hurt, one out for long, and one implant. */
const inside = (scrutiny = 20): Season => { const s = start(3); s.under = { scrutiny, worn: [] }; s.purse[0] = 5000; s.men[0][4].energy = 40; Object.assign(s.men[0][6], { miss: 1 }); Object.assign(s.men[0][3], { miss: 2, grave: true }); s.buys.push({ day: -1, club: 0, deal: 'fit', number: 8 }); return s; };
const PICTURES = Object.keys(import.meta.glob('../public/deals/*.webp'));
const KINDS = PACTS.map((p) => p.kind), pact = (k: Kind) => PACTS.find((p) => p.kind === k)!, man = (s: Season, n: number) => crew(s, 0).find((p) => p.number === n)!;

describe('who a deal can be about', () => {
  it('greys out exactly those the game refuses, for every deal and every man', () => { const s = inside(); for (const k of KINDS) for (const m of marks(s, k)) { const t = copy(s); expect([k, m.man.name, !m.no]).toEqual([k, m.man.name, strike(t, k, m.man.number)]); } });
  it('says why about the man, even when I have no money or have dealt already', () => { const s = inside(), why = (t: Season) => KINDS.map((k) => marks(t, k).map((m) => m.no)), was = why(s); s.purse[0] = 0; expect(why(s)).toEqual(was); s.under!.dealt = true; expect(why(s)).toEqual(was); expect(marks(s, 'clock').filter((m) => !m.no).map((m) => m.man.number)).toEqual([8]); expect(marks(s, 'bounty')[0].no).toBe('Keeper'); });
  it('goes first to the man who needs it the most, and never to one it cannot be', () => { const s = inside(); for (const k of KINDS) expect(first(s, k, marks(s, k))?.no).toBeUndefined(); expect(first(s, 'stim', marks(s, 'stim'))!.hurt).toBe(true); expect(first(s, 'leak', marks(s, 'leak'))).toBeUndefined(); });
  it('has a picture for every deal, and none left over', () => { expect(PICTURES.sort()).toEqual(KINDS.map((k) => `../public/deals/${k}.webp`).sort()); });
  it('has nobody to hunt when there is no match to play', () => { const s = inside(); s.day = DAYS + 1; expect(marks(s, 'bounty')).toEqual([]); expect(marks(s, 'leak')).toEqual([]); });
});

describe('what a deal does', () => {
  it('is what was promised, on the gauge and in the purse', () => {
    for (const k of KINDS) { const s = inside(), q = first(s, k, marks(s, k)), n = q?.man.number ?? -1, g = looked(s, pact(k), false), was = s.purse[0]; expect(closed(s, k, n)).toBeUndefined(); expect(strike(s, k, n)).toBe(true); expect([k, s.under!.scrutiny, was - s.purse[0]]).toEqual([k, g.to, pact(k).price]); const m = marks(s, k).find((v) => v.man.number === n); expect(held(s, k, m?.man)).toBe(true); expect(first(s, k, marks(s, k))?.man.number ?? -1).toBe(n); expect(looked(s, pact(k), true).to).toBe(s.under!.scrutiny); for (const o of KINDS) expect(closed(s, o, first(s, o, marks(s, o))?.man.number ?? -1)).toBe('One deal before each match'); }
  });
  it('shows the numbers he will have', () => {
    const s = inside(), clock = outcome(s, 'clock', marks(s, 'clock').find((m) => m.man.number === 8)); strike(s, 'clock', 8); const p = man(s, 8); expect(clock.shifts[0].to).toBe(String(overall(p))); expect(clock.shifts.slice(1).map((v) => Number(v.to)).sort()).toEqual(Object.entries(p.attr).filter(([k, v]) => v !== (fitted(man(start(3), 8)).attr as unknown as Record<string, number>)[k]).map(([, v]) => v).sort());
    const t = inside(), q = first(t, 'papers', marks(t, 'papers'))!, was = outcome(t, 'papers', q); strike(t, 'papers', q.man.number); expect(was.shifts[0].to).toBe(String(locals(t, 0)));
    const u = inside(), lie = outcome(u, 'leak'); strike(u, 'leak', -1); expect(lie.shifts[0].to).toBe(String(side(u, foeOf(u)).chemistry));
  });
  it('has nothing more to come once it is done: the numbers are those of today', () => {
    const s = inside(); strike(s, 'clock', 8); const q = marks(s, 'clock').find((m) => m.man.number === 8)!, l = outcome(s, 'clock', q).shifts; expect(l.map((v) => v.to)).toEqual(l.map((v) => v.from)); expect(l[0].to).toBe(String(overall(man(s, 8))));
    const t = inside(), p = first(t, 'papers', marks(t, 'papers'))!; strike(t, 'papers', p.man.number); const held = marks(t, 'papers').find((m) => m.held)!; expect(outcome(t, 'papers', held).shifts[0].to).toBe(String(locals(t, 0)));
    const u = inside(); strike(u, 'leak', -1); expect(outcome(u, 'leak').shifts[0]).toMatchObject({ from: String(side(u, foeOf(u)).chemistry), to: String(side(u, foeOf(u)).chemistry) });
  });
  it('is refused with a reason', () => { const s = inside(); s.purse[0] = 0; for (const k of KINDS) expect(closed(s, k, first(s, k, marks(s, k))?.man.number ?? -1)).toBe('Not enough credits'); const t = inside(); for (const p of crew(t, 0)) if (['Enforcer', 'Tank'].includes(p.role)) Object.assign(t.men[0][p.number], { miss: 3, grave: true }); expect(closed(t, 'bounty', 5)).toBe('No Enforcer or Tank to send'); });
  it('says when somebody starts to look', () => { const say = (v: number) => looked(inside(v), pact('stim'), false).next; expect(say(0)).toMatch(/Nobody looks yet/); expect(say(32)).toMatch(/press asks about it/); expect(say(70)).toMatch(/morning after/); expect(looked(inside(98), pact('clock'), false).to).toBe(100); });
});
