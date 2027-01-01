import { describe, expect, it } from 'vitest';
import { changes as touches, dressed, room } from '../src/core/friendly';
import { crew } from '../src/core/purse';
import { propose, revive, side, start } from '../src/core/season';
import { changes } from '../src/game/choices';
import { swapped } from '../src/game/roster';

const s = start(3), nine = propose(s, 0), moves = (n: number) => changes(s, 0, nine, n).filter((c) => c.move);

describe('two starters trading posts', () => {
  it('is offered from every starter to every other, never from the bench', () => {
    for (const n of nine) expect(moves(n).map((c) => c.man.number).sort()).toEqual(nine.filter((q) => q !== n).sort());
    for (const p of crew(s, 0)) if (!nine.includes(p.number)) expect(moves(p.number)).toEqual([]);
  });
  it('leaves the keeper in his goal', () => {
    expect(moves(nine[0]).every((c) => c.no)).toBe(true); for (const n of nine.slice(1)) expect(moves(n).filter((c) => c.no).map((c) => c.man.number)).toEqual([nine[0]]);
  });
  it('comes after the bench, and the staff never suggests it', () => {
    const l = changes(s, 0, nine, nine[8]).filter((c) => !c.no), first = l.findIndex((c) => c.move); expect(first).toBeGreaterThan(0); expect(l.slice(first).every((c) => c.move && !c.best)).toBe(true);
  });
  it('puts each on the ground of the other, with his own role and numbers, and the same nine', () => {
    const c = moves(nine[1]).find((v) => v.man.number === nine[7])!, was = side(s, 0, nine), now = side(s, 0, c.next); expect([...c.next].sort()).toEqual([...nine].sort()); expect(now.chemistry).toBe(was.chemistry);
    expect(now.members[7]).toMatchObject({ number: nine[1], role: was.members[1].role, attr: was.members[1].attr, home: was.members[7].home }); expect(now.members[1]).toMatchObject({ number: nine[7], role: was.members[7].role, home: was.members[1].home });
    expect(now.members.filter((p) => p.role === 'Goalkeeper')).toHaveLength(1); expect(swapped(c.next, nine[1], nine[7])).toEqual(nine);
  });
  it('is kept with the save', () => { const next = swapped(nine, nine[1], nine[7]); expect(revive(JSON.stringify({ ...s, nine: next }))?.nine).toEqual(next); });
  it('counts as one change in a single match, and walks out so', () => {
    const r = room(5, 0), usual = propose(r, 0); r.nine = swapped(usual, usual[2], usual[6]); expect(touches(r)).toBe(1); expect(dressed(r, 1)[0].members.map((p) => p.number)).toEqual(r.nine);
  });
});
