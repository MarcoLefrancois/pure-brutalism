import * as THREE from 'three';
import { describe, expect, it, vi } from 'vitest';
import { blast, buzz, cast, hall, hum, pendulum, rain, ROOMS, stomp } from '../src/game/foundry';
import { Sound } from '../src/game/audio';
import { PLATES, STUFF } from '../src/game/ground';
import { raise } from '../src/game/halls';
import { HOUSES, type Club } from '../src/game/houses';
import { glowAt, Wave, WAVE } from '../src/game/wave';

/** Enough of a page to paint on: nothing is looked at. */
const ink: unknown = new Proxy(() => {}, { get: () => ink, set: () => true, apply: () => ink }); vi.stubGlobal('document', { createElement: () => ({ getContext: () => ink }) });
const CLUBS = Object.keys(HOUSES) as Club[], GOALS = ['goal', 'goalAnvil', 'goalIronport', 'goalVespera', 'goalValkyrion', 'goalTarragona'] as const, RATE = 24000;
const light = (hex: number) => 0.2126 * (hex >> 16) + 0.7152 * ((hex >> 8) & 255) + 0.0722 * (hex & 255);
/** Share of the energy above `hz`, with a filter of one pole. */
function above(d: Float32Array, hz: number): number { const a = 1 - Math.exp((-2 * Math.PI * hz) / RATE); let x = 0, y = 0, high = 0, all = 0; for (const v of d) { x += a * (v - x); y += a * (x - y); high += (v - y) ** 2; all += v * v; } return high / all; }

