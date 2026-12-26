import { Scene, SpotLight } from 'three';
import { describe, expect, it } from 'vitest';
// @ts-expect-error: the tests run in Node, the game does not.
import { readFileSync } from 'node:fs';
// @ts-expect-error: the same.
import { gunzipSync } from 'node:zlib';
import { PLAYABLE } from '../src/core/invited';
import { ANKLE, HIP_Y, SHIN, THIGH } from '../src/game/body';
import { ANCHOR, CELEBRATIONS, COAL, DARK, DOOR, LINE, ON_TRIAL, SIGNATURES, STEAM, STRIKES, acclaimed, celebrate, dark, gripped, hauled, type Celebration, type Trade } from '../src/game/celebrate';
import { unpack } from '../src/game/props';
import { Sparks } from '../src/game/sparks';
import { SPOT, Spotlight, glare } from '../src/game/spotlight';

describe('the scorer belongs to the celebration', () => {
  it('celebrates within 0.3 s whatever he was doing, and never goes back', () => {
    for (const speed of [0, 5, 12]) for (const lift of [0, 1.4]) expect(acclaimed(18, speed, lift, false)).toBe('cheer');
    expect(acclaimed(0, 9, 0, false)).toBe('run'); expect(acclaimed(5, 9, 1, false)).toBe('air'); expect(acclaimed(12, 9, 0, true)).toBe('cheer');
  });
  it('says what strikes, for every strike', () => { for (const s of Object.values(STRIKES)) expect(s.by.length).toBe(s.at.length); for (const l of Object.values(CELEBRATIONS)) expect(l.length).toBeGreaterThan(2); });
});

describe('the gestures', () => {
  /** Goal to kickoff, less the steps before the gesture starts. */
  const LAST = 3.2, ALL = Object.keys(STRIKES) as Celebration[], SIX = [...new Set(Object.values(CELEBRATIONS).flat())] as Trade[];
  const at = (kind: Celebration, t: number) => { const bones: Record<string, number[]> = {}, s = celebrate(kind, t, (n, x, z = 0, y = 0) => { bones[n] = [x, z, y]; }); return { bones, s }; };
  it('end in six poses, no two alike', () => {
    expect(SIX.length).toBe(6);
    // Seen from the stands: how low he is, how far he leans, and where each arm points.
    const shape = (k: Trade) => { const { bones: b, s } = at(k, LAST), v = (n: string, i: number) => b[n]?.[i] ?? 0; return [s.drop * 2, v('hips', 0) + v('spine', 0) + v('chest', 0), ...['armL', 'armR', 'foreL', 'foreR'].flatMap((n) => [v(n, 0), v(n, 1)])]; };
    for (const a of SIX) for (const b of SIX) if (a < b) { const p = shape(a), q = shape(b); expect(Math.hypot(...p.map((x, i) => x - q[i])), `${a} and ${b}`).toBeGreaterThan(0.8); }
  });
  it('keep a boot or a knee on the floor, from the first instant to the last', () => {
    for (const k of ALL) for (let t = 0; t < LAST; t += 1 / 60) {
      const { s } = at(k, t); expect(Math.min(s.feet[2], s.feet[5]), k).toBe(0); if (!s.tip) continue;
      // The knee that is down: where two bones of these lengths meet, between the hip and the ankle.
      const hip = HIP_Y - s.drop - 0.03, dy = hip - ANKLE - s.feet[5], d = Math.hypot(dy, s.feet[4]), lean = Math.atan2(-s.feet[4], dy) - Math.acos((THIGH ** 2 + d * d - SHIN ** 2) / (2 * THIGH * d)), knee = hip - THIGH * Math.cos(lean);
      expect(knee).toBeGreaterThan(0.03); expect(knee).toBeLessThan(0.14);
    }
  });
  it('are over before the kickoff, blows and steam included', () => { for (const s of Object.values(STRIKES)) for (const t of s.at) expect(t).toBeLessThan(LAST - 0.5); for (const [from, to] of Object.values(STEAM)) { expect(from).toBeGreaterThan(0); expect(to).toBeLessThan(LAST); } });
  it('hit harder each time when he drives the drop hammer', () => { const p = STRIKES.blows.power!; expect(p.length).toBe(STRIKES.blows.at.length); expect(p[1]).toBeGreaterThan(p[0]); expect(p[2]).toBeGreaterThan(p[1]); });
  it('belong to stars who exist, and to nobody else', () => { for (const n of Object.keys({ ...SIGNATURES, ...ON_TRIAL })) expect(PLAYABLE.flatMap((c) => c.members).find((m) => m.name === n)?.star, n).toBe(true); for (const l of Object.values(CELEBRATIONS)) for (const k of l) expect(Object.values({ ...SIGNATURES, ...ON_TRIAL })).not.toContain(k); });
  it('on trial are not in a match', () => { for (const [n, k] of Object.entries(ON_TRIAL)) { expect(SIGNATURES[n]).toBeUndefined(); expect(Object.values(SIGNATURES)).not.toContain(k); } });
  it('give the light back before they end, and put it out for nobody else', () => { for (const k of ALL) { expect(dark(k, -1)).toBe(0); expect(dark(k, 0)).toBe(0); expect(dark(k, 3.15)).toBe(0); if (!DARK[k]) for (let t = 0; t < LAST; t += 0.1) expect(dark(k, t)).toBe(0); } expect(dark('lights', 2)).toBe(1); });
  it('the props follow the gesture', () => { expect(STRIKES.shutter.at).toEqual([DOOR.shut]); expect(DOOR.open - (DOOR.shut - 0.09)).toBeLessThan(0.55); expect(STRIKES.angle.at).toEqual([LINE.hit]); expect(LINE.fades + 0.3).toBeLessThan(LAST); COAL.thrown.forEach((t, i) => { expect(t).toBeGreaterThan(STRIKES.stoke.at[i]); expect(t + COAL.flies).toBeLessThan(STRIKES.stoke.at[i + 1]); }); expect(COAL.planted).toBeLessThan(STRIKES.stoke.at[2]); });
  it('haul a chain that only ever comes down, one fist at a time', () => { let last = 0; for (let t = 0; t < ANCHOR.goes; t += 1 / 60) { const h = hauled(t); expect(h).toBeGreaterThanOrEqual(last); last = h; expect(gripped(t)).toBeGreaterThanOrEqual(0); expect(gripped(t)).toBeLessThanOrEqual(1); } expect(last).toBeGreaterThan(2); expect(gripped(0.37)).toBe(0); expect(gripped(0.79)).toBe(1); expect(ANCHOR.lands).toBeGreaterThan(ANCHOR.goes); expect(STRIKES.anchor.at[3]).toBe(ANCHOR.lands); });
});

