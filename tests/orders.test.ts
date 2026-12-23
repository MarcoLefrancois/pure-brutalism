import { describe, expect, it } from 'vitest';
import { captain } from '../src/agent/scripts';
import { ending, EVEN, Game, playMatch, Rerun, type Side } from '../src/agent/turns';
import { aiInputs } from '../src/core/ai';
import { createMatch, NO_INPUT, step, type Input, type Match, type Player } from '../src/core/match';
import { obey, REFLEX, type Act, type Orders, type Plan } from '../src/core/orders';
import type { Member } from '../src/core/squads';
import { Watcher } from '../src/core/watch-log';

/** Play is on, everybody far away along the bottom wall, and only the men named by the test are moved in. */
const scene = (half: 1 | 2 = 1): Match => { const m = createMatch(5, EVEN); m.phase = 'play'; m.half = half; m.players.forEach((p) => { if (p.role !== 'Goalkeeper') Object.assign(p, { x: (p.id % 9) * 3 - 14 + p.team, y: 15 - p.team * 1.5, vx: 0, vy: 0 }); }); m.ball.x = 0; m.ball.y = -15; return m; };
const man = (m: Match, team: 0 | 1, number: number): Player => m.players.find((p) => p.team === team && p.number === number)!;
const put = (p: Player, x: number, y: number, fx = 1, fy = 0) => Object.assign(p, { x, y, vx: 0, vy: 0, fx, fy });
const give = (m: Match, p: Player) => { m.ball.owner = p.id; m.ball.x = p.x; m.ball.y = p.y; };
const told = (m: Match, team: 0 | 1, number: number, plan: Plan): Input => { const l: Input[] = m.players.map(() => NO_INPUT); obey(m, team, { men: { [number]: plan } }, l); return l[man(m, team, number).id]; };
const all = (a: Act): Plan => ({ ball: [a], ours: [a], theirs: [a] });
/** Runs for a while with both teams under orders. */
const run = (m: Match, ticks: number, a: Orders, b: Orders = { men: {} }, each?: (l: Input[]) => void) => { m.bossed = [true, true]; for (let i = 0; i < ticks && m.phase === 'play'; i++) { const l = aiInputs(m); obey(m, 0, a, l); obey(m, 1, b, l); each?.(l); step(m, l); } };

