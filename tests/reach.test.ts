import * as THREE from 'three';
import { describe, expect, it, vi } from 'vitest';
import { IMPLANTS } from '../src/core/squads';
import { STRIKES, type Celebration } from '../src/game/celebrate';
import type { Motion, Pose } from '../src/game/figure';
import { FILES, sculpted } from './sculpted';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
/** Paint goes nowhere here: only the shape is looked at. */
const paper: object = new Proxy(() => paper, { get: (_, k) => (k === Symbol.toPrimitive ? () => 1 : paper), set: () => true });
vi.stubGlobal('document', { createElement: () => ({ getContext: () => paper }) });
const { Figure, REACH_OF } = await import('../src/game/figure');

const kit = { main: 0x0c8ca8, dark: 0x101820, trim: 0xe8e4d8, rim: 0x35e0ff, steel: 0x8a8f94 };
/** Nobody is sculpted under this name: his body is made in code, and there at once. */
const man = () => new Figure({ role: 'Tank', number: 5, name: 'Nobody', kit, seed: 5 });
const skins = (f: InstanceType<typeof Figure>) => { const l: THREE.SkinnedMesh[] = []; f.root.traverse((o) => { if (o instanceof THREE.SkinnedMesh) l.push(o); }); return l; };
/** The contour is drawn outside the body: its most, in metres, is less than this. */
const LINE = 0.05;

const fast: Motion = { pose: 'run', vz: 11 }, still: Motion = { pose: 'run', vz: 0 }, MOVES: Record<string, (t: number) => Motion> = {
  run: () => fast, stop: (t) => (t < 30 ? fast : still), 'arm out': () => ({ ...fast, carrying: true, tuck: 1, fend: 0.6 }), tired: () => ({ ...fast, tired: 1 }), keeper: () => ({ pose: 'run', gaze: 0.4, set: 1 }),
  fall: (t) => ({ pose: 'down', left: Math.max(0, 80 - t) }), slide: () => ({ pose: 'slide', vz: 9 }), air: (t) => ({ pose: 'air', vz: 9, left: Math.max(0, 40 - t) }),
};
for (const pose of ['tackle', 'windup', 'recover', 'proud', 'fists', 'folded', 'ball', 'hung', 'grip', 'hurl', 'wall', 'throw', 'punch'] as Pose[]) MOVES[pose] = (t) => ({ pose, vz: t < 10 ? 9 : 0 });
for (const side of [1, -1]) for (const reach of [0.3, 2.3]) MOVES[`dive ${side} ${reach}`] = (t) => ({ pose: 'dive', side, reach, left: Math.max(0, 58 - t) });
for (const kind of ['shot', 'pass', 'lob'] as const) for (const arm of [1, -1]) MOVES[`${kind} ${arm}`] = (t) => (t < 30 ? { pose: 'cock', kind, arm, wind: 1 } : { pose: 'release', kind, arm });
for (const move of ['spear', 'clothesline', 'crush'] as const) { MOVES[`given ${move}`] = (t) => ({ pose: 'finish', move, struck: (t - 20) / 60 }); for (const walled of [undefined, 0]) MOVES[`taken ${move} ${walled}`] = (t) => ({ pose: 'down', move, left: Math.max(0, 90 - t), walled: walled === undefined ? undefined : t / 60 }); }
for (const act of Object.keys(STRIKES) as Celebration[]) MOVES[act] = () => ({ pose: 'cheer', act });

describe('The sphere that says whether a man is in the picture', () => {
  const f = man(), bodies = skins(f), v = new THREE.Vector3();
  const men = FILES.map((file) => { const m = new THREE.SkinnedMesh(sculpted(file)); m.bind(bodies[0].skeleton, bodies[0].bindMatrix); bodies[0].parent!.add(m); return m; });
  // Each implant, forged on the body made in code, stays on his bones for the whole test.
  const worn = Object.values(IMPLANTS).map(({ name }) => { f.wear(name); const g = skins(f).filter((m) => !bodies.includes(m) && !men.includes(m))[0].geometry, m = new THREE.SkinnedMesh(g); m.bind(bodies[0].skeleton, bodies[0].bindMatrix); return m; });
  for (const m of worn) bodies[0].parent!.add(m);
  it.each(Object.keys(MOVES))('holds every body, contour and implant: %s', (name) => {
    let far = 0; for (let t = 0; t < 40; t++) f.update(1 / 60, still);
    for (let t = 0; t < (name in STRIKES ? 240 : 90); t++) {
      f.update(1 / 60, MOVES[name](t)); if (t % 6) continue; f.root.updateMatrixWorld(true);
      for (const m of [bodies[0], ...men, ...worn]) for (let i = t % 53, n = m.geometry.getAttribute('position').count; i < n; i += 53) far = Math.max(far, m.getVertexPosition(i, v).distanceTo(REACH_OF.center));
    }
    expect(far + LINE).toBeLessThan(REACH_OF.radius);
  });
  it('is on all that is drawn of him, and never takes away his shadow', () => {
    for (const m of skins(f).filter((m) => !men.includes(m) && !worn.includes(m))) if (m.castShadow) expect(m.frustumCulled).toBe(false); else { expect(m.frustumCulled).toBe(true); expect(m.boundingSphere).toBe(REACH_OF); }
  });
});
