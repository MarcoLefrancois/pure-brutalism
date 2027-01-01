import { describe, expect, it } from 'vitest';
import { DEAD_WEIGHT, NO_INPUT, breathOf, createMatch, step, type GameEvent, type Input, type Match, type Player } from '../src/core/match';
import { PLAYABLE } from '../src/core/invited';
import { ANVIL, type Role, type Squad } from '../src/core/squads';

const TRADES: Role[] = ['Tank', 'Enforcer', 'Disruptor', 'Playmaker', 'Striker'];
/** One man of a real club, everybody else far from his way. */
function alone(role: Role, squad: Squad = ANVIL): { m: Match; p: Player; go: (ticks: number, input: Partial<Input>) => GameEvent[] } {
  const m = createMatch(5, [squad, ANVIL]); for (let k = 0; k < 400 && m.phase !== 'play'; k++) step(m, []);
  const p = m.players.find((q) => q.team === 0 && q.role === role)!; Object.assign(p, { x: -20, y: 0, vx: 0, vy: 0, fx: 1, fy: 0, mode: 'free', energy: 100 }); p.stamina = breathOf(p);
  return { m, p, go: (ticks, input) => Array.from({ length: ticks }, () => {
    m.players.forEach((q) => { if (q !== p) Object.assign(q, { x: -25 + q.id, y: -14, vx: 0, vy: 0 }); }); Object.assign(m.ball, { x: -28, y: 14, vx: 0, vy: 0, owner: -1 }); m.power.forEach((l) => { l[0] = l[1] = 0; });
    step(m, m.players.map((q) => (q === p ? { ...NO_INPUT, x: 1, ...input } : NO_INPUT))); return [...m.events];
  }).flat() };
}
const charge = (a: ReturnType<typeof alone>, input: Partial<Input> = {}): boolean => { const e = a.go(1, { ...input, strike: true }).find((q) => q.type === 'lunge'); if (e?.type !== 'lunge') throw new Error('no charge'); return e.heavy; };

describe('a heavy tackle takes a sprint', () => {
  for (const role of TRADES) {
    it(`${role}: never at a run`, () => { const a = alone(role); a.go(45, {}); expect(charge(a)).toBe(false); });
    it(`${role}: at a full sprint`, () => { const a = alone(role); a.go(45, { sprint: true }); expect(charge(a, { sprint: true })).toBe(true); });
  }
  it('the run of every club, whatever makes it faster, is still a run', () => {
    for (const c of PLAYABLE) for (const role of TRADES) { if (!c.members.some((q) => q.role === role)) continue; const a = alone(role, c); if (a.m.phantom) a.m.phantom.left[a.p.id] = 999; a.m.score = [0, 30]; a.go(45, {}); expect(charge(a), `${c.short} ${role}`).toBe(false); }
  });
  it('the button is not enough, his legs have to be there', () => { const a = alone('Tank'); expect(charge(a, { sprint: true })).toBe(false); });
  it('the speed counts, not the button: let go just before, it is still heavy', () => { const a = alone('Tank'); a.go(45, { sprint: true }); expect(charge(a)).toBe(true); });
  it('let go long before, it is not', () => { const a = alone('Tank'); a.go(45, { sprint: true }); a.go(30, {}); expect(charge(a)).toBe(false); });
  it('out of breath, never', () => { const a = alone('Tank'); a.p.stamina = 0; a.p.winded = true; a.go(45, { sprint: true }); expect(a.p.winded).toBe(true); expect(charge(a, { sprint: true })).toBe(false); });
  it('with a ball and chain at his feet, never', () => { const a = alone('Tank'); a.p.attr = { ...a.p.attr, SPD: 90 }; for (let i = 0; i < 45; i++) { a.m.power[1][DEAD_WEIGHT] = 9; a.go(1, { sprint: true }); } expect(charge(a, { sprint: true })).toBe(false); });
  it('a charge keeps what it was when he let go of the button on the way', () => { const a = alone('Tank'); a.go(45, { sprint: true }); charge(a, { sprint: true }); a.go(5, {}); expect(a.p.mode).toBe('tackle'); expect(a.p.heavy).toBe(true); });
});
