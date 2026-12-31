import { describe, expect, it } from 'vitest';
import { AIM, ARENA, NO_INPUT, createMatch, shotOf, step, type Input } from '../src/core/match';
import { defaultTuning as t } from '../src/core/tuning';
import { turned } from '../src/game/overhead';

const way = (deg: number) => ({ x: Math.cos((deg * Math.PI) / 180), y: Math.sin((deg * Math.PI) / 180) });
/** Man 6 alone, on his feet, with the ball or without. */
const alone = (x: number, y: number, ball = true) => { const m = createMatch(3); m.phase = 'play'; m.active = 6; m.players.forEach((p) => { if (p.id !== 6) Object.assign(p, { x: p.team ? 25 : -25, y: 14 }); }); const p = m.players[6]; Object.assign(p, { x, y, fx: -1, fy: 0 }); m.ball.owner = ball ? 6 : -1; if (!ball) Object.assign(m.ball, { x: -20, y: -14 }); return { m, p }; };
const run = (m: ReturnType<typeof alone>['m'], me: Partial<Input>, ticks = 1) => { const seen: string[] = []; for (let i = 0; i < ticks; i++) { step(m, m.players.map((p) => (p.id === 6 ? { ...NO_INPUT, ...me } : NO_INPUT))); seen.push(...m.events.flatMap((e) => ('by' in e && e.by === 6 ? [e.type] : []))); } return seen; };
/** Where on the goal line a shot aimed that way would cross. */
const hits = (deg: number, corners = false, x = 10, y = 0) => { const { m, p } = alone(x, y); Object.assign(p, { fx: way(deg).x, fy: way(deg).y }); const k = shotOf(m, p, { ...NO_INPUT, y: 1, aim: { ...way(deg), corners } }, t); return p.y + (k.y / k.x) * (ARENA.halfX - p.x); };

describe('the right stick', () => {
  it('shoots where it points, while he runs the other way', () => {
    const { m, p } = alone(10, 0); run(m, { x: 0, y: 1, aim: way(-45) }, 20); expect(p.y).toBeGreaterThan(1); expect(p.fy).toBeLessThan(0);
    run(m, { x: 0, y: 1, aim: way(-45), strike: true }, 3); run(m, { x: 0, y: 1, aim: way(-45) }); expect(m.ball.owner).toBe(-1); expect(m.ball.vx).toBeGreaterThan(0); expect(m.ball.vy).toBeLessThan(0);
  });
  it('reaches the middle, both corners and everything between', () => {
    expect(hits(0)).toBeCloseTo(0); expect(hits(45)).toBeCloseTo(AIM.corner); expect(hits(-45)).toBeCloseTo(-AIM.corner); expect(hits(15)).toBeGreaterThan(0.5); expect(hits(15)).toBeLessThan(hits(30)); expect(hits(30)).toBeLessThan(AIM.corner);
    expect(hits(15, false, 20, 8)).toBeCloseTo(hits(15));
  });
  it('goes to a corner when that is asked for', () => { expect(hits(12, true)).toBeCloseTo(AIM.corner); expect(hits(-30, true)).toBeCloseTo(-AIM.corner); expect(hits(0, true)).toBeCloseTo(0); });
  it('shoots the way it says when it does not point at the goal', () => { const { m, p } = alone(10, 0); Object.assign(p, { fx: -1, fy: 0 }); const k = shotOf(m, p, { ...NO_INPUT, aim: way(180) }, t); expect(k.x).toBeCloseTo(-1); });
  it('passes to the mate it points at', () => { const { m } = alone(0, 0); Object.assign(m.players[5], { x: 0, y: -10 }); Object.assign(m.players[7], { x: 0, y: 10 }); run(m, { y: 1, aim: way(-90), fire: true }, 2); run(m, { y: 1, aim: way(-90) }); expect(m.ball.to).toBe(5); });
  it('charges and slides that way without the ball', () => { for (const b of ['strike', 'fire'] as const) { const { m, p } = alone(0, 0, false), seen = run(m, { x: 1, aim: way(90), [b]: true }); expect(seen).toContain(b === 'strike' ? 'lunge' : 'slide'); expect(p.fy).toBeCloseTo(1); } });
  it('turns with the picture', () => { const i = turned({ ...NO_INPUT, y: -1, aim: { x: 1, y: 0, corners: true } }); expect(i).toMatchObject({ x: 1, y: 0, aim: { x: 0, y: 1, corners: true } }); expect('aim' in turned(NO_INPUT)).toBe(false); });
});
