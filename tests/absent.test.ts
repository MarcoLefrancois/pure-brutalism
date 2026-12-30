// @ts-expect-error: the tests run in Node, the game does not.
import { readFileSync } from 'node:fs';
// @ts-expect-error: the tests run in Node, the game does not.
import { setFlagsFromString } from 'node:v8';
// @ts-expect-error: the tests run in Node, the game does not.
import { runInNewContext } from 'node:vm';
import * as THREE from 'three';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
/** Paint goes nowhere here: only what is kept and what is freed is looked at. */
const paper: object = new Proxy(() => paper, { get: (_, k) => (k === Symbol.toPrimitive ? () => 1 : paper), set: () => true });
vi.stubGlobal('document', { createElement: () => ({ getContext: () => paper }) });
vi.stubGlobal('fetch', async (url: string) => new Response(readFileSync(new URL(`../public/${url.replace(/^\.?\//, '')}`, import.meta.url))));
/** Counted by hand: a spy would keep every painting it gave. */
let asked = 0, wait: Promise<void> | undefined;
THREE.TextureLoader.prototype.loadAsync = async () => { asked++; await wait; return new THREE.Texture(); };
const { Figure } = await import('../src/game/figure'), { arrival } = await import('../src/game/sculpt');
setFlagsFromString('--expose_gc'); const sweep = async () => { for (let i = 0; i < 4; i++) { await new Promise((ok) => setTimeout(ok, 5)); (runInNewContext('gc') as () => void)(); } };

const kit = { main: 0x0c8ca8, dark: 0x101820, trim: 0xe8e4d8, rim: 0x35e0ff, steel: 0x8a8f94 };
const man = (name = 'Stannard') => new Figure({ role: 'Goalkeeper', number: 1, name, kit, seed: 1 }), bodyOf = (f: InstanceType<typeof Figure>) => { let g!: THREE.BufferGeometry; f.root.traverse((o) => { if (o instanceof THREE.SkinnedMesh && o.material === f.material) g = o.geometry; }); return g; };
const dressed = (name = 'Stannard') => vi.waitFor(async () => { await arrival(name); await new Promise((ok) => setTimeout(ok)); });
afterEach(() => { wait = undefined; });

describe('A club that is not in the match', () => {
  it('takes its paintings with it: nothing in the page holds them', async () => {
    let f: InstanceType<typeof Figure> | undefined = man(); await dressed(); const map = new WeakRef(f.material.map!); expect(map.deref()).toBeDefined();
    f.leave(); f = undefined; await sweep(); expect(map.deref()).toBeUndefined();
  });
  it('is painted again when it comes back, on the body everyone shares', async () => {
    const a = man(); await dressed(); const body = bodyOf(a), before = asked; a.leave();
    const b = man(); await dressed(); expect(asked).toBe(before + 1); expect(b.material.map).toBeTruthy(); expect(bodyOf(b)).toBe(body); b.leave();
  });
  it('does not leave behind the body that stood in for a man whose painting was late', async () => {
    let go!: () => void; wait = new Promise((ok) => { go = ok; }); const f = man('Garrick'); f.cover(); const g = bodyOf(f); let freed = 0; g.addEventListener('dispose', () => freed++);
    go(); await dressed('Garrick'); expect(bodyOf(f)).not.toBe(g); expect(freed).toBe(1); f.leave();
  });
  it('tells when a man is painted, and says nothing of one who has left', async () => {
    const told: string[] = [], a = man('Thackray'), b = man('Boothroyd'); a.onPaint = () => told.push('a'); b.onPaint = () => told.push('b'); b.leave(); await dressed('Thackray'); await dressed('Boothroyd'); expect(told).toEqual(['a']); a.leave();
  });
});
