// @ts-expect-error no types for Node
import { existsSync, readFileSync } from 'node:fs';
import * as THREE from 'three';
import { describe, expect, it, vi } from 'vitest';
import { FLAT } from '../src/game/retro-clubs';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
/** Paint goes nowhere here: only the plates are looked at. */
const paper: object = new Proxy(() => paper, { get: (_, k) => (k === Symbol.toPrimitive ? () => 1 : paper), set: () => true });
vi.stubGlobal('document', { createElement: () => ({ getContext: () => paper }) });
const { armoured } = await import('../src/game/retro-armour');

describe('Ravok in the flat games', () => {
  const man = (name?: string) => armoured({ role: 'Enforcer', number: 6, name }, 'MANIACS', 1.1, 1);
  const count = (f: ReturnType<typeof man>, is: (m: THREE.Mesh) => boolean) => { let n = 0; f.root.traverse((o) => { if (o instanceof THREE.Mesh && is(o)) n++; }); return n; };
  const numbers = (f: ReturnType<typeof man>) => count(f, (m) => m.geometry instanceof THREE.PlaneGeometry);
  const lights = (f: ReturnType<typeof man>) => { const wide: number[] = []; f.root.traverse((o) => { if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshBasicMaterial && o.material.color.getHex() === 0xffd98a) { o.geometry.computeBoundingBox(); wide.push(o.geometry.boundingBox!.max.x - o.geometry.boundingBox!.min.x); } }); return wide; };
  it('has no number on his torn shoulder', () => expect(numbers(man('Ravok'))).toBe(numbers(man('Krieg')) - 1));
  it('has one eye left, narrower than the visor of the others', () => { const [his] = lights(man('Ravok')), [theirs] = lights(man('Krieg')); expect(his).toBeLessThan(theirs * 0.6); });
  it('leaves everybody else as they were', () => expect(count(man('Krieg'), () => true)).toBe(count(man(), () => true)));
});

describe('the sheets of the flat games', () => {
  const book = JSON.parse(readFileSync('public/retro16/sheets.json', 'utf8')) as Record<string, Record<string, number[][]>>;
  const size = (path: string) => { const b = readFileSync(path); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
  it('hold every man, in the same poses, within the edges of his picture', () => {
    const poses = Object.keys(book['maniacs-4']).sort();
    for (const c of FLAT) for (const p of c.members.slice(0, 9)) {
      const id = `${c.short.toLowerCase()}-${p.number}`; if (!existsSync(`public/retro16/${id}.png`)) throw new Error(`no sheet for ${id}`);
      expect(Object.keys(book[id]).sort(), id).toEqual(poses); expect(size(`public/retro/${id}.png`), id).toEqual([960, 960]);
      const [w, h] = size(`public/retro16/${id}.png`); for (const cuts of Object.values(book[id])) for (const [x, y, dx, dy] of cuts) if (x + dx > w || y + dy > h) throw new Error(`${id}: a pose out of the sheet`);
    }
  });
});
