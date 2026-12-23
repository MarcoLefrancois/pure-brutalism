import { ARENA, attackDir, NO_INPUT, type Input, type Match, type Player } from '../core/match';
import { holds, type Act, type Orders, type Plan } from '../core/orders';

const len = (x: number, y: number) => Math.sqrt(x * x + y * y);
const to = (p: Player, x: number, y: number, sprint = false): Input => { const dx = x - p.x, dy = y - p.y, d = len(dx, dy); return d < 0.6 ? NO_INPUT : { ...NO_INPUT, x: dx / d, y: dy / d, sprint }; };

/**
 * The yardstick: the opponent a model has to beat five times out of five. It thinks at every step but knows three things:
 * the closest man runs at the ball and tackles, the carrier runs at the goal, and shoots from 14 metres. The others stay home.
 * Never to be tuned: a softer yardstick proves nothing.
 */
export function naive(): (m: Match, team: 0 | 1, inputs: Input[]) => void {
  let near = -1, at = -999;
  return (m, team, inputs) => {
    const dir = attackDir(m, team), mine = m.players.filter((p) => p.team === team && p.role !== 'Goalkeeper' && !p.out), b = m.ball;
    if (m.tick - at >= 180) { at = m.tick; near = mine.filter((p) => p.mode === 'free').sort((p, q) => len(p.x - b.x, p.y - b.y) - len(q.x - b.x, q.y - b.y))[0]?.id ?? -1; }
    for (const p of mine) {
      if (b.owner === p.id) {
        const gx = dir * ARENA.halfX - p.x;
        if (len(gx, p.y) < 14) { const y = 2.4 * (p.id % 2 ? 1 : -1) - p.y, k = len(gx, y); inputs[p.id] = { ...NO_INPUT, kick: { x: gx / k, y: y / k, speed: 34, lob: false } }; } else inputs[p.id] = to(p, dir * 28, 0, true);
      } else if (p.id === near) {
        const o = m.players[b.owner], d = o ? len(o.x - p.x, o.y - p.y) : 99;
        inputs[p.id] = { ...to(p, b.x, b.y, true), fire: !!o && o.team !== team && d < 2.6 && p.fireHeld === 0 };
      } else inputs[p.id] = to(p, p.home[0] * dir, p.home[1]);
    }
  };
}

/**
 * The free proof: orders alone, changed only at each turn, as a model would give them. Two men on the ball, one in front
 * of the goal, one on each dangerous opponent, the forwards up the floor, and the ball to whoever is free.
 */
export function captain(m: Match, team: 0 | 1): { orders: Orders; say: string } {
  const dir = attackDir(m, team), men: Record<number, Plan> = {}, b = m.ball, fx = (p: { x: number }) => p.x * dir;
  const mates = m.players.filter((p) => p.team === team && !p.out), field = mates.filter((p) => p.role !== 'Goalkeeper'), foes = m.players.filter((p) => p.team !== team && !p.out && p.role !== 'Goalkeeper');
  const near = [...field].sort((p, q) => len(p.x - b.x, p.y - b.y) + (p.mode === 'free' ? 0 : 6) - len(q.x - b.x, q.y - b.y) - (q.mode === 'free' ? 0 : 6) || p.id - q.id);
  const press = new Set(near.slice(0, 3).map((p) => p.number)), rest = field.filter((p) => !press.has(p.number));
  const back = [...rest].sort((p, q) => fx(p) - fx(q))[0], up = field.filter((p) => p.role === 'Striker' || p.role === 'Playmaker').sort((p, q) => fx(q) - fx(p) || p.id - q.id);
  // The most advanced opponents first, each to the closest man still without a job.
  const free = rest.filter((p) => p !== back), marked = new Map<number, number>();
  for (const o of [...foes].sort((p, q) => fx(p) - fx(q))) { const p = free.filter((q) => !marked.has(q.number)).sort((q, r) => len(q.x - o.x, q.y - o.y) - len(r.x - o.x, r.y - o.y))[0]; if (p) marked.set(p.number, o.number); }
  field.forEach((p, i) => {
    const lane = [-9, 9, 0, -5, 5, -12, 12, 2][i % 8], out: Act[] = up.filter((q) => q !== p && fx(q) > fx(p) - 2).slice(0, 3).map((q) => ({ do: 'pass', to: q.number, free: true }));
    men[p.number] = {
      ball: [{ do: 'shoot', within: 13 }, ...out, { do: 'go', x: 27, y: Math.sign(p.y || 1) * 3, sprint: true }],
      ours: [p === back ? { do: 'go', x: -14, y: 0 } : up.includes(p) ? { do: 'go', x: 19, y: lane, sprint: true } : { do: 'go', x: Math.min(12, fx(b) + 2), y: lane }],
      theirs: press.has(p.number) ? [{ do: 'tackle', who: 'carrier' }, { do: 'ball' }] : p === back ? [{ do: 'go', x: -23, y: 0 }] : [{ do: 'mark', who: marked.get(p.number) ?? 'carrier' as never }],
    };
  });
  const keeper = mates.find((p) => p.role === 'Goalkeeper'); if (keeper) men[keeper.number] = { ball: near.map((p) => ({ do: 'pass', to: p.number, free: true })) };
  const spent = field.filter((p) => p.energy < 20).sort((p, q) => p.energy - q.energy)[0], on = m.bench[team][0], lead = near[0];
  return { orders: { men, changes: spent && on ? [{ out: spent.number, on: on.number }] : [] }, say: holds(m, team) ? `Forward. ${up[0]?.name ?? 'Somebody'} is the target.` : `${lead?.name ?? 'Everybody'} on the ball, the rest on their men.` };
}
