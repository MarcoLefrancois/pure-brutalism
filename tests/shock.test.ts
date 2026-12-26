import { Quaternion, Scene, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { BallTrail } from '../src/game/ball-trail';
import { LOOK } from '../src/game/look-config';
import { Shock } from '../src/game/shock';

const eye = new Quaternion(), run = (s: Shock, seconds: number) => { for (let i = 0; i < Math.round(seconds * 60); i++) s.update(1 / 60, eye); };
const drawn = (scene: Scene) => scene.children.map((c) => (c as unknown as { count: number }).count);

describe('The effects of a blow', () => {
  it('draw nothing until something happens, and nothing once it is over', () => {
    const scene = new Scene(), s = new Shock(scene); expect(drawn(scene)).toEqual([0, 0, 0]);
    s.strike(1, 1, 2, 0x00e5ff); s.smoke(0, 1, 0); s.update(1 / 60, eye); expect(drawn(scene).every((n) => n > 0)).toBe(true); expect(s.alive).toEqual({ rings: 2, blows: 1, wisps: 1 });
    run(s, 1.5); expect(drawn(scene)).toEqual([0, 0, 0]); expect(s.alive).toEqual({ rings: 0, blows: 0, wisps: 0 });
  });
  it('hold still on a hitstop', () => {
    const scene = new Scene(), s = new Shock(scene); s.strike(0, 1, 0, 0xffae00); s.update(1 / 60, eye);
    const shot = () => scene.children.map((c) => [...(c as unknown as { instanceMatrix: { array: Float32Array } }).instanceMatrix.array]), before = shot(); for (let i = 0; i < 9; i++) s.update(0, eye); expect(shot()).toEqual(before);
  });
  it('never go through the floor, nor hold a number that is not one', () => {
    const scene = new Scene(), s = new Shock(scene); for (let i = 0; i < 40; i++) { s.strike(i, 0.1, 0, 0xffffff); s.dust(i, 0, 2); s.smoke(i, 1, 0); run(s, 0.05); }
    for (const c of scene.children) { const m = (c as unknown as { instanceMatrix: { array: Float32Array } }).instanceMatrix.array; expect(m.every(Number.isFinite)).toBe(true); for (let q = 0; q < m.length; q += 16) if (m[q + 15] && m[q]) expect(m[q + 13]).toBeGreaterThan(0); }
  });
});

describe('The trail of the ball', () => {
  const fly = (t: BallTrail, seconds: number, rate: number) => { const at = new Vector3(), from = new Vector3(0, 20, 20); for (let i = 0; i <= seconds * rate; i++) { at.set((i / rate) * 30, 1, 0); t.follow(at, from, 0xffae00, false, 1 / rate); } };
  const long = (t: BallTrail) => { const g = t.mesh.geometry; g.computeBoundingBox(); return g.boundingBox!.max.x - g.boundingBox!.min.x; };
  it('is as long at 60 images a second as at 120', () => {
    const a = new BallTrail(new Scene()), b = new BallTrail(new Scene()); fly(a, 0.6, 60); fly(b, 0.6, 120);
    expect(Math.abs(long(a) - long(b))).toBeLessThan(0.8); expect(long(a)).toBeGreaterThan(30 * LOOK.vfx.trail.lasts * 0.8);
  });
  it('does not join two places when the ball is moved, and goes with it into a hand', () => {
    const t = new BallTrail(new Scene()); fly(t, 0.3, 60); t.follow(new Vector3(-20, 1, 5), new Vector3(0, 20, 20), 0xffae00, false, 1 / 60); expect(t.length).toBe(1); expect(t.mesh.geometry.drawRange.count).toBe(0);
    fly(t, 0.3, 60); t.clear(); expect(t.mesh.geometry.drawRange.count).toBe(0);
  });
});
