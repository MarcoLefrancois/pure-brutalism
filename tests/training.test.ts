import { describe, expect, it } from 'vitest';
import { ARENA, BREAKERS, NO_INPUT, type Input, type Match } from '../src/core/match';
import { linkFor } from '../src/core/links';
import { DRILLS, Training } from '../src/core/training';

const to = (m: Match, x: number, y: number, more: Partial<Input> = {}): Input => { const p = m.players[m.active], d = Math.hypot(x - p.x, y - p.y) || 1; return { ...NO_INPUT, x: (x - p.x) / d, y: (y - p.y) / d, ...more }; };
/** Someone who does what the card says, no better. */
const pupil: Record<string, (t: Training, i: number) => Input> = {
  '0.0': (t, i) => { const m = t.match, p = m.players[m.active]; if (m.ball.owner !== p.id) return NO_INPUT; const q = m.players.filter((o) => o.team === 0 && !o.out && o !== p)[0]; return to(m, q.x, q.y, { fire: i % 40 < 3 && i % 80 > 40 }); },
  '0.1': (t, i) => { const m = t.match, p = m.players[m.active]; if (m.ball.owner !== p.id) return to(m, m.ball.x, m.ball.y); return p.x < 15 ? to(m, 20, p.y * 0.8, { sprint: true }) : { ...NO_INPUT, x: 1, y: i % 200 < 100 ? 1 : -1, strike: i % 40 < 25 }; },
  '0.2': (t, i) => { const m = t.match, p = m.players[m.active], q = m.players.filter((o) => o.team === 0 && !o.out && o !== p)[0]; return m.ball.owner === p.id ? to(m, q.x, q.y, { fire: i % 40 < 3 }) : { ...NO_INPUT, strike: m.ball.owner < 0 && m.ball.to !== undefined }; },
  '1.0': (t, i) => { const m = t.match, b = m.ball, p = m.players[2]; return to(m, b.x, b.y, { strike: Math.hypot(b.x - p.x, b.y - p.y) < 2.6 && i % 6 < 2 }); },
  '1.1': (t, i) => { const m = t.match, b = m.ball, p = m.players[2]; return to(m, b.x, b.y, { sprint: true, fire: Math.hypot(b.x - p.x, b.y - p.y) < 5 && i % 6 < 2 }); },
  '2.0': (t, i) => { const m = t.match, p = m.players[7], b = m.ball; if (b.owner !== 7) return to(m, b.x, b.y, { sprint: true }); const k = BREAKERS.filter((_, n) => m.breakers[n] !== 0).sort((q, r) => Math.hypot(q.x - p.x, q.y - p.y) - Math.hypot(r.x - p.x, r.y - p.y))[0], d = Math.hypot(k.x - p.x, k.y - p.y); return to(m, k.x, k.y, { sprint: d > 9, strike: d < 9 && i % 10 < 3 }); },
  '2.1': (t, i) => { const m = t.match, p = m.players[7], b = m.ball; if (b.owner !== 7) return to(m, b.x, b.y, { sprint: true }); return p.x < 17 ? to(m, 20, p.y * 0.6, { sprint: true }) : { ...NO_INPUT, x: 1, y: i % 200 < 100 ? 1 : -1, strike: i % 40 < 25 }; },
  '3.0': (t, i) => { const m = t.match, l = m.links[0]; return { ...NO_INPUT, x: 1, link: !l && i % 30 < 2, strike: !!l && l.step === 2 && m.ball.owner === 7 ? i % 8 < 3 : !!l && i % 8 < 3 }; },
  '3.1': (t, i) => { const m = t.match; return to(m, -2.5, 0.5, { link: !!linkFor(m, m.players[1]) && i % 10 < 2 }); },
};
const learn = (index: number, seed: number, limit = 60 * 150) => { const t = new Training(index, seed), took: Record<number, number> = {}; let i = 0; for (; i < limit && !t.finished; i++) { const task = Math.min(t.task, t.drill.tasks.length - 1); took[task] = (took[task] ?? 0) + 1; t.play(pupil[`${index}.${task}`](t, i)); } return { t, i, took }; };

describe('the training ground', () => {
  for (const [index, d] of DRILLS.entries()) if (index < DRILLS.length - 1) it(`lets someone who follows the card finish "${d.name}"`, () => {
    for (let seed = 1; seed <= 8; seed++) { const { t, i, took } = learn(index, seed); expect(t.finished, `seed ${seed}: task ${t.task}, ${t.have}, ${i} ticks ${JSON.stringify(took)}`).toBe(true); expect(t.match.half).toBe(1); }
  });
  it('gives nothing to someone who does nothing', () => {
    for (let index = 0; index < DRILLS.length; index++) { const t = new Training(index, 5); for (let i = 0; i < 6000; i++) t.play(NO_INPUT); expect([t.task, t.have], DRILLS[index].name).toEqual([0, 0]); expect(t.finished).toBe(false); }
  });
  it('keeps only the men of the task on the floor, and me among them', () => {
    for (let index = 0; index < 4; index++) for (let seed = 1; seed < 4; seed++) {
      const t = new Training(index, seed); for (let i = 0; i < 3000 && !t.finished; i++) {
        const task = Math.min(t.task, t.drill.tasks.length - 1); t.play(pupil[`${index}.${task}`](t, i), i % 50 === 0); const m = t.match, p = m.players[m.active];
        expect(p.out).toBe(false); expect(p.team).toBe(0); for (const q of m.players) if (!q.out && (Math.abs(q.x) > ARENA.halfX + 2 || Math.abs(q.y) > ARENA.halfY + 2 || !Number.isFinite(q.x))) throw new Error(`${q.name} at ${q.x}, ${q.y}`);
      }
    }
  });
  it('never ends in free play, and nobody is carried off', () => {
    const t = new Training(DRILLS.length - 1, 9); let goals = 0; for (let i = 0; i < 60 * 240; i++) { t.play(NO_INPUT); for (const e of t.match.events) { if (e.type === 'goal') goals++; expect(e.type).not.toBe('injury'); } }
    expect(goals).toBeGreaterThan(0); expect(t.match.half).toBe(1); expect(t.match.phase).not.toBe('over'); expect(t.match.players.every((p) => !p.out)).toBe(true);
  });
  it('names the buttons it is given', () => { const said = DRILLS.flatMap((d) => d.tasks.map((k) => k.say(['<P>', '<S>', '<T>', '<L>', '<U>']))).join(' '); for (const k of ['<P>', '<S>', '<T>', '<L>', '<U>']) expect(said).toContain(k); expect(said).not.toContain('undefined'); });
});
