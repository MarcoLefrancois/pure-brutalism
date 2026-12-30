import * as THREE from 'three';
import { describe, expect, it, vi } from 'vitest';
import type { Motion } from '../src/game/figure';
import { FILES, sculpted } from './sculpted';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
/** Paint goes nowhere here: only the shape is looked at. */
const paper: object = new Proxy(() => paper, { get: (_, k) => (k === Symbol.toPrimitive ? () => 1 : paper), set: () => true });
vi.stubGlobal('document', { createElement: () => ({ getContext: () => paper }) });
// His own painting never arrives: each body is put on his bones by hand.
vi.stubGlobal('fetch', () => new Promise(() => {})); vi.spyOn(THREE.TextureLoader.prototype, 'loadAsync').mockReturnValue(new Promise(() => {}));
const { Figure } = await import('../src/game/figure');

const RUN: Motion = { pose: 'run', vz: 0 }, dive = (side: number, reach: number, carrying = false) => (t: number): Motion => (t < 58 ? { pose: 'dive', side, reach, carrying, left: 58 - t } : RUN);
/** From the first frame until he is back on his feet: the way down and the way up go wrong more easily than the pose. */
const MOVES: [name: string, ticks: number, at: (t: number) => Motion][] = [
  ['slide', 60, (t) => (t < 30 ? { pose: 'slide', vz: 9, left: 30 - t } : { pose: 'recover', left: 60 - t })],
  ['low dive to the left', 72, dive(1, 0.3)], ['high dive to the right', 72, dive(-1, 2)], ['dive with the ball', 72, dive(1, 1, true)],
  ['fall', 84, (t) => (t < 70 ? { pose: 'down', left: 70 - t } : RUN)],
];
/** Padding may sink in a little, as it would give; a limb may not. In metres. */
const GIVE = 0.17;

describe('The floor', () => {
  const f = new Figure({ role: 'Striker', number: 9, name: 'Ramsden', kit: { main: 0x0c8ca8, dark: 0x101820, trim: 0xe8e4d8, rim: 0x35e0ff, steel: 0x8a8f94 }, seed: 9 }), found: THREE.SkinnedMesh[] = [], v = new THREE.Vector3();
  f.root.traverse((o) => { if (o instanceof THREE.SkinnedMesh) found.push(o); });
  const men = FILES.map((file) => { const m = new THREE.SkinnedMesh(sculpted(file)); m.bind(found[0].skeleton, found[0].bindMatrix); found[0].parent!.add(m); return { file, m }; });
  for (const [name, ticks, at] of MOVES) it(`holds every body through a ${name}`, () => {
    const worst = new Map<string, [number, number]>(); for (let t = 0; t < 60; t++) f.update(1 / 60, RUN);
    for (let t = 0; t < ticks; t++) {
      f.update(1 / 60, at(t)); if (t % 3) continue; f.root.updateMatrixWorld(true);
      for (const { file, m } of men) for (let i = t % 23, n = m.geometry.getAttribute('position').count; i < n; i += 23) { const y = m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld).y; if (y < (worst.get(file)?.[0] ?? 0)) worst.set(file, [y, t]); }
    }
    for (const [file, [y, t]] of worst) expect(y, `${file}, frame ${t}`).toBeGreaterThan(-GIVE);
  });
});
