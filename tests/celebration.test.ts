import { Scene, SpotLight } from 'three';
import { describe, expect, it } from 'vitest';
import { CELEBRATIONS, STRIKES, acclaimed } from '../src/game/celebrate';
import { Sparks } from '../src/game/sparks';
import { SPOT, Spotlight, glare } from '../src/game/spotlight';

describe('the scorer belongs to the celebration', () => {
  it('celebrates within 0.3 s whatever he was doing, and never goes back', () => {
    for (const speed of [0, 5, 12]) for (const lift of [0, 1.4]) expect(acclaimed(18, speed, lift, false)).toBe('cheer');
    expect(acclaimed(0, 9, 0, false)).toBe('run'); expect(acclaimed(5, 9, 1, false)).toBe('air'); expect(acclaimed(12, 9, 0, true)).toBe('cheer');
  });
  it('says what strikes, for every strike', () => { for (const s of Object.values(STRIKES)) expect(s.by.length).toBe(s.at.length); for (const l of Object.values(CELEBRATIONS)) expect(l.length).toBeGreaterThan(2); });
});

describe('sparks', () => {
  const run = (s: Sparks, seconds: number) => { for (let i = 0; i < seconds * 60; i++) s.update(1 / 60); };
  it('one mesh, never more than its store, and nothing left to draw once out', () => {
    const scene = new Scene(), s = new Sparks(scene); expect(scene.children.length).toBe(1); expect(s.mesh.count).toBe(0);
    for (let i = 0; i < 10; i++) s.burst(0, 1, 0, 44, 11); expect(s.burning).toBe(120); expect(s.mesh.count).toBe(120);
    run(s, 1); expect(s.burning).toBe(0); expect(s.mesh.count).toBe(0);
  });
  it('are drawn bolder from above, and no more of them', () => {
    const wide = (above: number) => { const s = new Sparks(new Scene()), m = s.mesh.instanceMatrix.array; s.above = above; s.burst(0, 1, 0, 120, 9); s.update(1 / 60); let w = 0; for (let q = 0; q < 120 * 16; q += 16) w += Math.hypot(m[q], m[q + 1], m[q + 2]) / 120; return { w, n: s.burning }; };
    const low = wide(0), high = wide(1); expect(high.n).toBe(low.n); expect(high.w / low.w).toBeGreaterThan(2.5); expect(high.w).toBeLessThan(0.13);
  });
  it('stay above the floor, and lie along their flight', () => {
    const s = new Sparks(new Scene()), m = s.mesh.instanceMatrix.array; s.burst(0, 0.1, 0, 36, 9);
    for (let i = 0; i < 30; i++) {
      const was = Array.from(m); s.update(1 / 60);
      for (let q = 0; q < 36 * 16; q += 16) {
        if (!m[q + 15]) continue; expect(m[q + 13]).toBeGreaterThanOrEqual(0.049);
        // Columns square to each other and turned the right way round, or the faces would be drawn inside out.
        const x = [m[q], m[q + 1], m[q + 2]], y = [m[q + 4], m[q + 5], m[q + 6]], z = [m[q + 8], m[q + 9], m[q + 10]], det = x[0] * (y[1] * z[2] - y[2] * z[1]) - x[1] * (y[0] * z[2] - y[2] * z[0]) + x[2] * (y[0] * z[1] - y[1] * z[0]); expect(det).toBeGreaterThan(0);
        if (!was[q + 15] || m[q + 13] < 0.06) continue; const d = [m[q + 12] - was[q + 12], m[q + 13] - was[q + 13], m[q + 14] - was[q + 14]], cos = (d[0] * z[0] + d[1] * z[1] + d[2] * z[2]) / (Math.hypot(...d) * Math.hypot(...z)); expect(cos).toBeGreaterThan(0.99);
      }
    }
  });
});

describe('the spotlight', () => {
  it('comes, holds and goes within two seconds', () => { expect(SPOT.lasts).toBeGreaterThanOrEqual(1.5); expect(SPOT.lasts).toBeLessThanOrEqual(2); expect(glare(0)).toBe(0); expect(glare(0.8)).toBe(1); expect(glare(SPOT.lasts)).toBe(0); });
  it('adds no light to the scene, and gives the lamp back dark', () => {
    const scene = new Scene(), lamp = new SpotLight(0xffffff, 0), s = new Spotlight(scene, lamp), lights = () => { let n = 0; scene.traverse((o) => { if ('isLight' in o) n++; }); return n; };
    expect(lights()).toBe(0); s.start(0x00e5ff); expect(s.update(0.5, 3, 4)).toBe(1); expect(lamp.intensity).toBe(SPOT.power); expect(lights()).toBe(0);
    for (let i = 0; i < 120; i++) s.update(1 / 60, 3, 4); expect(s.on).toBe(false); expect(lamp.intensity).toBe(0);
    s.start(0xff2a2a); s.update(0.5, 0, 0); s.stop(); expect(lamp.intensity).toBe(0); expect(s.on).toBe(false);
  });
});
