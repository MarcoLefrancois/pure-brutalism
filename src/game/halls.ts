import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Club } from './houses';
import { enamel, inked } from './ink';
import { studio } from './studio';
import { RISES } from './salute';

/** The giant of each arena, over the far terrace: a boiler, a drop hammer, a ship, the door of a vault, a forge under ice, a ladle of molten steel, a ball bearing, a needle of chrome, a blast furnace of glass, a magnet loaded with scrap, three slabs that wall up a bunker, an empty armour on its knees, a wrecker's pendulum before its dial.
 *  Seen in the menus, when the teams walk in and behind a scorer. It leaves with the roof when the camera hangs over the pitch. */
export type Signal = 'goal' | 'injury' | 'beat';
export interface Hall { group: THREE.Group; move(dt: number, clock: number): void; on(what: Signal): void; /** How many bays the door has closed, for the arena that has one. */ shut?(n: number): void }
const { PI } = Math, FAR = -33;
function dice(seed: number): () => number { let r = seed; return () => ((r = (r * 16807) % 2147483647) / 2147483647); }

/** Puts pieces together, then draws them like the rest of the arena. Pieces of one colour in one part become a single draw. */
export class Works {
  readonly group = new THREE.Group();
  private readonly parts = new Map<THREE.Object3D, Map<number | THREE.Material, THREE.BufferGeometry[]>>(); private readonly at = new THREE.Object3D();
  /** `fire`: the lights of the house, three that flicker apart. */
  constructor(readonly fire: THREE.MeshBasicMaterial[]) {}
  /** A part that moves on its own, around the place where it hangs. */
  moving(x: number, y: number, z: number): THREE.Group { const g = new THREE.Group(); g.position.set(x, y, z); this.group.add(g); return g; }
  put(g: THREE.BufferGeometry, paint: number | THREE.Material, x: number, y: number, z: number, turn: [number, number, number] = [0, 0, 0], to: THREE.Object3D = this.group): void {
    this.at.position.set(x, y, z); this.at.rotation.set(...turn); this.at.updateMatrix(); const flat = (g.index ? g.toNonIndexed() : g).applyMatrix4(this.at.matrix);
    let pile = this.parts.get(to); if (!pile) this.parts.set(to, (pile = new Map())); const l = pile.get(paint); if (l) l.push(flat); else pile.set(paint, [flat]);
  }
  box(w: number, h: number, d: number, x: number, y: number, z: number, paint: number, tilt = 0, to?: THREE.Object3D): void { this.put(new THREE.BoxGeometry(w, h, d), paint, x, y, z, [0, 0, tilt], to); }
  /** A round bar, `r` at its foot, `top` at its head. Upright unless turned. */
  bar(r: number, long: number, paint: number, x: number, y: number, z: number, turn?: [number, number, number], to?: THREE.Object3D, top = r, sides = 16): void { this.put(new THREE.CylinderGeometry(top, r, long, sides), paint, x, y, z, turn, to); }
  /** A rib of the roof, from wall to wall. */
  arch(R: number, thick: number, y: number, z: number, paint: number): void { this.put(new THREE.TorusGeometry(R, thick, 4, 40, PI), paint, 0, y, z); }
  /** What gives light takes no line and no shadow. */
  glow(g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, to: THREE.Object3D = this.group): THREE.Mesh { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); to.add(o); return o; }
  done(move: Hall['move'] = () => {}, on: Hall['on'] = () => {}): Hall {
    for (const [to, pile] of this.parts) {
      for (const [paint, l] of pile) to.add(new THREE.Mesh(mergeGeometries(l), paint instanceof THREE.Material ? paint : enamel(new THREE.MeshStandardMaterial({ color: paint }), 0.2)));
      to.add(inked([...pile.values()].flat(), 0.08, 31)); for (const g of [...pile.values()].flat()) g.dispose();
    }
    return { group: this.group, move, on };
  }
}
type Build = (w: Works) => Hall;

/** Black brick, rusted frames, furnaces behind arched windows, the copper boiler. */
const boiler: Build = (w) => {
  const rust = 0x5c3220, bars = 0x2f3238, iron = new THREE.MeshStandardMaterial({ color: bars, roughness: 0.6, metalness: 0.5 }), copper = new THREE.MeshStandardMaterial({ color: 0x8a4b28, roughness: 0.45, metalness: 0.6 });
  const arch = new THREE.Shape(); arch.moveTo(-1.8, 0); arch.lineTo(1.8, 0); arch.lineTo(1.8, 4); arch.absarc(0, 4, 1.8, 0, PI, false); arch.lineTo(-1.8, 0); const pane = new THREE.ShapeGeometry(arch, 12);
  for (let i = 0; i < 9; i++) {
    const x = -40 + i * 10; w.glow(pane, w.fire[i % 3], x + 5, 13, -33.9); for (const q of [-0.9, 0, 0.9]) w.box(0.14, 5.9, 0.1, x + 5 + q, 15.9, -33.8, bars); for (const q of [14.6, 16.4]) w.box(3.7, 0.14, 0.1, x + 5, q, -33.8, bars);
    w.box(0.9, 26, 0.35, x, 13, -32.9, rust); w.box(0.35, 26, 0.9, x, 13, -33.1, rust);
  }
  for (const z of [-31, -20, -8]) { w.box(110, 0.6, 0.6, 0, 24, z, rust); w.box(110, 0.3, 0.3, 0, 21.6, z, rust); for (let x = -50; x < 50; x += 5) w.box(0.22, 5.3, 0.22, x + 2.5, 22.8, z, rust, (x / 5) % 2 ? 1.12 : -1.12); }
  w.put(new THREE.CylinderGeometry(4.2, 4.2, 22, 28), copper, 0, 17.2, -30.5, [0, 0, PI / 2]);
  for (const x of [-11, -6, 0, 6, 11]) w.put(new THREE.TorusGeometry(4.25, 0.24, 8, 32), iron, x, 17.2, -30.5, [0, PI / 2, 0]);
  for (const [x, y] of [[-24, 11.6], [24, 11.6], [-24, 19.5], [24, 19.5]]) w.put(new THREE.CylinderGeometry(0.55, 0.55, 26, 12), y > 15 ? copper : iron, x, y, -31.8, [0, 0, PI / 2]);
  return w.done();
};

/** A dome of raw concrete, and a drop hammer as tall as the hall. It falls on every tenth second of the clock, and three times for a goal. */
const hammer: Build = (w) => {
  const stone = 0x74777b, dark = 0x55585c, steel = 0x3a3e44, red = 0x7c2a22, rest = 18.9, low = 17.35;
  for (const R of [25, 33, 41]) w.arch(R, 1, -5, FAR + 0.6, R === 33 ? stone : dark); w.arch(30, 1.1, -7, -19, stone); w.arch(30, 1.1, -7, -8, dark);
  for (let i = 1; i < 12; i++) { const a = (i * PI) / 12; w.box(17, 0.8, 0.8, Math.cos(a) * 33, -5 + Math.sin(a) * 33, FAR + 0.4, dark, a); }
  for (const k of [-1, 1]) { w.box(2.6, 17, 3.4, k * 6.6, 17, -30, stone); w.box(3.4, 1.2, 4, k * 6.6, 11, -30, dark); w.box(0.5, 12, 0.5, k * 5, 19, -28.1, steel); w.box(0.24, 5, 0.12, k * 6.6, 18, -28.24, red); }
  w.box(18.5, 3, 4.4, 0, 25, -30, stone); w.bar(1.7, 3.4, steel, 0, 22.6, -30); w.box(19, 1.1, 3.4, 0, 15, -29.6, steel); w.box(11, 4, 3, 0, 12.6, -29.6, dark);
  const ram = w.moving(0, rest, -29.8); w.bar(0.75, 7, 0x9a9da0, 0, 4.8, 0, undefined, ram); w.box(8.6, 2.6, 3, 0, 0.4, 0, steel, 0, ram); w.box(6.4, 0.9, 2.6, 0, -1.3, 0, 0x8d9094, 0, ram); for (let i = 0; i < 5; i++) w.box(0.55, 2.4, 0.1, -3.2 + i * 1.6, 0.4, 1.56, i % 2 ? red : 0xb08a3c, 0.5, ram);
  let t = 9, left = 0;
  return w.done((dt) => { t += dt; if (left && t > 0.7) { left--; t = 0; } const fall = Math.min(1, t / 0.13), up = THREE.MathUtils.smoothstep(t, 0.34, left ? 0.7 : 1.9); ram.position.y = rest - (rest - low) * fall * fall * (1 - up); }, (what) => { if (what === 'injury') return; t = 0; left = what === 'goal' ? 2 : 0; });
};

