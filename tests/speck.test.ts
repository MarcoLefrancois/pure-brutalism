import * as THREE from 'three';
import { describe, expect, it, vi } from 'vitest';
import { IMPLANTS } from '../src/core/squads';
import { speck } from '../src/game/overhead';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
const paper: object = new Proxy(() => paper, { get: (_, k) => (k === Symbol.toPrimitive ? () => 1 : paper), set: () => true });
vi.stubGlobal('document', { createElement: () => ({ getContext: () => paper }) });
const { Figure } = await import('../src/game/figure');

const kit = { main: 0x0c8ca8, dark: 0x101820, trim: 0xe8e4d8, rim: 0x35e0ff, steel: 0x8a8f94 };
type Man = InstanceType<typeof Figure>;
const man = (implant?: string): Man => { const f = new Figure({ role: 'Tank', number: 12, kit, seed: 3 }); f.wear(implant); return f; };
/** His own three meshes, in the order he is built: body, shadow, black line. */
const drawn = (f: Man) => { const l: THREE.SkinnedMesh[] = []; f.root.traverse((o) => { if (o instanceof THREE.SkinnedMesh) l.push(o); }); return { body: l[0], shadow: l.find((o) => o.castShadow)!, line: l[2], rest: l.slice(3) }; };
/** What the renderer does once it has drawn a mesh. */
const draw = (m: THREE.Mesh) => (m.onAfterRender as () => void)();

describe('A man seen from high above on a phone', () => {
  it('takes the body of his shadow with his black line, and his own again up close', () => {
    const f = man(), { body, shadow, line } = drawn(f), full = body.geometry; draw(body);
    f.afar(true); expect(body.geometry).toBe(shadow.geometry); expect(line.geometry).toBe(shadow.geometry); expect(shadow.geometry).not.toBe(full);
    f.afar(false); expect(body.geometry).toBe(full); expect(line.geometry).toBe(full);
  });
  it('is drawn whole once first: his full body must not reach the chip in the middle of a goal', () => {
    const f = man(), { body, shadow } = drawn(f), full = body.geometry; f.afar(true); expect(body.geometry).toBe(full); draw(body); f.afar(true); expect(body.geometry).toBe(shadow.geometry);
  });
  it('keeps an implant forged on his full body, whenever it is bolted on', () => {
    const before = man(IMPLANTS.Tank.name), after = man(); draw(drawn(after).body); after.afar(true); after.wear(IMPLANTS.Tank.name);
    const count = (f: Man) => drawn(f).rest[0].geometry.attributes.position.count; expect(count(after)).toBe(count(before));
  });
});

it('only a phone draws lighter men, and only with the camera all the way up', () => {
  for (const s of ['phone', 'flat'] as const) { expect(speck(s, 1)).toBe(true); expect(speck(s, 0.9)).toBe(false); expect(speck(s, 0)).toBe(false); }
  for (const s of ['desk', 'tv', 'tablet'] as const) expect(speck(s, 1)).toBe(false);
});
