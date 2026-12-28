import { describe, expect, it } from 'vitest';
import { MANIACS, PLAYABLE, wordOn } from '../src/core/invited';
import { NO_INPUT, OVERLOAD, SLIDE, createMatch, faceOff, step, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { ARCHETYPE, CLUBS, FREE, VESPERA, type Attributes } from '../src/core/squads';
import { defaultTuning as T } from '../src/core/tuning';
import { drawn } from '../src/game/versus';

const twelve = [...MANIACS.members, ...MANIACS.bench!], AT = PLAYABLE.indexOf(MANIACS);
describe('Cyber Maniacs', () => {
  it('is nine men and three on the bench, with names nobody else has and a word for each', () => {
    expect(MANIACS.members).toHaveLength(9); expect(MANIACS.bench).toHaveLength(3); expect(MANIACS.members.filter((p) => p.star)).toHaveLength(1);
    const all = [...PLAYABLE.flatMap((c) => [...c.members, ...c.bench!]), ...FREE].map((p) => p.name); expect(new Set(all).size).toBe(all.length); for (const p of twelve) expect(wordOn(p.name!), p.name).toBeTruthy();
  });
  it('is made by the same rules as the others', () => {
    const own = (p: (typeof twelve)[number]) => (Object.keys(p.attr) as (keyof Attributes)[]).map((k) => p.attr[k] - ARCHETYPE[p.role][k]), sum = (p: (typeof twelve)[number]) => own(p).reduce((a, b) => a + b, 0);
    for (const p of twelve) { expect(Math.max(...own(p)), p.name).toBeLessThanOrEqual(10); expect(Math.min(...own(p)), p.name).toBeLessThan(0); }
    for (const p of MANIACS.members) if (p.star) expect(sum(p)).toBeGreaterThanOrEqual(10); else expect(Math.abs(sum(p)), p.name).toBeLessThanOrEqual(4); for (const p of MANIACS.bench!) expect(sum(p), p.name).toBe(-4);
    expect(new Set(twelve.map((p) => JSON.stringify(p.attr))).size).toBe(12);
  });
  it('comes after the others, and stays out of the season and of the blind test', () => {
    expect(AT).toBe(10); expect(CLUBS).toHaveLength(6); for (let i = 0; i < 200; i++) expect(drawn([0, 1], () => i / 200, CLUBS.length)).not.toContain(AT);
  });
});

/** Everybody asleep in a far corner, but for those a scene needs. Team 0 is the Maniacs. */
const empty = (a = MANIACS, b = VESPERA): Match => {
  const m = createMatch(3, [a, b]); while (m.phase !== 'play') step(m, []); m.active = -1;
  m.players.forEach((p, i) => { p.x = p.team ? 28 : -28; p.y = (i % 9) * 1.7 - 13; p.vx = p.vy = 0; p.mode = 'free'; }); Object.assign(m.ball, { owner: -1, x: 0, y: 15, vx: 0, vy: 0 }); return m;
};
/** One charge floors him: how many ticks he then spends on the floor. */
const floored = (m: Match, by: number, on: number, how: { mode?: 'tackle' | 'slide'; heavy?: boolean } = {}): number => {
  Object.assign(m.players[on], { x: 1.2, y: 0, vx: 0, vy: 0, mode: 'free', timer: 0, energy: 100 }); m.freeze = 0;
  Object.assign(m.players[by], { x: 0, y: 0, mode: how.mode ?? 'tackle', heavy: !!how.heavy, timer: 10, fx: 1, fy: 0, vx: 24, vy: 0 });
  step(m, []); return ticks(m, on);
};
const ticks = (m: Match, on: number): number => { expect(m.players[on].mode).toBe('down'); let n = 0; while (m.players[on].mode === 'down' && n < 999) { const held = m.freeze > 0; step(m, m.players.map(() => NO_INPUT)); if (!held) n++; } return n; };

describe('Reboot', () => {
  it('halves the time on the floor, whatever put him there', () => {
    expect(floored(empty(), 12, 3)).toBe(T.downTicks / 2); expect(floored(empty(), 12, 3, { heavy: true })).toBe(T.heavyDownTicks / 2); expect(floored(empty(), 12, 3, { mode: 'slide' })).toBe(SLIDE.down / 2);
    const m = empty(); Object.assign(m.players[12], { x: 1.2, y: 0 }); m.ball.owner = 12; m.power[1] = [300, 300, 300]; Object.assign(m.players[3], { x: 0, y: 0, mode: 'tackle', timer: 10, fx: 1, fy: 0, vx: 24, vy: 0 }); step(m, []); expect(ticks(m, 3)).toBe(Math.round(OVERLOAD.shock / 2));
  });
  it('is worth nothing to the men they floor, nor to a club without it', () => {
    expect(floored(empty(), 3, 12)).toBe(T.downTicks); expect(floored(empty({ ...MANIACS, synergy: undefined }), 12, 3)).toBe(T.downTicks);
  });
  it('fades by a third with each starter carried off', () => {
    [25, 30, 37, 50].forEach((left, lost) => { const m = empty(); m.lost[0] = lost; expect(floored(m, 12, 3), `${lost} lost`).toBe(left); });
  });
  it('does not bring back a man who is hurt', () => {
    let m = empty(); for (let s = 0; s < 400 && m.phase === 'play'; s++) { m = empty(); m.rng = s * 7919 + 1; Object.assign(m.players[3], { x: 1.2, y: 0, energy: 0 }); Object.assign(m.players[12], { x: 0, y: 0, mode: 'tackle', timer: 10, fx: 1, fy: 0, vx: 24, vy: 0 }); step(m, []); }
    expect(m.phase).toBe('injury'); while (m.phase === 'injury') { expect(m.players[3].mode).toBe('down'); step(m, []); } expect(m.lost[0]).toBe(1);
  });
});
describe('a club that gets back up', () => {
  // A wide net, as in meltdown.test.ts.
  it('has a fair chance', () => {
    let won = 0, n = 0;
    for (let s = 0; s < 10; s++) for (let c = 0; c < AT; c++) { const side = (s % 2) as 0 | 1, m = faceOff(createMatch(50_000_00 + s * 10 + c, side ? [PLAYABLE[c], MANIACS] : [MANIACS, PLAYABLE[c]])); while (m.phase !== 'over') play(m); won += (1 + Math.sign(m.score[side] - m.score[1 - side])) / 2; n++; }
    expect(won / n).toBeGreaterThan(0.33); expect(won / n).toBeLessThan(0.7);
  });
});
