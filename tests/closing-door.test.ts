import { describe, expect, it, vi } from 'vitest';
import { aiInputs } from '../src/core/ai';
import { OAKHAVEN, PLAYABLE, wordOn } from '../src/core/invited';
import { ENERGY, NO_INPUT, OUTLAST, createMatch, faceOff, notchOf, replan, step, synergy, type GameEvent, type Input, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { ARCHETYPE, CLUBS, FREE, VESPERA, type Attributes, type Squad } from '../src/core/squads';
import { defaultTactics } from '../src/core/tactics';
import { drawn } from '../src/game/versus';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
const { bodyOf } = await import('../src/game/sculpt');

const twelve = [...OAKHAVEN.members, ...OAKHAVEN.bench!], AT = PLAYABLE.indexOf(OAKHAVEN);
describe('Oakhaven Sentinels', () => {
  it('is nine men and three on the bench, with names nobody else has, a word and a body for each', () => {
    expect(OAKHAVEN.members).toHaveLength(9); expect(OAKHAVEN.bench).toHaveLength(3); expect(OAKHAVEN.members.filter((p) => p.star).map((p) => [p.name, p.role])).toEqual([['Novak', 'Playmaker']]);
    const all = [...PLAYABLE.flatMap((c) => [...c.members, ...c.bench!]), ...FREE].map((p) => p.name); expect(new Set(all).size).toBe(all.length);
    expect(Object.keys(import.meta.glob('../public/sculpt/moss_*.webp'))).toHaveLength(24); for (const p of twelve) { expect(wordOn(p.name!), p.name).toBeTruthy(); expect(bodyOf(p.name!), p.name).toBeTruthy(); }
  });
  it('is made by the same rules as the others, but for the breath of its star', () => {
    const own = (p: (typeof twelve)[number]) => (Object.keys(p.attr) as (keyof Attributes)[]).map((k) => p.attr[k] - ARCHETYPE[p.role][k]), sum = (p: (typeof twelve)[number]) => own(p).reduce((a, b) => a + b, 0);
    for (const p of twelve) { if (!p.star) expect(Math.max(...own(p)), p.name).toBeLessThanOrEqual(10); expect(Math.min(...own(p)), p.name).toBeLessThan(0); }
    for (const p of OAKHAVEN.members) if (p.star) { expect(sum(p)).toBeGreaterThanOrEqual(10); expect(sum(p)).toBeLessThanOrEqual(16); } else expect(Math.abs(sum(p)), p.name).toBeLessThanOrEqual(4); for (const p of OAKHAVEN.bench!) expect(sum(p), p.name).toBe(-4);
    expect(new Set(twelve.map((p) => JSON.stringify(p.attr))).size).toBe(12);
  });
  it('has the slowest men of all the clubs, and in Novak the longest breath of the game', () => {
    const pace = (s: Squad) => { const l = s.members.filter((p) => p.role !== 'Goalkeeper'); return l.reduce((n, p) => n + p.attr.SPD, 0) / l.length; };
    for (const s of PLAYABLE) if (s !== OAKHAVEN) expect(pace(OAKHAVEN), s.short).toBeLessThan(pace(s));
    const star = OAKHAVEN.members.find((p) => p.star)!; for (const p of [...PLAYABLE.flatMap((s) => [...s.members, ...s.bench!]), ...FREE]) if (p !== star) expect(p.attr.STA, p.name).toBeLessThan(star.attr.STA);
  });
  it('stays out of the season and of the blind test', () => {
    expect(CLUBS).toHaveLength(6); expect(CLUBS as readonly unknown[]).not.toContain(OAKHAVEN); for (let i = 0; i < 200; i++) expect(drawn([0, 1], () => i / 200, CLUBS.length)).not.toContain(AT);
    expect(Array.from({ length: 200 }, (_, i) => drawn([0, 1], () => i / 200)).some((p) => p.includes(AT))).toBe(true);
  });
});

/** Everybody asleep in a far corner, but for those a scene needs. Team 0 is Oakhaven and attacks to the right. */
const empty = (a: Squad = OAKHAVEN, b: Squad = VESPERA): Match => {
  const m = createMatch(3, [a, b]); while (m.phase !== 'play') step(m, []); m.active = -1;
  m.players.forEach((p, i) => { p.x = p.team ? 28 : -28; p.y = (i % 9) * 1.7 - 13; p.vx = p.vy = 0; p.mode = 'free'; }); m.ball.owner = -1; m.ball.x = 0; m.ball.y = 15; m.ball.vx = m.ball.vy = 0; return m;
};
const put = (m: Match, i: number, x: number, y: number) => Object.assign(m.players[i], { x, y, vx: 0, vy: 0, mode: 'free', timer: 0 });
const rest = (m: Match, n: number, seen: GameEvent[] = [], cmds: Input[] = []) => { for (let i = 0; i < n; i++) { step(m, cmds); seen.push(...m.events); } return seen; };
const told = (l: GameEvent[]) => l.flatMap((e) => (e.type === 'notch' ? [[e.team, e.to]] : []));
/** With this many seconds left in this half. */
const at = (left: number, half: 1 | 2 | 3 = 1, m = empty()): Match => { m.clock = Math.round(left * 60); m.half = half; return m; };
const NONE: Squad = { ...OAKHAVEN, synergy: undefined };

describe('the closing door', () => {
  it('steps up every thirty seconds of the clock, in both halves, and is shut in overtime', () => {
    for (const half of [1, 2] as const) expect([90, 61, 59, 31, 29, 0].map((s) => notchOf(at(s, half), 0))).toEqual([0, 0, 1, 1, 2, 2]);
    for (const s of [90, 45, 1]) expect(notchOf(at(s, 3), 0)).toBe(2);
    expect(notchOf(at(10), 1)).toBe(0); expect(createMatch(1, [CLUBS[0], VESPERA]).door).toBeUndefined();
  });
  it('says so once at each notch, and once more when half time opens it', () => {
    const m = at(60.2); expect(told(rest(m, 60))).toEqual([[0, 1]]); expect(told(rest(m, 60))).toEqual([]); m.clock = 30 * 60 + 5; expect(told(rest(m, 30))).toEqual([[0, 2]]);
    m.clock = 2; const seen: GameEvent[] = []; while (m.half === 1 || m.phase !== 'play') rest(m, 1, seen); expect(told(seen)).toEqual([]); expect(told(rest(m, 5))).toEqual([[0, 0]]); expect(notchOf(m, 0)).toBe(0);
  });
  it('is not opened by a goal: the clock stops, and the notch with it', () => {
    const m = at(45); rest(m, 2); put(m, 9, 20, 14); put(m, 0, 5, -5); Object.assign(m.ball, { owner: -1, x: 29.2, y: 0, z: 0.5, vx: 30, vy: 0, vz: 0, shooter: 4 }); const seen = rest(m, 20); expect(m.phase).toBe('goal');
    while (m.phase !== 'play') { expect(notchOf(m, 0)).toBe(1); rest(m, 1, seen); } expect(told(rest(m, 30, seen))).toEqual([]);
  });
  it('makes nobody faster and nobody hit harder', () => {
    const run = (left: number) => { const m = at(left); put(m, 3, -10, 0); rest(m, 60, [], m.players.map((_, k) => (k === 3 ? { ...NO_INPUT, x: 1, sprint: true } : NO_INPUT))); return m.players[3].x; }; expect(run(20)).toBe(run(80));
    expect(hit(at(20), 1, 9 + 2)).toBe(hit(at(80), 1, 9 + 2));
  });
  it('sends the men of the computer up the floor, all eight of them, each to his place and none to an opponent', () => {
    const line = (left: number) => { const m = at(left); let n = 0; for (let i = 0; i < 400; i++) { m.clock = Math.round(left * 60); Object.assign(m.ball, { x: 0, y: 0, z: 0, vx: 0, vy: 0, owner: 9 }); Object.assign(m.players[9], { x: 0, y: 0 }); const l = aiInputs(m); step(m, m.players.map((_, k) => (k > 0 && k < 9 ? { ...l[k], fire: false, strike: false } : NO_INPUT))); } for (let i = 1; i < 9; i++) n += m.players[i].x; return n / 8; };
    const l = [80, 45, 10].map(line); expect(l[1]).toBeGreaterThan(l[0]); expect(l[2]).toBeGreaterThan(l[1]); expect(OAKHAVEN.style!.zone).toBe(true);
  });
  it('never takes my man from me', () => {
    for (const s of [80, 45, 10]) { const m = at(s); put(m, 3, 0, 0); m.active = 3; for (let i = 0; i < 30; i++) play(m, { ...NO_INPUT, x: -1 }); expect(m.players[3].x, `${s} s left`).toBeLessThan(-1); }
  });
  it('is kept under another GAME PLAN', () => {
    const m = at(10), t = defaultTactics(OAKHAVEN.style); replan(m, 0, { ...t, strategy: t.strategy === 'balanced' ? 'pack-press' : 'balanced' }); expect(m.squads[0].style!.door).toEqual(OAKHAVEN.style!.door); expect(notchOf(m, 0)).toBe(2);
  });
});

/** One tackle from behind, that floors him. Returns what it cost him. */
function hit(m: Match, by: number, on: number): number {
  put(m, on, 1.2, 0); put(m, by, 0, 0); const p = m.players[by], o = m.players[on], was = (o.energy = 100); m.freeze = 0; Object.assign(p, { mode: 'tackle', timer: 10, fx: 1, fy: 0, vx: 24, vy: 0 });
  step(m, []); expect(o.mode).toBe('down'); return was - o.energy;
}
describe('Outlast', () => {
  const run = (a: Squad, lost = 0) => { const m = empty(a); m.lost[0] = lost; put(m, 3, -20, 0); rest(m, 40, [], m.players.map((_, k) => (k === 3 ? { ...NO_INPUT, x: 1, sprint: true } : NO_INPUT))); return 1 - m.players[3].stamina; };
  const struck = (a: Squad, lost = 0) => { const m = empty(a); m.lost[0] = lost; return hit(m, 9 + 3, 2); };
  it('works from the first second to the last, whatever the score', () => { for (const [s, h] of [[90, 1], [1, 1], [90, 2], [45, 3]] as const) for (const d of [-20, 0, 20]) { const m = at(s, h); m.score[0] = 50 + d; m.score[1] = 50; expect(synergy(m, 0)).toBe(1); } });
  it('spares the energy a hit takes and the breath a run takes, and gives none back at rest', () => {
    expect(struck(OAKHAVEN) / struck(NONE)).toBeCloseTo(1 - OUTLAST.wear, 6); expect(run(OAKHAVEN) / run(NONE)).toBeCloseTo(1 - OUTLAST.breath, 6);
    const back = (a: Squad) => { const m = empty(a); m.players[3].stamina = 0.2; rest(m, 60); return m.players[3].stamina; }; expect(back(OAKHAVEN)).toBe(back(NONE));
    const half = (a: Squad) => { const m = at(0.05, 1, empty(a)); m.players[3].energy = 50; while (m.half === 1) rest(m, 1); return m.players[3].energy; }; expect(half(OAKHAVEN)).toBe(50 + ENERGY.rest); expect(half(NONE)).toBe(50 + ENERGY.rest);
  });
  it('is a third smaller with each starter carried off, and gone with the third', () => {
    [0, 1, 2, 3].forEach((lost) => { expect(struck(OAKHAVEN, lost) / struck(NONE), `${lost} lost`).toBeCloseTo(1 - OUTLAST.wear * (1 - lost / 3), 6); expect(run(OAKHAVEN, lost) / run(NONE), `${lost} lost`).toBeCloseTo(1 - OUTLAST.breath * (1 - lost / 3), 6); });
  });
  it('makes nobody faster', () => { const far = (a: Squad) => { const m = empty(a); put(m, 3, -10, 0); rest(m, 40, [], m.players.map((_, k) => (k === 3 ? { ...NO_INPUT, x: 1, sprint: true } : NO_INPUT))); return m.players[3].x; }; expect(far(OAKHAVEN)).toBe(far(NONE)); });
  it('is worth nothing to the men they play', () => { const them = (a: Squad) => { const m = empty(a); return hit(m, 2, 9 + 3); }; expect(them(OAKHAVEN)).toBe(them(NONE)); expect(synergy(empty(), 1)).toBe(0); });
});

describe('a club behind its door', () => {
  // A wide net, as in empty-net.test.ts. The fine measure is in intent/second-division.
  it('has a fair chance, and stands higher at each notch', () => {
    let won = 0, n = 0; const x = [0, 0, 0], k = [0, 0, 0];
    for (let s = 0; s < 10; s++) for (let c = 0; c < AT; c++) { const side = (s % 2) as 0 | 1, m = faceOff(createMatch(80_000_00 + s * 100 + c, side ? [PLAYABLE[c], OAKHAVEN] : [OAKHAVEN, PLAYABLE[c]]));
      while (m.phase !== 'over') { play(m); if (m.phase !== 'play' || m.half === 3) continue; const at = notchOf(m, side), way = (m.half === 1) === (side === 0) ? 1 : -1, men = m.players.filter((p) => p.team === side && !p.out && p.role !== 'Goalkeeper'); x[at] += (men.reduce((a, p) => a + p.x, 0) / men.length) * way; k[at]++; }
      won += (1 + Math.sign(m.score[side] - m.score[1 - side])) / 2; n++; }
    const y = x.map((v, i) => v / k[i]); expect(won / n).toBeGreaterThan(0.35); expect(won / n).toBeLessThan(0.68); expect(y[1]).toBeGreaterThan(y[0] + 2); expect(y[2]).toBeGreaterThan(y[0] + 5);
  });
});
