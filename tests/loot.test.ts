import { describe, expect, it } from 'vitest';
import { createMatch, step, type Match } from '../src/core/match';
import { BULWARK, COIN, COIN_WORTH, GAUNTLETS, GREAVES, PIECES, PLACES, loot, shed, stock } from '../src/core/loot';
import { BOILERMEN } from '../src/core/squads';
import { bill, paid } from '../src/core/purse';
import { bout, kickOff, start } from '../src/core/season';
import { play } from '../src/core/session';

const floor = (coins = true): Match => { const m = createMatch(7); m.loot = stock(coins); m.phase = 'play'; for (const p of m.players) { p.x = 0; p.y = 16; } return m; };
const lay = (m: Match, i: 0 | 1, kind: number, place = 0) => { m.loot!.items[i] = { kind, place, age: 5, wait: 0 }; };
/** One man charges another who stands still, right in front of him. */
const charge = (m: Match, by: number, on: number) => {
  m.players.forEach((p, i) => { p.x = -25 + i; p.y = 15; p.mode = 'free'; });
  Object.assign(m.players[by], { x: 5, y: 0, vx: 17, vy: 0, fx: 1, fy: 0, mode: 'tackle', timer: 12 }); Object.assign(m.players[on], { x: 6.4, y: 0, vx: 0, vy: 0 });
  Object.assign(m.ball, { x: -20, y: -10, owner: -1 }); step(m, []); return m.events;
};

describe('credits and armour on the floor', () => {
  it('has none outside a season, coins in the league, and only armour in the final', () => {
    expect(createMatch(1).loot).toBeUndefined();
    const s = start(3), b = bout(s, 0); expect(kickOff(b).loot?.coins).toBe(true);
    const m = kickOff({ ...b, coins: false }); let coins = 0, pieces = 0;
    while (m.phase !== 'over') { play(m); for (const e of m.events) if (e.type === 'loot' && e.move === 'up') { if (e.kind === COIN) coins++; else pieces++; } }
    expect(coins).toBe(0); expect(pieces).toBeGreaterThan(0);
  });
  it('gives the coin to whoever walks over it, and never two things in one place', () => {
    const m = floor(); lay(m, 0, COIN); Object.assign(m.players[12], PLACES[0]); m.events = []; loot(m, m.players);
    expect(m.events).toEqual([expect.objectContaining({ type: 'loot', move: 'taken', kind: COIN, team: 1, by: 12 })]); expect(m.loot!.items[0].place).toBe(-1);
    for (let i = 0; i < 20000; i++) { loot(m, []); const [a, b] = m.loot!.items; if (a.place >= 0) expect(a.place).not.toBe(b.place); }
  });
  it('lends its strength and takes back exactly that', () => {
    for (const kind of [GREAVES, GAUNTLETS]) {
      const m = floor(), p = m.players[7], was = { ...p.attr }; lay(m, 1, kind); Object.assign(p, PLACES[0]); loot(m, m.players);
      expect(p.piece).toBe(kind); for (const [k, v] of Object.entries(PIECES[kind].gain)) expect(p.attr[k as keyof typeof was]).toBe(was[k as keyof typeof was] + v);
      expect(BOILERMEN.members[7].attr).toEqual(was); shed(m, p); expect(p.attr).toEqual(was); expect(p.piece).toBeUndefined();
    }
  });
  it('allows one piece at a time', () => {
    const m = floor(), p = m.players[7]; p.piece = GREAVES; p.bare = p.attr; lay(m, 1, BULWARK); Object.assign(p, PLACES[0]); m.events = []; loot(m, m.players);
    expect(m.events).toEqual([]); expect(m.loot!.items[1].place).toBe(0);
  });
  it('is knocked off by the first tackle, and only the plate spares the man', () => {
    for (const kind of [BULWARK, GREAVES, GAUNTLETS]) {
      const m = floor(), o = m.players[7]; o.piece = kind; o.bare = o.attr; const e = charge(m, 11, 7);
      expect(e.some((q) => q.type === 'tackle' && q.victim === 7)).toBe(true); expect(e.some((q) => q.type === 'loot' && q.move === 'lost')).toBe(true);
      expect(o.piece).toBeUndefined(); if (kind === BULWARK) expect(o.energy).toBe(100); else expect(o.energy).toBeLessThan(100);
    }
  });
  it('never carries off a spent man who wears the plate', () => {
    for (let i = 0; i < 60; i++) { const m = floor(), o = m.players[7]; m.rng = i; o.energy = 0; o.hurt = true; o.piece = BULWARK; o.bare = o.attr; charge(m, 11, 7); expect(m.phase).toBe('play'); }
  });
  it('pays each club for its own coins', () => {
    const s = start(3), m = kickOff(bout(s, 0)); void m;
    const r = { day: 1, home: 0, away: 1, score: [0, 0], goals: [0, 0], hurt: [], coins: [3, 0] } as unknown as Parameters<typeof bill>[0], none = { ...r, coins: undefined } as typeof r;
    expect(paid(bill(r, 0)) - paid(bill(none, 0))).toBe(3 * COIN_WORTH); expect(paid(bill(r, 1))).toBe(paid(bill(none, 1)));
  });
});