/** The bow of a warship, seen from the bottom of its dry dock. */
const ship: Build = (w) => {
  const rust = 0x5a3a24, wall = 0x2b3334, foot = 9, head = 25;
  /** The plates between two heights. The stem leans out over the terrace as it climbs. */
  const plates = (y0: number, y1: number, out = 0): THREE.BufferGeometry => {
    const at: number[] = [], uv: number[] = [], index: number[] = [], rows = 6, cols = 20;
    for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) { const y = y0 + ((y1 - y0) * r) / rows, u = (y - foot) / (head - foot), s = (c / cols) * 2 - 1, wide = 5.5 + 6.5 * u ** 1.4 + out, stem = -29.6 + 6.4 * u ** 1.25 + out; at.push(Math.sign(s) * wide * Math.abs(s) ** 0.72, y, stem + (FAR - stem) * Math.abs(s) ** 1.25); uv.push(c / cols, r / rows); }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const a = r * (cols + 1) + c, b = a + cols + 1; index.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index); g.computeVertexNormals(); return g;
  };
  w.put(plates(foot, 15.6), 0xa8412b, 0, 0, 0); w.put(plates(15.6, 16.3, 0.04), 0xd8d0ba, 0, 0, 0); w.put(plates(16.3, 23.4), 0x6d8084, 0, 0, 0); w.put(plates(23.4, 24.5, 0.25), 0xb87a1c, 0, 0, 0); for (const y of [18.6, 21]) w.put(plates(y, y + 0.14, 0.05), 0x46565a, 0, 0, 0);
  for (const k of [-1, 1]) {
    // Hawse, chain and anchor
    w.put(new THREE.TorusGeometry(0.62, 0.2, 6, 14), 0x8d9390, k * 4.5, 19.6, -26.9, [0, k * 0.85, 0]); w.box(0.34, 3, 0.34, k * 4.75, 18, -26.7, 0x8d9390); w.box(2.3, 0.42, 0.42, k * 4.75, 16.6, -26.6, 0x8d9390); for (const q of [-1, 1]) w.box(0.4, 1, 0.4, k * 4.75 + q * 1.05, 17, -26.6, 0x8d9390, -q * 0.35);
    // The steps of the dock, its shores, its lamps
    for (let i = 0; i < 5; i++) w.box(26 - i * 2.6, 2, 2.4, k * (28.5 + i * 1.3), 10 + i * 2, FAR + 1.6 - i * 0.2, i % 2 ? wall : 0x2f3738);
    for (const y of [12.6, 18.2]) w.bar(0.34, 8.4, 0x6e5030, k * 12.6, y, -30.4, [0, 0, PI / 2 + k * 0.16]);
    for (let i = 0; i < 4; i++) w.glow(new THREE.CircleGeometry(0.42, 14), w.fire[i % 3], k * (18 + i * 6.4), 16.9, FAR + 2.75);
  }
  // Girders of the yard, and the crane that never left
  for (const z of [-22, -9]) { w.box(110, 0.9, 0.5, 0, 25.2, z, rust); w.box(110, 0.5, 0.5, 0, 21.4, z, rust); for (let i = 0; i < 14; i++) for (const k of [-1, 1]) w.box(0.3, 5.4, 0.2, -52 + i * 8, 23.3, z, rust, k * 0.8); }
  const hook = w.moving(17, 25, -20); w.box(3, 1.4, 2, 0, 0, 0, 0xa5731f, 0, hook); w.box(0.14, 6, 0.14, -0.4, -3.6, 0, 0x20282a, 0, hook); w.box(0.14, 6, 0.14, 0.4, -3.6, 0, 0x20282a, 0, hook); w.box(1.5, 1.3, 0.9, 0, -7, 0, 0xa5731f, 0, hook); w.put(new THREE.TorusGeometry(0.6, 0.18, 6, 12, 4.4), 0x8d9390, 0, -8.2, 0, [0, 0, -2.6], hook);
  const eye = new THREE.MeshBasicMaterial({ color: 0xfff2c8 }), lamp = w.glow(new THREE.SphereGeometry(0.55, 12, 8), eye, 0, 20.6, -23.9); let flash = 0; void lamp;
  return w.done((dt, clock) => { hook.rotation.z = Math.sin(clock * 0.7) * 0.05; hook.position.x = 17 + Math.sin(clock * 0.09) * 5; flash = Math.max(0, flash - dt * 0.45); eye.color.setHex(0xffe6a8).multiplyScalar(0.55 + 2.2 * flash); }, (what) => { if (what === 'goal') flash = 1; });
};

/** A steel cage, and at the end of it the door nobody has opened. Red lamps turn when a man is carried off. */
const vault: Build = (w) => {
  const door = 0x4d4a5c, rim = 0x2a2833, steel = 0x837e94, cy = 18.4, cz = -30.4, flat: [number, number, number] = [PI / 2, 0, 0];
  for (let x = -50; x <= 50; x += 2) if (Math.abs(x) > 11) w.box(0.36, 18, 0.36, x, 17.5, FAR + 2, rim); for (const y of [11.6, 17.5, 23.4]) for (const k of [-1, 1]) w.box(40, 0.5, 0.6, k * 31.4, y, FAR + 2, rim);
  for (const z of [-24, -16, -8]) { w.box(110, 0.7, 0.7, 0, 24.6, z, rim); } for (let x = -48; x <= 48; x += 6) w.box(0.3, 0.3, 26, x, 24.2, -18, rim);
  w.bar(9.6, 1.6, rim, 0, cy, cz - 0.9, flat, undefined, 9.6, 40); w.bar(8.4, 1.8, door, 0, cy, cz, flat, undefined, 8.4, 40); w.bar(6.3, 0.9, 0x5e5a70, 0, cy, cz + 1.1, flat, undefined, 6.3, 36); w.bar(4.2, 0.6, rim, 0, cy, cz + 1.7, flat, undefined, 4.2, 30);
  for (let i = 0; i < 16; i++) { const a = (i * PI) / 8; w.bar(0.42, 2.6, steel, Math.cos(a) * 8.5, cy + Math.sin(a) * 8.5, cz + 0.9, [0, 0, a - PI / 2], undefined, 0.42, 10); if (i % 2) w.bar(0.26, 0.4, steel, Math.cos(a) * 5.3, cy + Math.sin(a) * 5.3, cz + 1.7, flat, undefined, 0.26, 8); }
  for (const y of [-4, 4]) { w.box(4, 2.2, 2.4, 10.4, cy + y, cz, rim); w.bar(0.8, 3, steel, 12, cy + y, cz + 0.6); }
  const wheel = w.moving(0, cy, cz + 2.7); w.put(new THREE.TorusGeometry(3, 0.26, 8, 30), steel, 0, 0, 0, undefined, wheel); w.bar(0.75, 0.9, steel, 0, 0, 0, flat, wheel, 0.75, 14); for (let i = 0; i < 5; i++) { const a = (i * PI * 2) / 5; w.bar(0.16, 3.6, steel, Math.cos(a) * 1.8, Math.sin(a) * 1.8, 0, [0, 0, a - PI / 2], wheel, 0.16, 8); w.put(new THREE.SphereGeometry(0.36, 10, 8), steel, Math.cos(a) * 3.6, Math.sin(a) * 3.6, 0, undefined, wheel); }
  // Beacons: a lamp in a cage, and the beam that sweeps out of it
  const red = new THREE.MeshBasicMaterial({ color: 0x5a0c10 }), beam = new THREE.MeshBasicMaterial({ color: 0xff1c1c, transparent: true, opacity: 0, vertexColors: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), beams: THREE.Mesh[] = [], ray = new THREE.ConeGeometry(2.6, 14, 20, 5, true).translate(0, -7, 0).rotateZ(PI / 2);
  // The light dies on its way: black adds nothing.
  { const p = ray.attributes.position, tone = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) tone.fill(Math.max(0, 1 - Math.abs(p.getX(i)) / 13) ** 1.6, i * 3, i * 3 + 3); ray.setAttribute('color', new THREE.BufferAttribute(tone, 3)); }
  for (const x of [-36, -21, -12.2, 12.2, 21, 36]) { w.box(1.5, 0.4, 1.5, x, 18.6, FAR + 2.9, rim); w.glow(new THREE.CylinderGeometry(0.5, 0.55, 1.1, 14), red, x, 17.8, FAR + 3); beams.push(w.glow(ray, beam, x, 17.8, FAR + 3.4)); }
  let on = 0, spin = 0;
  return w.done((dt, clock) => { on = Math.max(0, on - dt); const k = Math.min(1, on * 1.4); spin += dt * (0.05 + (k ? 0.9 : 0)); wheel.rotation.z = -spin * 0.6; red.color.setHex(0xff2020).multiplyScalar(0.32 + 1.5 * k); beam.opacity = 0.34 * k; beams.forEach((b, i) => { b.rotation.y = clock * 3.4 * (i % 2 ? 1 : -1) + i; }); }, (what) => { if (what !== 'beat') on = what === 'injury' ? 3.6 : 1.6; });
};

/** Arches white with frost, and a hearth that burns inside a hill of ice. */
const frost: Build = (w) => {
  const rnd = dice(61), pale = 0x9fb6c4, blue = 0x6f9db8, clear = 0xb8dcee;
  for (const z of [FAR + 0.8, -24, -14, -5]) { w.arch(29, 0.5, -6.5, z, pale); w.arch(26.6, 0.3, -6.5, z, 0x6f8796); for (let i = 1; i < 24; i++) { const a = (i * PI) / 24; w.box(2.6, 0.2, 0.2, Math.cos(a) * 27.8, -6.5 + Math.sin(a) * 27.8, z, 0x6f8796, a + (i % 2 ? 0.7 : -0.7)); } }
  for (const z of [FAR + 1, -24]) for (let i = 0; i < 44; i++) { const a = PI * (0.18 + 0.64 * rnd()), l = 0.7 + rnd() * 2.6; w.bar(0.02, l, clear, Math.cos(a) * 26.3, -6.7 + Math.sin(a) * 26.3 - l / 2, z + (rnd() - 0.5) * 0.6, undefined, undefined, 0.2 + rnd() * 0.12, 6); }
  // The hill: blades of ice leaning away from the fire, open in the middle
  const hill: [number, number, number, number, number][] = [[-13.5, 6, 1.9, -30.6, blue], [-10.6, 9.4, 2.1, -31, pale], [-7.9, 12.4, 2.3, -31.4, blue], [-5.2, 9, 1.5, -29.4, clear], [5.2, 8.2, 1.5, -29.4, clear], [7.6, 13.2, 2.4, -31.4, blue], [10.5, 10, 2, -31, pale], [13.4, 6.8, 1.8, -30.6, blue], [-2.6, 14, 2.1, -32.2, pale], [2.4, 15, 2.2, -32.4, blue], [-16.4, 3.8, 1.5, -30.2, clear], [16.2, 4.4, 1.5, -30.2, clear]];
  for (const [x, h, r, z, c] of hill) w.bar(r, h, c, x, 9 + h / 2, z, [0.04, rnd() * 3, -x * 0.018], undefined, 0.12, 6);
  for (const k of [-1, 1]) { w.box(1.1, 6.4, 1.6, k * 3.6, 17.4, -29, 0x39434b); w.box(1.5, 0.6, 1.9, k * 3.6, 20.6, -29, pale); } w.box(9.4, 1.1, 1.9, 0, 21.2, -29, 0x39434b); w.box(9.8, 0.35, 2.1, 0, 21.9, -29, clear); for (let i = 0; i < 11; i++) { const l = 0.5 + rnd() * 1.3; w.bar(0.02, l, clear, -4.4 + i * 0.88, 20.7 - l / 2, -28.1, undefined, undefined, 0.16, 6); }
  // The fire: white at the coals, dark at the lintel, in tongues
  const blaze = new THREE.CanvasTexture((() => { const c = document.createElement('canvas'), g = c.getContext('2d')!; c.width = c.height = 128; const back = g.createLinearGradient(0, 128, 0, 0); back.addColorStop(0, '#ff9a34'); back.addColorStop(0.45, '#c8400c'); back.addColorStop(1, '#2a0a04'); g.fillStyle = back; g.fillRect(0, 0, 128, 128); for (const [tall, wide, tone] of [[104, 30, '#f0641a'], [78, 22, '#ffa23c'], [50, 15, '#ffe2a0']] as const) for (let i = 0; i < 5; i++) { const x = 12 + i * 26, h = tall * (0.62 + 0.38 * rnd()) * (1 - Math.abs(i - 2) * 0.13); g.fillStyle = tone; g.beginPath(); g.moveTo(x - wide / 2, 128); g.quadraticCurveTo(x - wide * 0.7, 128 - h * 0.45, x + (rnd() - 0.5) * 10, 128 - h); g.quadraticCurveTo(x + wide * 0.7, 128 - h * 0.45, x + wide / 2, 128); g.fill(); } return c; })()); blaze.colorSpace = THREE.SRGBColorSpace;
  const core = new THREE.MeshBasicMaterial({ map: blaze }); w.glow(new THREE.PlaneGeometry(6.2, 6.4), core, 0, 17.8, -29.6); let flare = 0;
  return w.done((dt, clock) => { flare = Math.max(0, flare - dt * 0.5); const k = 0.62 + 0.08 * Math.sin(clock * 2.1) + 0.05 * Math.sin(clock * 9) + 0.9 * flare; core.color.setScalar(k + 0.45); }, (what) => { if (what === 'goal') flare = 1; });
};

