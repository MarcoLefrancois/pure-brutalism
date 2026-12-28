import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Hall, Works } from './halls';
import { HEAVY } from './lettering';

/** The stage of a game show around the colossus of the Maniacs: an arch of light bulbs, red curtains, a marquee, signs that tell the crowd what to do. A goal is the jackpot: the bulbs race, the signs blink, money comes down from the roof.
 *  The amber of the men stays theirs: what is warm here hangs high, and the light on the floor stays white. */
const GOLD = 0x8a5418, REDS = [0x5c1517, 0x7c1f1f], RAYS = 0x33241a, DARK = 0x17191a, FOOT = 8.6, FRONT = -27.7;
/** Seconds a jackpot lasts, and how many notes fall. They come down over the terrace, never over the pitch: play is back before the last one lands. */
export const JACKPOT = 5; const NOTES = 90, TOP = 34, FLOOR = 9.5; export const RAIN = { near: -19, far: -27 };
type Spot = [number, number];

/** Bulbs along a line, `gap` metres apart at most. */
function along(line: Spot[], gap: number, z: number): THREE.Vector3[] {
  const out: THREE.Vector3[] = [];
  for (let i = 1; i < line.length; i++) { const [a, b] = line[i - 1], [c, d] = line[i], n = Math.ceil(Math.hypot(c - a, d - b) / gap); for (let k = 0; k < n; k++) out.push(new THREE.Vector3(a + ((c - a) * k) / n, b + ((d - b) * k) / n, z)); }
  return out;
}
const mirrored = (half: Spot[]): Spot[] => [...half, ...half.map(([x, y]): Spot => [-x, y]).reverse()];

/** Every sign on one sheet: the marquee across the top, then two rows of two. */
const SIGNS = [['ON AIR', '#c3271f', '#fff3dc'], ['APPLAUSE', '#f2c04a', '#1a1408'], ['GET UP', '#24282a', '#e9dfc4'], ['JACKPOT', '#24282a', '#ffc65a']] as const;
function sheet(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d')!; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#8c1f1e'; g.fillRect(0, 0, 1024, 160); g.fillStyle = '#ffe9b0'; g.font = `124px ${HEAVY}`; g.fillText('DOWN IS NOT OUT!', 512, 86, 900);
  SIGNS.forEach(([t, paper, ink], i) => { const x = (i % 2) * 512, y = 160 + Math.floor(i / 2) * 176; g.fillStyle = '#0c0d0e'; g.fillRect(x, y, 512, 176); g.fillStyle = paper; g.fillRect(x + 12, y + 12, 488, 152); g.fillStyle = ink; g.font = `118px ${HEAVY}`; g.fillText(t, x + 256, y + 94, 440); });
  const m = new THREE.CanvasTexture(c); m.colorSpace = THREE.SRGBColorSpace; m.anisotropy = 4; return m;
}
/** A plane that shows one part of the sheet, in pixels. */
function cell(w: number, h: number, at: [x: number, y: number, z: number], [px, py, pw, ph]: [number, number, number, number]): THREE.BufferGeometry {
  const g = new THREE.PlaneGeometry(w, h).translate(...at), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (px + uv.getX(i) * pw) / 1024, 1 - (py + (1 - uv.getY(i)) * ph) / 512); return g;
}

