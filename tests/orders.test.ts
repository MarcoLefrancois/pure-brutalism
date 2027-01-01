import { describe, expect, it } from 'vitest';
import { aiInputs } from '../src/core/ai';
import { createMatch, giveOrder, keeping, ORDER, step, type Match, type Order } from '../src/core/match';
import { play } from '../src/core/session';
import { CLUBS } from '../src/core/squads';
import { defaults } from '../src/game/bindings';
import { codeOf, orderOf } from '../src/game/orders';

const at = (seed: number, clubs: [number, number] = [0, 1]): Match => { const m = createMatch(seed, [CLUBS[clubs[0]], CLUBS[clubs[1]]]); while (m.phase !== 'play') play(m); return m; };
const energy = (m: Match, team: 0 | 1) => m.players.filter((p) => p.team === team && !keeping(m, p)).map((p) => p.energy);
/** One second of play with nobody running, so that nobody is hit. */
const second = (m: Match) => { for (let k = 0; k < 60; k++) { m.freeze = 0; step(m, []); } };
/** The mean place of the eight, in metres toward the goal of the others, over many ticks of the same match. */
function height(order: Order | undefined, ours: boolean): number {
  let sum = 0, n = 0;
  for (let seed = 0; seed < 4; seed++) { const m = at(700 + seed); if (order) giveOrder(m, 0, order);
    while (m.half === 1 && m.phase !== 'half') { play(m); const c = m.players[m.ball.owner]; if (m.phase !== 'play' || !c || (c.team === 0) !== ours) continue; const dir = m.half === 1 ? Math.sign(m.players.find((p) => p.team === 1 && p.role === 'Goalkeeper')!.x) : 1;
      for (const p of m.players) if (p.team === 0 && !keeping(m, p) && !p.out && p.role !== 'Striker') { sum += (p.x - m.ball.x) * dir; n++; } } }
  return sum / n;
}

describe('the orders of the bench', () => {
  it('holds one order at a time, and the same one twice calls it off', () => {
    const m = at(1); expect(m.orders).toBeUndefined();
    giveOrder(m, 0, 'press'); expect(m.orders![0]).toBe('press'); giveOrder(m, 0, 'fold'); expect(m.orders![0]).toBe('fold');
    giveOrder(m, 0, 'fold'); expect(m.orders![0]).toBeUndefined(); expect(m.orders![1]).toBeUndefined();
  });

  it('is followed from the next tick', () => {
    for (const order of ['press', 'fold'] as const) {
      let moved = 0; for (let seed = 0; seed < 5; seed++) { const m = at(20 + seed); for (let k = 0; k < 90; k++) play(m); const told = structuredClone(m); giveOrder(told, 0, order); if (JSON.stringify(aiInputs(m)) !== JSON.stringify(aiInputs(told))) moved++; }
      expect(moved).toBeGreaterThan(3);
    }
  });

  it('holds through half-time and overtime, and a new match starts without one', () => {
    const m = at(3); m.golden = true; giveOrder(m, 0, 'fold'); const halves = new Set<number>();
    while (m.phase !== 'over') { play(m); if (m.half === 2) m.score = [0, 0]; if (m.phase === 'play') halves.add(m.half); expect(m.orders![0]).toBe('fold'); }
    expect([...halves]).toEqual([1, 2, 3]); expect(createMatch(4).orders).toBeUndefined();
  });

  it('takes its toll from the outfield players of the side told to press, and only in play', () => {
    const cost = (order?: Order, clubs?: [number, number]) => { const m = at(5, clubs); if (order) giveOrder(m, 0, order); const was = [energy(m, 0), energy(m, 1)], keeper = m.players.find((p) => p.team === 0 && keeping(m, p))!, had = keeper.energy; second(m); return { m, mine: energy(m, 0).map((e, i) => was[0][i] - e), theirs: energy(m, 1).map((e, i) => was[1][i] - e), keeper: had - keeper.energy }; };
    const press = cost('press'); expect(press.mine).toHaveLength(8); for (const e of press.mine) expect(e).toBeCloseTo(ORDER.toll); for (const e of press.theirs) expect(e).toBe(0); expect(press.keeper).toBe(0);
    for (const e of cost('fold').mine) expect(e).toBe(0);
    // A club that presses by nature, with no order, pays nothing.
    const nature = CLUBS.findIndex((c) => c.style?.press); expect(nature).toBeGreaterThanOrEqual(0); for (const e of cost(undefined, [nature, 0]).mine) expect(e).toBe(0);
    const m = createMatch(6); giveOrder(m, 0, 'press'); while (m.phase !== 'play') { step(m, []); } for (const e of energy(m, 0)) expect(e).toBe(energy(createMatch(6), 0)[0]);
  });

  it('never wears a man below nothing', () => { const m = at(7); giveOrder(m, 0, 'press'); for (const p of m.players) p.energy = 0.1; second(m); for (const e of energy(m, 0)) expect(e).toBe(0); });

  it('steps up when told to press, and gets behind the ball when called back', () => {
    const none = height(undefined, false); expect(height('press', false)).toBeGreaterThan(none); expect(height('fold', false)).toBeLessThan(none);
    // With the ball, over whole matches the order moves them by less than chance does: the same moments, played on with it and without it.
    let back = 0, n = 0; for (let seed = 0; seed < 4; seed++) { const m = at(700 + seed); for (let k = 1; m.half === 1 && m.phase !== 'half'; k++) { play(m); if (k % 200 || m.phase !== 'play' || m.players[m.ball.owner]?.team !== 0) continue; const told = structuredClone(m), free = structuredClone(m), dir = Math.sign(m.players.find((p) => p.team === 1 && p.role === 'Goalkeeper')!.x); giveOrder(told, 0, 'fold'); for (let i = 0; i < 45; i++) { play(told); play(free); } told.players.forEach((p, i) => { if (p.team === 0 && !keeping(m, p) && p.role !== 'Striker') { back += (free.players[i].x - p.x) * dir; n++; } }); } }
    expect(n).toBeGreaterThan(40); expect(back / n).toBeGreaterThan(0.5);
  });

  it('never gives an order to the other side', () => { const m = at(8); giveOrder(m, 0, 'press'); while (m.phase !== 'over') { play(m); expect(m.orders![1]).toBeUndefined(); } });
});

describe('the keys of an order', () => {
  it('follows SHOOT and PASS wherever they are set', () => {
    const { keys } = defaults(), on = (code: string, map = keys) => orderOf((a) => map[a].includes(code));
    expect(on(keys.shoot[0])).toBe('press'); expect(on(keys.pass[0])).toBe('fold'); expect(on(keys.sprint[0])).toBeUndefined();
    expect(on('KeyG', { ...keys, shoot: ['KeyG'] })).toBe('press');
  });
  it('writes a key and never the mouse', () => { expect(codeOf(['Mouse0', 'Space'])).toBe('Space'); expect(codeOf(['Mouse2'])).toBeUndefined(); });
});