/** Armoured walls with teeth, a ladle the size of a house, and steel that never stops falling. */
const foundry: Build = (w) => {
  const plate = 0x4f4e4d, dark = 0x2b2a2a, edge = 0x6a6763;
  // Thirteen towers, lower where the ladle hangs
  for (let i = -6; i <= 6; i++) { const mid = Math.abs(i) < 2, h = mid ? 6 : 12; w.box(6.4, h, 1.4, i * 7, 9 + h / 2, FAR + 0.9, i % 2 ? plate : dark); if (!mid) for (const q of [-2.3, 0, 2.3]) w.box(1.4, 1.9, 1.6, i * 7 + q, 9 + h + 0.9, FAR + 0.9, i % 2 ? plate : dark); w.box(0.5, h, 1.9, i * 7 + 3.5, 9 + h / 2, FAR + 0.9, edge); }
  for (const z of [-26, -14]) { w.box(110, 1.3, 1, 0, 25, z, dark); for (let x = -48; x <= 48; x += 8) w.box(0.9, 1.9, 1.3, x, 25, z, edge); }
  const lava = new THREE.CanvasTexture((() => { const c = document.createElement('canvas'), g = c.getContext('2d')!, rnd = dice(13); c.width = 64; c.height = 256; g.fillStyle = '#ff8a1e'; g.fillRect(0, 0, 64, 256); for (let i = 0; i < 90; i++) { g.fillStyle = rnd() < 0.5 ? `rgba(255,226,120,${0.25 + rnd() * 0.6})` : `rgba(206,52,8,${0.2 + rnd() * 0.5})`; const x = rnd() * 64, y = rnd() * 256, l = 20 + rnd() * 80; g.fillRect(x, y, 2 + rnd() * 9, l); g.fillRect(x, y - 256, 2 + rnd() * 9, l); } return c; })());
  lava.colorSpace = THREE.SRGBColorSpace; lava.wrapS = lava.wrapT = THREE.RepeatWrapping; const melt = new THREE.MeshBasicMaterial({ map: lava });
  // Falls of steel out of the wall, each from its own mouth
  for (const x of [-35, -21, -12.4, 12.4, 21, 35]) { const near = Math.abs(x) < 15, top = near ? 17.6 : 18.6; w.box(3, 1.2, 2.4, x, top + 0.5, FAR + 2.2, edge); w.glow(new THREE.PlaneGeometry(near ? 1.5 : 2, top - 9), melt, x, 9 + (top - 9) / 2, FAR + 3.1); for (const k of [-1, 1]) w.box(0.35, top - 9, 0.7, x + k * (near ? 0.95 : 1.2), 9 + (top - 9) / 2, FAR + 2.7, dark); }
  // The basin, glowing through its grate, and the ladle over it
  w.box(19, 1.1, 3, 0, 16, -29, edge); w.box(19, 1, 3, 0, 14, -29, dark); w.glow(new THREE.PlaneGeometry(18.4, 1.4), w.fire[0], 0, 15.1, -28.3); for (let i = 0; i <= 12; i++) w.box(0.3, 1.6, 0.4, -9 + i * 1.5, 15.1, -27.9, dark);
  const ladle = w.moving(-3.2, 21.4, -29); w.bar(2.5, 4.6, 0x595d63, 0, -0.6, 0, undefined, ladle, 3.3, 40); w.put(new THREE.TorusGeometry(3.3, 0.42, 6, 32), dark, 0, 1.5, 0, [PI / 2, 0, 0], ladle); w.put(new THREE.TorusGeometry(2.95, 0.3, 4, 32), 0x8a8f96, 0, -0.4, 0, [PI / 2, 0, 0], ladle); for (let i = 0; i < 14; i++) { const a = (i * PI) / 7; w.put(new THREE.SphereGeometry(0.17, 6, 5), 0x8a8f96, Math.cos(a) * 3.1, 0.7, Math.sin(a) * 3.1, undefined, ladle); } w.box(1.6, 0.5, 1.5, 3.5, 1.6, 0, edge, 0.3, ladle); w.bar(0.5, 8, edge, 0, 0.3, 0, [PI / 2, 0, 0], ladle, 0.5, 12);
  w.glow(new THREE.CircleGeometry(3.1, 24).rotateX(-PI / 2), melt, 0, 1.72, 0, ladle); for (const k of [-1, 1]) w.box(0.5, 6, 0.4, -3.2, 24, -29 + k * 3.6, dark);
  const pour = w.glow(new THREE.CylinderGeometry(0.5, 0.34, 5, 10, 1, true).translate(0, -2.5, 0), melt, 0.6, 21.4, -28.4); let much = 0;
  return w.done((dt, clock) => { much = Math.max(0, much - dt * 0.35); lava.offset.y = (lava.offset.y + dt * 0.85) % 1; const lean = 0.34 + 0.05 * Math.sin(clock * 0.6) + 0.22 * much; ladle.rotation.z = -lean; pour.scale.set(1 + 1.3 * much + 0.08 * Math.sin(clock * 13), 1, 1 + 1.3 * much); melt.color.setScalar(0.92 + 0.08 * Math.sin(clock * 5) + 0.6 * much); }, (what) => { if (what === 'goal') much = 1; });
};

/** A ball bearing as tall as the hall, between two sliding doors that stand open. It never stops, and a goal sets it racing. */
const bearing: Build = (w) => {
  const steel = 0xa3adb5, race = 0x59646d, dark = 0x222b32, pink = 0xb52a72, cy = 18.4, cz = -30.2, flat: [number, number, number] = [PI / 2, 0, 0];
  for (const z of [-25, -16, -7]) { w.box(110, 0.8, 0.8, 0, 24.8, z, dark); for (let x = -48; x <= 48; x += 12) w.box(0.3, 2.2, 0.3, x, 23.6, z, race); }
  // The doors, on their rails, with the light of the circuits down their edges
  for (const y of [9.6, 27.4]) w.box(64, 0.7, 1.4, 0, y, FAR + 1.6, race);
  for (const k of [-1, 1]) {
    w.box(13, 17, 0.9, k * 19.4, 18.4, FAR + 1.6, dark); for (const y of [13, 18.4, 23.8]) w.box(11.6, 0.4, 0.3, k * 19.4, y, FAR + 2.2, race); for (const q of [-2.2, 2.2]) w.box(1.1, 16.2, 0.3, k * 19.4 + q, 18.4, FAR + 2.2, race, 0.42 * k);
    w.glow(new THREE.PlaneGeometry(0.4, 16.4), w.fire[0], k * 12.7, 18.4, FAR + 2.3);
    // Two smaller ones, asleep in the wall
    for (const [x, r] of [[32, 3.6], [41.5, 2.6]]) { w.put(new THREE.TorusGeometry(r, 0.5, 8, 30), race, k * x, 17, FAR + 1.2); w.put(new THREE.TorusGeometry(r * 0.52, 0.42, 8, 24), steel, k * x, 17, FAR + 1.2); for (let i = 0; i < 9; i++) { const a = (i * PI * 2) / 9; w.put(new THREE.SphereGeometry(r * 0.19, 10, 8), steel, k * x + Math.cos(a) * r * 0.76, 17 + Math.sin(a) * r * 0.76, FAR + 1.2); } w.glow(new THREE.CircleGeometry(r * 0.3, 18), w.fire[1], k * x, 17, FAR + 1.3); }
  }
  // The outer ring stands still, its groove towards us
  w.put(new THREE.TorusGeometry(8.7, 0.85, 10, 56), steel, 0, cy, cz); w.put(new THREE.TorusGeometry(7.95, 0.3, 6, 52), race, 0, cy, cz + 0.7); w.bar(8.4, 0.5, dark, 0, cy, cz - 1.3, flat, undefined, 8.4, 44); for (let i = 0; i < 12; i++) { const a = ((i + 0.5) * PI) / 6; w.bar(0.24, 0.4, dark, Math.cos(a) * 8.75, cy + Math.sin(a) * 8.75, cz + 0.85, flat, undefined, 0.24, 8); }
  // Balls and cage go round, one of them pink, or nobody would see them turn
  const cage = w.moving(0, cy, cz); cage.name = 'cage'; w.put(new THREE.TorusGeometry(6.15, 0.2, 6, 48), race, 0, 0, 0.3, undefined, cage); for (let i = 0; i < 10; i++) { const a = (i * PI) / 5; w.put(new THREE.SphereGeometry(1.42, 18, 12), i ? 0xc4ccd2 : pink, Math.cos(a) * 6.15, Math.sin(a) * 6.15, 0, undefined, cage); }
  // The inner ring goes faster than they do, as it should
  const core = w.moving(0, cy, cz); core.name = 'core'; w.put(new THREE.TorusGeometry(3.95, 0.8, 10, 44), steel, 0, 0, 0, undefined, core); w.bar(3.3, 0.6, dark, 0, 0, -0.5, flat, core, 3.3, 36); for (let i = 0; i < 3; i++) { const a = (i * PI * 2) / 3; w.box(2.7, 0.7, 0.5, Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0.1, race, a, core); } w.bar(0.95, 1.1, steel, 0, 0, 0.1, flat, core, 0.95, 20);
  let rush = 0;
  return w.done((dt) => { rush = Math.max(0, rush - dt * 0.3); const v = 0.35 + 4.2 * rush * rush; cage.rotation.z -= dt * v; core.rotation.z -= dt * v * 2.4; }, (what) => { if (what === 'goal') rush = 1; });
};