describe('orders', () => {
  it('go: he gets there, around the pylon that stands in the way', () => {
    const m = scene(), p = man(m, 0, 6); put(p, -20, -8); run(m, 240, { men: { 6: all({ do: 'go', x: -6, y: -8, sprint: true }) } }); expect(Math.hypot(p.x + 6, p.y + 8)).toBeLessThan(1);
  });
  it('mark: he stands between his man and the goal to defend', () => {
    const m = scene(), p = man(m, 0, 4), o = man(m, 1, 9); put(p, 0, 0); put(o, -8, 5); run(m, 150, { men: { 4: all({ do: 'mark', who: 9 }) } }); expect(p.x).toBeLessThan(o.x); expect(Math.hypot(p.x - o.x, p.y - o.y)).toBeLessThan(3);
  });
  it('ball: he goes and picks it up', () => { const m = scene(), p = man(m, 0, 5); put(p, -5, -14); run(m, 90, { men: { 5: { theirs: [{ do: 'ball' }] } } }); expect(m.ball.owner).toBe(p.id); });
  it('tackle and slide: he goes for the man he is given, and leaves at the right distance', () => {
    for (const how of ['tackle', 'slide'] as const) {
      const m = scene(), p = man(m, 0, 3), o = man(m, 1, 8); put(p, 0, 0); put(o, 9, 0, -1); give(m, o); let hit = false, from = 0;
      m.bossed = [true, true]; for (let i = 0; i < 120 && !hit; i++) { const l = aiInputs(m); obey(m, 0, { men: { 3: all({ do: how, who: 'carrier' }) } }, l); obey(m, 1, { men: {} }, l); if (!from && (l[p.id].fire || l[p.id].strike)) from = Math.hypot(o.x - p.x, o.y - p.y); step(m, l); hit = m.events.some((e) => (e.type === 'tackle' || e.type === 'trip') && e.by === p.id && e.victim === o.id); }
      expect(hit, how).toBe(true); expect(from).toBeGreaterThan(1); expect(from).toBeLessThan(how === 'tackle' ? REFLEX.close : REFLEX.low);
    }
  });
  it('pass: to the mate he is given, and only when he is free if asked so', () => {
    const m = scene(), p = man(m, 0, 5), q = man(m, 0, 8), o = man(m, 1, 4); put(p, 0, 0); put(q, 12, 0); give(m, p);
    const pass: Act = { do: 'pass', to: 8, free: true }; expect(told(m, 0, 5, { ball: [pass] }).kick!.x).toBeGreaterThan(0.95);
    put(o, 6, 0.3); expect(told(m, 0, 5, { ball: [pass] }).kick).toBeUndefined(); expect(told(m, 0, 5, { ball: [{ ...pass, free: false }] }).kick).toBeDefined(); expect(told(m, 0, 5, { ball: [pass, { do: 'shoot' }] }).kick!.speed).toBeGreaterThan(30);
  });
  it('pass: never to a mate who stands on him, which has no direction', () => { const m = scene(), p = man(m, 0, 5), q = man(m, 0, 8); put(p, 1, 1); put(q, 1, 1); give(m, p); expect(told(m, 0, 5, { ball: [{ do: 'pass', to: 8 }] }).kick).toBeUndefined(); });
  it('shoot: from as close as he is told, at the corner he is told', () => {
    const m = scene(), p = man(m, 0, 9); put(p, 10, 0); give(m, p); expect(told(m, 0, 9, { ball: [{ do: 'shoot', within: 12 }] }).kick).toBeUndefined();
    put(p, 20, 0); give(m, p); expect(told(m, 0, 9, { ball: [{ do: 'shoot', within: 12, side: 1 }] }).kick!.y).toBeGreaterThan(0.1); expect(told(m, 0, 9, { ball: [{ do: 'shoot', within: 12, side: -1 }] }).kick!.y).toBeLessThan(-0.1);
  });
  it('throw: at a breaker, on the right side in both halves', () => {
    for (const half of [1, 2] as const) { const m = scene(half), p = man(m, 0, 5), d = half === 1 ? 1 : -1; put(p, 12 * d, -10); give(m, p); const k = told(m, 0, 5, { ball: [{ do: 'throw', x: 18, y: -17 }] }).kick!; expect(k.x * d).toBeGreaterThan(0.4); expect(k.y).toBeLessThan(-0.6); }
  });
  it('link: calls the move when it is there, and passes to the next act when it is not', () => {
    const m = scene(), a = man(m, 0, 2), b = man(m, 0, 3), o = man(m, 1, 8); put(a, -3, 0); put(b, 3, 0); put(o, 0, 0); give(m, o); expect(told(m, 0, 2, { theirs: [{ do: 'link' }] }).link).toBe(true);
    put(b, 20, 10); expect(told(m, 0, 2, { theirs: [{ do: 'link' }, { do: 'go', x: 10, y: 0 }] }).x).toBeGreaterThan(0.5);
  });
  it('changes the plan the moment the ball changes sides', () => {
    const m = scene(), p = man(m, 0, 6), plan: Plan = { ours: [{ do: 'go', x: 20, y: 0 }], theirs: [{ do: 'go', x: -20, y: 0 }] }; put(p, 0, 0);
    give(m, man(m, 0, 8)); expect(told(m, 0, 6, plan).x).toBeGreaterThan(0.5); give(m, man(m, 1, 8)); expect(told(m, 0, 6, plan).x).toBeLessThan(-0.5);
  });
  it('reads the same from both ends', () => {
    const a = scene(1), b = scene(2); for (const [m, d] of [[a, 1], [b, -1]] as const) { put(man(m, 0, 6), -4 * d, 3, d); put(man(m, 1, 7), 6 * d, -2); }
    for (const act of [{ do: 'go', x: 15, y: -4 }, { do: 'mark', who: 7 }, { do: 'tackle', who: 7 }] as Act[]) { const p = told(a, 0, 6, all(act)), q = told(b, 0, 6, all(act)); expect(q.x).toBeCloseTo(-p.x, 9); expect(q.y).toBeCloseTo(p.y, 9); }
  });
  it('steps out of a mate he stands exactly on', () => {
    const m = scene(), p = man(m, 0, 7), q = man(m, 0, 8), same: Plan = all({ do: 'go', x: 20, y: 0 }); put(p, 0, 0); put(q, 0, 0); run(m, 60, { men: { 7: same, 8: same } }); expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeGreaterThan(1);
  });
});

