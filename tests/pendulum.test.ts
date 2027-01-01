import { describe, expect, it, vi } from 'vitest';
import { aiInputs } from '../src/core/ai';
import { PLAYABLE, RHEINWERK, wordOn } from '../src/core/invited';
import { NO_INPUT, SWING, WATCH, createMatch, faceOff, passOf, replan, step, swinging, synergy, watchful, type GameEvent, type Input, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { ARCHETYPE, CLUBS, FREE, VESPERA, type Attributes, type Squad } from '../src/core/squads';
import { defaultTuning } from '../src/core/tuning';
import { defaultTactics } from '../src/core/tactics';
import { drawn } from '../src/game/versus';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
const { bodyOf } = await import('../src/game/sculpt');

const twelve = [...RHEINWERK.members, ...RHEINWERK.bench!], AT = PLAYABLE.indexOf(RHEINWERK), { line, lasts, every } = RHEINWERK.style!.swing!;
describe('Rheinwerk Wreckers', () => {
  it('is nine men and three on the bench, with names nobody else has, a word and a body for each', () => {
    expect(RHEINWERK.members).toHaveLength(9); expect(RHEINWERK.bench).toHaveLength(3); expect(RHEINWERK.members.filter((p) => p.star).map((p) => [p.name, p.role])).toEqual([['Weber', 'Disruptor']]);
    const all = [...PLAYABLE.flatMap((c) => [...c.members, ...c.bench!]), ...FREE].map((p) => p.name); expect(new Set(all).size).toBe(all.length);
    expect(Object.keys(import.meta.glob('../public/sculpt/slate_*.webp'))).toHaveLength(24); for (const p of twelve) { expect(wordOn(p.name!), p.name).toBeTruthy(); expect(bodyOf(p.name!), p.name).toBeTruthy(); }
  });
  it('is made by the same rules as the others', () => {
    const own = (p: (typeof twelve)[number]) => (Object.keys(p.attr) as (keyof Attributes)[]).map((k) => p.attr[k] - ARCHETYPE[p.role][k]), sum = (p: (typeof twelve)[number]) => own(p).reduce((a, b) => a + b, 0);
    for (const p of twelve) { if (!p.star) expect(Math.max(...own(p)), p.name).toBeLessThanOrEqual(10); expect(Math.min(...own(p)), p.name).toBeLessThan(0); }
    for (const p of RHEINWERK.members) if (p.star) { expect(sum(p)).toBeGreaterThanOrEqual(10); expect(sum(p)).toBeLessThanOrEqual(16); } else expect(Math.abs(sum(p)), p.name).toBeLessThanOrEqual(4); for (const p of RHEINWERK.bench!) expect(sum(p), p.name).toBe(-4);
    expect(new Set(twelve.map((p) => JSON.stringify(p.attr))).size).toBe(12);
  });
  it('has three men for the gate and one Tank, and in Weber the best of all the Disruptors', () => {
    const count = (r: string) => RHEINWERK.members.filter((p) => p.role === r).length; expect(count('Disruptor')).toBe(3); expect(count('Tank')).toBe(1);
    const star = RHEINWERK.members.find((p) => p.star)!; for (const p of [...PLAYABLE.flatMap((s) => [...s.members, ...s.bench!]), ...FREE]) if (p !== star && p.role === 'Disruptor') expect(p.attr.DEF, p.name).toBeLessThan(star.attr.DEF);
    for (const k of ['ATT', 'INT'] as const) expect(star.attr[k]).toBeGreaterThan(ARCHETYPE.Disruptor[k]);
  });
  it('stays out of the season and of the blind test', () => {
    expect(CLUBS).toHaveLength(6); expect(CLUBS as readonly unknown[]).not.toContain(RHEINWERK); for (let i = 0; i < 200; i++) expect(drawn([0, 1], () => i / 200, CLUBS.length)).not.toContain(AT);
    expect(Array.from({ length: 200 }, (_, i) => drawn([0, 1], () => i / 200)).some((p) => p.includes(AT))).toBe(true);
  });
});

/** Everybody asleep in a far corner, but for those a scene needs. Team 0 is Rheinwerk and attacks to the right. */
const empty = (a: Squad = RHEINWERK, b: Squad = VESPERA): Match => {
  const m = createMatch(3, [a, b]); while (m.phase !== 'play') step(m, []); m.active = -1;
  m.players.forEach((p, i) => { p.x = p.team ? 28 : -28; p.y = (i % 9) * 1.7 - 13; p.vx = p.vy = 0; p.mode = 'free'; }); m.ball.owner = -1; m.ball.x = 0; m.ball.y = 15; m.ball.vx = m.ball.vy = 0; return m;
};
const put = (m: Match, i: number, x: number, y: number) => Object.assign(m.players[i], { x, y, vx: 0, vy: 0, mode: 'free', timer: 0 });
const rest = (m: Match, n: number, seen: GameEvent[] = [], cmds: Input[] = []) => { for (let i = 0; i < n; i++) { step(m, cmds); seen.push(...m.events); } return seen; };
const told = (l: GameEvent[]) => l.flatMap((e) => (e.type === 'swing' ? [[e.team, e.on]] : []));
/** The other club has the ball, then `by` has it, here: thrown by them, or loose on the floor. */
const taken = (m: Match, x = -10, by = 3, thrown = true): GameEvent[] => {
  put(m, 9 + 4, x + 2, 0); Object.assign(m.ball, { owner: 9 + 4, shooter: -1 }); const seen = rest(m, 1); put(m, 9 + 4, 28, 12); put(m, by, x, 0);
  Object.assign(m.ball, { owner: by, shooter: thrown ? 9 + 4 : -1, x, y: 0, vx: 0, vy: 0 }); return rest(m, 1, seen);
};
describe('the pendulum', () => {
  it('starts on a pass of theirs taken at home, by anybody but the keeper', () => {
    expect(told(taken(empty()))).toEqual([[0, true]]); expect(told(taken(empty(), 10))).toEqual([]); expect(told(taken(empty(), -10, 3, false))).toEqual([]);
    const m = empty(), keeper = m.players.findIndex((p) => p.team === 0 && p.role === 'Goalkeeper'); expect(told(taken(m, -27, keeper))).toEqual([]);
  });
  it('starts on a ball they have just knocked out of a man, and not on one that lay there', () => {
    for (const [ago, on] of [[0, 1], [SWING.loose - 10, 1], [SWING.loose + 10, 0]] as const) {
      const m = empty(); put(m, 9 + 4, -10, 0); put(m, 5, -11.2, 0); Object.assign(m.ball, { owner: 9 + 4, x: -10, y: 0 }); rest(m, 1); Object.assign(m.players[5], { mode: 'tackle', timer: 10, fx: 1, fy: 0, vx: 24, vy: 0 });
      const seen = rest(m, 1); expect(seen.some((e) => e.type === 'tackle' && e.stripped)).toBe(true); while (m.freeze) rest(m, 1); put(m, 5, -28, 0); put(m, 9 + 4, 28, 12); for (let i = 0; i < ago; i++) { Object.assign(m.ball, { owner: -1, x: 0, y: 15, vx: 0, vy: 0 }); rest(m, 1); }
      put(m, 3, -10, 0); Object.assign(m.ball, { owner: 3, shooter: -1, x: -10, y: 0 }); expect(told(rest(m, 1)), `${ago} ticks`).toHaveLength(on);
    }
  });
  it('starts on a clean slide and on an Iron Wall Trap too, at home only', () => {
    for (const [x, on] of [[-10, [[0, true]]], [8, []]] as const) {
      const m = empty(); put(m, 9 + 4, x, 0); Object.assign(m.ball, { owner: 9 + 4, x, y: 0 }); rest(m, 1); put(m, 3, x - 2, 0); Object.assign(m.players[3], { mode: 'slide', timer: 20, fx: 1, fy: 0, vx: 14, vy: 0 });
      const seen = rest(m, 12); expect(seen.find((e) => e.type === 'trip'), `slide at ${x}`).toMatchObject({ clean: true }); expect(m.ball.owner).toBe(3); expect(told(seen), `slide at ${x}`).toEqual(on);
    }
    const m = empty(); put(m, 1, -20, 3); put(m, 3, -20, -3); put(m, 15, -15, 0); Object.assign(m.ball, { owner: 15, x: -15, y: 0 }); rest(m, 2); const seen: GameEvent[] = [];
    for (let i = 0; i < 50; i++) rest(m, 1, seen, m.players.map((p) => ({ ...NO_INPUT, link: p.id === 3 && i === 0 }))); expect(seen.some((e) => e.type === 'link' && e.kind === 3 && e.move === 'made')).toBe(true); expect(told(seen)).toEqual([[0, true]]);
  });
  it('lasts four seconds, and waits fifteen before the next one', () => {
    const m = empty(); taken(m); expect(swinging(m, 0)).toBe(true); const hold = (n: number) => { const l: GameEvent[] = []; for (let i = 0; i < n; i++) { put(m, 3, -10, 0); rest(m, 1, l); } return told(l); };
    expect(hold(lasts - 2)).toEqual([]); expect(hold(3)).toEqual([[0, false]]); expect(told(taken(m))).toEqual([]); hold(every - lasts); expect(told(taken(m))).toEqual([[0, true]]);
  });
  it('is over as soon as the other club has the ball', () => {
    const m = empty(); taken(m); put(m, 9 + 4, 0, 0); Object.assign(m.ball, { owner: 9 + 4, shooter: -1 }); expect(told(rest(m, 1))).toEqual([[0, false]]); expect(swinging(m, 0)).toBe(false);
  });
  it('is over on a goal, and at half time', () => {
    const m = empty(); taken(m); put(m, 9, 20, 14); put(m, 3, 5, -5); Object.assign(m.ball, { owner: -1, x: 29.2, y: 0, z: 0.5, vx: 30, vy: 0, vz: 0, shooter: 4 }); const seen = rest(m, 30); expect(m.phase).toBe('goal'); expect(told(seen)).toEqual([[0, false]]);
    const h = empty(); taken(h); h.clock = 2; const l: GameEvent[] = []; while (h.half === 1) rest(h, 1, l); rest(h, 2, l); expect(told(l)).toEqual([[0, false]]);
  });
  it('belongs to nobody else', () => { expect(createMatch(1, [CLUBS[0], VESPERA]).swing).toBeUndefined(); const m = empty(VESPERA, RHEINWERK); expect(told(taken(m))).toEqual([]); });
  it('makes nobody faster', () => {
    const run = (on: boolean) => { const m = empty(); m.swing!.left[0] = on ? 200 : 0; put(m, 3, -10, 0); rest(m, 60, [], m.players.map((_, k) => (k === 3 ? { ...NO_INPUT, x: 1, sprint: true } : NO_INPUT))); return m.players[3].x; }; expect(run(true)).toBe(run(false));
  });
  it('waits at home in a figure, two men left up front, and nobody follows an opponent', () => {
    const stand = (theirs: number) => { const m = empty(); for (let i = 0; i < 400; i++) { m.players.forEach((p, k) => { if (k > 9 && k !== 13) Object.assign(p, { x: -14, y: theirs, vx: 0, vy: 0, mode: 'free' }); }); put(m, 9 + 4, -6, 0); Object.assign(m.ball, { owner: 9 + 4, x: -6, y: 0, z: 0, vx: 0, vy: 0 }); const l = aiInputs(m); step(m, m.players.map((_, k) => (k > 0 && k < 9 ? { ...l[k], fire: false, strike: false } : NO_INPUT))); } return m.players.slice(1, 9).map((p) => p.x); };
    const l = stand(12); for (const y of [12, -12]) expect(stand(y).map((x) => x > 0), `opponents at ${y}`).toEqual([false, false, false, false, false, false, true, true]);
    expect(RHEINWERK.style!.zone).toBe(true); stand(-12).forEach((x, i) => expect(Math.abs(x - l[i]), RHEINWERK.members[i + 1].name).toBeLessThan(2));
  });
  it('sends the men of the computer up the floor together', () => {
    const at = (on: boolean) => { const m = empty(); let n = 0; for (let i = 0; i < 300; i++) { m.swing!.left[0] = on ? 200 : 0; m.swing!.held = 0; put(m, 3, -10, 0); Object.assign(m.ball, { owner: 3, x: -10, y: 0, z: 0 }); const l = aiInputs(m); step(m, m.players.map((_, k) => (k > 0 && k < 9 && k !== 3 ? { ...l[k], fire: false, strike: false } : NO_INPUT))); } for (let i = 1; i < 9; i++) if (i !== 3) n += m.players[i].x; return n / 7; };
    expect(at(true)).toBeGreaterThan(at(false) + line * 0.4);
  });
  it('never takes my man from me', () => { const m = empty(); taken(m); m.active = 3; for (let i = 0; i < 30; i++) play(m, { ...NO_INPUT, x: -1 }); expect(m.players[3].x).toBeLessThan(-11); });
  it('is kept under another GAME PLAN', () => { const m = empty(), t = defaultTactics(RHEINWERK.style); replan(m, 0, { ...t, strategy: t.strategy === 'balanced' ? 'pack-press' : 'balanced' }); expect(m.squads[0].style!.swing).toEqual(RHEINWERK.style!.swing); expect(told(taken(m))).toEqual([[0, true]]); });
});

describe('Guillotine Watch', () => {
  const at = (x: number, a = RHEINWERK, lost = 0) => { const m = empty(a); m.ball.x = x; m.lost[0] = lost; return m; };
  it('works while the ball is in their own half, at any time and whatever the score', () => {
    for (const d of [-20, 0, 20]) for (const s of [90, 1]) { const m = at(-5); m.clock = s * 60; m.score[0] = 50 + d; m.score[1] = 50; expect(synergy(m, 0)).toBe(1); m.ball.x = 5; expect(synergy(m, 0)).toBe(0); }
  });
  it('is a third smaller with each starter carried off, and gone with the third', () => { [0, 1, 2, 3].forEach((lost) => expect(watchful(at(-5, RHEINWERK, lost), 0, WATCH.steal), `${lost} lost`).toBeCloseTo(1 + WATCH.steal * (1 - lost / 3), 6)); });
  it('is worth exactly nothing past the halfway line, and to everybody else', () => { expect(watchful(at(5), 0, 0.15)).toBe(1); for (const c of PLAYABLE) if (c !== RHEINWERK) for (const x of [-5, 5]) expect(watchful(at(x, c), 0, 0.15), c.short).toBe(1); });
  it('sends their passes faster along the floor, at home only', () => {
    const speed = (x: number, a: Squad, lob = false) => { const m = at(x, a); put(m, 3, x, 0); put(m, 7, x + 12, 0); Object.assign(m.players[3], { fx: 1, fy: 0 }); Object.assign(m.ball, { owner: 3, y: 0 }); return passOf(m, m.players[3], lob, defaultTuning).speed; };
    const none: Squad = { ...RHEINWERK, synergy: undefined }; expect(speed(-14, RHEINWERK) / speed(-14, none)).toBeCloseTo(1 + WATCH.pass, 1); expect(speed(4, RHEINWERK)).toBe(speed(4, none)); expect(speed(-14, RHEINWERK, true)).toBe(speed(-14, none, true));
  });
});

describe('a club that swings', () => {
  // A wide net, as in closing-door.test.ts. The fine measure is in intent/second-division.
  it('has a fair chance, and swings a few times a match', () => {
    let won = 0, n = 0, swings = 0;
    for (let s = 0; s < 10; s++) for (let c = 0; c < AT; c++) { const side = (s % 2) as 0 | 1, m = faceOff(createMatch(81_000_00 + s * 100 + c, side ? [PLAYABLE[c], RHEINWERK] : [RHEINWERK, PLAYABLE[c]])); while (m.phase !== 'over') { play(m); swings += m.events.filter((e) => e.type === 'swing' && e.on).length; } won += (1 + Math.sign(m.score[side] - m.score[1 - side])) / 2; n++; }
    expect(won / n).toBeGreaterThan(0.35); expect(won / n).toBeLessThan(0.65); expect(swings / n).toBeGreaterThan(4); expect(swings / n).toBeLessThan(10);
  });
});
