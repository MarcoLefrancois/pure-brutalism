import { describe, expect, it } from 'vitest';
import { aiInputs } from '../src/core/ai';
import { createMatch, step } from '../src/core/match';
import { CLUBS, type Squad } from '../src/core/squads';
import { HOODS, KEPT, honestCalls, hooded, verdict, type Call } from '../src/game/blind';
import { PLAYS } from '../src/game/versus';

const all = CLUBS.map((_, i) => i);
describe('a blind test', () => {
  it('leaves nothing that names a club, wherever the page may look', () => {
    for (const c of all) for (const side of [0, 1] as const) {
      const told = JSON.stringify(hooded(c, side)), men = [...CLUBS[c].members, ...CLUBS[c].bench!];
      for (const word of [CLUBS[c].club, CLUBS[c].short, CLUBS[c].synergy!, CLUBS[c].land!, ...men.map((p) => p.name!)]) expect(told, word).not.toContain(word);
    }
  });
  it('sends out the same men with the same way to play', () => {
    for (const c of all) { const h = hooded(c, 0); expect(h.style).toEqual(CLUBS[c].style); const m = createMatch(1, [h, hooded(c ? 0 : 1, 1)]); expect(m.players.slice(1, 9).map((p) => p.home)).toEqual(CLUBS[c].style!.posts); expect(h.members.map((p) => [p.role, p.number, p.home, p.attr])).toEqual(CLUBS[c].members.map((p) => [p.role, p.number, p.home, p.attr])); }
  });
  it('plays a match like any other: only the strength of the club is missing', () => {
    const plain = (c: number): Squad => ({ ...CLUBS[c], synergy: undefined, might: undefined });
    const end = (squads: [Squad, Squad]) => { const m = createMatch(11, squads); for (let i = 0; i < 4000; i++) step(m, aiInputs(m)); return JSON.stringify([m.score, m.rng, m.players.map((p) => [p.x, p.y])]); };
    expect(end([hooded(2, 0), hooded(4, 1)])).toBe(end([plain(2), plain(4)]));
  });
  it('says what it was, and how it has gone so far', () => {
    const was: Call[] = [[3, 3], [1, 5]]; expect(verdict([[3, 3], [1, 5]], [[0, 0], [2, 2], ...was])).toEqual({ title: 'ONE OF TWO', note: 'Yellow: VESPERA. Purple: ANVIL, not TARRAGONA. So far 3 of 4. Luck alone names one in six.' });
    expect(verdict([[0, 0], [1, 1]], [[0, 0], [1, 1]]).title).toBe('BOTH RIGHT'); expect(verdict([[0, 1], [1, 0]], [[0, 1], [1, 0]]).title).toBe('BOTH WRONG');
  });
  it('refuses what a store should not hold', () => {
    for (const bad of [undefined, null, 'x', {}, [1, 2], [[1]], [[0, 6]], [[-1, 0]], [['0', 1]]]) expect(honestCalls(bad)).toEqual([]);
    expect(honestCalls([[1, 2], 'x', [3, 3]])).toEqual([[1, 2], [3, 3]]); expect(honestCalls(Array.from({ length: KEPT + 9 }, () => [0, 0]))).toHaveLength(KEPT);
  });
});
describe('the way a club plays', () => {
  it('is its own, and said in a line that fits', () => {
    expect(new Set(CLUBS.map((c) => JSON.stringify(c.style))).size).toBe(CLUBS.length);
    for (const c of CLUBS) { expect(PLAYS[c.short], c.short).toBeTruthy(); expect(PLAYS[c.short].length).toBeLessThanOrEqual(60); } expect(HOODS).toHaveLength(2);
    for (const c of CLUBS) { expect(c.style!.posts, c.short).toHaveLength(8); for (const [x, y] of c.style!.posts!) { expect(Math.abs(x)).toBeLessThan(25); expect(Math.abs(y)).toBeLessThan(15.5); } }
  });
});
