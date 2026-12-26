import { describe, expect, it } from 'vitest';
import { CLUBS, MASS, type Role } from '../src/core/squads';
import { Sound } from '../src/game/audio';
import { moveOf, Moves, NEED, needed, roar, upset, type Blow } from '../src/game/moves';

const plain = { ...CLUBS[0].members[0].attr, AGR: 60, POW: 60 };
const man = (role: Role, attr: Partial<typeof plain> = {}) => ({ role, mass: MASS[role], attr: { ...plain, ...attr } });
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
    const m = new Moves(); m.start(3, 12, 'spear', 0.8); expect(m.taken(12)).toEqual({ move: 'spear', power: 0.8 }); expect(m.given(3)!.t).toBe(0);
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