/** A needle of chrome, among smaller ones. A line of light runs down it; a goal opens it into two blades of light. */
const spire: Build = (w) => {
  const steel = 0x9aa6ac, dark = 0x1f262a, edge = 0x5d686e, foot = 8.6, z = -29.6, tall = 19.6;
  const chrome = new THREE.MeshStandardMaterial({ color: 0xc6d0d4, roughness: 0.22, metalness: 0.55, flatShading: true }), light = new THREE.MeshBasicMaterial({ color: 0xeefafa, side: THREE.DoubleSide });
  /** Half of a needle with four faces, one sharp edge towards us. `k` says which half; 0 is the whole of it. */
  const needle = (r: number, h: number, k: number) => new THREE.CylinderGeometry(0.03, r, h, k ? 2 : 4, 1, false, k < 0 ? PI : 0, k ? PI : PI * 2).translate(0, h / 2, 0).scale(1, 1, 0.6);
  // The beams of the roof stop short of it, on both sides
  for (const q of [-25, -16, -7]) for (const k of [-1, 1]) { w.box(48, 0.7, 0.9, k * 33, 25, q, dark); w.box(48, 0.16, 0.3, k * 33, 24.5, q + 0.5, edge); w.box(3.4, 0.5, 0.7, k * 8, 26.2, q, dark, k * -0.75); }
  // Fins along the wall, on a slant, and the lines of light between them
  for (let i = -6; i <= 6; i++) { if (Math.abs(i) < 2) continue; w.box(1.1, 19, 0.7, i * 7.4, 17.6, FAR + 1.2, dark, Math.sign(i) * -0.16); w.box(0.22, 19, 0.3, i * 7.4 + 0.6, 17.6, FAR + 1.7, steel, Math.sign(i) * -0.16); }
  for (const k of [-1, 1]) for (const [x, r, h] of [[8.6, 1.15, 11.4], [14.4, 0.95, 8.8], [24.4, 1.2, 12.4], [35.6, 1, 9.6]]) { w.put(needle(r, h, 0), chrome, k * x, foot, z + 0.4); w.glow(new THREE.PlaneGeometry(r * 2.4, 0.2), w.fire[0], k * x, foot + 0.6, z + 1.4); }
  // What it stands on: three steps, ground sharp
  for (const [r, y] of [[6.6, 0], [5.5, 0.55], [4.5, 1.1]]) { w.bar(r, 0.5, dark, 0, foot + y, z, [0, PI / 4, 0], undefined, r - 0.35, 4); w.glow(new THREE.PlaneGeometry(r * 1.36, 0.07), w.fire[1], 0, foot + y + 0.27, z + r * 0.68); }
  const halves = [-1, 1].map((k) => {
    const g = w.moving(0, foot + 1.3, z); g.name = k < 0 ? 'left' : 'right'; w.put(needle(3.6, tall, k), chrome, 0, 0, 0, undefined, g);
    const cut = new THREE.Shape(); cut.moveTo(0, 0); cut.lineTo(-k, 0); cut.lineTo(0, tall); const blade = w.glow(new THREE.ShapeGeometry(cut), light, 0, 0, 2.2, g); blade.name = 'blade'; blade.rotation.x = -Math.atan2(2.16, tall); return { k, g, blade };
  });
  let open = 0, goal = 0;
  const pose = (clock: number) => { const o = open * open * (3 - 2 * open); for (const { k, g, blade } of halves) { g.position.x = k * 1.9 * o; g.rotation.z = -k * 0.13 * o; blade.scale.x = 0.09 + 1.6 * o; } light.color.setRGB(0.86, 0.96, 0.95).multiplyScalar(0.72 + 0.06 * Math.sin(clock * 0.9) + 1.1 * o); };
  pose(0);
  return w.done((dt, clock) => { goal = Math.max(0, goal - dt); open += ((goal > 0 ? 1 : 0) - open) * Math.min(1, dt * (goal > 0 ? 7 : 1.6)); if (open < 0.001) open = 0; pose(clock); }, (what) => { if (what === 'goal') goal = 3.2; });
};

/** A blast furnace whose sides are glass, between the stoves that blow it. One sees the metal in it, never quite still; for a goal it climbs to the lip and runs down the outside. */
const furnace: Build = (w) => {
  const steel = 0x5a5452, dark = 0x262121, edge = 0x7d7470, foot = 8.6, z = -29.2, REST = 0.5;
  /** Its shape, from the hearth to the lip: how wide, how high. */
  const wide = (h: number) => { const at: [number, number][] = [[0, 4.4], [2.4, 4.4], [6, 5.7], [7.4, 5.7], [14.6, 3.7], [16, 3.7]]; for (let i = 1; i < at.length; i++) if (h <= at[i][0]) { const [a, r] = at[i - 1], [b, q] = at[i]; return r + ((q - r) * (h - a)) / (b - a); } return 3.7; };
  const LOW = 2.6, HIGH = 15.6, up = (k: number, out: number) => { const h = LOW + (HIGH - LOW) * k; return new THREE.Vector2(wide(h) + out, h); };
  // What is seen through the glass: metal below, the dark of the shaft above. The picture slides up, and the level with it.
  const seen = new THREE.CanvasTexture((() => { const c = document.createElement('canvas'), g = c.getContext('2d')!, rnd = dice(29); c.width = 256; c.height = 512; const d = g.createLinearGradient(0, 256, 0, 512); d.addColorStop(0, '#fff0b8'); d.addColorStop(0.1, '#ffb347'); d.addColorStop(0.45, '#ee5a1c'); d.addColorStop(1, '#a62410'); g.fillStyle = '#1c1111'; g.fillRect(0, 0, 256, 256); g.fillStyle = d; g.fillRect(0, 256, 256, 256);
    for (let i = 0; i < 90; i++) { const x = rnd() * 256, y = 270 + rnd() * 240, r = 5 + rnd() * 20; for (const s of [-256, 0, 256]) { g.fillStyle = rnd() < 0.5 ? 'rgba(255,214,120,.2)' : 'rgba(120,22,8,.2)'; g.beginPath(); g.ellipse(x + s, y, r * 1.6, r * 0.6, 0, 0, 7); g.fill(); } }
    const h = g.createLinearGradient(0, 130, 0, 256); h.addColorStop(0, 'rgba(210,60,24,0)'); h.addColorStop(1, 'rgba(236,92,40,.6)'); g.fillStyle = h; g.fillRect(0, 130, 256, 126); return c; })());
  seen.colorSpace = THREE.SRGBColorSpace; seen.wrapS = THREE.RepeatWrapping; seen.repeat.set(2, 0.5); const hot = new THREE.MeshBasicMaterial({ map: seen }), run = new THREE.MeshBasicMaterial({ color: 0xffa040, side: THREE.DoubleSide }), shine = new THREE.MeshBasicMaterial({ color: 0xcfd6d8, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
  const body = w.glow(new THREE.LatheGeometry(Array.from({ length: 27 }, (_, i) => up(i / 26, 0)), 40), hot, 0, foot, z); body.name = 'metal';
  for (const a of [-0.62, -0.5, 0.72]) w.glow(new THREE.LatheGeometry(Array.from({ length: 14 }, (_, i) => up(i / 13, 0.1)), 1, a, a === -0.5 ? 0.03 : 0.09), shine, 0, foot, z);
  // The hearth it stands in, the steel that holds the panes, the lip
  w.bar(5.2, 1, dark, 0, foot + 0.3, z, undefined, undefined, 5, 32); w.bar(4.7, 2, steel, 0, foot + 1.6, z, undefined, undefined, 4.7, 32); for (let i = -2; i <= 2; i++) { const a = i * 0.5; w.bar(0.34, 0.5, edge, Math.sin(a) * 4.8, foot + 1.8, z + Math.cos(a) * 4.8, [PI / 2, 0, -a], undefined, 0.34, 10); }
  for (const h of [2.7, 6.7, 10.6, 15.7]) w.put(new THREE.TorusGeometry(wide(h) + 0.12, h > 15 ? 0.42 : 0.24, 6, 40), h > 15 ? edge : steel, 0, foot + h, z, [PI / 2, 0, 0]);
  for (let i = 0; i < 12; i++) { const a = ((i + 0.5) * PI) / 6; w.put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, k) => { const p = up(k / 8, 0.14); return new THREE.Vector3(Math.sin(a) * p.x, p.y, Math.cos(a) * p.x); })), 20, 0.15, 5), dark, 0, foot, z); }
  // The big pipe round its belly, and the arms that blow into it
  w.put(new THREE.TorusGeometry(7.6, 0.55, 8, 44), edge, 0, foot + 4.4, z, [PI / 2, 0, 0]); for (let i = -3; i <= 3; i++) { const a = i * 0.42; w.bar(0.24, 3.1, edge, Math.sin(a) * 6.3, foot + 3.2, z + Math.cos(a) * 6.3, [1.02 * Math.cos(a), 0, -1.02 * Math.sin(a)], undefined, 0.24, 8); }
  // Three stoves on each side, under their domes, and the pipe that joins them
  for (const k of [-1, 1]) {
    for (const [x, h] of [[14.6, 11], [21.4, 12.6], [28.2, 11]]) { w.bar(2.5, h, h > 12 ? dark : steel, k * x, foot + h / 2, z - 0.6, undefined, undefined, 2.5, 24); w.put(new THREE.SphereGeometry(2.5, 20, 8, 0, PI * 2, 0, PI / 2), steel, k * x, foot + h, z - 0.6); for (const q of [0.3, 0.62, 0.94]) w.put(new THREE.TorusGeometry(2.55, 0.16, 5, 28), edge, k * x, foot + h * q, z - 0.6, [PI / 2, 0, 0]); w.glow(new THREE.PlaneGeometry(1.3, 0.8), w.fire[1], k * x, foot + 1.6, z + 2.05); }
    w.bar(0.6, 25, edge, k * 19.5, foot + 4.4, z + 2.6, [0, 0, PI / 2], undefined, 0.6, 12); w.bar(0.55, 9.6, steel, k * 6.4, 26.4, z - 0.4, [0, 0, k * 1.02], undefined, 0.55, 12);
    for (const q of [-25, -15, -6]) { w.box(47, 0.9, 0.8, k * 33.5, 25.4, q, dark); for (let x = 12; x < 56; x += 7) w.box(0.3, 2, 0.3, k * x, 24.2, q, steel, k * 0.5); }
  }
  // What boils over: five runs down the glass, longer or shorter, drawn from the lip
  const runs = [[-0.86, 0.12, 0.7], [-0.46, 0.2, 1], [-0.06, 0.1, 0.42], [0.34, 0.24, 0.86], [0.88, 0.12, 0.55]].map(([a, thick, far]) => { const m = w.glow(new THREE.LatheGeometry(Array.from({ length: 41 }, (_, i) => up(1.02 - i / 40, 0.42)), 1, a - thick / 2, thick), run, 0, foot, z); m.name = 'run'; m.visible = false; return { m, far }; });
  let much = 0, goal = 0, level = REST;
  const pose = (clock: number) => { seen.offset.y = 0.5 - 0.5 * level; seen.offset.x = clock * 0.012; for (const { m, far } of runs) { const n = Math.round(40 * far * much); m.visible = n > 0; m.geometry.setDrawRange(0, n * 6); } hot.color.setScalar(0.88 + 0.05 * Math.sin(clock * 3.1) + 0.45 * much); run.color.setRGB(1, 0.3 + 0.05 * Math.sin(clock * 9), 0.05); };
  pose(0);
  return w.done((dt, clock) => { goal = Math.max(0, goal - dt); const boil = goal > 0; level += ((boil ? 1 : REST + 0.035 * Math.sin(clock * 0.7)) - level) * Math.min(1, dt * (boil ? 5 : 0.9)); much += ((boil && level > 0.9 ? 1 : 0) - much) * Math.min(1, dt * (boil ? 2.6 : 1.5)); if (much < 0.01) much = 0; pose(clock); }, (what) => { if (what === 'goal') goal = 3.6; });
};

