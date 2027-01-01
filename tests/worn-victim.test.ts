import { describe, expect, it } from 'vitest';
import { NO_INPUT, createMatch, step, type Match, type Player } from '../src/core/match';
import { ANVIL, BOILERMEN, type Role, type Squad } from '../src/core/squads';
import { MANIACS } from '../src/core/invited';
import { defaultTuning as T } from '../src/core/tuning';

type State = Partial<Pick<Player, 'energy' | 'stamina' | 'winded' | 'hurt'>>;
/** One charge, already launched, into a man who stands still: `v` is its speed, `state` what he has left. */
function hit(v: number, state: State, { victim = 'Tank', by = 'Disruptor', heavy = false, squad = BOILERMEN }: { victim?: Role; by?: Role; heavy?: boolean; squad?: Squad } = {}): { m: Match; o: Player } {
  const m = createMatch(5, [ANVIL, squad]); for (let k = 0; k < 400 && m.phase !== 'play'; k++) step(m, []);
  const p = m.players.find((q) => q.team === 0 && q.role === by)!, o = m.players.find((q) => q.team === 1 && q.role === victim)!;
  m.players.forEach((q) => Object.assign(q, { x: -25 + q.id, y: q.team ? 14 : -14, vx: 0, vy: 0, mode: 'free', energy: 100 })); Object.assign(m.ball, { x: 28, y: 14, vx: 0, vy: 0, owner: -1 });
  m.carried = [9, 9]; // Nobody is carried off: an injury puts a man on the floor too, and this is not about it.
  Object.assign(p, { x: 0, y: 0, fx: 1, fy: 0, vx: v, vy: 0, mode: 'tackle', timer: 12, heavy }); Object.assign(o, { x: 1.2, y: 0, fx: -1, fy: 0, ...state });
  for (let k = 0; k < 6 && !m.events.some((e) => e.type === 'tackle'); k++) step(m, m.players.map(() => NO_INPUT));
  if (!m.events.some((e) => e.type === 'tackle')) throw new Error('no contact'); return { m, o };
}
/** The speed it takes to put him down. */
function needed(state: State, how: Parameters<typeof hit>[2] = {}): number {
  let lo = 9, hi = 40; if (hit(hi, state, how).o.mode !== 'down') return Infinity;
  for (let k = 0; k < 14; k++) { const v = (lo + hi) / 2; if (hit(v, state, how).o.mode === 'down') hi = v; else lo = v; } return hi;
}

describe('what a man has left tells when he is hit', () => {
  const fresh = needed({});
  it('a fresh Tank takes a real run to go down', () => { expect(fresh).toBeGreaterThan(12); expect(fresh).toBeLessThan(33); });
  it('down to 40 energy, nothing changes', () => { expect(needed({ energy: 40 })).toBeCloseTo(fresh, 1); });
  it('below, he goes down more and more easily', () => { const half = needed({ energy: 20 }), spent = needed({ energy: 0 }); expect(half).toBeLessThan(fresh - 2); expect(spent).toBeLessThan(half - 2); });
  it('out of breath, a little more easily', () => { const v = needed({ stamina: 0, winded: true }); expect(v).toBeLessThan(fresh - 1); expect(v).toBeGreaterThan(needed({ energy: 0 })); });
  it('already hurt, a little more easily', () => { const v = needed({ hurt: true }); expect(v).toBeLessThan(fresh - 1); expect(v).toBeGreaterThan(needed({ energy: 0 })); });
  it('all at once, it stops somewhere: a spent Tank is still no Playmaker', () => { const all = needed({ energy: 0, stamina: 0, winded: true, hurt: true }); expect(all).toBeLessThan(needed({ energy: 0 })); expect(all).toBeGreaterThan(fresh - 7.5); expect(hit(all - 1, {}, { victim: 'Playmaker' }).o.mode).toBe('down'); });

  const floor = (state: State, how: Parameters<typeof hit>[2]) => { const { o } = hit(30, state, { victim: 'Striker', ...how }); expect(o.mode).toBe('down'); return o.timer; };
  for (const heavy of [false, true]) it(`${heavy ? 'heavy' : 'ordinary'}: a spent man stays down a quarter longer`, () => {
    const t = heavy ? T.heavyDownTicks : T.downTicks; expect(floor({}, { heavy })).toBe(t); expect(floor({ energy: 40 }, { heavy })).toBe(t); expect(floor({ energy: 20 }, { heavy })).toBe(Math.round(t * 1.125)); expect(floor({ energy: 0 }, { heavy })).toBe(Math.round(t * 1.25));
  });
  it('breath and an old wound do not keep him down', () => { expect(floor({ stamina: 0, winded: true, hurt: true }, {})).toBe(T.downTicks); });
  it('the Maniacs still get up sooner than the others', () => { expect(floor({ energy: 0 }, { squad: MANIACS })).toBeLessThan(floor({ energy: 0 }, {})); });
  it('the kind of blow is the business of the one who strikes', () => { for (const heavy of [false, true]) { const { m } = hit(30, { energy: 0, stamina: 0, winded: true, hurt: true }, { heavy }); expect(m.events.find((e) => e.type === 'tackle')).toMatchObject({ heavy }); } });
  it('a club without a style plays the recorded matches: nothing changes for it', () => { const squad = { ...BOILERMEN, style: undefined }; expect(needed({ energy: 0, hurt: true }, { squad })).toBeCloseTo(needed({}, { squad }), 1); expect(floor({ energy: 0 }, { squad })).toBe(T.downTicks); });
});
