import { describe, expect, it, vi } from 'vitest';
import { aiInputs } from '../src/core/ai';
import { DUSTHAVEN, PLAYABLE, wordOn } from '../src/core/invited';
import { NO_INPUT, createMatch, faceOff, keeping, step, synergy, unkept, type GameEvent, type Input, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { ARCHETYPE, CLUBS, FREE, VESPERA, type Attributes } from '../src/core/squads';
import { drawn } from '../src/game/versus';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
const { bodyOf } = await import('../src/game/sculpt');

const twelve = [...DUSTHAVEN.members, ...DUSTHAVEN.bench!], AT = PLAYABLE.indexOf(DUSTHAVEN);
describe('Dusthaven Strays', () => {
  it('is nine men and three on the bench, with names nobody else has, a word and a body for each', () => {
    expect(DUSTHAVEN.members).toHaveLength(9); expect(DUSTHAVEN.bench).toHaveLength(3); expect(DUSTHAVEN.members.filter((p) => p.star).map((p) => [p.name, p.role])).toEqual([['Miller', 'Striker']]);
    const all = [...PLAYABLE.flatMap((c) => [...c.members, ...c.bench!]), ...FREE].map((p) => p.name); expect(new Set(all).size).toBe(all.length);
    expect(Object.keys(import.meta.glob('../public/sculpt/sodium_*.webp'))).toHaveLength(24); for (const p of twelve) { expect(wordOn(p.name!), p.name).toBeTruthy(); expect(bodyOf(p.name!), p.name).toBeTruthy(); }
  });
  it('is made by the same rules as the others', () => {
    const own = (p: (typeof twelve)[number]) => (Object.keys(p.attr) as (keyof Attributes)[]).map((k) => p.attr[k] - ARCHETYPE[p.role][k]), sum = (p: (typeof twelve)[number]) => own(p).reduce((a, b) => a + b, 0);
    for (const p of twelve) { expect(Math.max(...own(p)), p.name).toBeLessThanOrEqual(10); expect(Math.min(...own(p)), p.name).toBeLessThan(0); }
    for (const p of DUSTHAVEN.members) if (p.star) expect(sum(p)).toBeGreaterThanOrEqual(10); else expect(Math.abs(sum(p)), p.name).toBeLessThanOrEqual(4); for (const p of DUSTHAVEN.bench!) expect(sum(p), p.name).toBe(-4);
    expect(new Set(twelve.map((p) => JSON.stringify(p.attr))).size).toBe(12);
  });
  it('stays out of the season and of the blind test', () => {
    expect(CLUBS).toHaveLength(6); expect(CLUBS as readonly unknown[]).not.toContain(DUSTHAVEN); for (let i = 0; i < 200; i++) expect(drawn([0, 1], () => i / 200, CLUBS.length)).not.toContain(AT);
    expect(Array.from({ length: 200 }, (_, i) => drawn([0, 1], () => i / 200)).some((p) => p.includes(AT))).toBe(true);
  });
});

/** Everybody asleep in a far corner, but for the keepers and those a scene needs. Team 0 is Dusthaven and attacks to the right. */
const empty = (a = DUSTHAVEN, b = VESPERA): Match => {
  const m = createMatch(3, [a, b]); while (m.phase !== 'play') step(m, []); m.active = -1;
  m.players.forEach((p, i) => { p.x = p.team ? 28 : -28; p.y = i % 9 ? (i % 9) * 1.7 - 13 : 0; p.vx = p.vy = 0; p.mode = 'free'; }); m.ball.owner = -1; m.ball.x = 0; m.ball.y = 15; m.ball.vx = m.ball.vy = 0; return m;
};
const put = (m: Match, i: number, x: number, y: number) => Object.assign(m.players[i], { x, y, vx: 0, vy: 0, mode: 'free', timer: 0 });
const rest = (m: Match, n: number, seen: GameEvent[] = [], cmds: Input[] = []) => { for (let i = 0; i < n; i++) { step(m, cmds); seen.push(...m.events); } return seen; };
const moves = (l: GameEvent[]) => l.flatMap((e) => (e.type === 'gamble' ? [e.move] : []));
/** Behind by ten with this many seconds left. */
const behind = (left: number, m = empty()): Match => { m.score[1] = m.score[0] + 10; m.clock = left * 60; return m; };
const gone = (): Match => { const m = behind(19); rest(m, 1); expect(m.gamble!.out).toEqual([true, false]); return m; };

describe('Nothing to Lose', () => {
  it('starts at twenty seconds and not before, in both halves, only when they are behind, never in overtime', () => {
    for (const half of [1, 2] as const) {
      const m = behind(21); m.half = half; expect(moves(rest(m, 58))).toEqual([]); expect(synergy(m, 0)).toBe(0); expect(moves(rest(m, 4))).toEqual(['start']); expect(synergy(m, 0)).toBe(1); expect(m.gamble!.out[0]).toBe(true);
    }
    const level = behind(19); level.score[1] = level.score[0]; expect(moves(rest(level, 60))).toEqual([]); const over = behind(19); over.half = 3; expect(moves(rest(over, 60))).toEqual([]);
    expect(createMatch(1, [CLUBS[0], VESPERA]).gamble).toBeUndefined();
  });
  it('can start later, when the others go in front', () => { const m = behind(10); m.score[1] = m.score[0]; expect(moves(rest(m, 5))).toEqual([]); m.score[1] += 2; expect(moves(rest(m, 5))).toEqual(['start']); });
  it('ends when they are level again, and at half time, with one event each time', () => {
    const m = gone(); m.score[0] = m.score[1]; expect(moves(rest(m, 90))).toEqual(['end']); expect(keeping(m, m.players[0])).toBe(true);
    const late = behind(1); const l = rest(late, 70); expect(moves(l)).toEqual(['start', 'end']); expect(late.phase).toBe('half');
  });
  it('sends him home for a goal, and out again from his own goal', () => {
    const m = gone(); put(m, 0, 5, -5); Object.assign(m.ball, { owner: -1, x: 29.2, y: 0, z: 0.5, vx: 30, vy: 0, vz: 0, shooter: 4 }); put(m, 9, 20, 14); expect(moves(rest(m, 20))).toEqual(['end']); expect(m.phase).toBe('goal');
    m.score[1] = m.score[0] + 10; const seen: GameEvent[] = []; while (m.phase !== 'play') { expect(m.gamble!.out[0]).toBe(false); rest(m, 1, seen); } expect(m.players[0].x).toBeLessThan(-20); rest(m, 2, seen); expect(moves(seen)).toEqual(['start']);
  });
  it('is a third shorter with each starter carried off', () => {
    [20, 40 / 3, 20 / 3].forEach((s, lost) => { const before = behind(s + 0.5); before.lost[0] = lost; expect(moves(rest(before, 10)), `${lost} lost`).toEqual([]); const after = behind(s - 0.1); after.lost[0] = lost; expect(moves(rest(after, 2)), `${lost} lost`).toEqual(['start']); });
    const none = behind(3); none.lost[0] = 3; expect(moves(rest(none, 170))).toEqual([]);
  });
  it('makes a player of him: he goes past halfway, and no longer saves what hits him', () => {
    const m = gone(); m.ball.x = 20; m.ball.y = 10; put(m, 12, 20, 10); m.ball.owner = 12; let far = -30;
    for (let i = 0; i < 540 && m.gamble!.out[0]; i++) { m.clock = 900; m.players.forEach((p) => { if (p.id) { p.vx = p.vy = 0; } }); const l = aiInputs(m); step(m, m.players.map((_, k) => (k ? NO_INPUT : l[0]))); far = Math.max(far, m.players[0].x); }
    expect(far).toBeGreaterThan(0); expect(unkept(m, 0)).toBe(true);
    const save = (out: boolean) => { const g = out ? gone() : empty(); put(g, 0, -20, 0); Object.assign(g.ball, { owner: -1, x: -17, y: 0, z: 0.9, vx: -24, vy: 0, vz: 0, shooter: 12 }); return rest(g, 12).some((e) => e.type === 'save'); };
    expect(save(false)).toBe(true); expect(save(true)).toBe(false);
  });
  it('counts as an empty goal until he is back', () => { const m = gone(); put(m, 0, 0, 0); m.score[0] = m.score[1]; rest(m, 1); expect(keeping(m, m.players[0])).toBe(true); expect(unkept(m, 0)).toBe(true); put(m, 0, -28, 0); expect(unkept(m, 0)).toBe(false); expect(unkept(m, 1)).toBe(false); });
  it('never takes my man from me, and never gives me the keeper', () => {
    const m = gone(); put(m, 3, -10, 0); m.active = 3; const x = m.players[3].x; for (let i = 0; i < 30; i++) { play(m, { ...NO_INPUT, x: -1 }); expect(m.active).not.toBe(0); } expect(m.players[3].x).toBeLessThan(x - 1);
  });
  it('makes the others shoot from further out, at an empty goal only', () => {
    const shoots = (out: boolean) => { const m = out ? gone() : empty(); for (let i = 1; i < 9; i++) put(m, i, 20, i - 14); if (out) put(m, 0, 20, -14); put(m, 16, -4, 0); let shot = false; for (let i = 0; i < 90 && !shot; i++) { m.ball.owner = 16; m.clock = 900; Object.assign(m.players[16], { x: -4, y: 0 }); const l = aiInputs(m); step(m, m.players.map((_, k) => (k === 16 ? l[16] : NO_INPUT))); shot = m.events.some((e) => e.type === 'shot' && e.by === 16 && m.ball.to === undefined); } return shot; };
    expect(shoots(true)).toBe(true); expect(shoots(false)).toBe(false);
  });
});

describe('the three strays', () => {
  const AIMED = 0.9, scene = (a = DUSTHAVEN): Match => { const m = empty(a); [[-14, 0], [-8, -8], [-3, 5], [-9, 9], [2, -6], [6, 3], [-12, -3], [9, 8]].forEach(([x, y], i) => put(m, i + 1, x, y)); Object.assign(m.ball, { x: 0, y: 0, vx: 0, vy: 0 }); return m; };
  const running = (m: Match) => { const l = aiInputs(m); return m.players.slice(1, 9).filter((p) => { const i = l[p.id], dx = m.ball.x - p.x, dy = m.ball.y - p.y; return (dx * i.x + dy * i.y) / (Math.hypot(dx, dy) * (Math.hypot(i.x, i.y) || 1)) > AIMED && Math.hypot(i.x, i.y) > 0.9; }).map((p) => p.id); };
  const nearest = (m: Match, n: number) => m.players.slice(1, 9).sort((a, b) => Math.hypot(a.x - m.ball.x, a.y - m.ball.y) - Math.hypot(b.x - m.ball.x, b.y - m.ball.y)).slice(0, n).map((p) => p.id).sort();
  it('all go for a ball that is nobody\'s, more of them than any plain club sends', () => { const m = scene(), on = running(m); for (const id of nearest(m, 3)) expect(on).toContain(id); expect(running(scene({ ...DUSTHAVEN, style: { ...DUSTHAVEN.style, strays: 0 } })).length).toBeLessThan(on.length); });
  it('leave a pass between two of theirs alone, and go when the same ball is meant for nobody', () => {
    const PLAIN = { ...DUSTHAVEN, style: { ...DUSTHAVEN.style, strays: 0 } }, thrown = (a: typeof DUSTHAVEN, to?: number) => { const m = scene(a); Object.assign(m.ball, { vx: 12, vy: 6, shooter: 3, to }); return aiInputs(m); };
    expect(thrown(DUSTHAVEN, 6)).toEqual(thrown(PLAIN, 6)); expect(thrown(DUSTHAVEN)).not.toEqual(thrown(PLAIN));
  });
  it('are no faster for it: the same man covers the same ground in a club with no strength', () => {
    const run = (a: typeof DUSTHAVEN) => { const m = empty(a); put(m, 3, -10, 0); for (let i = 0; i < 60; i++) step(m, m.players.map((_, k) => (k === 3 ? { ...NO_INPUT, x: 1, sprint: true } : NO_INPUT))); return m.players[3].x; };
    expect(run(DUSTHAVEN)).toBe(run({ ...DUSTHAVEN, synergy: undefined, style: undefined }));
  });
});

describe('a club with nothing to lose', () => {
  // A wide net, as in meltdown.test.ts. The fine measure is in intent/second-division.
  it('has a fair chance, runs at the loose balls, and leaves its goal in about half of its matches', { timeout: 60_000 }, () => {
    let won = 0, n = 0, left = 0, loose = 0; const at = [0, 0];
    // 108 matches: over 864 it wins 63 % (57 % before a club could lose two men at most), and 54 stray past 75 % by luck alone.
    for (let s = 0; s < 12; s++) for (let c = 0; c < AT; c++) { const side = (s % 2) as 0 | 1, m = faceOff(createMatch(70_000_00 + s * 10 + c, side ? [PLAYABLE[c], DUSTHAVEN] : [DUSTHAVEN, PLAYABLE[c]])); let out = false;
      while (m.phase !== 'over') { play(m); out ||= m.events.some((e) => e.type === 'gamble' && e.move === 'start');
        if (m.phase === 'play' && m.ball.owner < 0) { loose++; for (const p of m.players) { const dx = m.ball.x - p.x, dy = m.ball.y - p.y, d = Math.hypot(dx, dy), v = Math.hypot(p.vx, p.vy); if (!p.out && p.role !== 'Goalkeeper' && (d < 2 || (v > 4 && (dx * p.vx + dy * p.vy) / (d * v) > 0.85))) at[p.team === side ? 0 : 1]++; } } }
      left += +out; won += (1 + Math.sign(m.score[side] - m.score[1 - side])) / 2; n++; }
    expect(won / n).toBeGreaterThan(0.35); expect(won / n).toBeLessThan(0.75); expect(left / n).toBeGreaterThan(0.4); expect(left / n).toBeLessThan(0.8); expect(at[0] / loose).toBeGreaterThan(3); expect(at[1] / loose).toBeLessThan(2.7);
  });
});