/** The magnet of a scrapyard, between two piles of containers, with a load under it. A goal cuts the current: everything drops behind the terrace, and it goes down for it again. No hook and no fingers: those belong to the crane that carries off the injured (gantry.ts). */
const magnet: Build = (w) => {
  const rust = 0x6e3f26, blue = 0x34505f, green = 0x40583e, bone = 0x857c68, steel = 0x59564f, dark = 0x24221e, edge = 0x8d8778, foot = 8.6, z = -28.8, REST = 21.4, DEEP = 17, HEAD = 26.4;
  /** A container: its ribs, its frame. The long side is towards us unless it shows its doors. */
  const crate = (x: number, y: number, q: number, paint: number, tilt = 0, doors = false, to?: THREE.Object3D) => {
    const l = doors ? 5.4 : 12, h = 5; w.box(l, h, 5, x, y, q, paint, tilt, to); const c = Math.cos(tilt), s = Math.sin(tilt), at = (dx: number, dy: number, a: number, b: number, d: number, p: number) => w.box(a, b, d, x + dx * c - dy * s, y + dx * s + dy * c, q + 2.5 + d / 2, p, tilt, to);
    for (const k of [-1, 1]) { at(0, k * (h / 2 - 0.2), l, 0.4, 0.24, dark); at(k * (l / 2 - 0.2), 0, 0.4, h, 0.24, dark); }
    if (doors) { at(0, 0, 0.16, h - 0.8, 0.2, dark); for (const k of [-1.7, -0.7, 0.7, 1.7]) at(k, 0, 0.14, h - 1, 0.3, edge); } else for (let i = -5; i <= 5; i++) at(i * 1.04, 0, 0.34, h - 0.9, 0.14, paint);
  };
  for (const k of [-1, 1]) {
    crate(k * 15.6, foot + 2.4, z, k < 0 ? rust : blue); crate(k * 27.8, foot + 2.4, z, k < 0 ? green : rust); crate(k * 40, foot + 2.4, z, k < 0 ? blue : bone);
    crate(k * 17.4, foot + 7.5, z - 0.3, k < 0 ? bone : green, k * 0.03); crate(k * 30.2, foot + 7.4, z + 0.3, k < 0 ? blue : bone, 0, k > 0); crate(k * 39, foot + 7.4, z, k < 0 ? rust : green);
    crate(k * 20.2, foot + 12.6, z - 0.2, k < 0 ? green : rust, k * -0.05, k < 0); crate(k * 33.6, foot + 12.5, z, k < 0 ? rust : blue, k * 0.04);
    // Sodium, on poles that nobody ever set straight
    for (const [x, t] of [[10.6, 0.05], [25.4, -0.06], [36.8, 0.04]]) { w.bar(0.2, 15, dark, k * x, 17, z + 3.4, [0, 0, k * t], undefined, 0.2, 6); w.box(2.6, 0.7, 0.9, k * x, 24.4, z + 3.6, dark); w.glow(new THREE.PlaneGeometry(2.3, 0.5), w.fire[Math.round(x) % 3], k * x, 24.4, z + 4.1); }
    // The two legs that carry the beam
    w.box(1.1, 19, 1.1, k * 8.7, 17, z - 1.2, steel, k * 0.05); w.box(0.6, 19, 0.6, k * 9.9, 17, z - 1.2, dark, k * 0.14);
  }
  for (const y of [25.4, 27.6]) w.box(23, 0.5, 1.4, 0, y, z - 0.4, steel); for (let i = -5; i <= 5; i++) w.box(0.26, 2.7, 0.5, i * 2.05, 26.5, z, dark, i % 2 ? 0.7 : -0.7); w.box(5.4, 1.5, 2.4, 0, HEAD, z, bone);
  // A door off its hinge: it hangs from one corner and is never still
  const door = w.moving(-13.2, foot + 14.6, z + 2.9); door.name = 'door'; w.box(2.7, 4.6, 0.24, -1.2, -2.3, 0, rust, 0, door); for (const q of [-0.5, -1.9]) w.box(0.14, 4.2, 0.3, q, -2.3, 0.1, edge, 0, door);
  const rope = w.moving(0, HEAD, z); for (const x of [-2.6, 2.6]) w.bar(0.13, 1, dark, x, -0.5, 0, undefined, rope, 0.13, 6);
  const disc = w.moving(0, REST, z), live = new THREE.MeshBasicMaterial({ color: 0xffc65a }); disc.name = 'magnet'; w.bar(4.9, 1.5, steel, 0, 0, 0, undefined, disc, 4.6, 36); w.bar(5.1, 0.4, edge, 0, -0.75, 0, undefined, disc, 5.1, 36); w.bar(2.2, 1.1, dark, 0, 1.2, 0, undefined, disc, 1.7, 20); for (let i = 0; i < 9; i++) { const a = ((i - 4) * PI) / 9; w.box(0.36, 1.3, 0.3, Math.sin(a) * 4.8, 0, Math.cos(a) * 4.8, dark, 0, disc); }
  for (const x of [-2.6, 2.6]) w.box(0.5, 1, 0.5, x, 1, 0, dark, 0, disc); w.glow(new THREE.PlaneGeometry(1.5, 0.3), live, 0, 1.25, 2.25, disc);
  /** The load, piece by piece: where each one sticks, and how it lies there. */
  const load = ([
    [-2.9, -2.1, 0.4, 0.22, (g) => { /* The shell of a car */ w.box(4.6, 1.1, 2, 0, 0, 0, blue, 0, g); w.box(2.5, 0.9, 1.8, -0.2, 0.9, 0, blue, 0, g); w.box(2, 0.6, 1.9, -0.2, 0.92, 0, dark, 0, g); for (const x of [-1.5, 1.5]) w.bar(0.55, 2.1, dark, x, -0.5, 0, [PI / 2, 0, 0], g, 0.55, 12); }],
    [2.6, -1.9, 0.6, -0.5, (g) => { /* A girder */ w.box(5, 0.24, 0.9, 0, 0.5, 0, rust, 0, g); w.box(5, 0.24, 0.9, 0, -0.5, 0, rust, 0, g); w.box(5, 1, 0.2, 0, 0, 0, rust, 0, g); }],
    [0.3, -2.6, 1.2, 0.1, (g) => { /* A cog */ w.bar(1.4, 0.6, edge, 0, 0, 0, [PI / 2, 0, 0], g, 1.4, 20); w.bar(0.5, 0.8, dark, 0, 0, 0, [PI / 2, 0, 0], g, 0.5, 10); for (let i = 0; i < 10; i++) { const a = (i * PI) / 5; w.box(0.5, 0.5, 0.6, Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0, edge, a, g); } }],
    [-0.9, -4.5, 0.2, -0.35, (g) => { /* A fridge, open */ w.box(1.9, 3.3, 1.6, 0, 0, 0, bone, 0, g); w.box(1.5, 2.9, 0.1, 0, 0, 0.82, dark, 0, g); w.box(0.2, 3.2, 1.6, 1.1, 0, 1, bone, 0, g); }],
    [2.9, -4.1, 0, 0.75, (g) => { /* Pipes */ for (const [x, y] of [[0, 0], [0.7, 0.2], [0.3, 0.8]]) w.bar(0.34, 4.4, green, x, 0, y, undefined, g, 0.34, 10); }],
    [-3.7, -4.2, 0.3, 1.1, (g) => { /* The door of a container */ w.box(3.6, 2.2, 0.24, 0, 0, 0, rust, 0, g); for (const y of [-0.6, 0.6]) w.box(3.4, 0.16, 0.4, 0, y, 0, edge, 0, g); }],
    [0.9, -6.6, 0.3, 0.3, (g) => { /* A wheel and what is left of its axle */ w.put(new THREE.TorusGeometry(0.95, 0.38, 8, 20), dark, 0, 0, 0, undefined, g); w.bar(0.6, 0.4, edge, 0, 0, 0, [PI / 2, 0, 0], g, 0.6, 12); w.bar(0.16, 3, edge, 0.2, -1.2, -0.2, [0, 0, 0.2], g, 0.16, 8); }],
  ] as [number, number, number, number, (g: THREE.Group) => void][]).map(([x, y, d, tilt, make], i) => { const g = w.moving(x, REST + y, z + d); g.name = 'scrap'; g.rotation.z = tilt; make(g); return { g, y, tilt, late: 0.05 + ((i * 3) % 7) * 0.055, spin: (i % 2 ? 1 : -1) * (0.5 + 0.25 * i), v: 0 }; });
  let off = -1, down = 0;
  return w.done((dt, clock) => {
    door.rotation.z = 0.16 + 0.05 * Math.sin(clock * 0.9) + 0.02 * Math.sin(clock * 2.3);
    if (off >= 0) off += dt; const fetch = off > 1.9; down = fetch ? Math.min(DEEP, down + dt * 15) : off < 0 ? Math.max(0, down - dt * Math.min(9, 1.2 + down * 2.2)) : down;
    if (fetch && down === DEEP) { off = -1; for (const p of load) { p.v = 0; p.g.visible = true; } }
    const sway = off < 0 ? 0.012 * Math.sin(clock * 0.8) : 0.05 * Math.sin(off * 9) * Math.exp(-off * 1.6); disc.position.set(sway * 9, REST - down, z); disc.rotation.z = sway; rope.scale.y = HEAD - REST + down - 1;
    live.color.setRGB(1, 0.62, 0.2).multiplyScalar(off < 0 ? 0.92 + 0.08 * Math.sin(clock * 31) * Math.sin(clock * 1.7) : 0.08);
    for (const p of load) if (off < 0) { p.g.position.y = REST - down + p.y; p.g.rotation.z = p.tilt + sway * 1.6; } else if (off > p.late && p.g.visible) { p.v += dt * 30; p.g.position.y -= p.v * dt; p.g.rotation.z += p.spin * dt; if (p.g.position.y < REST - DEEP - 6) p.g.visible = false; }
  }, (what) => { if (what === 'goal' && off < 0) off = 0; });
};

