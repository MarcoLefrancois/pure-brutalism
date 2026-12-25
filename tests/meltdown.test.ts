import { describe, expect, it, vi } from 'vitest';
import { aiInputs } from '../src/core/ai';
import { AETHERIS, CINDERFALL, PLAYABLE, wordOn } from '../src/core/invited';
import { MELT, NO_INPUT, createMatch, faceOff, pressure, raging, step, type GameEvent, type Input, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { ARCHETYPE, CLUBS, FREE, VESPERA, type Attributes } from '../src/core/squads';
import { drawn } from '../src/game/versus';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
const { bodyOf } = await import('../src/game/sculpt');

const twelve = [...CINDERFALL.members, ...CINDERFALL.bench!], AT = PLAYABLE.indexOf(CINDERFALL);
describe('Cinderfall Furnace', () => {
  it('is nine men and three on the bench, with names nobody else has, a word and a body for each', () => {
    expect(CINDERFALL.members).toHaveLength(9); expect(CINDERFALL.bench).toHaveLength(3); expect(CINDERFALL.members.filter((p) => p.star).map((p) => [p.name, p.role])).toEqual([['Kowalski', 'Enforcer']]);
    const all = [...PLAYABLE.flatMap((c) => [...c.members, ...c.bench!]), ...FREE].map((p) => p.name); expect(new Set(all).size).toBe(all.length);
    expect(Object.keys(import.meta.glob('../public/sculpt/coral_*.webp'))).toHaveLength(24); for (const p of twelve) { expect(wordOn(p.name!), p.name).toBeTruthy(); expect(bodyOf(p.name!), p.name).toBeTruthy(); }
  });
  it('is made by the same rules as the others', () => {
    const own = (p: (typeof twelve)[number]) => (Object.keys(p.attr) as (keyof Attributes)[]).map((k) => p.attr[k] - ARCHETYPE[p.role][k]), sum = (p: (typeof twelve)[number]) => own(p).reduce((a, b) => a + b, 0);
    for (const p of twelve) { expect(Math.max(...own(p)), p.name).toBeLessThanOrEqual(10); expect(Math.min(...own(p)), p.name).toBeLessThan(0); }
    for (const p of CINDERFALL.members) if (p.star) expect(sum(p)).toBeGreaterThanOrEqual(10); else expect(Math.abs(sum(p)), p.name).toBeLessThanOrEqual(4); for (const p of CINDERFALL.bench!) expect(sum(p), p.name).toBe(-4);
    expect(new Set(twelve.map((p) => JSON.stringify(p.attr))).size).toBe(12);
  });
  it('stays out of the season and of the blind test', () => {
    expect(CLUBS).toHaveLength(6); expect(CLUBS as readonly unknown[]).not.toContain(CINDERFALL); for (let i = 0; i < 200; i++) expect(drawn([0, 1], () => i / 200, CLUBS.length)).not.toContain(AT);
    expect(Array.from({ length: 200 }, (_, i) => drawn([0, 1], () => i / 200)).some((p) => p.includes(AT))).toBe(true);
  });
});

/** Everybody asleep in a far corner, but for those a scene needs. Team 0 is Cinderfall and attacks to the right. */
const empty = (a = CINDERFALL, b = VESPERA): Match => {
  const m = createMatch(3, [a, b]); while (m.phase !== 'play') step(m, []); m.active = -1;
  m.players.forEach((p, i) => { p.x = p.team ? 28 : -28; p.y = (i % 9) * 1.7 - 13; p.vx = p.vy = 0; p.mode = 'free'; }); m.ball.owner = -1; m.ball.x = 0; m.ball.y = 15; m.ball.vx = m.ball.vy = 0; return m;
};
const put = (m: Match, i: number, x: number, y: number) => Object.assign(m.players[i], { x, y, vx: 0, vy: 0, mode: 'free', timer: 0 });
/** One charge from behind, that floors him. Returns what it cost him. */
const floor = (m: Match, by: number, on: number, mode: 'tackle' | 'slide' = 'tackle'): number => {
  put(m, on, 1.2, 0); put(m, by, 0, 0); const p = m.players[by], o = m.players[on], was = (o.energy = 100); m.freeze = 0; Object.assign(p, { mode, timer: 10, fx: 1, fy: 0, vx: 24, vy: 0 });
  step(m, []); expect(o.mode).toBe('down'); return was - o.energy;
};
const rest = (m: Match, n: number, seen: GameEvent[] = []) => { for (let i = 0; i < n; i++) { step(m, []); seen.push(...m.events); } return seen; };
const melts = (l: GameEvent[]) => l.flatMap((e) => (e.type === 'meltdown' ? [e.move] : []));
const boil = (m: Match, team: 0 | 1 = 0) => { m.melt!.falls[team] = MELT.falls; m.freeze = 0; step(m, []); expect(raging(m, team)).toBe(true); };

describe('Meltdown', () => {
  it('boils over at the last fall and not before, lasts its time, and starts again from nothing', () => {
    const m = empty(); for (let i = 1; i < MELT.falls; i++) { floor(m, 12, 3); expect(m.melt!.falls[0]).toBe(i); } expect(melts(rest(m, 40))).toEqual([]); expect(pressure(m, 0)).toBeCloseTo(1 - 1 / MELT.falls);
    floor(m, 12, 3); const seen: GameEvent[] = []; for (let i = 0; i < 40 && !raging(m, 0); i++) rest(m, 1, seen); expect(raging(m, 0)).toBe(true); expect(m.melt!.falls[0]).toBe(0);
    let ticks = 0; for (; raging(m, 0) && ticks < 999; ticks++) rest(m, 1, seen); expect(ticks).toBe(MELT.for); expect(melts(seen)).toEqual(['start', 'end']); expect(pressure(m, 0)).toBe(0);
  });
  it('counts a slide, not the men of the other club, nor what happens during a rage', () => {
    const m = empty(); floor(m, 12, 3, 'slide'); expect(m.melt!.falls).toEqual([1, 0]); floor(m, 3, 12); expect(m.melt!.falls).toEqual([1, 0]);
    boil(m); floor(m, 12, 3); expect(m.melt!.falls[0]).toBe(0);
    expect(createMatch(1, [CLUBS[0], AETHERIS]).melt).toBeUndefined();
  });
  it('does not count a man who takes the current by himself', () => { const m = empty(); put(m, 12, 1.2, 0); put(m, 3, 0, 0); m.ball.owner = 12; m.power[1][0] = m.power[1][1] = m.power[1][2] = 300; Object.assign(m.players[3], { mode: 'tackle', timer: 10, fx: 1, fy: 0, vx: 24 }); step(m, []); expect(m.players[3].mode).toBe('down'); expect(m.melt!.falls[0]).toBe(0); });
  it('is full at once when one of theirs is carried off, and waits for play to be on again', () => {
    for (const during of [false, true]) {
      let m = empty(); for (let s = 0; s < 400 && m.phase === 'play'; s++) { m = empty(); if (during) boil(m); m.rng = s * 7919 + 1; put(m, 3, 1.2, 0); put(m, 12, 0, 0); m.players[3].energy = 0; Object.assign(m.players[12], { mode: 'tackle', timer: 10, fx: 1, fy: 0, vx: 24 }); step(m, []); }
      expect(m.phase).toBe('injury'); expect(raging(m, 0)).toBe(false); expect(pressure(m, 0)).toBe(1); while (m.phase !== 'play') { expect(raging(m, 0)).toBe(false); step(m, []); } rest(m, 2); expect(raging(m, 0)).toBe(true); expect(m.lost[0]).toBe(1);
    }
  });
  it('is put out by a goal and by half time, which leave a rising pressure alone', () => {
    const scored = (m: Match) => { m.freeze = 0; Object.assign(m.ball, { owner: -1, x: 29.2, y: 0, z: 0.5, vx: 30, vy: 0, vz: 0, shooter: 4 }); put(m, 9, 20, 14); const l = rest(m, 20); expect(m.phase).toBe('goal'); return l; };
    const hot = empty(); boil(hot); expect(melts(scored(hot))).toEqual(['end']); expect(raging(hot, 0)).toBe(false); const warm = empty(); warm.melt!.falls[0] = 5; scored(warm); expect(warm.melt!.falls[0]).toBe(5);
    const late = empty(); boil(late); late.clock = 1; expect(melts(rest(late, 3))).toEqual(['end']); expect(late.phase).toBe('half');
    const half = empty(); half.melt!.falls[0] = 5; half.clock = 1; rest(half, 3); while (half.phase !== 'play') step(half, []); expect(half.melt!.falls[0]).toBe(5);
  });
  it('hits a fifth harder, less with each starter carried off, and like anybody else the rest of the time', () => {
    const cost = (lost: number, on: boolean, a = CINDERFALL) => { const m = empty(a); if (on) boil(m); m.lost[0] = lost; return floor(m, 3, 12); };
    const plain = cost(0, false); expect(plain).toBe(cost(0, false, { ...CINDERFALL, synergy: undefined })); [1, 2 / 3, 1 / 3, 0].forEach((k, lost) => expect(cost(lost, true) / plain).toBeCloseTo(1 + MELT.by * k, 5));
  });
});

describe('a club in a rage', () => {
  const scene = (): Match => { const m = empty(); [[-14, 0], [-8, -6], [2, 0], [-9, 0], [-8, 6], [6, -5], [-12, 8], [6, 5]].forEach(([x, y], i) => { put(m, i + 1, x, y); put(m, i + 10, x + 5, -y + 1); }); return m; };
  it('leaves its places for the men, two on one at the most, but for the keeper and the man on the ball', () => {
    const m = scene(); m.ball.owner = 5; m.ball.x = m.players[5].x; m.ball.y = m.players[5].y; boil(m); m.ball.owner = 5; const l = aiInputs(m), on = new Map<number, number>();
    for (const p of m.players.slice(1, 9)) { if (p.id === 5) continue; const i = l[p.id]; expect(i.strike || i.sprint || Math.hypot(i.x, i.y) > 0.3, p.name).toBeTruthy();
      const at = m.players.slice(10).map((o) => ({ id: o.id, c: ((o.x - p.x) * i.x + (o.y - p.y) * i.y) / (Math.hypot(o.x - p.x, o.y - p.y) * Math.hypot(i.x, i.y)) })).sort((a, b) => b.c - a.c)[0]; expect(at.c, p.name).toBeGreaterThan(0.85); on.set(at.id, (on.get(at.id) ?? 0) + 1); }
    expect(on.size).toBeGreaterThanOrEqual(4); /* The keeper does not know there is a rage. */ const keeper = aiInputs(structuredClone(m))[0]; m.melt!.left[0] = 0; expect(aiInputs(m)[0]).toEqual(keeper);
  });
  it('leaves my man to me', () => { const m = scene(); boil(m); m.active = 3; const p = m.players[3], x = p.x; for (let i = 0; i < 30; i++) step(m, m.players.map((_, k): Input => (k === 3 ? { ...NO_INPUT, x: -1 } : NO_INPUT))); expect(p.x).toBeLessThan(x - 1); });
  // A wide net, as in phantom.test.ts. The fine measure is in intent/second-division.
  it('has a fair chance, boils over a few times, and then mostly hits men without the ball', { timeout: 60_000 }, () => {
    let won = 0, n = 0, rages = 0, hits = 0, off = 0;
    for (let s = 0; s < 6; s++) for (let c = 0; c < AT; c++) { const side = (s % 2) as 0 | 1, m = faceOff(createMatch(90_000_00 + s * 10 + c, side ? [PLAYABLE[c], CINDERFALL] : [CINDERFALL, PLAYABLE[c]]));
      while (m.phase !== 'over') { const hot = raging(m, side); play(m); for (const e of m.events) { if (e.type === 'meltdown' && e.move === 'start') rages++; if (e.type === 'tackle' && hot && m.players[e.by].team === side && m.players[e.victim].mode === 'down') { hits++; if (!e.stripped) off++; } } }
      won += (1 + Math.sign(m.score[side] - m.score[1 - side])) / 2; n++; }
    expect(won / n).toBeGreaterThan(0.3); expect(won / n).toBeLessThan(0.72); expect(rages / n).toBeGreaterThan(2); expect(rages / n).toBeLessThan(6); expect(off / hits).toBeGreaterThan(0.6);
  });
});