export function studio(w: Works, cut: (at: Spot[], d: number, bevel?: number) => THREE.BufferGeometry): Pick<Hall, 'move' | 'on'> {
  // Rays behind the giant, curtains drawn to the sides, the arch in front
  const rays: THREE.BufferGeometry[] = []; for (let i = 0; i < 15; i++) { const a = -0.35 + i * 0.262, b = a + 0.13; rays.push(new THREE.ShapeGeometry(new THREE.Shape([[0, 0], [30 * Math.cos(a), 30 * Math.sin(a)], [30 * Math.cos(b), 30 * Math.sin(b)]].map(([x, y]) => new THREE.Vector2(Math.max(-15, Math.min(15, x)), y))))); }
  w.box(31, 24, 0.2, 0, 20.6, -33.3, DARK); w.put(mergeGeometries(rays), RAYS, 0, 18, -33.1);
  for (const k of [-1, 1]) for (let i = 0; i < 7; i++) { const top = 10.2 + i * 0.9, low = 13.4 + i * 0.36, tall = 31 - FOOT; w.bar(0.46, Math.hypot(tall, top - low), REDS[i % 2], (k * (top + low)) / 2, FOOT + tall / 2, -31.4 + (i % 2) * 0.25, [0, 0, k * Math.atan2(low - top, tall)], undefined, 0.62, 10); }
  const outer = mirrored([[17.8, FOOT], [17.8, 26], [13.4, 30.7]]), inner = mirrored([[15.6, FOOT], [15.6, 25.2], [12.4, 28.6]]); w.put(cut([...outer, ...inner.reverse()], 1.5), GOLD, 0, 0, FRONT - 0.85);
  w.put(cut(mirrored([[10.4, 28.4], [11.4, 30.1], [10.4, 31.8]]), 0.7), REDS[1], 0, 0, FRONT + 0.15);
  // The signs: the first burn all match, the others blink for a goal
  const map = sheet(), steady = new THREE.MeshBasicMaterial({ map }), blink = new THREE.MeshBasicMaterial({ map }), still: THREE.BufferGeometry[] = [cell(18.6, 2.6, [0, 30.1, FRONT + 0.56], [0, 6, 1024, 148])], wink: THREE.BufferGeometry[] = [];
  SIGNS.forEach((_, i) => { const x = i % 2 ? 22.4 : -22.4, y = i < 2 ? 26 : 23; w.box(7, 2.5, 0.4, x, y, FRONT - 0.3, DARK); (i % 2 ? wink : still).push(cell(6.6, 2.2, [x, y, FRONT - 0.05], [(i % 2) * 512, 160 + Math.floor(i / 2) * 176, 512, 176])); });
  w.glow(mergeGeometries(still), steady, 0, 0, 0); w.glow(mergeGeometries(wink), blink, 0, 0, 0);
  // Bulbs in three turns, one after the other: three draws, however many there are
  const at = [...along([[16.7, FOOT + 1], [16.7, 25.6], [12.8, 29.6]], 1.15, FRONT + 0.12), ...along([[-16.7, FOOT + 1], [-16.7, 25.6], [-12.8, 29.6]], 1.15, FRONT + 0.12), ...along([[-10.1, 28.75], [10.1, 28.75], [10.9, 30.1], [10.1, 31.45], [-10.1, 31.45], [-10.9, 30.1], [-10.1, 28.75]], 0.95, FRONT + 0.6), ...along([[-7.8, 9.35], [7.8, 9.35], [7.8, 14.7], [-7.8, 14.7], [-7.8, 9.35]], 0.98, -25.75)];
  const turns = [0, 1, 2].map((n) => { const m = new THREE.MeshBasicMaterial(); w.glow(mergeGeometries(at.filter((_, i) => i % 3 === n).map((p) => new THREE.CircleGeometry(0.21, 10).translate(p.x, p.y, p.z))), m, 0, 0, 0).name = 'bulbs'; return m; });
  // The money: always in the scene, folded to nothing, so that its first fall costs no new shader
  const notes = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.46, 0.03), new THREE.MeshBasicMaterial(), NOTES), one = new THREE.Object3D(), tone = new THREE.Color(); notes.name = 'notes'; notes.frustumCulled = false; w.group.add(notes);
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const bills = Array.from({ length: NOTES }, (_, i) => { notes.setColorAt(i, tone.setHex([0x9fb07c, 0x7d9160, 0xc3cda4][i % 3])); return { /* Not in front of its face */ x: (i % 2 ? 1 : -1) * (4 + rnd() * 14), z: RAIN.far + rnd() * (RAIN.near - RAIN.far), late: 0.9 + rnd() * 2.2, v: 5.5 + rnd() * 3, sway: 0.4 + rnd() * 0.9, turn: rnd() * 6, spin: 2 + rnd() * 4 }; });
  let won = JACKPOT + 9, off = 0, step = 0, falling = true;
  const drop = () => { let any = false; bills.forEach((b, i) => { const t = won - b.late, y = TOP - b.v * t, out = t < 0 || y < FLOOR; if (won < b.late || !out) any = true; one.scale.setScalar(out ? 0 : 1); one.position.set(b.x + Math.sin(t * 2.2 + b.turn) * b.sway, out ? FLOOR : y, b.z); one.rotation.set(t * b.spin, b.turn, Math.sin(t * 3 + b.turn) * 0.9); one.updateMatrix(); notes.setMatrixAt(i, one.matrix); }); notes.instanceMatrix.needsUpdate = true; return any; };
  return {
    move(dt) {
      won += dt; off = Math.max(0, off - dt); const jackpot = won < JACKPOT; if (falling) falling = drop();
      // One bulb in three is out, and the gap runs along the line. Never faster than three flashes a second for one bulb.
      step = (step + dt * (jackpot ? 8 : 1.6)) % 3; turns.forEach((m, i) => { const on = off > 0 ? 0.1 : Math.floor(step) === i ? 0.22 : jackpot ? 1.25 : 0.8; m.color.setRGB(1.2 * on, 0.68 * on, 0.22 * on); });
      steady.color.setScalar(off > 0 ? 0.4 : 0.95); blink.color.setScalar(jackpot ? ((won * 2.5) % 1 < 0.6 ? 1.15 : 0.25) : 0.22);
    },
    on(what) { if (what === 'goal') { won = 0; off = 0; falling = true; } else if (what === 'injury') { off = 3; won = JACKPOT + 9; falling = true; } },
  };
}