/** The last opening of a bunker, under a ceiling you could touch: three bays on a winter day, and a slab over each. One is down from the start, one more falls at each notch of the closing door, and they go up again for the second half. A goal makes those that are down jump. */
const slabs: Build = (w) => {
  const stone = 0x8d867b, dark = 0x5c5750, deep = 0x3b3a36, iron = 0x34363a, bone = 0xb4b0a0, foot = 15.4, head = 24, z = -30.6, wide = 11.4, step = 13.2, UP = 8.9, CRACK = 0.75, g = 46;
  // The mass that holds it all: a sill, a lintel as thick as a house, piers that lean in, walls that never end
  w.box(110, 6.6, 3.4, 0, foot - 3.3, z, stone); for (const y of [2, 4]) w.box(110, 0.08, 0.1, 0, foot - y, z + 1.72, dark); for (let x = -49.5; x < 50; x += 6.6) w.bar(0.13, 0.12, deep, x, foot - 1, z + 1.72, [PI / 2, 0, 0], undefined, 0.13, 8); w.box(110, 0.5, 4, 0, foot + 0.05, z + 0.1, dark); w.box(110, 10, 3.2, 0, head + 5, z + 0.9, stone); w.box(110, 0.7, 3.8, 0, head + 0.35, z + 1, dark); for (let y = 1; y < 5; y++) w.box(110, 0.07, 0.1, 0, head + y * 1.7, z + 2.52, dark);
  for (const x of [-1.5, -0.5, 0.5, 1.5]) { w.box(1.8, head - foot, 3, x * step, (foot + head) / 2, z + 0.3, stone); for (const k of [-1, 1]) w.box(0.3, head - foot, 0.5, x * step + k * 0.95, (foot + head) / 2, z + 1.4, iron); }
  for (const k of [-1, 1]) {
    w.box(34, head - foot + 1, 3, k * (1.5 * step + 17.9), (foot + head) / 2, z, stone); for (let i = 0; i < 9; i++) w.box(0.08, head - foot + 1, 0.1, k * (21.6 + i * 3.7), (foot + head) / 2, z + 1.52, dark); for (let i = 0; i < 3; i++) { const x = k * (25.4 + i * 9.6);
      // A loophole, splayed, and a lamp in its cage
      w.box(5.6, 2.4, 0.5, x, 18, z + 1.6, dark); w.box(4.6, 1.5, 0.3, x, 18, z + 1.9, deep); w.box(3.6, 0.5, 0.2, x, 18, z + 2.05, 0x0d0d0c); w.box(2.4, 1.2, 0.3, x, 21.6, z + 1.65, deep); w.glow(new THREE.PlaneGeometry(1.7, 0.62), w.fire[i % 3], x, 21.6, z + 2.02); w.box(2.1, 0.16, 0.6, x, 22.05, z + 1.9, iron); for (const q of [-0.6, 0, 0.6]) w.box(0.09, 0.8, 0.1, x + q, 21.6, z + 2.14, iron); }
  }
  // The ceiling, low, and the beams that carry the hill above it
  for (const q of [-25, -16, -7]) { w.box(110, 2.4, 2, 0, 25.6, q, q === -16 ? stone : dark); }
  // Winter behind it: a white sky, a line of black trees, and what falls in through each bay
  const day = new THREE.CanvasTexture((() => { const c = document.createElement('canvas'), p = c.getContext('2d')!, rnd = dice(17); c.width = 512; c.height = 128; const sky = p.createLinearGradient(0, 0, 0, 128); sky.addColorStop(0, '#aeb8c0'); sky.addColorStop(0.7, '#e6e9ea'); sky.addColorStop(1, '#c4c8ca'); p.fillStyle = sky; p.fillRect(0, 0, 512, 128); for (const [ink, tall, n] of [['#9aa2a6', 44, 70], ['#565c5e', 34, 54]] as const) { p.fillStyle = ink; for (let i = 0; i < n; i++) { const x = rnd() * 512, h = tall * (0.5 + 0.5 * rnd()), b = 5 + rnd() * 6; p.beginPath(); p.moveTo(x - b, 122); p.lineTo(x, 122 - h); p.lineTo(x + b, 122); p.fill(); } } p.fillStyle = '#eef0f0'; p.fillRect(0, 118, 512, 10); return c; })()); day.colorSpace = THREE.SRGBColorSpace;
  w.glow(new THREE.PlaneGeometry(step * 3, head - foot + 1), new THREE.MeshBasicMaterial({ map: day }), 0, (foot + head) / 2, z - 1.3).name = 'day';
  const ray = new THREE.PlaneGeometry(wide, 17, 1, 8); { const p = ray.attributes.position, tone = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const k = (p.getY(i) + 8.5) / 17; tone.fill(k ** 1.7, i * 3, i * 3 + 3); p.setZ(i, (1 - k) * 13); p.setY(i, (k - 1) * 11); } ray.setAttribute('color', new THREE.BufferAttribute(tone, 3)); }
  // What is left of the day under a slab that is down
  w.glow(new THREE.PlaneGeometry(step * 3 - 2, 0.34), new THREE.MeshBasicMaterial({ color: 0xe6e9ea }), 0, foot + 0.5, z - 0.62);
  const bays = [-1, 0, 1].map((k) => {
    const slab = w.moving(k * step, foot + CRACK + UP, z + 0.2); slab.name = 'slab'; const tall = head - foot; w.box(wide, tall, 1.5, 0, tall / 2, 0, stone, 0, slab); w.box(wide, 0.5, 1.7, 0, 0.45, 0, iron, 0, slab); for (const y of [2.2, 4.4, 6.6]) w.box(wide, 0.08, 0.1, 0, y, 0.78, dark, 0, slab);
    // Its number, one bar more on each, and the eyes the crane lifts it by
    for (let i = 0; i <= k + 1; i++) w.box(0.7, 3, 0.1, (i - (k + 1) / 2) * 1.5, 4.5, 0.8, bone, 0, slab); for (const x of [-4.4, 4.4]) { w.box(1.3, 1.3, 0.16, x, 1.7, 0.8, iron, 0, slab); w.put(new THREE.TorusGeometry(0.42, 0.13, 6, 12), bone, x, 1.7, 0.95, undefined, slab); }
    const light = new THREE.MeshBasicMaterial({ color: 0xdfe8ee, transparent: true, opacity: 0, vertexColors: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); w.glow(ray, light, k * step, head - 0.6, z + 1.2);
    return { slab, light, up: UP, v: 0 };
  });
  let shut = 1; bays[0].up = 0; const set = () => { for (const b of bays) { b.slab.position.y = foot + CRACK + b.up; b.light.opacity = 0.15 * (b.up / UP); } }; set();
  const hall = w.done((dt) => {
    bays.forEach((b, i) => {
      if (i >= shut) { b.v = 0; b.up = Math.min(UP, b.up + dt * 4.2); return; }
      b.v -= g * dt; b.up += b.v * dt; if (b.up <= 0) { b.up = 0; b.v = b.v < -9 ? -b.v * 0.16 : 0; }
    }); set();
  }, (what) => { if (what === 'goal') bays.forEach((b, i) => { if (i < shut && b.up === 0) b.v = 9 - i * 1.4; }); });
  hall.shut = (n) => { shut = n; }; return hall;
};

