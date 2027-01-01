import { describe, expect, it } from 'vitest';
import { createMatch, NO_INPUT } from '../src/core/match';
import { CARRY_ON, play } from '../src/core/session';

describe('a person who touches nothing', () => {
  it('finds his man where he stopped, never running off by himself', () => {
    let seen = 0;
    for (let seed = 0; seed < 6; seed++) {
      const m = createMatch(3000 + seed); let struck = -99;
      while (m.phase !== 'over') {
        const inputs = play(m, NO_INPUT); if (m.phase !== 'play' || m.active < 0) continue; if (m.activeFor >= CARRY_ON) expect(inputs[m.active]).toBe(NO_INPUT);
        const p = m.players[m.active]; /* A hard ball, in the hands or in the ribs, moves him for a moment. */ if (m.events.some((e) => (e.type === 'pickup' || e.type === 'body') && e.by === m.active)) struck = m.tick; if (m.tick - struck < 14) continue; if (m.activeFor > CARRY_ON + 24 /* From a full sprint, it takes 23 ticks to stop. */ && p.mode === 'free' && m.players.every((o) => o === p || Math.hypot(o.x - p.x, o.y - p.y) > 3)) { seen++; expect(Math.hypot(p.vx, p.vy), `seed ${seed}, tick ${m.tick}`).toBeLessThan(1); }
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
  it('stops being carried the moment he has the ball', () => {
    const { m, p } = taken(SEEDS[0]); Object.assign(m.ball, { owner: p.id, x: p.x, y: p.y }); expect(play(m, NO_INPUT)[p.id]).toBe(NO_INPUT);
  });
});