/** The same with a steep filter, four poles: a clear note of 800 Hz does not leak into it. */
function sharp(d: Float32Array, hz: number): number { const w = (2 * Math.PI * hz) / RATE, c = Math.cos(w); let y = Float64Array.from(d); for (const q of [0.541, 1.307]) { const al = Math.sin(w) / (2 * q), a0 = 1 + al; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; y = y.map((x) => { const o = (((1 + c) / 2) * (x - 2 * x1 + x2) + 2 * c * y1 - (1 - al) * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = o; return o; }); } return y.reduce((n, v) => n + v * v, 0) / d.reduce((n, v) => n + v * v, 0); }

describe('an arena for each club', () => {
  it('is made of something of its own', () => { for (const of of [(c: Club) => HOUSES[c].air.matter, (c: Club) => String(HOUSES[c].air.fire[0]), (c: Club) => HOUSES[c].air.neon, (c: Club) => ROOMS[c].join()]) expect(new Set(CLUBS.map(of)).size).toBe(CLUBS.length); });
  it('leaves the Iron Boiler as it was: blind tests are played there', () => { const { air } = HOUSES.BOILERMEN; expect(air).toMatchObject({ matter: 'plate', sun: [0xfff0da, 3.1], sky: [0x9aa9b4, 0x2c2622, 1.1], fire: [0xc85a1c, 1, 1], coats: {} }); expect(air.falls).toBeUndefined(); });
  it('is never much darker nor brighter than the Iron Boiler', () => { const lit = (c: Club) => light(HOUSES[c].air.sun[0]) * HOUSES[c].air.sun[1], own = lit('BOILERMEN'); for (const c of CLUBS) { expect(lit(c) / own).toBeGreaterThan(0.75); expect(lit(c) / own).toBeLessThan(1.15); } });
  it('never turns a floor so pale that a man in white is lost on it', () => { for (const s of Object.values(STUFF)) expect(0.2126 * s.tone[0] + 0.7152 * s.tone[1] + 0.0722 * s.tone[2]).toBeLessThanOrEqual(1.04); });
  it('sets the bearing of Shinkuro racing for a goal, and lets it calm down', () => {
    const h = raise('SHINKURO', []), cage = h.group.getObjectByName('cage')!, core = h.group.getObjectByName('core')!, turned = (o: typeof cage) => { const was = o.rotation.z; h.move(1 / 60, 0); return Math.abs(o.rotation.z - was); };
    const calm = turned(cage); expect(calm).toBeGreaterThan(0); expect(turned(core)).toBeGreaterThan(calm); h.on('injury'); expect(turned(cage)).toBeCloseTo(calm, 6);
    h.on('goal'); expect(turned(cage)).toBeGreaterThan(calm * 5); for (let i = 0; i < 300; i++) h.move(1 / 60, 0); expect(turned(cage)).toBeCloseTo(calm, 6);
  });
  it('opens the needle of Aetheris for a goal, and closes it again', () => {
    const h = raise('AETHERIS', []), [l, r] = ['left', 'right'].map((n) => h.group.getObjectByName(n)!), gap = () => r.position.x - l.position.x, run = (n: number) => { for (let i = 0; i < n; i++) h.move(1 / 60, i / 60); };
    run(60); expect(gap()).toBe(0); h.on('injury'); run(60); expect(gap()).toBe(0); h.on('goal'); run(60); expect(gap()).toBeGreaterThan(3); expect(r.rotation.z).toBeLessThan(0); expect(l.rotation.z).toBeGreaterThan(0); run(900); expect(gap()).toBeLessThan(0.01);
  });
  it('boils the furnace of Cinderfall over for a goal, and lets it settle', () => {
    const h = raise('CINDERFALL', []), metal = h.group.getObjectByName('metal') as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>, runs = () => h.group.children.filter((o) => o.name === 'run' && o.visible).length, level = () => 1 - 2 * metal.material.map!.offset.y, run = (n: number) => { for (let i = 0; i < n; i++) h.move(1 / 60, i / 60); };
    run(120); expect(level()).toBeCloseTo(0.5, 1); h.on('injury'); run(60); expect(runs()).toBe(0); expect(level()).toBeLessThan(0.6); h.on('goal'); run(120); expect(level()).toBeGreaterThan(0.95); expect(runs()).toBe(5); run(900); expect(runs()).toBe(0); expect(level()).toBeCloseTo(0.5, 1);
  });
  it('drops the scrap of Dusthaven for a goal, and goes down for it again', () => {
    const h = raise('DUSTHAVEN', []), disc = h.group.getObjectByName('magnet')!, load = h.group.children.filter((o) => o.name === 'scrap'), stuck = () => load.every((p) => p.visible && Math.abs(p.position.y - at.get(p)! - (disc.position.y - top)) < 1e-6), run = (n: number) => { for (let i = 0; i < n; i++) h.move(1 / 60, i / 60); };
    run(1); const top = disc.position.y, at = new Map(load.map((p) => [p, p.position.y])); expect(load.length).toBeGreaterThan(5); h.on('injury'); run(60); expect(stuck()).toBe(true); expect(disc.position.y).toBe(top);
    h.on('goal'); run(60); expect(disc.position.y).toBe(top); for (const p of load) expect(p.position.y).toBeLessThan(at.get(p)! - 4); run(130); expect(disc.position.y).toBeLessThan(top - 8); run(900); expect(stuck()).toBe(true); expect(disc.position.y).toBeCloseTo(top, 5);
  });
  it('stands the colossus of the Maniacs up for a goal, and drops it back on its knee', () => {
    const h = raise('MANIACS', []), body = h.group.getObjectByName('colossus')!, heart = h.group.getObjectByName('heart') as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>, lit = () => heart.material.color.clone(), run = (n: number) => { for (let i = 0; i < n; i++) h.move(1 / 60, i / 60); };
    run(60); const low = body.position.y; expect(lit().r).toBeLessThan(0.1);
    h.on('goal'); run(90); expect(body.position.y, 'the camera is still on the scorer').toBeCloseTo(low, 0); expect(lit().r).toBeGreaterThan(1); run(110); expect(body.position.y).toBeGreaterThan(low + 6); expect(lit().r).toBeGreaterThan(1); run(30); h.on('goal'); run(200); expect(body.position.y, 'a second goal keeps it up').toBeGreaterThan(low + 6); run(400); expect(body.position.y).toBeCloseTo(low, 0); expect(lit().r).toBeLessThan(0.1);
  });
  it('keeps the colossus on its knee when a man is carried off: its eyes turn red', () => {
    const h = raise('MANIACS', []), body = h.group.getObjectByName('colossus')!, heart = h.group.getObjectByName('heart') as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>; h.move(1 / 60, 0); const low = body.position.y; let red = 0;
    h.on('injury'); for (let i = 0; i < 170; i++) { h.move(1 / 60, i / 60); const { r, g } = heart.material.color; red = Math.max(red, r); expect(g).toBeLessThan(0.1); expect(Math.abs(body.position.y - low)).toBeLessThan(0.2); } expect(red).toBeGreaterThan(1); for (let i = 0; i < 60; i++) h.move(1 / 60, i / 60); expect(heart.material.color.r).toBeLessThan(0.1);
  });
  it('does not take The Scrapyard Bowl for the pit of its rival, nor for the dry dock: other ground, other light, another giant', () => {
    const a = HOUSES.DUSTHAVEN; for (const b of [HOUSES.CINDERFALL, HOUSES.IRONPORT]) { expect(a.air.matter).not.toBe(b.air.matter); expect(a.air.fire[0]).not.toBe(b.air.fire[0]); expect(raise(b.club, []).group.getObjectByName('magnet')).toBeUndefined(); } const [r, , b] = [16, 8, 0].map((k) => (a.air.sun[0] >> k) & 255); expect(r - b, 'the light on the play stays white').toBeLessThan(24);
  });
  it('walls up the bunker of Oakhaven, a bay at each notch, and opens it again', () => {
    const h = raise('OAKHAVEN', []), l = h.group.children.filter((o) => o.name === 'slab').sort((a, b) => a.position.x - b.position.x), run = (n: number) => { for (let i = 0; i < n; i++) h.move(1 / 60, i / 60); }, open = Math.max(...l.map((o) => o.position.y)), shut = Math.min(...l.map((o) => o.position.y)), down = () => l.map((o) => +(Math.abs(o.position.y - shut) < 0.01)).join('');
    expect(l).toHaveLength(3); run(60); expect(down()).toBe('100'); h.shut!(2); run(120); expect(down()).toBe('110'); h.shut!(3); run(120); expect(down()).toBe('111');
    const at = l.map((o) => o.position.y); h.on('injury'); run(6); expect(l.map((o) => o.position.y)).toEqual(at); h.on('beat'); run(6); expect(l.map((o) => o.position.y)).toEqual(at);
    h.on('goal'); run(6); for (const o of l) expect(o.position.y).toBeGreaterThan(shut + 0.3); run(120); expect(down()).toBe('111');
    h.shut!(1); run(300); expect(down()).toBe('100'); expect(l[2].position.y).toBeCloseTo(open, 5); h.on('goal'); run(6); expect(l[2].position.y, 'a bay that is open has nothing to drop').toBeCloseTo(open, 5);
  });
  it('does not take Bunker 09 for The Anvil Dome, concrete too, nor its slabs for a hammer or a vault', () => {
    const a = HOUSES.OAKHAVEN; for (const c of CLUBS) if (c !== 'OAKHAVEN') { expect(a.air.matter).not.toBe(HOUSES[c].air.matter); expect(raise(c, []).group.getObjectByName('slab'), c).toBeUndefined(); }
    for (const hex of [a.air.sun[0], a.air.lamp]) { const [r, , b] = [16, 8, 0].map((k) => (hex >> k) & 255); expect(r - b, 'the light on the play stays white').toBeLessThan(24); } const [r, g, b] = STUFF.bunker.tone; expect(g, 'no moss on the floor').toBeLessThan((r + b) / 2 + 0.05);
  });
  it('swings the pendulum of Rheinwerk without an end, there and back in four seconds', () => {
    const h = raise('RHEINWERK', []), arm = h.group.getObjectByName('pendulum')!, run = (s: number) => { let far = 0, turns = 0, way = 0; for (let i = 0; i < s * 60; i++) { const was = arm.rotation.z; h.move(1 / 60, i / 60); far = Math.max(far, Math.abs(arm.rotation.z)); const now = Math.sign(arm.rotation.z - was); if (now && way && now !== way) turns++; way = now || way; } return { far, turns }; };
    const calm = run(40); expect(calm.far).toBeCloseTo(0.36, 2); expect(calm.turns, 'two turns in each swing').toBeGreaterThanOrEqual(19); expect(calm.turns).toBeLessThanOrEqual(20);
    h.on('injury'); expect(run(8).far, 'a man carried off changes nothing').toBeCloseTo(calm.far, 2); h.on('beat'); expect(run(8).far).toBeCloseTo(calm.far, 2);
    h.on('goal'); expect(run(1.1).far, 'a goal throws it to the end of the dial').toBeGreaterThan(0.95); expect(run(3).far, 'still there when the camera turns to it').toBeGreaterThan(0.95); run(10); expect(run(4).far).toBeCloseTo(calm.far, 1);
    h.move(5, 0); expect(Math.abs(arm.rotation.z), 'a page left asleep does not throw it over').toBeLessThan(1);
  });
  it('runs the wave of a swing from their goal to the other one, in less than a second', () => {
    const scene = new THREE.Scene(), w = new Wave(scene, new THREE.Texture()), lit = () => w.joints.filter((o) => o.visible).map((o) => o.position.x), run = (n: number) => { for (let i = 0; i < n; i++) w.update(1 / 60); }; expect(w.joints).toHaveLength(PLATES - 1); run(60); expect(lit()).toEqual([]);
    for (const way of [1, -1]) { w.run(way); run(6); const early = lit(); run(24); const late = lit(); expect(early.length).toBeGreaterThan(0); expect(early.every((x) => x * way < 0)).toBe(true); expect(late.length).toBeGreaterThan(0); expect(Math.min(...late.map((x) => x * way))).toBeGreaterThan(Math.max(...early.map((x) => x * way))); run(30); expect(lit()).toEqual([]); }
    expect(WAVE.cross + WAVE.lit).toBeLessThan(1); expect(Math.max(...w.joints.map((o) => o.material.opacity))).toBeLessThanOrEqual(WAVE.power); expect(glowAt(0.5, 0)).toBe(0);
  });
  it('does not take The Pendulum Hall for the other halls of steel, nor its weight for a hammer', () => {
    const a = HOUSES.RHEINWERK; for (const c of CLUBS) if (c !== 'RHEINWERK') { expect(a.air.matter).not.toBe(HOUSES[c].air.matter); expect(raise(c, []).group.getObjectByName('pendulum'), c).toBeUndefined(); }
    for (const hex of [a.air.sun[0], a.air.lamp]) { const [r, , b] = [16, 8, 0].map((k) => (hex >> k) & 255); expect(r - b, 'the light on the play stays white').toBeLessThan(24); } const [r, , b] = STUFF.keys.tone; expect(b - r, 'no slate on the floor').toBeLessThan(0.08);
  });
  it('carries no hook and no finger: the crane of the injured keeps them to itself', () => { expect(raise('DUSTHAVEN', []).group.getObjectByName('claw')).toBeUndefined(); });
  it('does not take The Smelter Pit for La Fundición: other ground, other light, another giant', () => {
    const [a, b] = [HOUSES.CINDERFALL, HOUSES.TARRAGONA]; expect(a.air.matter).not.toBe(b.air.matter); expect(light(a.air.fire[0])).toBeLessThan(light(b.air.fire[0]) * 0.7); expect(a.air.falls).not.toBe(b.air.falls); expect(raise('TARRAGONA', []).group.getObjectByName('metal')).toBeUndefined();
  });
  it('writes in English, about the trade: no other script on a wall', () => { for (const h of Object.values(HOUSES)) for (const t of [h.hall, ...h.ends, ...h.caps, ...h.boards.map((b) => b[0]), ...h.banners.map((b) => b[0])]) expect(t).not.toMatch(/[\u3040-\u30ff\u3400-\u9fff]/); });
  it('answers a goal with a voice of its own, low, and never shrill', () => {
    const l = GOALS.map((n) => cast(n, 0, RATE)); for (const d of [...l, cast('alarm', 0, RATE), cast('pile', 0, RATE)]) { expect(d.every(Number.isFinite)).toBe(true); expect(above(d, 2000)).toBeLessThan(0.12); }
    for (let i = 0; i < l.length; i++) for (let k = i + 1; k < l.length; k++) { let same = 0, a = 0, b = 0; for (let n = 0; n < Math.min(l[i].length, l[k].length); n++) { same += l[i][n] * l[k][n]; a += l[i][n] ** 2; b += l[k][n] ** 2; } expect(Math.abs(same) / Math.sqrt(a * b)).toBeLessThan(0.75); }
  });
  it('rains on the glass of Shinkuro: soft, never shrill, and it closes without a click', () => {
    const d = rain(RATE), top = d.reduce((m, v) => Math.max(m, Math.abs(v)), 0); let step = 0; for (let i = 1; i < d.length; i++) step = Math.max(step, Math.abs(d[i] - d[i - 1]));
    expect(d.every(Number.isFinite)).toBe(true); expect(top).toBeLessThan(0.95); expect(sharp(d, 2000)).toBeLessThan(0.12); expect(Math.abs(d[0] - d[d.length - 1])).toBeLessThanOrEqual(step);
  });
  it('hums in the steel of Aetheris: still, never shrill, and it closes without a click', () => {
    const d = hum(RATE), top = d.reduce((m, v) => Math.max(m, Math.abs(v)), 0); let step = 0; for (let i = 1; i < d.length; i++) step = Math.max(step, Math.abs(d[i] - d[i - 1]));
    expect(d.every(Number.isFinite)).toBe(true); expect(top).toBeLessThan(0.95); expect(sharp(d, 2000)).toBeLessThan(0.12); expect(Math.abs(d[0] - d[d.length - 1])).toBeLessThanOrEqual(step);
  });
  it('blows the furnace of Cinderfall: never shrill, higher than the pour of Tarragona, and it closes without a click', () => {
    const d = blast(RATE), top = d.reduce((m, v) => Math.max(m, Math.abs(v)), 0); let step = 0; for (let i = 1; i < d.length; i++) step = Math.max(step, Math.abs(d[i] - d[i - 1]));
    expect(d.every(Number.isFinite)).toBe(true); expect(top).toBeLessThan(0.95); expect(sharp(d, 2000)).toBeLessThan(0.12); expect(sharp(d, 120)).toBeGreaterThan(0.5); expect(Math.abs(d[0] - d[d.length - 1])).toBeLessThanOrEqual(step);
  });
  it('buzzes in the lamps of Dusthaven: never shrill, and it closes without a click', () => {
    const d = buzz(RATE), top = d.reduce((m, v) => Math.max(m, Math.abs(v)), 0); let step = 0; for (let i = 1; i < d.length; i++) step = Math.max(step, Math.abs(d[i] - d[i - 1]));
    expect(d.every(Number.isFinite)).toBe(true); expect(top).toBeLessThan(0.95); expect(sharp(d, 2000)).toBeLessThan(0.12); expect(Math.abs(d[0] - d[d.length - 1])).toBeLessThanOrEqual(step);
  });
  it('stamps in the stand of Oakhaven: low, never shrill, quiet between two rounds, and it closes without a click', () => {
    const d = stomp(RATE), top = d.reduce((m, v) => Math.max(m, Math.abs(v)), 0), loud = (a: number, b: number) => Math.sqrt(d.slice(a * RATE, b * RATE).reduce((n, v) => n + v * v, 0) / ((b - a) * RATE)); let step = 0; for (let i = 1; i < d.length; i++) step = Math.max(step, Math.abs(d[i] - d[i - 1]));
    expect(d.every(Number.isFinite)).toBe(true); expect(top).toBeLessThan(0.95); expect(sharp(d, 2000)).toBeLessThan(0.02); expect(loud(5.5, 8)).toBeLessThan(loud(0.5, 3.5) / 10); expect(Math.abs(d[0] - d[d.length - 1])).toBeLessThanOrEqual(step);
  });
  it('keeps time in The Pendulum Hall: a pass every two seconds, two knocks every four, low, and it closes without a click', () => {
    const loud = (d: Float32Array, a: number, b: number) => Math.sqrt(d.slice(a * RATE, b * RATE).reduce((n, v) => n + v * v, 0) / ((b - a) * RATE)), both = pendulum(RATE), alone = pendulum(RATE, false); expect(both.length / RATE, 'two swings of four seconds').toBe(8);
    for (const d of [both, alone]) { let top = 0, step = 0; for (let i = 0; i < d.length; i++) { top = Math.max(top, Math.abs(d[i])); if (i) step = Math.max(step, Math.abs(d[i] - d[i - 1])); } expect(d.every(Number.isFinite)).toBe(true); expect(top).toBeLessThan(0.95); expect(sharp(d, 2000)).toBeLessThan(0.05); expect(Math.abs(d[0] - d[d.length - 1])).toBeLessThanOrEqual(step); for (const at of [1, 3, 5, 7]) expect(loud(d, at - 0.2, at + 0.2), `${at}`).toBeGreaterThan(4 * loud(d, 3.9, 4.1)); }
    for (const at of [1.92, 2.34, 5.92, 6.34]) expect(loud(both, at, at + 0.1)).toBeGreaterThan(2 * loud(alone, at, at + 0.1)); expect(loud(both, 7.9, 8)).toBeLessThan(loud(both, 0.8, 1.2) / 4);
  });
  it('gives the shutters of Shinkuro a short note, heard in its arena only', () => {
    const d = cast('door', 0, RATE); expect(d.length / RATE).toBeLessThan(1); expect(sharp(d, 2000)).toBeLessThan(0.12);
    const s = new Sound(), heard: string[] = []; Object.assign(s, { hit: (n: string) => heard.push(n) }); for (const c of CLUBS) { s.place(c); s.door(1); } expect(heard).toEqual(['door']);
  });
  it('echoes in its own way', () => { const tail = (c: Club) => { const [d] = hall(RATE, c); let e = 0; for (let i = Math.floor(0.4 * RATE); i < d.length; i++) e += d[i] ** 2; return e; }; expect(tail('ANVIL')).toBeGreaterThan(tail('BOILERMEN') * 1.5); expect(tail('VESPERA')).toBeLessThan(tail('BOILERMEN') / 2); });
});
