import { describe, expect, it } from 'vitest';
import { bout, close, feud, over, press, simulate, start, today } from '../src/core/season';
import { target } from '../src/core/story';
import { CLUBS, MASS, type Role } from '../src/core/squads';
import { Sound } from '../src/game/audio';
import { ARENA, createMatch, GOAL, PLAYER_R, step } from '../src/core/match';
import { against, moveOf, Moves, NEAR, NEED, needed, roar, saidIn, upset, wallward, type Blow } from '../src/game/moves';
import { FLIGHT } from '../src/game/wrestle';

const plain = { ...CLUBS[0].members[0].attr, AGR: 60, POW: 60 };
const man = (role: Role, attr: Partial<typeof plain> = {}, team: 0 | 1 = 0, number = 99) => ({ role, mass: MASS[role], attr: { ...plain, ...attr }, team, number });
/** Two men of the same size, nothing to help or to hinder. */
const blow = (o: Partial<Blow> = {}): Blow => ({ heavy: true, felled: true, power: 0.9, into: 8, by: man('Disruptor'), to: man('Disruptor'), ...o });
/** The least that is needed, and a hair less. */
const edge = (at: number, o: Partial<Blow> = {}) => { expect(needed(blow(o))).toBeCloseTo(at); expect(moveOf(blow({ ...o, power: at }))).toBeDefined(); expect(moveOf(blow({ ...o, power: at - 0.001 }))).toBeUndefined(); };

describe('which tackles are shown as a wrestling move', () => {
  it('never a light one, one that leaves him standing, or one from behind', () => {
    expect(moveOf(blow())).toBe('spear'); expect(moveOf(blow({ heavy: false }))).toBeUndefined(); expect(moveOf(blow({ felled: false }))).toBeUndefined();
    expect(moveOf(blow({ into: -8 }))).toBeUndefined(); expect(moveOf(blow({ into: 0 }))).toBe('spear');
  });
  it('asks for a hard blow', () => edge(NEED.power));
  it('asks for less from a fierce man, or a strong one', () => { edge(0.65, { by: man('Disruptor', { AGR: 75 }) }); edge(0.65, { by: man('Disruptor', { POW: 75 }) }); edge(0.7, { by: man('Disruptor', { AGR: 74, POW: 74 }) }); });
  it('asks for less from a bigger man, for more from a smaller one, and adds it all up', () => { edge(0.65, { by: man('Enforcer') }); edge(0.8, { to: man('Tank') }); edge(0.6, { by: man('Tank', { POW: 90 }) }); edge(0.75, { by: man('Enforcer', { AGR: 90 }), to: man('Tank') }); });
  it('asks for less when the man of the grudge gives or takes the blow', () => {
    const foe = { team: 1, number: 3 } as const, him = man('Disruptor', {}, 1, 3); edge(0.6, { foe, to: him }); edge(0.6, { foe, by: him }); edge(0.7, { foe, to: man('Disruptor', {}, 0, 3) }); edge(0.7, { foe });
  });
  it('listens to what I told the press', () => {
    const him = man('Disruptor', {}, 1, 3), star = man('Disruptor', {}, 0, 9), foe = { team: 1, number: 3 } as const, say = (tone: 'Respectful' | 'Cocky' | 'Aggressive' | 'Deflect') => ({ tone, named: 3, star: 9 });
    edge(0.55, { said: say('Aggressive'), to: him }); edge(0.45, { said: say('Aggressive'), to: him, foe }); edge(0.7, { said: say('Aggressive'), by: him }); edge(0.7, { said: say('Aggressive'), by: man('Disruptor', {}, 1, 8), to: him });
    edge(0.6, { said: say('Cocky'), by: star }); edge(0.7, { said: say('Cocky'), to: star }); edge(0.75, { said: say('Respectful') }); edge(0.75, { said: say('Respectful'), by: him }); edge(0.7, { said: say('Deflect'), by: star, to: him });
  });
  it('knows whom I named in a season, and nothing outside of one', () => {
    expect(saidIn(undefined)).toBeUndefined(); const s = start(11, 0); expect(saidIn(s)).toBeUndefined(); let told = 0;
    for (let i = 0; i < 40 && !over(s) && !told; i++) { if (press(s)) { s.tone = 'Aggressive'; const f = feud(s)!, w = saidIn(s)!; expect(w.tone).toBe('Aggressive'); expect(w.named).toBe(target(f)?.number); expect(f.squads[0].members.find((p) => p.number === w.star)?.role).toBe('Striker'); told++; } else close(s, ...today(s).map((_, n) => simulate(bout(s, n)))); }
    expect(told).toBe(1);
  });
  it('gives each trade its own', () => {
    const of = (r: Role) => moveOf(blow({ power: 1, by: man(r) })); for (const r of ['Enforcer', 'Tank'] as const) expect(of(r), r).toBe('clothesline');
    for (const r of ['Disruptor', 'Striker', 'Playmaker', 'Goalkeeper'] as const) expect(of(r), r).toBe('spear');
  });
  it('makes the stand louder for a small man who brings down a big one, and never as loud as a goal', () => {
    expect(upset(blow({ to: man('Tank') }))).toBe(true); expect(upset(blow({ by: man('Tank') }))).toBe(false); expect(roar(true)).toBeGreaterThan(roar(false)); expect(roar(false)).toBeGreaterThan(0.55); expect(roar(true)).toBeLessThan(2.1);
  });
});

