import { describe, expect, it, vi } from 'vitest';
import { aiInputs } from '../src/core/ai';
import { HELP, bankTo } from '../src/core/bank';
import { AETHERIS, PLAYABLE, SHINKURO, wordOn } from '../src/core/invited';
import { ARENA, BALL_R, GEOMETRY, NO_INPUT, createMatch, faceOff, passOf, shotOf, step, type Input, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { ARCHETYPE, CLUBS, FREE, VESPERA, type Attributes } from '../src/core/squads';
import { defaultTuning } from '../src/core/tuning';
import { drawn } from '../src/game/versus';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
const { bodyOf } = await import('../src/game/sculpt');

const twelve = [...AETHERIS.members, ...AETHERIS.bench!], AT = PLAYABLE.indexOf(AETHERIS);
describe('Aetheris Razors', () => {
  it('is nine men and three on the bench, with names nobody else has, a word and a body for each', () => {
    expect(AETHERIS.members).toHaveLength(9); expect(AETHERIS.bench).toHaveLength(3); expect(AETHERIS.members.filter((p) => p.star).map((p) => p.name)).toEqual(['Takahashi']);
    const all = [...PLAYABLE.flatMap((c) => [...c.members, ...c.bench!]), ...FREE].map((p) => p.name); expect(new Set(all).size).toBe(all.length);
    const there = Object.keys(import.meta.glob('../public/sculpt/mint_*.webp')); expect(there).toHaveLength(24);
    for (const p of twelve) { expect(wordOn(p.name!), p.name).toBeTruthy(); expect(bodyOf(p.name!), p.name).toBeTruthy(); }
  });
  it('stands on twelve bodies, none of them that of the rival with the same number, and has a portrait of each but the star', () => {
    // Takahashi borrows a body and shows no portrait until Marco has drawn him.
    const l = twelve.map((p) => bodyOf(p.name!)); expect(l.every(Boolean)).toBe(true); expect(new Set(l).size).toBe(12); const theirs = [...SHINKURO.members, ...SHINKURO.bench!]; for (const p of twelve) if (!p.star) expect(bodyOf(p.name!), p.name).not.toBe(bodyOf(theirs.find((q) => q.number === p.number)!.name!));
    const there = Object.keys(import.meta.glob('../public/portraits/aetheris/*.webp')); for (const p of [...twelve, ...FREE]) if (!p.star) expect(there).toContain(`../public/portraits/aetheris/${p.name!.toLowerCase()}.webp`);
  });
  it('is made by the same rules as the others', () => {
    const own = (p: (typeof twelve)[number]) => (Object.keys(p.attr) as (keyof Attributes)[]).map((k) => p.attr[k] - ARCHETYPE[p.role][k]), sum = (p: (typeof twelve)[number]) => own(p).reduce((a, b) => a + b, 0);
    for (const p of twelve) { expect(Math.max(...own(p)), p.name).toBeLessThanOrEqual(10); expect(Math.min(...own(p)), p.name).toBeLessThan(0); }
    for (const p of AETHERIS.members) if (p.star) expect(sum(p)).toBeGreaterThanOrEqual(10); else expect(Math.abs(sum(p)), p.name).toBeLessThanOrEqual(4); for (const p of AETHERIS.bench!) expect(sum(p), p.name).toBe(-4);
    expect(new Set(twelve.map((p) => JSON.stringify(p.attr))).size).toBe(12);
  });
  it('stays out of the season and of the blind test', () => {
    expect(CLUBS).toHaveLength(6); expect(CLUBS as readonly unknown[]).not.toContain(AETHERIS); for (let i = 0; i < 200; i++) expect(drawn([0, 1], () => i / 200, CLUBS.length)).not.toContain(AT);
    expect(Array.from({ length: 200 }, (_, i) => drawn([0, 1], () => i / 200)).some((p) => p.includes(AT))).toBe(true);
  });
});

/** Everybody asleep in a far corner, but for those a scene needs. Team 0 is Aetheris and attacks to the right. */
const empty = (a = AETHERIS, b = VESPERA): Match => {
  const m = createMatch(3, [a, b]); while (m.phase !== 'play') step(m, []); m.active = -1;
  m.players.forEach((p, i) => { p.x = p.team ? 28 : -28; p.y = (i % 9) * 1.4 - 15; p.vx = p.vy = 0; p.mode = 'free'; }); m.ball.owner = -1; m.ball.vx = m.ball.vy = 0; return m;
};
const put = (m: Match, i: number, x: number, y: number) => { m.players[i].x = x; m.players[i].y = y; };
/** The ball in his hands, where he is. */
const hold = (m: Match, i: number) => { const p = m.players[i]; m.ball.owner = i; m.ball.x = p.x; m.ball.y = p.y; };
/** Thrown by that man, from there, that way. Returns the speeds just after each wall, and what was announced. */
const thrown = (m: Match, by: number, x: number, y: number, dx: number, dy: number, speed: number, ticks = 90) => {
  put(m, by, x, y); hold(m, by); const n = Math.hypot(dx, dy), after: number[] = [], before: number[] = []; let banks = 0;
  for (let i = 0; i < ticks && after.length < 3; i++) {
    step(m, m.players.map((_, k): Input => (k === by && !i ? { ...NO_INPUT, kick: { x: dx / n, y: dy / n, speed, lob: false } } : NO_INPUT)));
    for (const e of m.events) { if (e.type === 'wall') { before.push(e.speed); after.push(Math.hypot(m.ball.vx, m.ball.vy)); } if (e.type === 'bank') banks++; }
  }
  return { before, after, banks };
};
describe('Perfect Geometry', () => {
  it('gives back more than the wall took, on the sides and at the ends, once for each throw', () => {
    for (const [x, y, dx, dy] of [[9, 8, 0.4, 1], [9, -8, 0.4, -1], [22, 12, 1, 0.1], [-20, 12, -1, 0.1]]) {
      const { before, after, banks } = thrown(empty(), 4, x, y, dx, dy, 30); expect(after[0] / before[0]).toBeCloseTo(1 + GEOMETRY.by, 2); expect(banks).toBe(1);
    }
    const twice = thrown(empty(), 4, 4, 14, 0.05, 1, 34, 200); expect(twice.after.length).toBeGreaterThan(1); expect(twice.after[1]).toBeLessThan(twice.before[1]); expect(twice.banks).toBe(1);
  });
  it('never goes past the limit of a pylon', () => { const { before, after } = thrown(empty(), 4, 9, 14, 0.2, 1, 38); expect(before[0]).toBeGreaterThan(36); expect(after[0]).toBeLessThanOrEqual(GEOMETRY.top + 0.01); });
  it('is not for the other club, and fades with the starters carried off', () => {
    const theirs = thrown(empty(), 13, 9, 8, 0.4, 1, 30); expect(theirs.after[0]).toBeLessThan(theirs.before[0]); expect(theirs.banks).toBe(0);
    const m = empty(); m.lost[0] = 1; const less = thrown(m, 4, 9, 8, 0.4, 1, 30); expect(less.after[0] / less.before[0]).toBeCloseTo(1 + (GEOMETRY.by * 2) / 3, 2);
    m.lost[0] = 3; const none = thrown(m, 4, 9, 8, 0.4, 1, 30); expect(none.after[0]).toBeLessThan(none.before[0]);
    expect(createMatch(1, [CLUBS[0], CLUBS[3]]).geometry).toBeUndefined();
  });
  it('leaves the ball to whoever takes it', () => {
    for (const who of [6, 15]) { const m = empty(); put(m, who, 11, 12); let got = -1; const seen = () => { for (const e of m.events) if (e.type === 'pickup') got = e.by; };
      put(m, 4, 3, 10); hold(m, 4); const way = bankTo(m, 0, [], 11, 12, 0, 0, 16, defaultTuning)!; step(m, m.players.map((_, k): Input => (k === 4 ? { ...NO_INPUT, kick: { x: way.dx, y: way.dy, speed: 16, lob: false } } : NO_INPUT)));
      for (let i = 0; i < 120 && got < 0; i++) { step(m, []); seen(); } expect(got).toBe(who); }
  });
  it('finds the way round to a man, faster steel and slowing ball included', () => {
    const m = empty(); put(m, 4, -4, 2); hold(m, 4); const w = bankTo(m, 0, [], 9, 3, 0, 0, 33, defaultTuning)!; expect(w).toBeDefined(); let near = 99, at = 0;
    step(m, m.players.map((_, k): Input => (k === 4 ? { ...NO_INPUT, kick: { x: w.dx, y: w.dy, speed: 33, lob: false } } : NO_INPUT)));
    for (let i = 1; i < 150; i++) { step(m, []); const d = Math.hypot(m.ball.x - 9, m.ball.y - 3); if (d < near) { near = d; at = i / 60; } } expect(near).toBeLessThan(0.8); expect(Math.abs(at - w.time)).toBeLessThan(0.1);
  });
});

describe('a club that plays off the walls', () => {
  const scene = (closed: boolean): Match => { const m = empty(); /* Nothing left to win on the walls. */ m.breakers.fill(0); m.springs.fill(9999); put(m, 4, -4, 4); put(m, 6, 11, 4); hold(m, 4); if (closed) { put(m, 12, 2, 4); put(m, 13, -2, 1.5); } else put(m, 13, -2.2, 0.5); return m; };
  const thrownBy = (m: Match) => { for (let i = 0; i < 90; i++) { const l = aiInputs(m); if (l[4].kick) return l[4].kick; step(m, []); } return undefined; };
  it('goes round when the straight line is closed, straight when it is open', () => { expect(thrownBy(scene(true))?.bank?.to).toBe(6); const k = thrownBy(scene(false)); expect(k).toBeDefined(); expect(k!.bank).toBeUndefined(); });
  it('sends the mate where the ball will be, not where it is', () => {
    const m = empty(); put(m, 6, 11, 0); put(m, 4, -4, 4); m.ball.owner = -1; m.ball.shooter = 4; m.ball.x = -2; m.ball.y = 6; m.ball.vx = 20; m.ball.vy = 22; m.geometry = { fresh: true, to: 6, x: 16, y: 2 };
    expect(aiInputs(m)[6].x).toBeGreaterThan(0.5);
  });
  // A wide net, as in phantom.test.ts. The fine measure is in intent/second-division.
  it('has a fair chance, and finds mates by the wall far more than anybody', { timeout: 60_000 }, () => {
    let won = 0, n = 0; const mates = [0, 0];
    for (let s = 0; s < 6; s++) for (let c = 0; c < AT; c++) { const side = s % 2, m = faceOff(createMatch(80_000_00 + s * 10 + c, side ? [PLAYABLE[c], AETHERIS] : [AETHERIS, PLAYABLE[c]])); let by = -1, wall = false;
      while (m.phase !== 'over') { play(m); for (const e of m.events) { if (e.type === 'shot') { by = e.by; wall = false; } if (e.type === 'wall') wall = true; if (e.type === 'pickup') { if (wall && by >= 0 && e.by !== by && m.players[by].team === m.players[e.by].team) mates[+(m.players[by].team !== side)]++; by = -1; } } }
      won += (1 + Math.sign(m.score[side] - m.score[1 - side])) / 2; n++; }
    expect(won / n).toBeGreaterThan(0.3); expect(won / n).toBeLessThan(0.75); expect(mates[0]).toBeGreaterThan(mates[1] * 3);
  });
});

describe('the help a person gets', () => {
  const looking = (off: number, more?: (m: Match) => void) => {
    const m = empty(); put(m, 4, -4, 8); put(m, 6, 6, 0); m.active = 4; m.ball.owner = 4; const p = m.players[4]; more?.(m);
    let a = Math.PI / 3; for (let i = 0; i < 8; i++) { p.fx = Math.cos(a); p.fy = Math.sin(a); m.ball.x = p.x + p.fx * 0.75; m.ball.y = p.y + p.fy * 0.75; const w = bankTo(m, 0, [], 6, 0, 0, 0, HELP.speed, defaultTuning, (_, dy) => dy > 0)!; a = Math.atan2(w.dy, w.dx); }
    a += (off * Math.PI) / 180; p.fx = Math.cos(a); p.fy = Math.sin(a); m.ball.x = p.x + p.fx * 0.75; m.ball.y = p.y + p.fy * 0.75; return { m, p, kick: passOf(m, p, false, defaultTuning) };
  };
  it('puts right a pass at the steel that was nearly good, and leaves alone one that was not', () => {
    const near = looking(6.5); expect(near.kick.bank?.to).toBe(6); expect(near.kick.x * near.p.fx + near.kick.y * near.p.fy).toBeGreaterThan(HELP.cos - 1e-9);
    const far = looking(10); expect(far.kick.bank).toBeUndefined(); expect(far.kick.x).toBeCloseTo(far.p.fx); expect(far.kick.y).toBeCloseTo(far.p.fy);
  });
  it('comes after the straight pass, and never touches a shot', () => {
    const straight = looking(0, (m) => put(m, 7, 0, 14)); expect(straight.kick.to).toBe(7); expect(straight.kick.bank).toBeUndefined();
    const { m, p } = looking(4), shot = shotOf(m, p, NO_INPUT, defaultTuning); expect(shot.bank).toBeUndefined(); expect(Math.abs(p.y)).toBeLessThan(ARENA.halfY - BALL_R);
  });
  it('is for the man of the person only, and only at Aetheris', () => { const { m, p } = looking(0); m.active = -1; expect(passOf(m, p, false, defaultTuning).bank).toBeUndefined(); const n = createMatch(1, [VESPERA, AETHERIS]); while (n.phase !== 'play') step(n, []); n.active = 4; const q = n.players[4]; n.ball.owner = 4; for (let d = 0; d < 32; d++) { q.fx = Math.cos(d / 5); q.fy = Math.sin(d / 5); expect(passOf(n, q, false, defaultTuning).bank).toBeUndefined(); } });
});