describe('without orders', () => {
  it('an outfield man never tackles, passes or shoots, over whole matches', () => {
    for (let seed = 1; seed <= 3; seed++) {
      const g = new Game(seed, 180, [{ kind: 'ai' }, { kind: 'model' }]);
      while (g.m.phase !== 'over') { const l = g.advance(); g.m.players.forEach((p) => { if (p.team === 1 && p.role !== 'Goalkeeper' && g.m.phase === 'play') { const i = l[p.id]; expect(!!(i.fire || i.strike || i.link || i.kick)).toBe(false); } }); }
      expect(g.m.swaps[1]).toEqual([]); expect(g.m.score[0]).toBeGreaterThan(g.m.score[1]);
    }
  });
  it('a keeper dives as he always does, and lets go of the ball after three seconds', () => {
    let dives = 0; const g = new Game(2, 180, [{ kind: 'ai' }, { kind: 'model' }]); while (g.m.phase !== 'over') { g.advance(); dives += g.m.events.filter((e) => e.type === 'dive' && e.by === 9).length; } expect(dives).toBeGreaterThan(3);
    const m = scene(), k = man(m, 0, 1); give(m, k); let kept = 0; run(m, 400, { men: {} }, { men: {} }, (l) => { if (m.ball.owner === k.id) kept++; if (l[k.id].kick) kept += 0; }); expect(m.ball.owner).not.toBe(k.id); expect(kept).toBeGreaterThanOrEqual(REFLEX.hold - 1); expect(kept).toBeLessThan(REFLEX.hold + 5);
  });
  it('the bench of an ordinary match still moves by itself, and that of a team with orders does not', () => {
    const swaps = (bossed?: [boolean, boolean]) => { const n = [0, 0]; for (let s = 1; s <= 6; s++) { const m = createMatch(s, EVEN); m.bossed = bossed; m.players.forEach((p) => { if (p.id % 9 > 6) p.energy = 5; }); while (m.phase !== 'over' && m.half === 1) { step(m, aiInputs(m)); m.events.forEach((e) => { if (e.type === 'swap') n[e.team]++; }); } } return n; };
    const [a, b] = swaps(), [c, d] = swaps([true, false]); expect(a).toBeGreaterThan(0); expect(b).toBeGreaterThan(0); expect(c).toBe(0); expect(d).toBeGreaterThan(0);
  });
});

describe('a match with orders', () => {
  const sides = (own: number): [Side, Side] => (own ? [{ kind: 'naive' }, { kind: 'captain' }] : [{ kind: 'captain' }, { kind: 'naive' }]), about = { build: 'test', at: '' };
  it('has a turn at each restart and then every three seconds of play', async () => {
    const g = new Game(3, 180, sides(0)); let since = 0, fresh = true;
    while (g.m.phase !== 'over') { if (g.due) { expect(fresh || since >= 180).toBe(true); g.tell(0, captain(g.m, 0).orders); g.turned(); since = 0; fresh = false; } const was = g.m.gate; g.advance(); since += g.m.gate - was; if (g.m.phase !== 'play') fresh = true; else expect(since).toBeLessThanOrEqual(181); }
  });
  it('comes out of its file exactly as it was played, ten times out of ten', async () => {
    for (let seed = 1; seed <= 10; seed++) { const f = await playMatch({ seed, every: seed % 2 ? 180 : 120, sides: sides(seed % 2), ...about }), r = new Rerun(JSON.parse(JSON.stringify(f))); let n = 0; while (r.g.m.phase !== 'over') n += r.next().length; expect(ending(r.g)).toEqual(f.end); expect(r.faithful).toBe(true); expect(n).toBe(f.turns.length); }
  });
  it('gives both sides the same men and no strength of a club', () => {
    const [a, b] = EVEN, worth = (l: Member[]) => l.map((q) => [q.role, q.attr, q.home, !!q.star]); expect(worth(b.members)).toEqual(worth(a.members)); expect(worth(b.bench!)).toEqual(worth(a.bench!)); expect(new Set([...b.members, ...b.bench!].map((q) => q.number)).size).toBe(12); expect(a.synergy ?? b.synergy).toBeUndefined(); expect(a.short).not.toBe(b.short);
  });
  it('never loses a position, even with two men sent to the same place', async () => {
    for (const seed of [116, 119, 135, 150]) { const own = seed % 2, f = await playMatch({ seed, every: 180, sides: sides(own), ...about }); expect(f.faults.filter((q) => !q.startsWith('held')), `${seed}`).toEqual([]); }
    expect(new Watcher(createMatch(1, EVEN)).faults).toEqual([]);
  });
});
