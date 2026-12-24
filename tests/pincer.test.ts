import { describe, expect, it } from 'vitest';
import { aiInputs } from '../src/core/ai';
import { costOf } from '../src/core/links';
import { NO_INPUT, createMatch, step, type Match, type Player } from '../src/core/match';
import { CLUBS, type Squad } from '../src/core/squads';

/** Their Playmaker has the ball in midfield, our Enforcer is on him, our Tank is on the same side and has to go around. Everybody else is far away.
 * The three roles are handed out here: not every club lines up all of them. */
function scene(squads: [Squad, Squad], breath: number): { m: Match; tank: Player; hold: () => void } {
  const m = createMatch(11, squads); while (m.phase !== 'play') step(m, []);
  const men = (team: number) => m.players.filter((p) => p.team === team && p.role !== 'Goalkeeper'), [jaw, tank] = men(0), [o] = men(1);
  jaw.role = 'Enforcer'; tank.role = 'Tank'; o.role = 'Playmaker';
  m.pylons = []; m.players.forEach((p, i) => { Object.assign(p, { x: p.team ? 25 : -25, y: i % 9 - 4, vx: 0, vy: 0, mode: 'free' }); });
  Object.assign(tank, { x: 12, y: 9, stamina: breath });
  /** The carrier and the Enforcer stand still: only the Tank's own mind can turn him around. */
  const hold = () => { Object.assign(o, { x: 12, y: 0, vx: 0, vy: 0 }); Object.assign(jaw, { x: 12, y: 3, vx: 0, vy: 0, stamina: 1 }); Object.assign(m.ball, { owner: o.id, x: 12, y: 0, vx: 0, vy: 0 }); m.brains[o.id].held = 0; };
  hold(); return { m, tank, hold };
}
const pairs = CLUBS.map((c, i) => [c.short, c, CLUBS[(i + 1) % CLUBS.length]] as const);

describe('Tank and Enforcer closing in from both sides', () => {
  it.each(pairs)('%s: sprints only on the breath the move will not need', (_, us, them) => {
    const sprints = (over: number) => { const { m, tank } = scene([us, them], 0); tank.stamina = costOf(m, 0) + over; const i = aiInputs(m)[tank.id]; expect(Math.hypot(i.x, i.y)).toBeGreaterThan(0.5); return i.sprint; };
    expect(sprints(0.3)).toBe(true); expect(sprints(0.1)).toBe(false);
  });

  it.each(pairs)('%s: never gives up on the way for want of breath', (_, us, them) => {
    const { m, tank, hold } = scene([us, them], 1); tank.stamina = costOf(m, 0) + 0.02;
    for (let t = 0; t < 90; t++) { const input = aiInputs(m)[tank.id]; step(m, m.players.map((p) => (p === tank ? input : NO_INPUT))); hold(); expect(tank.stamina, `tick ${t}`).toBeGreaterThanOrEqual(costOf(m, 0)); }
  });

  it('leaves clubs without a style as they were: the recorded matches are theirs', () => {
    const plain = (s: Squad): Squad => ({ ...s, style: undefined }), { m, tank } = scene([plain(CLUBS[0]), plain(CLUBS[1])], 0);
    tank.stamina = costOf(m, 0) + 0.1; expect(aiInputs(m)[tank.id].sprint).toBe(true);
  });
});
