import { describe, expect, it } from 'vitest';
import { createMatch, NO_INPUT } from '../src/core/match';
import { CARRY_ON, play } from '../src/core/session';

describe('a person who touches nothing', () => {
  it('finds his man where he stopped, never running off by himself', () => {
    let seen = 0;
    for (let seed = 0; seed < 6; seed++) {
      const m = createMatch(3000 + seed); let struck = -99;
      while (m.phase !== 'over') {
        const inputs = play(m, NO_INPUT); if (m.phase !== 'play' || m.active < 0) continue; if (m.activeFor >= CARRY_ON && !m.run) expect(inputs[m.active]).toBe(NO_INPUT);
        const p = m.players[m.active]; /* A hard ball, in the hands or in the ribs, moves him for a moment. */ if (m.events.some((e) => (e.type === 'pickup' || e.type === 'body') && e.by === m.active)) struck = m.tick; if (m.run) struck = m.tick + 10; /* His run with the ball, then the same 23 ticks to stop. */ if (m.tick - struck < 14) continue; if (m.activeFor > CARRY_ON + 24 /* From a full sprint, it takes 23 ticks to stop. */ && p.mode === 'free' && m.players.every((o) => o === p || Math.hypot(o.x - p.x, o.y - p.y) > 3)) { seen++; expect(Math.hypot(p.vx, p.vy), `seed ${seed}, tick ${m.tick}`).toBeLessThan(1); }
      }
    }
    expect(seen).toBeGreaterThan(500);
  });
});

/** Switches during play, away from the ball, until a free man in full run is taken. */
function taken(seed: number) {
  const m = createMatch(seed);
  for (let n = 0; n < 9000; n++) {
    const fast = m.players.map((p) => Math.hypot(p.vx, p.vy)), ready = m.phase === 'play' && !m.freeze && m.players[m.ball.owner]?.team !== 0 && n % 90 === 0;
    play(m, NO_INPUT, ready); const p = m.players[m.active];
    if (ready && m.activeFor === 0 && m.phase === 'play' && !m.freeze && p.mode === 'free' && fast[p.id] > 6 && m.ball.owner !== p.id) return { m, p };
  }
  throw new Error(`seed ${seed}: nobody in full run was taken`);
}
const SEEDS = [11, 12, 13, 14, 15, 16, 17, 18];
/** Still on the same man, on his feet, with nothing in the way of the rule. */
const plain = (m: ReturnType<typeof createMatch>, id: number) => m.active === id && m.phase === 'play' && !m.freeze && m.ball.owner !== id && m.players[id].mode === 'free';

describe('the man just taken', () => {
  it('finishes his stride while the thumb is not on the stick, with his legs only, then waits', () => {
    let ran = 0, waited = 0;
    for (const seed of SEEDS) {
      const { m, p } = taken(seed);
      for (let n = 1; n < CARRY_ON + 5; n++) {
        const i = play(m, NO_INPUT)[p.id]; if (!plain(m, p.id)) break;
        expect([i.fire, i.strike ?? false, i.link ?? false, i.kick, i.dive]).toEqual([false, false, false, undefined, undefined]);
        if (m.activeFor < CARRY_ON) { if (n === 10 && Math.hypot(p.vx, p.vy) > 3) ran++; } else { expect(i).toBe(NO_INPUT); waited++; }
      }
    }
    expect(ran).toBeGreaterThan(2); expect(waited).toBeGreaterThan(0);
  });
  it('is the person\'s from the first move or button, and never goes back to the computer', () => {
    for (const first of [{ x: -1 }, { y: 1 }, { fire: true }, { strike: true }, { link: true }]) for (const seed of SEEDS) {
      const { m, p } = taken(seed), act = { ...NO_INPUT, ...first };
      const i = play(m, act); if (m.active === p.id) expect(i[p.id]).toBe(act);
      for (let n = 0; n < 20; n++) { const after = play(m, NO_INPUT); if (m.active !== p.id) break; expect(after[p.id]).toBe(NO_INPUT); }
    }
  });
});

/** He takes the ball in full run, hands off, on an empty floor. */
function caught(seed: number) {
  const { m, p } = taken(seed); play(m, NO_INPUT);
  for (const o of m.players) if (o !== p) { o.out = true; o.x = -p.x; o.y = -p.y; }
  Object.assign(p, { x: 0, y: 0, vx: 0, vy: 9, fx: 0, fy: 1, stamina: 1 }); Object.assign(m.ball, { owner: p.id, x: p.x, y: p.y, vx: 0, vy: 0 });
  return { m, p };
}

describe('the man who takes the ball in full run', () => {
  it('keeps going straight on, past the time of a run without the ball, with his legs only', () => {
    const { m, p } = caught(SEEDS[0]);
    for (let n = 0; n < CARRY_ON + 10; n++) {
      const i = play(m, NO_INPUT)[p.id]; if (Math.abs(p.y) > 9) break;
      expect([i.x, i.y, i.fire, i.strike ?? false, i.link ?? false, i.kick, i.dive], `tick ${n}`).toEqual([0, 1, false, false, false, undefined, undefined]);
      expect(p.vy, `tick ${n}`).toBeGreaterThan(5);
    }
    expect(p.y).toBeGreaterThan(5);
  });
  it('goes the way he was moving, not the way he was leaning', () => {
    const { m, p } = caught(SEEDS[0]); p.fy = -1; const i = play(m, NO_INPUT)[p.id]; expect(i.y).toBeCloseTo(1); for (let n = 0; n < 20; n++) play(m, NO_INPUT); expect(p.vy).toBeGreaterThan(5);
  });
  it('stops at the wall, and stays there', () => {
    const { m, p } = caught(SEEDS[0]); let n = 0; do play(m, NO_INPUT); while (m.run && ++n < 400);
    expect(n).toBeLessThan(400); expect(m.phase).toBe('play');
    for (let k = 0; k < 40; k++) expect(play(m, NO_INPUT)[p.id]).toBe(NO_INPUT); expect(Math.hypot(p.vx, p.vy)).toBeLessThan(1);
  });
  it('is the person\'s from the first move or button, for good', () => {
    for (const first of [{ x: -1 }, { y: 1 }, { fire: true }, { strike: true }, { link: true }]) {
      const { m, p } = caught(SEEDS[0]), act = { ...NO_INPUT, ...first }; play(m, NO_INPUT); expect(m.run).toBeDefined();
      expect(play(m, act)[p.id]).toBe(act); for (let n = 0; n < 20 && m.active === p.id; n++) { expect(play(m, NO_INPUT)[p.id]).toBe(NO_INPUT); }
    }
  });
  it('does not start for a man who was standing, nor for one the person had already stopped', () => {
    const a = caught(SEEDS[0]); a.p.vy = 1; expect(play(a.m, NO_INPUT)[a.p.id]).toBe(NO_INPUT);
    const b = taken(SEEDS[0]); play(b.m, { ...NO_INPUT, x: 1 }); Object.assign(b.m.ball, { owner: b.p.id, x: b.p.x, y: b.p.y });
    if (b.m.active === b.p.id) expect(play(b.m, NO_INPUT)[b.p.id]).toBe(NO_INPUT);
  });
  it('ends when he goes down or loses the ball', () => {
    const a = caught(SEEDS[0]); play(a.m, NO_INPUT); a.p.mode = 'down'; a.p.timer = 30; play(a.m, NO_INPUT); expect(a.m.run).toBeUndefined();
    const b = caught(SEEDS[0]); play(b.m, NO_INPUT); b.m.ball.owner = -1; play(b.m, NO_INPUT); expect(b.m.run).toBeUndefined();
  });
});
