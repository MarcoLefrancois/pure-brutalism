import * as THREE from 'three';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { IMPLANTS } from '../src/core/squads';
import type { Sculpt } from '../src/game/sculpt';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
/** Paint goes nowhere here: only what is kept and what is freed is looked at. */
const paper: object = new Proxy(() => paper, { get: (_, k) => (k === Symbol.toPrimitive ? () => 1 : paper), set: () => true });
vi.stubGlobal('document', { createElement: () => ({ getContext: () => paper }) });
/** The sculpture of a recruit comes when the test says so. */
let land: (s?: Sculpt) => void = () => {};
vi.mock('../src/game/sculpt', async (real) => ({ ...(await real<typeof import('../src/game/sculpt')>()), arrival: () => new Promise((ok) => { land = ok; }) }));
const { Figure } = await import('../src/game/figure'), { recruit } = await import('../src/game/recruit'), { buildBody } = await import('../src/game/body');

const kit = { main: 0x0c8ca8, dark: 0x101820, trim: 0xe8e4d8, rim: 0x35e0ff, steel: 0x8a8f94 }, look = { role: 'Tank', number: 31, name: 'Late', kit, seed: 3 } as const;
const man = () => new Figure({ ...look, paint: recruit('heavy-7', 'BOILERMEN', 31, 'Late') }), settled = () => new Promise((ok) => setTimeout(ok));
const sculpture = (): Sculpt => ({ geometry: buildBody(look), shade: buildBody(look), map: new THREE.Texture() });
/** Everything he is drawn with, his implant and his shadow included, but not what all men share. */
const worn = (f: InstanceType<typeof Figure>) => {
  const all = new Set<THREE.BufferGeometry | THREE.Texture | THREE.Material>();
  f.root.traverse((o) => { if (!(o instanceof THREE.SkinnedMesh)) return; all.add(o.geometry); if (o.material instanceof THREE.MeshToonMaterial) { all.add(o.material); if (o.material.map) all.add(o.material.map); } }); return [...all];
};
const freed = new Set<unknown>(), watch = (l: ReturnType<typeof worn>) => { for (const x of l) (x as THREE.Material).addEventListener('dispose', () => freed.add(x)); return l; };
beforeEach(() => freed.clear());

describe('The body that stands in for a recruit', () => {
  it('is freed, implant and all, when his sculpture arrives', async () => {
    const f = man(); f.wear(IMPLANTS.Tank.name); f.cover(); const before = watch(worn(f)); expect(before.length).toBeGreaterThanOrEqual(6);
    const s = sculpture(); land(s); await settled(); const now = new Set(worn(f)); expect(now.has(s.geometry)).toBe(true);
    for (const x of before) expect(freed.has(x), x.constructor.name).toBe(!now.has(x));
  });
  it('is freed when he leaves before his sculpture came', () => {
    const f = man(); f.wear(IMPLANTS.Tank.name); f.cover(); const all = watch(worn(f)); f.leave();
    for (const x of all) expect(freed.has(x), x.constructor.name).toBe(true);
  });
  it('is not kept for the next man of the same name', () => {
    const a = man(); a.cover(); const old = worn(a); a.leave(); const b = man(); b.cover(); for (const x of worn(b)) expect(old).not.toContain(x);
  });
  it('is not made for a man who has left, and his sculpture finds nobody', async () => {
    const f = man(), s = sculpture(); f.leave(); f.cover(); land(s); await settled(); expect(worn(f)).not.toContain(s.geometry); expect(worn(f).filter((x) => x instanceof THREE.Texture)).toEqual([]);
  });
  it('leaves alone the sculpture he shares with others', async () => {
    const f = man(), s = sculpture(); land(s); await settled(); watch([s.geometry, s.shade, s.map]); f.leave(); expect([...freed]).toEqual([s.map]);
  });
  it('stays shared when it is made in code for good', () => {
    const plain = () => new Figure(look), a = plain(), b = plain(), of = (f: typeof a) => worn(f).filter((x) => x instanceof THREE.BufferGeometry); expect(of(a)).toEqual(of(b)); watch(of(a)); a.leave(); expect([...freed]).toEqual([]);
  });
});
