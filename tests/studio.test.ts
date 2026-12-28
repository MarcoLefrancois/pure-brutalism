import * as THREE from 'three';
import { describe, expect, it, vi } from 'vitest';
import { ARENA } from '../src/core/match';
import { raise } from '../src/game/halls';
import { HOUSES, type Club } from '../src/game/houses';
import { RISES, salute } from '../src/game/salute';
import { JACKPOT, RAIN } from '../src/game/studio';

/** Enough of a page to paint on: nothing is looked at. */
const ink: unknown = new Proxy(() => {}, { get: () => ink, set: () => true, apply: () => ink }); vi.stubGlobal('document', { createElement: () => ({ getContext: () => ink }) });
type Bulbs = THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
const open = () => {
  const h = raise('MANIACS', []), notes = h.group.getObjectByName('notes') as THREE.InstancedMesh, bulbs = h.group.children.filter((o) => o.name === 'bulbs') as Bulbs[], at = new THREE.Matrix4();
  return { h, bulbs, run: (n: number) => { for (let i = 0; i < n; i++) h.move(1 / 60, i / 60); }, falling: () => { const l: THREE.Vector3[] = []; for (let i = 0; i < notes.count; i++) { notes.getMatrixAt(i, at); if (new THREE.Vector3().setFromMatrixScale(at).x > 0.5) l.push(new THREE.Vector3().setFromMatrixPosition(at)); } return l; } };
};

describe('the game show of the Maniacs', () => {
  it('is on there, and nowhere else', () => { for (const c of Object.keys(HOUSES) as Club[]) expect(!!raise(c, []).group.getObjectByName('notes'), c).toBe(c === 'MANIACS'); });
  it('pays for a goal, in time for the picture, and never over the pitch', () => {
    const { h, run, falling } = open(); run(60); expect(falling()).toHaveLength(0);
    h.on('goal'); run(Math.round((RISES + 0.8) * 60)); expect(falling().length).toBeGreaterThan(25); expect(RAIN.near).toBeLessThan(-ARENA.halfY);
    for (let i = 0; i < 60; i++) { run(5); for (const p of falling()) { expect(p.z).toBeLessThan(-ARENA.halfY); expect(p.y).toBeGreaterThan(9); } } run(300); expect(falling()).toHaveLength(0);
  });
  it('pays nothing for a man carried off: the money stops and the bulbs go out for a while', () => {
    const { h, bulbs, run, falling } = open(), light = () => Math.max(...bulbs.map((b) => b.material.color.r)); run(30); const calm = light(); h.on('goal'); run(120); h.on('injury'); run(2); expect(falling()).toHaveLength(0); expect(light()).toBeLessThan(calm / 2); run(240); expect(light()).toBeCloseTo(calm, 2);
  });
  it('never flashes a bulb more than three times a second', () => {
    const { h, bulbs, run } = open(); expect(bulbs).toHaveLength(3); run(10); h.on('goal'); let was = false, n = 0; for (let i = 0; i < JACKPOT * 60; i++) { run(1); const lit = bulbs[0].material.color.r > 0.8; if (lit && !was) n++; was = lit; } expect(n).toBeGreaterThan(5); expect(n / JACKPOT).toBeLessThanOrEqual(3);
  });
  it('shows its marquee under the score of the screen when the giant is up', () => {
    const { eye, look, fov } = salute('MANIACS', 2.8)!, c = new THREE.PerspectiveCamera(fov, 16 / 9, 0.1, 200); c.position.copy(eye); c.lookAt(look.x, look.y, look.z); c.updateMatrixWorld(); const y = (h: number) => new THREE.Vector3(0, h, -27.1).project(c).y;
    expect(y(31.4)).toBeLessThan(0.82); expect(y(28.8)).toBeGreaterThan(new THREE.Vector3(0, 28.5, -30).project(c).y);
  });
});