/** An armour nobody has ever worn, as tall as the hall, held on one knee by cables. A goal lights its eyes and it stands up; then it goes out, and falls back to its knee. For a man carried off the eyes turn red, and it stays down.
 *  The scoreboard hides its legs from the front: what counts is over 15 m, or wider than 8. The cables end in a plate: hooks and fingers belong to the crane of the injured (gantry.ts). */
const colossus: Build = (w) => {
  const steel = 0x565b5d, dark = 0x25292a, edge = 0x7e8485, worn = 0x6e4f22, stone = 0x5b5f5e, shade = 0x343837, rust = 0x5a4235, foot = 8.6, z = -30, smooth = THREE.MathUtils.smoothstep, mix = THREE.MathUtils.lerp;
  /** A plate cut to a shape, bevelled, as deep as `d`, centred. */
  const cut = (at: [number, number][], d: number, bevel = 0.22) => { const s = new THREE.Shape(at.map(([x, y]) => new THREE.Vector2(x, y))); return new THREE.ExtrudeGeometry(s, { depth: d - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 1 }).translate(0, 0, bevel - d / 2); };
  const both = (half: [number, number][]): [number, number][] => [...half, ...half.map(([x, y]): [number, number] => [-x, y]).reverse()];
  // The stage it stands on, and what a goal sets off there
  const show = studio(w, cut);
  // The hall behind: ribs of concrete, pipes under the roof
  for (const k of [-1, 1]) {
    for (const x of [25.6, 38.6]) { w.box(2.2, 24, 2.2, k * x, 18, FAR + 1.2, stone); w.box(3, 1.2, 3, k * x, foot + 0.6, FAR + 1.6, shade); w.put(cut([[0, 0], [5.2, 6.4], [3.4, 6.4], [0, 2.4]], 1.6), stone, k * (x - (k > 0 ? 4.6 : -4.6)) - k * 0.1, 21.6, FAR + 1.6, [0, k > 0 ? 0 : PI, 0]); }
    for (const [y, r, p] of [[24.6, 0.55, rust], [23.2, 0.32, dark], [26.2, 0.4, shade]] as const) w.bar(r, 40, p, k * 37, y, z + 0.8, [0, 0, PI / 2], undefined, r, 12);
    for (const x of [20, 24, 32, 40]) w.bar(0.72, 0.5, dark, k * x, 24.6, z + 0.8, [0, 0, PI / 2], undefined, 0.72, 12);
    for (const [x, i] of [[32, 1]] as const) { w.box(5.4, 0.4, 0.6, k * x, 21.6, z + 1.2, dark); w.glow(new THREE.PlaneGeometry(4.8, 0.22), w.fire[i], k * x, 21.6, z + 1.55); }
    for (const q of [-25, -14, -4]) { w.box(48, 1.1, 1, k * 33, 28, q, shade); w.box(48, 0.3, 1.5, k * 33, 27.3, q, dark); }
    // Others like it, the size of three men, still on their racks and never finished
    for (const [x, whole] of [[21.8, true], [35.8, false]] as const) {
      const y = foot + 1; for (const e of [-1, 1]) w.box(0.4, 10.6, 0.4, k * x + e * 3.2, y + 4.4, z + 0.6, dark); for (const h of [0.2, 9.6]) w.box(6.8, 0.4, 0.6, k * x, y + h, z + 0.6, dark);
      w.put(cut(both([[1.1, 0], [2, 2.6], [1.5, 3.4]]), 1.5), steel, k * x, y + 4, z + 1); w.box(1.7, 1.3, 1.1, k * x, y + 3.2, z + 1, dark); for (const e of [-1, 1]) { w.box(0.9, 3, 1, k * x + e * 0.75, y + 1.2, z + 1, dark); if (whole || e === k) w.put(cut(both([[0.75, 0], [0.95, 0.9], [0.6, 1.5]]), 1.7), worn, k * x + e * 2.25, y + 6.2, z + 1, [0, 0, e * -0.2]); }
      if (whole) { w.box(1.15, 1.3, 1.2, k * x, y + 8.3, z + 1, steel); w.box(0.3, 0.3, 1.3, k * x, y + 9, z + 1, worn); w.box(0.9, 0.2, 0.1, k * x, y + 8.35, z + 1.65, dark); } else w.bar(0.3, 1, dark, k * x, y + 7.8, z + 1, undefined, undefined, 0.3, 8);
    }
  }
  // Its body, piece by piece. Each limb hangs from its joint and points down.
  const eyes = new THREE.MeshBasicMaterial(), hips = w.moving(0, 0, z), chest = new THREE.Group(), head = new THREE.Group(); hips.name = 'colossus'; head.name = 'head'; hips.add(chest); chest.add(head);
  w.put(cut(both([[1.5, -1.6], [2.9, 0.2], [2.6, 1.2]]), 3), dark, 0, 0, 0, undefined, hips); w.box(1.8, 2.2, 0.5, 0, -0.5, 1.7, steel, 0, hips);
  for (let i = 0; i < 3; i++) w.box(4.3 + i * 0.5, 0.75, 2.8, 0, 1.4 + i * 0.85, 0, i % 2 ? steel : dark, 0, chest);
  w.put(cut(both([[2.5, 0], [4.7, 2.1], [4.9, 3.6], [2.6, 4.5]]), 3.9, 0.4), steel, 0, 3.5, 0, undefined, chest);
  for (const k of [-1, 1]) { w.put(cut([[0.35, 0.5], [2.5, 0.9], [3.9, 2.3], [3.9, 3.2], [0.35, 3.4]].map(([a, b]): [number, number] => [k * a, b]), 0.6, 0.14), edge, 0, 3.6, 2.05, undefined, chest); w.bar(0.2, 0.3, dark, k * 3.3, 6.2, 2.4, [PI / 2, 0, 0], chest, 0.2, 8); w.bar(1.1, 3.2, dark, k * 2.2, 5.6, -2.1, undefined, chest, 1.1, 14); w.bar(0.5, 0.3, dark, k * 5.2, 6.4, 0, [0, 0, PI / 2], chest, 0.5, 12); }
  w.box(0.42, 2.6, 0.3, 0, 5.6, 2.2, dark, 0, chest); const heart = w.glow(new THREE.PlaneGeometry(0.2, 2.2), eyes, 0, 5.6, 2.37, chest); heart.name = 'heart';
  w.bar(1, 1.4, dark, 0, 8.2, 0, undefined, chest, 0.9, 14); head.position.set(0, 8.7, 0.1);
  w.put(cut(both([[1.05, 0], [1.6, 0.9], [1.65, 2.3], [0.95, 3.2]]), 3, 0.3), steel, 0, 0, 0, undefined, head); w.box(0.75, 0.4, 2.9, 0, 3.2, 0, worn, 0, head); w.box(0.75, 1.1, 0.3, 0, 2.7, 1.5, worn, 0, head);
  w.box(2.9, 0.8, 0.3, 0, 1.75, 1.42, dark, 0, head); w.put(cut(both([[0.5, -0.1], [0.95, 0.4], [0.95, 1.2]]), 0.7, 0.12), edge, 0, 0, 1.55, undefined, head); for (const x of [-0.45, 0, 0.45]) w.box(0.14, 0.7, 0.2, x, 0.6, 1.9, dark, 0, head);
  for (const k of [-1, 1]) { const e = w.glow(new THREE.PlaneGeometry(1.02, 0.34), eyes, k * 0.72, 1.76, 1.6, head); e.rotation.z = k * 0.16; w.bar(0.62, 0.5, dark, k * 1.75, 1.5, 0, [0, 0, PI / 2], head, 0.62, 14); }
  /** Two bones of a limb, their lengths, and which way the joint between them goes. */
  const limb = (a: number, b: number, dress: (upper: THREE.Group, lower: THREE.Group) => void) => { const u = w.moving(0, 0, 0), l = w.moving(0, 0, 0); dress(u, l);
    return (x: number, y: number, q: number, tx: number, ty: number, tq: number, out: number) => { const dx = tx - x, dy = ty - y, d = Math.min(Math.hypot(dx, dy), a + b - 0.01), way = Math.atan2(dx, -dy), bend = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d)))), t = way + out * bend, jx = x + Math.sin(t) * a, jy = y - Math.cos(t) * a; u.position.set(x, y, q); u.rotation.z = t; l.position.set(jx, jy, tq); l.rotation.z = Math.atan2(tx - jx, jy - ty); }; };
  const sides = [-1, 1].map((k) => ({ k,
    leg: limb(5.2, 5.4, (u, l) => { w.bar(1.2, 5, dark, 0, -2.5, 0, undefined, u, 1.5, 14); w.put(cut(both([[1.2, -4.6], [1.75, -1], [1.4, 0]]), 1.6), steel, 0, 0, 1, undefined, u); w.bar(1.25, 2.7, edge, 0, 0, 0.1, [PI / 2, 0, 0], l, 1.25, 16); w.put(cut(both([[1.1, -5], [1.6, -2], [1.2, -0.9]]), 2.6), steel, 0, 0, 0, undefined, l); w.box(0.5, 3.2, 0.3, 0, -2.9, 1.4, worn, 0, l); }),
    arm: limb(4.5, 4.6, (u, l) => { w.bar(0.85, 4.4, dark, 0, -2.2, 0, undefined, u, 1, 14); w.put(cut(both([[1.55, -2.4], [2.15, -0.6], [1.9, 1.3], [0.9, 1.9]]), 4, 0.35), worn, 0, 0, 0, undefined, u); w.box(4.1, 0.4, 4.2, 0, -2.3, 0, dark, 0, u); w.bar(0.95, 2.2, edge, 0, 0, 0, [PI / 2, 0, 0], l, 0.95, 14); w.put(cut(both([[1.05, -3.6], [1.4, -1.6], [1, -0.4]]), 2.4), steel, 0, 0, 0, undefined, l); w.box(2.2, 1.6, 2.3, 0, -4.5, 0.1, dark, 0, l); w.box(2.3, 0.5, 0.4, 0, -4.4, 1.3, edge, 0, l); }) }));
  for (const k of [-1, 1]) w.box(6, 1.3, 4.6, k * 11.2, foot + 0.3, z + 1.2, dark);
  // Cables: from the roof to a plate on its back and on each shoulder. Drawn one metre long, then stretched.
  const ropes = ([[-12, 31, -5.6, 7.6], [-6.6, 31.4, -3.4, 7.9], [6.6, 31.4, 3.4, 7.9], [12, 31, 5.6, 7.6]] as const).map(([x, y, tx, ty]) => { const g = w.moving(x, y, z - 1); w.bar(0.11, 1, dark, 0, -0.5, 0, undefined, g, 0.11, 6); w.box(0.9, 0.5, 0.9, tx, ty, -0.7, edge, 0, chest); return { g, x, y, tx, ty }; });
  let goal = 0, red = 0, up = 0, speed = 0, jolt = 0;
  const pose = (clock: number) => {
    const s = smooth(up, 0, 1), breath = 0.05 * Math.sin(clock * 0.8) * (1 - s), lean = mix(0.3, -0.05, s) + 0.01 * Math.sin(clock * 0.8), shake = jolt * Math.sin(clock * 46) * 0.12, y = mix(9.7, 16.6, s) + breath + shake;
    hips.position.set(mix(1.7, 0, s), y, z); chest.rotation.x = lean; head.rotation.x = mix(0.42, -0.06, smooth(up, 0.25, 0.95)); head.rotation.z = mix(0.1, 0, s);
    const x = hips.position.x, sy = y + 6.4 * Math.cos(lean), sz = Math.min(z + 6.4 * Math.sin(lean), z + 1.2);
    for (const { k, leg, arm } of sides) {
      // One knee up, the other on the ground; both fists on what it kneels on
      const near = k > 0; leg(x + k * 2, y - 0.6, z + 0.2, k * mix(near ? 11.4 : 6, near ? 7 : 5.6, s), foot + (near ? 0.9 : mix(-1, 0.9, s)), z + 0.6, k);
      arm(x + k * 6.3, sy, sz, mix(near ? 13 : -10.6, k * 9.1, s), mix(9.8, sy - 8, s), z + 1.5, k);
    }
    for (const r of ropes) { const c = Math.cos(lean), n = Math.sin(lean), tx = x + r.tx, ty = y + r.ty * c + 0.7 * n, tz = z + r.ty * n - 0.7 * c; const dx = tx - r.x, dy = ty - r.y, dz = tz - (z - 1), l = Math.hypot(dx, dy, dz); r.g.scale.y = l; r.g.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(dx / l, dy / l, dz / l)); }
    // Asleep: nearly out. Awake: it catches, as an old tube does, then holds.
    if (red > 0) eyes.color.setRGB(1, 0.05, 0.03).multiplyScalar(0.12 + 1.1 * (0.5 - 0.5 * Math.cos(red * PI * 2))); else { const on = goal > 0 ? (goal > WAKE - 0.45 ? (Math.sin(goal * 60) > 0 ? 1 : 0.1) : 1) : Math.max(0, up - 0.3) * 0.6; eyes.color.setRGB(1, 0.62, 0.2).multiplyScalar(0.06 + 1.5 * on); }
  };
  pose(0);
  return w.done((dt, clock) => {
    goal = Math.max(0, goal - dt); red = Math.max(0, red - dt); jolt = Math.max(0, jolt - dt * 2.4);
    // It takes its time to stand, and none to fall.
    if (goal > 0) { speed = 0; if (goal < WAKE - RISES) up = Math.min(1, up + dt / 1.15); } else if (up > 0) { speed += dt * 2.6; up -= speed * dt; if (up <= 0) { up = speed = 0; jolt = 1; } }
    pose(clock); show.move(dt, clock);
  }, (what) => { show.on(what); if (what === 'goal') { goal = WAKE; red = 0; } else if (what === 'injury') red = 3; });
};
/** The weight that gives Rheinwerk its time: it never stops, there and back in four seconds. A goal throws it to the end of its dial, over and over while the camera looks, then it calms down. For a man carried off it goes on: this team never gets angry. It strikes nothing, and that is what tells it from the hammer of Anvil. */
const pendulum: Build = (w) => {
  const steel = 0x5a5f66, dark = 0x26292d, edge = 0x8b9097, brass = 0xa9833a, z = -30.4, HUNG = 31.5, LONG = 11.6, W = (2 * PI) / 4, REST = 0.36, FULL = 0.98;
  // The hall: posts and beams, thin, all at one distance
  for (let x = -48; x <= 48; x += 6) w.box(0.5, 30, 0.9, x, 15, FAR + 0.4, Math.abs(x) < 18 ? dark : steel);
  for (let q = -31; q <= -4; q += 4.5) { w.box(110, 0.9, 0.34, 0, 27.4, q, steel); w.box(110, 0.16, 0.8, 0, 26.9, q, dark); w.box(110, 0.16, 0.8, 0, 27.9, q, dark); }
  for (const k of [-1, 1]) for (const [y, i] of [[24.2, 0], [17.4, 1]] as const) { w.box(28, 0.5, 0.5, k * 34, y, FAR + 1, dark); w.glow(new THREE.PlaneGeometry(27.6, 0.16), w.fire[i], k * 34, y, FAR + 1.28); }
  // The dial: a plate cut in an arc round the pivot, a tooth every five degrees
  const ring = (r: number, R: number, half: number, deep: number) => { const s = new THREE.Shape(); s.absarc(0, 0, R, -PI / 2 - half, -PI / 2 + half, false); s.absarc(0, 0, r, -PI / 2 + half, -PI / 2 - half, true); return new THREE.ExtrudeGeometry(s, { depth: deep, bevelEnabled: false, curveSegments: 40 }); };
  w.put(ring(8.4, LONG + 4.4, 1.2, 0.5), dark, 0, HUNG, z - 1.9); w.put(ring(LONG + 3.7, LONG + 4.5, 1.22, 0.8), brass, 0, HUNG, z - 1.9); w.put(ring(8.2, 8.6, 1.22, 0.8), steel, 0, HUNG, z - 1.9);
  for (let i = -13; i <= 13; i++) { const a = (i * PI) / 36, long = i % 3 ? 0.9 : 2, r = LONG + 3.6 - long / 2; w.put(new THREE.BoxGeometry(i % 3 ? 0.16 : 0.36, long, 0.3), i % 3 ? edge : brass, Math.sin(a) * r, HUNG - Math.cos(a) * r, z - 1.3, [0, 0, a]); }
  for (const k of [-1, 1]) { const a = k * 1.16; w.glow(new THREE.CircleGeometry(0.6, 20), w.fire[2], Math.sin(a) * (LONG + 1.8), HUNG - Math.cos(a) * (LONG + 1.8), z - 1.2); w.box(1, 13, 1.6, k * 15.6, 26, z - 1.4, steel); }
  // The rod and its mass, a lens of steel as wide as a car is long, banded with brass
  const arm = w.moving(0, HUNG, z); arm.name = 'pendulum'; for (const k of [-1, 1]) w.box(0.3, LONG, 0.3, k * 0.42, -LONG / 2, 0, edge, 0, arm); for (let i = 1; i < 6; i++) w.box(1.1, 0.24, 0.44, 0, -i * 1.7, 0, dark, 0, arm);
  w.put(new THREE.LatheGeometry([[0, -1.25], [1.2, -1.15], [2.3, -0.7], [2.75, -0.2], [2.75, 0.2], [2.3, 0.7], [1.2, 1.15], [0, 1.25]].map(([x, y]) => new THREE.Vector2(x, y)), 36), steel, 0, -LONG, 0, [PI / 2, 0, 0], arm); w.put(new THREE.TorusGeometry(2.78, 0.26, 8, 44), brass, 0, -LONG, 0, undefined, arm); w.bar(0.95, 0.5, brass, 0, -LONG, 1.15, [PI / 2, 0, 0], arm, 0.95, 24); w.bar(0.4, 0.7, dark, 0, -LONG, 1.2, [PI / 2, 0, 0], arm, 0.4, 12); w.put(new THREE.ConeGeometry(0.42, 1.1, 4), brass, 0, -LONG - 3.4, 0, [PI, 0, 0], arm);
  let at = REST, speed = 0, high = 0; arm.rotation.z = at;
  return w.done((dt) => {
    // The exact swing of a pendulum, one step at a time; how wide it goes comes back slowly to its rest
    const c = Math.cos(W * dt), s = Math.sin(W * dt), a = at * c + (speed / W) * s; speed = speed * c - at * W * s; at = a; high = Math.max(0, high - dt);
    const wide = Math.hypot(at, speed / W), want = high > 0 ? wide : wide + (REST - wide) * (1 - Math.exp(-dt * 0.7)); at *= want / wide; speed *= want / wide; arm.rotation.z = at;
  }, (what) => { if (what !== 'goal') return; at = Math.max(-FULL, Math.min(FULL, at)); speed = (speed < 0 ? -1 : 1) * W * Math.sqrt(FULL * FULL - at * at); high = WAKE; });
};

/** How long a goal keeps the colossus awake, in seconds. Its eyes catch at once; it stands when the camera turns to it. */
const WAKE = RISES + 2.8;

const RAISED: Record<Club, Build> = { BOILERMEN: boiler, ANVIL: hammer, IRONPORT: ship, VESPERA: vault, VALKYRION: frost, TARRAGONA: foundry, SHINKURO: bearing, AETHERIS: spire, CINDERFALL: furnace, DUSTHAVEN: magnet, OAKHAVEN: slabs, MANIACS: colossus, RHEINWERK: pendulum };
export const raise = (club: Club, fire: THREE.MeshBasicMaterial[]): Hall => RAISED[club](new Works(fire));
