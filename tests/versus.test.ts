import { describe, expect, it } from 'vitest';
import { createMatch, step } from '../src/core/match';
import { MANIACS, NEWEST, PLAYABLE } from '../src/core/invited';
import { drawn, honestPair, LINES, opening, restOf, starOf, STRENGTHS, turn } from '../src/game/versus';

const portraits = Object.keys(import.meta.glob('../public/portraits/*.webp'));
const all = PLAYABLE.map((_, i) => i);
describe('choosing the two clubs', () => {
  it('goes round every club but the one across the floor, both ways', () => {
    for (const other of all) for (const way of [1, -1]) {
      const from = (other + 1) % PLAYABLE.length, seen = new Set<number>(); let at = from;
      do { at = turn(at, other, way); expect(at).not.toBe(other); seen.add(at); } while (at !== from);
      expect(seen.size).toBe(PLAYABLE.length - 1);
    }
  });
  it('keeps a good pair and refuses the rest of what a store may hold', () => {
    expect(honestPair([4, 2])).toEqual([4, 2]);
    for (const bad of [undefined, null, 'x', [], [1], [2, 2], [0, 12], [-1, 0], [0.5, 1], ['0', 1], [0, 1, 2]]) expect(honestPair(bad)).toEqual([0, NEWEST]);
  });
  it('opens WATCH on the Boilermen against the newest club, and KICK OFF on my club against it', () => {
    expect(PLAYABLE[NEWEST].short).toBe('OAKHAVEN');
    for (const mine of all) {
      expect(opening(mine, true)).toEqual([0, NEWEST]);
      expect(opening(mine, false)).toEqual(mine === NEWEST ? [NEWEST, 0] : [mine, NEWEST]);
    }
  });
  it('draws any two clubs but the two that have just met', () => {
    for (const a of all) for (const b of all) if (a !== b) {
      const n = PLAYABLE.length * (PLAYABLE.length - 1) - 2, seen = new Set(Array.from({ length: n }, (_, i) => drawn([a, b], () => (i + 0.5) / n).join()));
      expect(seen.size).toBe(n); expect(seen.has(`${a},${b}`)).toBe(false); expect(seen.has(`${b},${a}`)).toBe(false);
      for (const p of seen) { const [x, y] = p.split(',').map(Number); expect(honestPair([x, y])).toEqual([x, y]); expect(x).not.toBe(y); }
    }
    expect(drawn([0, 1], () => 0.999999)).toBeDefined();
  });
  it('has a portrait, a line and a strength for every club', () => {
    for (const c of all) { const name = starOf(c).name!; if (PLAYABLE[c] === MANIACS) { expect(LINES[name], 'on trial: the logo stands in').toBeUndefined(); expect(STRENGTHS.Reboot).toBeTruthy(); continue; } expect(portraits).toContain(`../public/portraits/${name.toLowerCase()}.webp`); expect(LINES[name], name).toBeTruthy(); expect(STRENGTHS[PLAYABLE[c].synergy!]).toBeTruthy(); }
  });
  it('never cuts a name in the middle of a word', () => { expect(all.map(restOf)).toEqual(['New Sheffield', 'Krasnometal', 'Dreadnoughts', 'Nightshift', 'Icebreakers', 'Bastion', 'Phantoms', 'Razors', 'Furnace', 'Strays', 'Sentinels', 'Cyber']); });
  it('sends out the two clubs asked for, whichever side they are on', () => {
    for (const a of all) for (const b of all) if (a !== b) {
      const m = createMatch(7, [PLAYABLE[a], PLAYABLE[b]]); for (let i = 0; i < 60; i++) step(m, []);
      expect(m.squads.map((s) => s.short)).toEqual([PLAYABLE[a].short, PLAYABLE[b].short]);
      expect(m.players.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y))).toBe(true);
    }
  });
});
