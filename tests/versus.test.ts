import { describe, expect, it } from 'vitest';
import { createMatch, step } from '../src/core/match';
import { CLUBS } from '../src/core/squads';
import { honestPair, LINES, restOf, starOf, STRENGTHS, turn } from '../src/game/versus';

const portraits = Object.keys(import.meta.glob('../public/portraits/*.webp'));
const all = CLUBS.map((_, i) => i);
describe('choosing the two clubs', () => {
  it('goes round every club but the one across the floor, both ways', () => {
    for (const other of all) for (const way of [1, -1]) {
      const from = (other + 1) % CLUBS.length, seen = new Set<number>(); let at = from;
      do { at = turn(at, other, way); expect(at).not.toBe(other); seen.add(at); } while (at !== from);
      expect(seen.size).toBe(CLUBS.length - 1);
    }
  });
  it('keeps a good pair and refuses the rest of what a store may hold', () => {
    expect(honestPair([4, 2])).toEqual([4, 2]);
    for (const bad of [undefined, null, 'x', [], [1], [2, 2], [0, 6], [-1, 0], [0.5, 1], ['0', 1], [0, 1, 2]]) expect(honestPair(bad)).toEqual([0, 1]);
  });
  it('has a portrait, a line and a strength for every club', () => {
    for (const c of all) { const name = starOf(c).name!; expect(portraits).toContain(`../public/portraits/${name.toLowerCase()}.webp`); expect(LINES[name], name).toBeTruthy(); expect(STRENGTHS[CLUBS[c].synergy!]).toBeTruthy(); }
  });
  it('never cuts a name in the middle of a word', () => { expect(all.map(restOf)).toEqual(['New Sheffield', 'Krasnometal', 'Dreadnoughts', 'Nightshift', 'Icebreakers', 'Bastion']); });
  it('sends out the two clubs asked for, whichever side they are on', () => {
    for (const a of all) for (const b of all) if (a !== b) {
      const m = createMatch(7, [CLUBS[a], CLUBS[b]]); for (let i = 0; i < 60; i++) step(m, []);
      expect(m.squads.map((s) => s.short)).toEqual([CLUBS[a].short, CLUBS[b].short]);
      expect(m.players.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y))).toBe(true);
    }
  });
});
