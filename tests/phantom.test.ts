import { describe, expect, it, vi } from 'vitest';
import { GATE, aiInputs } from '../src/core/ai';
import { PLAYABLE, SHINKURO, invited, wordOn } from '../src/core/invited';
import { NO_INPUT, PHANTOM, SHUTTER, SHUTTERS, createMatch, dashOf, faceOff, shutterIn, step, synergy, type Input, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { ARCHETYPE, CLUBS, FREE, VESPERA, type Attributes } from '../src/core/squads';
import { ALL } from '../src/core/season';
import { drawn } from '../src/game/versus';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
const { bodyOf } = await import('../src/game/sculpt');

const twelve = [...SHINKURO.members, ...SHINKURO.bench!];
describe('Shinkuro Phantoms', () => {
  it('is nine men and three on the bench, with names nobody else has', () => {
    expect(SHINKURO.members.map((p) => p.role)).toEqual(['Goalkeeper', 'Tank', 'Disruptor', 'Disruptor', 'Playmaker', 'Disruptor', 'Striker', 'Striker', 'Striker']); expect(SHINKURO.bench).toHaveLength(3);
    const all = [...PLAYABLE.flatMap((c) => [...c.members, ...c.bench!]), ...FREE].map((p) => p.name); expect(new Set(all).size).toBe(all.length);
    expect(SHINKURO.members.filter((p) => p.star).map((p) => p.name)).toEqual(['Sato']); for (const p of twelve) expect(wordOn(p.name!), p.name).toBeTruthy();
  });
  it('is made by the same rules as the seventy-two', () => {
    const own = (p: (typeof twelve)[number]) => (Object.keys(p.attr) as (keyof Attributes)[]).map((k) => p.attr[k] - ARCHETYPE[p.role][k]), sum = (p: (typeof twelve)[number]) => own(p).reduce((a, b) => a + b, 0);
    for (const p of twelve) { expect(Math.max(...own(p)), p.name).toBeLessThanOrEqual(10); expect(Math.min(...own(p)), p.name).toBeLessThan(0); }
    for (const p of SHINKURO.members) if (p.star) expect(sum(p)).toBeGreaterThanOrEqual(10); else expect(Math.abs(sum(p)), p.name).toBeLessThanOrEqual(4); for (const p of SHINKURO.bench!) expect(sum(p), p.name).toBe(-4);
    expect(new Set(twelve.map((p) => JSON.stringify(p.attr))).size).toBe(12);
  });
  it('stands on twelve bodies, none of them that of the Vesperan with the same number, and has a portrait of each', () => {
    const l = twelve.map((p) => bodyOf(p.name!)); expect(l.every(Boolean)).toBe(true); expect(new Set(l.filter((_, i) => twelve[i].name !== 'Sato')).size).toBe(11);
    const theirs = [...VESPERA.members, ...VESPERA.bench!]; for (const p of twelve) if (!p.star) expect(bodyOf(p.name!), p.name).not.toBe(bodyOf(theirs.find((q) => q.number === p.number)!.name!));
    const there = Object.keys(import.meta.glob('../public/portraits/shinkuro/*.webp')); for (const p of [...twelve, ...FREE]) expect(there).toContain(`../public/portraits/shinkuro/${p.name!.toLowerCase()}.webp`);
  });
  it('stays out of the season and of the blind test', () => {
    expect(CLUBS).toHaveLength(6); expect(CLUBS as readonly unknown[]).not.toContain(SHINKURO); expect(PLAYABLE.map((_, i) => invited(i))).toEqual([false, false, false, false, false, false, true]);
    expect(ALL).toEqual([0, 1, 2, 3, 4, 5]);
    for (let i = 0; i < 200; i++) for (const c of drawn([0, 1], () => i / 200, CLUBS.length)) expect(c).toBeLessThan(6);
    expect(Array.from({ length: 200 }, (_, i) => drawn([0, 1], () => i / 200)).some((p) => p.includes(6))).toBe(true);
  });
});

/** Nobody about but one man of Shinkuro, a stride from the halfway line in the lane of a shutter, that many ticks before it closes. */
const lone = (before: number, way: 1 | -1 = 1, ball = false): Match => {
  const m = createMatch(3, [SHINKURO, VESPERA]); while (m.phase !== 'play') step(m, []);
  m.players.forEach((p, i) => { p.x = -25; p.y = i - 9; p.vx = p.vy = 0; p.mode = 'free'; }); const p = m.players[6]; p.x = -0.3 * way; p.y = SHUTTERS[1].y; p.vx = 7 * way;
  m.gate = SHUTTER.open - before; m.ball.owner = ball ? 6 : -1; if (!ball) { m.ball.x = 20; m.ball.y = 12; } m.active = 6; return m;
};
const run = (m: Match, way: number, ticks: number, seen: { late: boolean; by: number }[] = []) => { for (let i = 0; i < ticks; i++) { step(m, m.players.map((_, k): Input => (k === 6 ? { ...NO_INPUT, x: way, sprint: true } : NO_INPUT))); for (const e of m.events) if (e.type === 'dash') seen.push(e); } return seen; };
describe('Phantom Step', () => {
  it('speeds a man up through an open shutter, far more just before it closes, both ways, with the ball or without', () => {
    for (const way of [1, -1] as const) for (const ball of [false, true]) {
      const plain = lone(200, way, ball); expect(run(plain, way, 6)).toMatchObject([{ late: false, by: 6 }]); expect(dashOf(plain, plain.players[6])).toBeCloseTo(1 + PHANTOM.by);
      const late = lone(PHANTOM.late - 5, way, ball); expect(run(late, way, 6)).toMatchObject([{ late: true, by: 6 }]); expect(dashOf(late, late.players[6])).toBeCloseTo(1 + PHANTOM.lateBy);
      run(plain, way, 50); run(late, way, 50); expect(Math.abs(late.players[6].x)).toBeGreaterThan(Math.abs(plain.players[6].x) + 1);
    }
  });
  it('wears off', () => { for (const [before, lasts] of [[200, PHANTOM.for], [20, PHANTOM.lateFor]]) { const m = lone(before); run(m, 1, 6); run(m, 1, lasts - 10); expect(dashOf(m, m.players[6])).toBeGreaterThan(1); run(m, 1, 10); expect(dashOf(m, m.players[6])).toBe(1); } });
  it('stops him dead at a closed one, on his feet and no faster', () => { const m = lone(0); m.players[6].x = -1.5; expect(run(m, 1, 40)).toEqual([]); expect(m.players[6].x).toBeLessThan(0); expect(m.players[6].mode).toBe('free'); expect(dashOf(m, m.players[6])).toBe(1); });
  it('counts once each time the shutter opens', () => {
    const m = lone(380), seen: { late: boolean; by: number }[] = []; for (let i = 0; i < 4; i++) run(m, i % 2 ? -1 : 1, 30, seen); expect(seen).toHaveLength(1);
    const p = m.players[6]; p.x = -0.3; p.y = SHUTTERS[1].y; p.vx = 7; m.gate = SHUTTER.period * 2 - 2; run(m, 1, 40, seen); expect(seen).toHaveLength(2);
  });
  it('is not for the other club, and fades with the starters carried off', () => {
    const m = lone(200); m.players[6].x = -20; const q = m.players[15]; q.x = -0.3; q.y = SHUTTERS[0].y; q.vx = 7; const seen = run(m, 0, 10); expect(seen).toEqual([]); expect(dashOf(m, q)).toBe(1);
    const n = lone(200); run(n, 1, 6); const whole = dashOf(n, n.players[6]); n.lost[0] = 1; expect(dashOf(n, n.players[6])).toBeLessThan(whole); expect(synergy(n, 0)).toBeCloseTo(2 / 3);
    expect(createMatch(1, [CLUBS[0], CLUBS[3]]).phantom).toBeUndefined();
  });
});

describe('a club that lives round the shutters', () => {
  const settled = (): Match => { const m = createMatch(5, [SHINKURO, VESPERA]); while (m.phase !== 'play') step(m, []); m.players.forEach((p, i) => { if (p.team) { p.x = 27; p.y = i - 13; } p.vx = p.vy = 0; p.mode = 'free'; }); const c = m.players[4]; c.x = -10; c.y = 0; m.ball.owner = 4; m.active = 4; return m; };
  it('stands high, four men on the two lanes, and sends two men to the ball', () => {
    expect(createMatch(1, [SHINKURO, VESPERA]).players.slice(1, 9).map((p) => p.home)).toEqual(SHINKURO.style!.posts); expect(SHINKURO.style!.posts!.filter(([, y]) => Math.abs(Math.abs(y) - SHUTTERS[1].y) < 0.1)).toHaveLength(4); expect(SHINKURO.style!.press).toBe(true);
  });
  it('waits at the door, then goes through before it closes', () => {
    const m = settled(), p = m.players[3], i = p.home[1] < 0 ? 0 : 1; p.x = -4; p.y = SHUTTERS[i].y; m.gate = SHUTTER.open - GATE.wait + 1; let through = false;
    while (shutterIn(m, i) > GATE.go + 2) { const l = aiInputs(m); l[4] = NO_INPUT; step(m, l); expect(m.ball.owner).toBe(4); } expect(p.x).toBeLessThan(-1.5); expect(p.x).toBeGreaterThan(-4);
    while (shutterIn(m, i) > 0) { const l = aiInputs(m); l[4] = NO_INPUT; step(m, l); through ||= m.events.some((e) => e.type === 'dash' && e.by === 3 && e.late); } expect(through).toBe(true);
  });
  it('leaves the man of the person alone, and the man a pass is meant for', () => {
    const m = settled(), mine: Input = { ...NO_INPUT, x: -1 }; expect(play(m, mine)[4]).toBe(mine);
    const n = settled(); n.ball.owner = -1; n.ball.to = 3; n.ball.x = -20; n.ball.y = -8; n.ball.vx = n.ball.vy = 0; const p = n.players[3]; p.x = -14; p.y = -8; n.gate = SHUTTER.open - 100; expect(aiInputs(n)[3].x).toBeLessThan(0);
  });
  // A wide net, as in balance.test.ts. The fine measure is in intent/shinkuro-pilot-club.
  it('has a fair chance against the six', { timeout: 60_000 }, () => {
    let won = 0, n = 0; for (let s = 0; s < 8; s++) for (let c = 0; c < 6; c++) { const side = s % 2, m = faceOff(createMatch(70_000_00 + s * 10 + c, side ? [CLUBS[c], SHINKURO] : [SHINKURO, CLUBS[c]])); while (m.phase !== 'over') play(m); won += (1 + Math.sign(m.score[side] - m.score[1 - side])) / 2; n++; }
    expect(won / n).toBeGreaterThan(0.28); expect(won / n).toBeLessThan(0.75);
  });
});