describe('what he brings', () => {
  it.each([['valve', ['nut', 'stem', 'wheel']], ['anchor', ['copper', 'iron']], ['shovel', ['edge', 'steel', 'wood']]])('the %s is light, and has its parts', (name, has) => {
    const file = readFileSync(`public/props/${name}.bin`), raw = gunzipSync(file); expect(file.length).toBeLessThanOrEqual(20000);
    const { parts } = unpack(Uint8Array.from(raw).buffer); expect(Object.keys(parts).sort()).toEqual(has);
    expect(Object.values(parts).reduce((n, g) => n + g.attributes.position.count / 3, 0)).toBeLessThanOrEqual(1500);
  });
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
  it('stays to the end of a signature', () => { expect(glare(2.5, 3.15)).toBe(1); expect(glare(3.15, 3.15)).toBe(0); const s = new Spotlight(new Scene(), new SpotLight(0xffffff, 0)); s.start(0, true, 3.15); for (let i = 0; i < 180; i++) s.update(1 / 60, 0, 0); expect(s.on).toBe(true); for (let i = 0; i < 12; i++) s.update(1 / 60, 0, 0); expect(s.on).toBe(false); });
  it('adds no light to the scene, and gives the lamp back dark', () => {
    const scene = new Scene(), lamp = new SpotLight(0xffffff, 0), s = new Spotlight(scene, lamp), lights = () => { let n = 0; scene.traverse((o) => { if ('isLight' in o) n++; }); return n; };
    expect(lights()).toBe(0); s.start(0x00e5ff); expect(s.update(0.5, 3, 4)).toBe(1); expect(lamp.intensity).toBe(SPOT.power); expect(lights()).toBe(0);
    for (let i = 0; i < 120; i++) s.update(1 / 60, 3, 4); expect(s.on).toBe(false); expect(lamp.intensity).toBe(0);
    s.start(0xff2a2a); s.update(0.5, 0, 0); s.stop(); expect(lamp.intensity).toBe(0); expect(s.on).toBe(false);
  });
});