describe('a move under way', () => {
  it('lasts as long as he is down, and the gesture as long as the rules hold the one who hit', () => {
    const m = new Moves(); m.start(3, 12, 'spear', 0.8); expect(m.taken(12)).toMatchObject({ move: 'spear', power: 0.8 }); expect(m.given(3)!.t).toBe(0);
    m.pass(3, 'recover', 0.1); m.pass(12, 'down', 0.1); expect(m.given(3)!.t).toBeCloseTo(0.1); expect(m.taken(12)).toBeDefined();
    m.pass(3, 'free', 0.1); m.pass(12, 'free', 0.1); expect(m.given(3)).toBeUndefined(); expect(m.taken(12)).toBeUndefined();
  });
  it('is forgotten when everybody goes back to his place', () => { const m = new Moves(); m.start(3, 12, 'clothesline', 0.8); m.clear(); expect(m.given(3)).toBeUndefined(); expect(m.taken(12)).toBeUndefined(); });
  it('gives the floor a softer sound far away, and none at all across the arena', () => {
    const heard: number[] = [], node = () => ({ connect: (o: unknown) => o, start: () => {}, frequency: { value: 0 }, Q: { value: 0 }, playbackRate: { value: 0 }, gain: { set value(v: number) { heard.push(v); }, get value() { return 0; } } });
    const s = new Sound(); Object.assign(s, { ctx: { createBufferSource: node, createBiquadFilter: node, createGain: node }, poured: () => ({}), cheer: () => {} });
    const at = (near: number) => { heard.length = 0; s.floored(0.8, near); return heard[0]; }; expect(at(1)).toBeGreaterThan(at(0.4)); expect(at(0.05)).toBeUndefined();
  });
});

describe('the Wall Crush', () => {
  const lx = ARENA.halfX - PLAYER_R, ly = ARENA.halfY - PLAYER_R;
  it('takes the place of any other move close to one of the four walls', () => {
    for (const [x, y, dx, dy] of [[1, 0, 1, 0], [-1, 0, -1, 0], [0, 1, 0, 1], [0, -1, 0, -1]]) for (const [off, move] of [[2.9, 'crush'], [3.1, 'clothesline']] as const) {
      // Away from the mouths of the goals.
      const at = [x ? x * (lx - off) : 5, y ? y * (ly - off) : 9] as const, wall = wallward(at[0], at[1], dx, dy); expect(wall).toBeCloseTo(off); expect(moveOf(blow({ wall, by: man('Enforcer') })), `${x} ${y} ${off}`).toBe(move);
    }
  });
  it('is not for the mouth of a goal', () => { for (const s of [1, -1]) { expect(wallward(s * (lx - 1), 0, s, 0)).toBe(Infinity); expect(wallward(s * (lx - 1), GOAL.half + 0.1, s, 0)).toBeCloseTo(1); } });
  it('holds him on the wall, then gives him back to the rules before he gets up', () => {
    const m = new Moves(); m.start(3, 12, 'crush', 0.8); expect(m.meets(12, { x: 5, y: 9, mode: 'down' })).toBe(false); expect(m.shown(12, 5, 9)).toEqual([5, 9]);
    expect(m.meets(12, { x: 5, y: ly, mode: 'down' })).toBe(true); expect(m.meets(12, { x: 5, y: ly, mode: 'down' })).toBe(false); expect(m.shown(12, 5, ly - 1)).toEqual([5, ly]);
    m.pass(12, 'down', FLIGHT.crush); expect(m.shown(12, 5, ly - 1.3)[1]).toBeCloseTo(ly - 1.3);
  });
  it('lets him fall if the wall never comes', () => { const m = new Moves(); m.start(3, 12, 'crush', 0.8); m.pass(12, 'down', 0.31); expect(m.taken(12)!.move).toBe('spear'); });
  it('is only promised where the rules do bring him to the wall', () => {
    for (const [role, to] of [['Enforcer', 'Tank'], ['Disruptor', 'Striker'], ['Tank', 'Playmaker']] as const) for (const off of [0.2, 1.5, NEAR - 0.05]) {
      const m = createMatch(7); m.phase = 'play'; const a = m.players.find((p) => p.team === 0 && p.role === role)!, b = m.players.find((p) => p.team === 1 && p.role === to)!;
      for (const p of m.players) if (p !== a && p !== b) Object.assign(p, { x: -20, y: -15 + p.id * 1.6 });
      Object.assign(b, { x: 9, y: ly - off, vx: 0, vy: 0, mode: 'free' }); Object.assign(a, { x: 9, y: ly - off - 1.3, vx: 0, vy: 18, fx: 0, fy: 1, mode: 'tackle', timer: 17, heavy: true });
      let met = 0, down = 0; for (let i = 0; i < 60; i++) { step(m, []); if (b.mode === 'down') { down++; if (!met && against(b)) met = down; } }
      if (down) { expect(met, `${role} ${to} ${off}`).toBeGreaterThan(0); expect(met / 60).toBeLessThan(0.3); }
    }
  });
});
