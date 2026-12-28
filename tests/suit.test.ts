import { describe, expect, it, vi } from 'vitest';
import { IMPLANTS, type Role } from '../src/core/squads';
import { BONES, buildBody } from '../src/game/body';
import { implantOn } from '../src/game/implants';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
/** Paint goes nowhere here: only the bones are looked at. */
const paper: object = new Proxy(() => paper, { get: (_, k) => (k === Symbol.toPrimitive ? () => 1 : paper), set: () => true });
vi.stubGlobal('document', { createElement: () => ({ getContext: () => paper }) });
const { Figure } = await import('../src/game/figure');
const kit = { main: 0xc87c0a, dark: 0x15120c, trim: 0x15130f, rim: 0xffa51f, steel: 0x4b4842, sealed: true }, ROLES = Object.keys(IMPLANTS) as Role[];
const suit = (role: Role) => buildBody({ role, number: 7, kit, seed: 1 });

describe('sealed armour', () => {
  it('hangs on every bone, with weights that add up', () => { for (const role of ROLES) {
    const g = suit(role), b = g.getAttribute('skinIndex'), w = g.getAttribute('skinWeight'), met = new Set<number>();
    for (let i = 0; i < b.count; i++) { let sum = 0; for (let j = 0; j < 4; j++) { sum += w.getComponent(i, j); if (w.getComponent(i, j) > 0) met.add(b.getComponent(i, j)); } if (Math.abs(sum - 1) > 1e-4) throw new Error(`${role} ${i}: ${sum}`); }
    expect([...met].sort((x, y) => x - y), role).toEqual(BONES.map((_, i) => i));
  } });
  it('holds no broken number, and stays within the weight of a body', () => { for (const role of ROLES) {
    const g = suit(role); for (const k of ['position', 'normal', 'uv', 'color', 'hull']) expect((g.getAttribute(k).array as Float32Array).every(Number.isFinite), `${role} ${k}`).toBe(true);
    expect(g.index!.count).toBeLessThanOrEqual(buildBody({ role, number: 7, kit: { ...kit, sealed: false }, seed: 1 }).index!.count);
  } });
  it('shows its number within the painted sheet: never the white strip, never the edge', () => { for (const role of ROLES) {
    const uv = suit(role).getAttribute('uv'); let seen = 0;
    for (let i = 0; i < uv.count; i++) { const u = uv.getX(i), v = uv.getY(i); if (Math.abs(u - 0.045) < 1e-4) continue; seen++; expect(u).toBeGreaterThan(0.105); expect(u).toBeLessThan(1); expect(v).toBeGreaterThan(0); expect(v).toBeLessThan(1); }
    expect(seen).toBeGreaterThan(0);
  } });
  it('never mixes the two halves of the sheet: paint on the left, steel on the right', () => { for (const role of ROLES) {
    const g = suit(role), uv = g.getAttribute('uv'), at = g.index!.array;
    for (let t = 0; t < at.length; t += 3) { const u = [0, 1, 2].map((k) => uv.getX(at[t + k])); if (u.some((x) => Math.abs(x - 0.045) > 1e-4)) expect(new Set(u.map((x) => x > 434 / 768)).size, `${role}: ${u}`).toBe(1); }
  } });
  it('takes the implant of each trade', () => { for (const role of ROLES) { const p = implantOn(IMPLANTS[role].name, suit(role), kit, 1).getAttribute('position'); expect(p.count).toBeGreaterThan(0); expect((p.array as Float32Array).every(Number.isFinite)).toBe(true); } });
});

describe('the armour of Ravok', () => {
  const man = (name: string, team = kit) => buildBody({ role: 'Enforcer', number: 6, kit: team, seed: 6, name }), his = man('Ravok'), other = man('Krieg');
  /** How much lit yellow each side of the head shows: his left is on the side of positive x. */
  const eyes = (g: typeof his) => { const p = g.getAttribute('position'), glow = g.getAttribute('glow'); let left = 0, right = 0; for (let i = 0; i < p.count; i++) if (Math.abs(glow.getX(i) - 0.35) < 1e-4) { if (p.getX(i) > 0) left++; else right++; } return { left, right }; };
  it('has one eye left, and the others have two', () => { expect(eyes(his).left).toBeGreaterThan(0); expect(eyes(his).right).toBe(0); expect(eyes(other).left).toBeGreaterThan(0); expect(eyes(other).right).toBe(eyes(other).left); });
  it('is sound: weights that add up, no broken number, no heavier than a body', () => {
    const w = his.getAttribute('skinWeight'); for (let i = 0; i < w.count; i++) expect(Math.abs(w.getX(i) + w.getY(i) + w.getZ(i) + w.getW(i) - 1)).toBeLessThan(1e-4);
    for (const k of ['position', 'normal', 'uv', 'color', 'hull']) expect((his.getAttribute(k).array as Float32Array).every(Number.isFinite), k).toBe(true);
    expect(his.index!.count).toBeLessThanOrEqual(man('Ravok', { ...kit, sealed: false }).index!.count);
  });
  it('is no bigger than theirs: what hits them hits him', () => { his.computeBoundingBox(); other.computeBoundingBox(); for (const k of ['x', 'y', 'z'] as const) { expect(Math.abs(his.boundingBox!.max[k] - other.boundingBox!.max[k]), k).toBeLessThan(0.03); expect(Math.abs(his.boundingBox!.min[k] - other.boundingBox!.min[k]), k).toBeLessThan(0.03); } });
});

describe('a man who is up again in half the time', () => {
  it('is still thrown on his back first, like anybody else', () => { for (const ticks of [20, 25, 40, 50, 80]) {
    const f = new Figure({ role: 'Disruptor', number: 3, seed: 3, kit }, 1, 1); let back = 0; for (let left = ticks; left > 0; left--) { f.update(1 / 60, { pose: 'down', vx: 0, vz: 0, left }); back = Math.min(back, f.bones.hips.rotation.x); }
    expect(back, `${ticks} ticks`).toBeLessThan(-0.8); expect(f.bones.hips.rotation.x, `${ticks} ticks`).toBeGreaterThan(back + 0.3);
  } });
});
