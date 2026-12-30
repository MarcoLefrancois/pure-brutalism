import { describe, expect, it } from 'vitest';
import { changes, type Check } from '../src/game/choices';
import { facing, firstOf, shortlist } from '../src/game/locker-room';
import { crew } from '../src/core/purse';
import { propose, start } from '../src/core/season';

const morning = () => { const s = start(3); for (const p of crew(s, 0)) Object.assign(s.men[0][p.number], { energy: 100, miss: 0, grave: false }); return s; };

describe('the man LOCKER opens on', () => {
  it('is the first striker of the nine when nothing waits', () => { const s = morning(), nine = propose(s, 0); expect(firstOf(s, 0, nine)).toMatchObject({ role: 'Striker' }); expect(nine).toContain(firstOf(s, 0, nine).number); });
  it('is a tired man before him, and a hurt one before both', () => {
    const s = morning(), nine = propose(s, 0), all = crew(s, 0), sub = all.find((p) => !nine.includes(p.number))!, low = all.find((p) => p.role === sub.role && nine.includes(p.number))!; s.men[0][low.number].energy = 30;
    expect(firstOf(s, 0, nine).number).toBe(low.number); s.men[0][sub.number].miss = 1; expect(firstOf(s, 0, nine).number).toBe(sub.number);
  });
  it('is always somebody, in a single match too', () => { const s = morning(); expect(firstOf(s, 0, propose(s, 0), true).name).toBeTruthy(); });
});

describe('who he trades places with', () => {
  const s = morning(), nine = propose(s, 0), l = changes(s, 0, nine, nine[8]);
  it('is the one of the staff until I press another', () => { expect(facing(l)).toBe(l.find((c) => c.best)); const other = l.find((c) => !c.best && !c.no)!; expect(facing(l, other.man.number)).toBe(other); });
  it('is never a man who cannot, and nobody when nobody can', () => { const none = l.map((c) => ({ ...c, no: 'Cannot play' })); expect(facing(none, none[0].man.number)).toBeUndefined(); expect(facing([{ ...l[0], no: 'Cannot play' }, l[1]], l[0].man.number)).toBe(l[1]); });
});

describe('what waits before the match', () => {
  const heal = (number: number) => ({ kind: 'heal', man: { number } }) as unknown as Check, points = { kind: 'points', points: 4, men: 2 } as Check, tired = { kind: 'tired' } as Check;
  it('is all shown when three or fewer', () => { const l = [points, heal(1), tired]; expect(shortlist(l)).toEqual(l); });
  it('keeps a place for the points and the tired man when many are hurt', () => { expect(shortlist([points, heal(1), heal(2), heal(3), tired])).toEqual([points, heal(1), tired]); expect(shortlist([heal(1), heal(2), heal(3), heal(4)])).toHaveLength(3); });
});
