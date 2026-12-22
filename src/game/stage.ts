import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { Crowd, type Seat } from './crowd';
import { ARENA, BREAKERS, BREAKER_HALF, SHUTTER, SHUTTERS, GOAL, PYLON_BROKEN_R, PYLON_R, type Pylon } from '../core/match';

export const COLORS = { amber: 0xffae00, cyan: 0x00e5ff, red: 0xff2a2a };
/** What each club wears: paint, shadow, lettering and the neon that cuts its outline. */
export const KITS = {
  boilermen: { main: 0x125872, dark: 0x14181d, trim: 0xa69c86, rim: 0x2fe6ff, steel: 0x4c4e51 }, boilermenKeeper: { main: 0x125872, dark: 0x14181d, trim: 0xa69c86, rim: 0x2fe6ff, steel: 0x4c4e51 },
  anvil: { main: 0x7c1716, dark: 0x160f10, trim: 0x9d8b72, rim: 0xff5a32, steel: 0x2f3035 }, anvilKeeper: { main: 0x7c1716, dark: 0x160f10, trim: 0x9d8b72, rim: 0xff5a32, steel: 0x2f3035 },
};
export type Quality = 'high' | 'low';

export function concrete(seed: number, seams: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d')!; let r = seed;
  const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
  g.fillStyle = '#6a6f76'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5200; i++) {
    const v = 70 + rnd() * 70; g.fillStyle = `rgba(${v},${v + 3},${v + 8},${rnd() * 0.32})`;
    const s = 1 + rnd() * 3; g.fillRect(rnd() * 512, rnd() * 512, s, s);
  }
  for (let i = 0; i < 26; i++) {
    const x = rnd() * 512, y = rnd() * 512, rad = 30 + rnd() * 90, grd = g.createRadialGradient(x, y, 0, x, y, rad);
    grd.addColorStop(0, `rgba(25,28,34,${0.08 + rnd() * 0.16})`); grd.addColorStop(1, 'rgba(25,28,34,0)');
    g.fillStyle = grd; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  if (seams) {
    g.strokeStyle = 'rgba(18,20,24,.85)'; g.lineWidth = 3; g.strokeRect(0, 0, 512, 512);
    g.fillStyle = 'rgba(18,20,24,.8)';
    for (const x of [60, 452]) for (const y of [60, 452]) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

/** Repeatable noise, so that the arena is the same at every load. */
function dice(seed: number): () => number { let r = seed; return () => ((r = (r * 16807) % 2147483647) / 2147483647); }
function canvas(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, repeat?: [number, number]): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
const HEAVY = 'Impact, Haettenschweiler, "Arial Black", sans-serif';
function gear(g: CanvasRenderingContext2D, x: number, y: number, r: number, teeth: number): void {
  g.beginPath();
  for (let i = 0; i < teeth * 4; i++) { const a = ((i - 0.5) / (teeth * 4)) * Math.PI * 2, q = i % 4 < 2 ? r : r * 0.86; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  g.closePath(); g.fill();
}

/** Worn concrete, freight paint, and pools of light already baked under the lamps. */
/** `standing`: painted to be read with a goal at the top of the picture, for the Classic View. */
function floorArt(standing: boolean): THREE.CanvasTexture {
  const S = 34, W = ARENA.halfX * 2 * S, H = ARENA.halfY * 2 * S, rnd = dice(77);
  return canvas(W, H, (g) => {
    g.fillStyle = '#4b4e52'; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 5 * S) for (let y = 0; y < H; y += (H / 7)) { const v = 66 + rnd() * 22; g.fillStyle = `rgb(${v},${v + 2},${v + 5})`; g.fillRect(x, y, 5 * S, H / 7); }
    // Club emblem and halves
    g.save(); g.translate(W / 2, H / 2); if (standing) g.rotate(Math.PI / 2); g.fillStyle = standing ? '#10788f' : '#0c5f76'; gear(g, 0, 0, 7.6 * S, 18); g.fillStyle = '#3a3e43'; g.beginPath(); g.arc(0, 0, 5.7 * S, 0, 7); g.fill();
    g.fillStyle = standing ? '#f0a030' : '#d8902a'; g.beginPath(); g.moveTo(-1.9 * S, 2.9 * S); g.bezierCurveTo(-4.2 * S, -0.4 * S, -0.9 * S, -1 * S, -0.6 * S, -4.4 * S); g.bezierCurveTo(1.6 * S, -2.6 * S, 1.2 * S, -1.1 * S, 1.7 * S, -0.7 * S); g.bezierCurveTo(2 * S, -1.2 * S, 2 * S, -1.6 * S, 2 * S, -2 * S); g.bezierCurveTo(4 * S, 0.4 * S, 3 * S, 2.4 * S, 1.8 * S, 2.9 * S); g.closePath(); g.fill();
    g.fillStyle = '#e8e0d0'; g.font = `${1.5 * S}px ${HEAVY}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('2075', 0, 4.1 * S); g.restore();
    for (const k of [-1, 1]) {
      g.save(); g.translate(W / 2 + k * 18.2 * S, H / 2); g.rotate(((standing ? -1 : k) * -Math.PI) / 2); g.fillStyle = 'rgba(226,218,202,.17)'; g.font = `${5.6 * S}px ${HEAVY}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(k < 0 ? 'NEW SHEFFIELD' : 'IRON BOILER', 0, 0, H * 0.94); g.restore();
      const gx = k < 0 ? 0 : W; g.fillStyle = 'rgba(216,144,42,.24)'; g.beginPath(); g.arc(gx, H / 2, 7 * S, 0, 7); g.fill();
      g.save(); g.beginPath(); g.rect(k < 0 ? 0 : W - 1.1 * S, 0, 1.1 * S, H); g.clip(); for (let y = -4 * S; y < H + 4 * S; y += 1.5 * S) { g.fillStyle = '#c98a1e'; g.beginPath(); g.moveTo(gx - 2 * S, y + 1.4 * S); g.lineTo(gx + 2 * S, y - 1.4 * S); g.lineTo(gx + 2 * S, y - 0.6 * S); g.lineTo(gx - 2 * S, y + 2.2 * S); g.fill(); } g.restore();
      g.strokeStyle = '#ded6c6'; g.lineWidth = 0.2 * S; g.beginPath(); g.arc(gx, H / 2, 7 * S, 0, 7); g.stroke();
    }
    g.strokeStyle = '#ded6c6'; g.lineWidth = 0.2 * S; g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, H / 2 - 7.8 * S); g.moveTo(W / 2, H / 2 + 7.8 * S); g.lineTo(W / 2, H); g.stroke();
    // Seams, bolts, wear
    g.strokeStyle = 'rgba(10,12,15,.6)'; g.lineWidth = 3;
    for (let x = 0; x <= W; x += 5 * S) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y <= H + 1; y += H / 7) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    for (let i = 0; i < 15000; i++) { const d = rnd() > 0.45; g.fillStyle = d ? `rgba(14,16,20,${rnd() * 0.3})` : `rgba(190,190,185,${rnd() * 0.12})`; const q = 1 + rnd() * 5; g.fillRect(rnd() * W, rnd() * H, q, q * (0.4 + rnd())); }
    for (let i = 0; i < 150; i++) { g.strokeStyle = `rgba(12,13,16,${0.12 + rnd() * 0.3})`; g.lineWidth = 1 + rnd() * 5; const x = rnd() * W, y = rnd() * H, a = rnd() * 7, l = 30 + rnd() * 190; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 20, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    // Light pools
    g.globalCompositeOperation = 'multiply'; g.fillStyle = standing ? '#a9b0c2' : '#8b90a0'; g.fillRect(0, 0, W, H);
    if (standing) {
      // Nothing but floor on this screen: the light has to give it depth. Dark along the walls, a lit lane down the middle.
      for (const [y0, y1] of [[0, 0.2], [1, 0.8]]) { const d = g.createLinearGradient(0, H * y0, 0, H * y1); d.addColorStop(0, '#5c6272'); d.addColorStop(1, '#ffffff'); g.fillStyle = d; g.fillRect(0, 0, W, H); }
    }
    g.globalCompositeOperation = 'color-dodge';
    for (const x of [0.1, 0.37, 0.63, 0.9]) for (const y of [0.24, 0.76]) { const r = g.createRadialGradient(W * x, H * y, 0, W * x, H * y, 11 * S); r.addColorStop(0, standing ? 'rgba(168,140,98,.74)' : 'rgba(150,132,104,.62)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H); }
  });
}
const brick = () => canvas(512, 512, (g) => {
  const rnd = dice(5); g.fillStyle = '#0c0c0e'; g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 16; r++) for (let c = -1; c < 8; c++) { const v = 22 + rnd() * 22; g.fillStyle = `rgb(${v + 9 * rnd()},${v},${v})`; g.fillRect(c * 64 + (r % 2) * 32 + 2, r * 32 + 2, 60, 28); }
}, [13, 3]);
const board = (text: string, ink: string, paper: string, w = 1024, size = 100) => canvas(w, 128, (g) => {
  g.fillStyle = paper; g.fillRect(0, 0, w, 128); g.fillStyle = ink; g.font = `${size}px ${HEAVY}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, 68, w * 0.94);
  const rnd = dice(text.length * 91 + 7); g.fillStyle = paper; for (let i = 0; i < 90; i++) g.fillRect(rnd() * w, rnd() * 128, rnd() * 16, 1 + rnd() * 3);
});

const AMBER = new THREE.Color(COLORS.amber);

/** Arena, lights and renderer, shared by the game and the bench. */
export class Stage {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(34, 1, 0.5, 200);
  readonly pylons: { group: THREE.Group; ring: THREE.MeshStandardMaterial; whole: THREE.Mesh; core: THREE.Mesh; glow: number }[] = [];
  readonly crowd: Crowd;
  /** The terrace on the camera's side: it only exists for a camera that hangs over the pitch. */
  private readonly near = new THREE.Group(); private gallery!: Crowd;
  /** Wall breakers: a lever, a lamp panel and a strip of light on the floor, all in the colour of the holder. */
  readonly breakers: { lever: THREE.Group; glow: THREE.MeshStandardMaterial; flash: number; side: number; path: THREE.MeshBasicMaterial; aim: number }[] = [];
  readonly shutters: { slab: THREE.Mesh; lamps: THREE.MeshStandardMaterial; shake: number }[] = [];
  private paint: THREE.Texture[] = []; private ground!: THREE.MeshStandardMaterial;
  /** Trusses, lamps and pipes: between the pitch and a camera that hangs over it. */
  private roof: THREE.Object3D[] = [];
  private readonly sun: THREE.DirectionalLight;
  private readonly composer: EffectComposer; private readonly bloom: UnrealBloomPass;
  private readonly steam: { s: THREE.Sprite; x: number; y: number; t: number; v: number }[] = [];
  private readonly fires: THREE.MeshBasicMaterial[] = []; private clock = 0;
  private readonly marks: THREE.Mesh[] = []; private nextMark = 0; private readonly puffs: { m: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>; t: number; r: number }[] = []; private nextPuff = 0;
  quality: Quality = 'high'; lost = false;
  /** Goal frames, left then right: they take the colour of the team that attacks them. */
  readonly goals: THREE.MeshStandardMaterial[] = [];

  constructor(canvas: HTMLCanvasElement, pylons: Pylon[]) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; });
    canvas.addEventListener('webglcontextrestored', () => { this.lost = false; });
    const s = this.scene;
    s.background = new THREE.Color(0x07080b); s.fog = new THREE.Fog(0x0d0b0c, 45, 120);
    s.add(new THREE.HemisphereLight(0x8fa6c4, 0x35261c, 1.15));
    const sun = (this.sun = new THREE.DirectionalLight(0xffe6c2, 3.1));
    sun.position.set(-15, 34, 17); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 26, bottom: -26, near: 5, far: 80 });
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
    const back = new THREE.DirectionalLight(0x4fc4e6, 1.1); back.position.set(14, 12, -30);
    s.add(sun, back);
    this.buildArena(); this.crowd = new Crowd(s, this.buildStands()); const built = new Set(s.children); this.buildHall(); this.roof = s.children.filter((o) => !built.has(o) && o !== this.sign && !(o instanceof THREE.Sprite) && o.position.y > 9); this.buildGallery(); pylons.forEach((p) => this.buildPylon(p)); this.buildMarks(); this.buildMachines();
    const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(this.renderer, target);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.34, 0.5, 0.95);
    this.composer.addPass(new RenderPass(s, this.camera)); this.composer.addPass(this.bloom); this.composer.addPass(new OutputPass());
    this.resize(); addEventListener('resize', () => this.resize());
  }

  private box(w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material): THREE.Mesh {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); mesh.position.set(x, y, z); mesh.receiveShadow = true; this.scene.add(mesh); return mesh;
  }

  private buildArena(): void {
    const { halfX: hx, halfY: hy } = ARENA, s = this.scene;
    this.paint = [floorArt(false), floorArt(true)]; this.ground = new THREE.MeshStandardMaterial({ map: this.paint[0], roughness: 0.62, metalness: 0.12 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(hx * 2, hy * 2), this.ground);
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; s.add(floor);
    const wallTex = concrete(31, true); wallTex.repeat.set(12, 1);
    const wall = new THREE.MeshStandardMaterial({ map: wallTex, color: 0x9a9ca0, roughness: 0.95 });
    const strip = new THREE.MeshStandardMaterial({ color: 0x100a00, emissive: COLORS.amber, emissiveIntensity: 1.7 });
    const add = this.box.bind(this);
    for (const k of [-1, 1]) {
      add(hx * 2 + 8, 2.4, 3, 0, 1.2, k * (hy + 1.5), wall);
      const side = hy - GOAL.half, mid = GOAL.half + side / 2;
      for (const q of [-1, 1]) { add(4, 2.4, side, k * (hx + 2), 1.2, q * mid, wall); add(0.1, 0.1, side, k * (hx - 0.02), 2.2, q * mid, strip); }
      this.buildGoal(k, add);
      add(hx * 2, 0.1, 0.1, 0, 2.2, k * (hy - 0.02), strip);
    }
    // House boards along the far wall and behind the goals
    const words: [string, string, string][] = [['MIND THE STEAM', '#e9e2d2', '#11333d'], ['NEW SHEFFIELD BOILERMEN', '#ffae00', '#15171a'], ['BUILT HERE. BROKEN HERE.', '#15171a', '#c98a1e'], ['FORGED ON SHIFT', '#e9e2d2', '#5a1a1a'], ['THE IRON BOILER', '#ffae00', '#15171a']];
    words.forEach(([t, ink, paper], i) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 1.42), new THREE.MeshStandardMaterial({ map: board(t, ink, paper), roughness: 0.8 })); m.position.set(-24 + i * 12, 1.15, -hy + 0.03); m.receiveShadow = true; s.add(m);
    });
    for (const k of [-1, 1]) for (const q of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(11, 1.42), new THREE.MeshStandardMaterial({ map: board(q < 0 ? 'NO WAY THROUGH' : 'PUSH HARDER', '#15171a', '#8d8a82'), roughness: 0.8 })); m.position.set(k * (hx - 0.03), 1.15, q * 10.6); m.rotation.y = (-k * Math.PI) / 2; s.add(m); }
  }

  /** Raked terraces on three sides. The camera side stays open. */
  private buildStands(): Seat[] {
    const { halfX: hx, halfY: hy } = ARENA, seats: Seat[] = [], step = new THREE.MeshStandardMaterial({ color: 0x25272c, roughness: 0.95 }), rust = new THREE.MeshStandardMaterial({ color: 0x6b3a22, roughness: 0.8, metalness: 0.3 });
    for (let r = 0; r < 8; r++) {
      const y = 1.5 + r * 1.15, z = -(hy + 3.7 + r * 1.55); this.box(hx * 2 + 34, 1.2, 1.55, 0, y - 0.6, z, step);
      for (let x = -hx - 14; x <= hx + 14; x += 1.24) if (Math.abs(((x + 60) % 20) - 10) > 0.9) seats.push({ x: x + (r % 2) * 0.5, y, z, face: 0 });
    }
    for (const k of [-1, 1]) for (let r = 0; r < 7; r++) {
      const y = 1.5 + r * 1.15, x = k * (hx + 4.8 + r * 1.55); this.box(1.55, 1.2, hy * 2 + 8, x, y - 0.6, 2, step);
      for (let z = -hy - 1; z <= hy + 5; z += 1.24) seats.push({ x, y, z: z + (r % 2) * 0.5, face: (-k * Math.PI) / 2 });
    }
    // Rusted rail in front of the first row
    this.box(hx * 2 + 8, 0.12, 0.12, 0, 3.15, -(hy + 2.7), rust); for (let x = -32; x <= 32; x += 4) this.box(0.12, 0.8, 0.12, x, 2.75, -(hy + 2.7), rust);
    for (const k of [-1, 1]) this.box(0.12, 0.12, hy * 2 + 4, k * (hx + 3.8), 3.15, 1, rust);
    return seats;
  }

  private buildGallery(): void {
    const { halfX: hx, halfY: hy } = ARENA, seats: Seat[] = [], step = new THREE.MeshStandardMaterial({ color: 0x25272c, roughness: 0.95 }), rust = new THREE.MeshStandardMaterial({ color: 0x6b3a22, roughness: 0.8, metalness: 0.3 });
    const put = (w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.receiveShadow = true; this.near.add(o); };
    for (let r = 0; r < 6; r++) {
      const y = 1.5 + r * 1.15, z = hy + 3.7 + r * 1.55; put(hx * 2 + 34, 1.2, 1.55, 0, y - 0.6, z, step);
      for (let x = -hx - 14; x <= hx + 14; x += 1.24) if (Math.abs(((x + 60) % 20) - 10) > 0.9) seats.push({ x: x + (r % 2) * 0.5, y, z, face: Math.PI });
    }
    put(hx * 2 + 8, 0.12, 0.12, 0, 3.15, hy + 2.7, rust); this.gallery = new Crowd(this.near, seats); this.near.visible = false; this.scene.add(this.near);
    // The top of the walls, which the overhead view shows all the time: riveted plate, freight stencils, and the fire under the grating.
    const cap = (w: number, text: string, ends: boolean, flip: boolean) => canvas(w * 24, 72, (g) => {
      const W = w * 24, rnd = dice(w * 13 + text.length); g.fillStyle = '#34383e'; g.fillRect(0, 0, W, 72);
      for (let x = 0; x < W; x += 96) { const v = 46 + rnd() * 16; g.fillStyle = `rgb(${v},${v + 3},${v + 7})`; g.fillRect(x + 1, 0, 94, 72); g.fillStyle = 'rgba(8,9,11,.75)'; for (const q of [8, 88]) for (const y of [20, 64]) { g.beginPath(); g.arc(x + q, y, 2.6, 0, 7); g.fill(); } }
      for (let i = 0; i < W / 3; i++) { g.fillStyle = rnd() > 0.5 ? `rgba(122,66,36,${rnd() * 0.3})` : `rgba(10,11,14,${rnd() * 0.35})`; g.fillRect(rnd() * W, rnd() * 72, 2 + rnd() * 26, 1 + rnd() * 3); }
      g.save(); g.beginPath(); g.rect(0, 0, W, 12); g.clip(); g.fillStyle = '#15171a'; g.fillRect(0, 0, W, 12); g.fillStyle = '#c98a1e'; for (let x = -24; x < W + 24; x += 32) { g.beginPath(); g.moveTo(x, 12); g.lineTo(x + 16, 12); g.lineTo(x + 28, 0); g.lineTo(x + 12, 0); g.fill(); } g.restore();
      if (text) { g.fillStyle = 'rgba(233,226,210,.82)'; g.font = `40px ${HEAVY}`; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 3; i++) { g.save(); g.translate((W * (i + 0.5)) / 3, 40); if (flip) g.rotate(Math.PI); g.fillText(text, 0, 2); g.restore(); } }
      if (ends) { g.fillStyle = 'rgba(201,138,30,.5)'; g.fillRect(0, 60, W, 4); }
    });
    // Each plate is laid with its striped edge toward the pitch. The stencils on the long walls climb the screen, like the boards.
    const lay = (w: number, d: number, x: number, z: number, turn: number, text: string, ends: boolean) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: cap(Math.round(w), text, ends, turn === Math.PI), roughness: 0.6, metalness: 0.25 })); o.position.set(x, 2.412, z); o.rotation.y = turn; o.receiveShadow = true; this.scene.add(o); };
    lay(hx * 2 + 8, 3, 0, hy + 1.5, 0, 'NEW SHEFFIELD BOILERMEN', false); lay(hx * 2 + 8, 3, 0, -hy - 1.5, Math.PI, 'BUILT HERE. BROKEN HERE.', false);
    const side = hy - GOAL.half, mid = GOAL.half + side / 2; for (const k of [-1, 1]) for (const q of [-1, 1]) lay(side, 4, k * (hx + 2), q * mid, (k * Math.PI) / 2, '', true);
    const bar = new THREE.MeshStandardMaterial({ color: 0x17191d, roughness: 0.6, metalness: 0.5 });
    for (const x of [-32.2, -11.3, 11.3, 32.2]) for (const k of [-1, 1]) {
      const m = new THREE.MeshBasicMaterial({ color: 0xff8a24 }), pit = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.3).rotateX(-Math.PI / 2), m); this.fires.push(m); pit.position.set(x, 2.425, k * (hy + 1.75)); this.scene.add(pit);
      for (let i = 0; i <= 8; i++) this.box(0.17, 0.1, 1.5, x - 1.7 + i * 0.425, 2.46, k * (hy + 1.75), bar); for (const q of [-0.72, 0.72]) this.box(3.6, 0.12, 0.14, x, 2.47, k * (hy + 1.75) + q, bar);
    }
  }

  /** The hall itself: black brick, rusted frames, furnaces behind arched windows, the boiler. */
  private buildHall(): void {
    const s = this.scene, rust = new THREE.MeshStandardMaterial({ color: 0x5c3220, roughness: 0.75, metalness: 0.35 }), iron = new THREE.MeshStandardMaterial({ color: 0x2f3238, roughness: 0.6, metalness: 0.5 }), copper = new THREE.MeshStandardMaterial({ color: 0x8a4b28, roughness: 0.45, metalness: 0.6 });
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(130, 32), new THREE.MeshStandardMaterial({ map: brick(), color: 0xa89a92, roughness: 1 })); wall.position.set(0, 14, -34); s.add(wall);
    for (const k of [-1, 1]) { const w = wall.clone(); w.position.set(k * 50, 14, 0); w.rotation.y = (-k * Math.PI) / 2; s.add(w); }
    const arch = new THREE.Shape(); arch.moveTo(-1.8, 0); arch.lineTo(1.8, 0); arch.lineTo(1.8, 4); arch.absarc(0, 4, 1.8, 0, Math.PI, false); arch.lineTo(-1.8, 0);
    const pane = new THREE.ShapeGeometry(arch, 12);
    for (let i = 0; i < 9; i++) {
      const x = -40 + i * 10, m = new THREE.MeshBasicMaterial({ color: 0xff8a24 }); this.fires.push(m);
      const w = new THREE.Mesh(pane, m); w.position.set(x + 5, 13, -33.9); s.add(w); for (const q of [-0.9, 0, 0.9]) this.box(0.14, 5.9, 0.1, x + 5 + q, 15.9, -33.8, iron); for (const q of [14.6, 16.4]) this.box(3.7, 0.14, 0.1, x + 5, q, -33.8, iron);
      // Riveted frame
      this.box(0.9, 26, 0.35, x, 13, -32.9, rust); this.box(0.35, 26, 0.9, x, 13, -33.1, rust);
    }
    for (const z of [-31, -20, -8]) { this.box(110, 0.6, 0.6, 0, 24, z, rust); this.box(110, 0.3, 0.3, 0, 21.6, z, rust); for (let x = -50; x < 50; x += 5) { const d = this.box(0.22, 5.3, 0.22, x + 2.5, 22.8, z, rust); d.rotation.z = (x / 5) % 2 ? 1.12 : -1.12; } }
    // The boiler, over the far terrace
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 22, 28), copper); tank.rotation.z = Math.PI / 2; tank.position.set(0, 17.2, -30.5); s.add(tank);
    for (const x of [-11, -6, 0, 6, 11]) { const h = new THREE.Mesh(new THREE.TorusGeometry(4.25, 0.24, 8, 32), iron); h.rotation.y = Math.PI / 2; h.position.set(x, 17.2, -30.5); s.add(h); }
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(15, 2.3), new THREE.MeshBasicMaterial({ map: canvas(1200, 184, (g) => { g.fillStyle = '#120d08'; g.fillRect(0, 0, 1200, 184); g.fillStyle = '#ffae3a'; g.font = `150px ${HEAVY}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('THE IRON BOILER', 600, 98, 1120); }) })); sign.position.set(0, 13.4, -26); s.add(sign); this.sign = sign; this.box(15.5, 2.8, 0.2, 0, 13.4, -26.15, iron);
    for (const [x, y] of [[-24, 11.6], [24, 11.6], [-24, 19.5], [24, 19.5]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 26, 12), y > 15 ? copper : iron); p.rotation.z = Math.PI / 2; p.position.set(x, y, -31.8); s.add(p); }
    // Lamps and their shafts of light
    const shaft = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying float h; varying vec3 n, v; void main(){ h = uv.y; vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalMatrix * normal; v = -p.xyz; gl_Position = projectionMatrix * p; }',
      fragmentShader: 'varying float h; varying vec3 n, v; void main(){ float f = pow(abs(dot(normalize(n), normalize(v))), 2.5); gl_FragColor = vec4(vec3(1.0, 0.82, 0.58) * f * h * h * 0.16, 1.0); }' }), bulb = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe2b0).multiplyScalar(2.2) });
    for (const x of [-24, -8, 8, 24]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 5, 20, 28, 1, true), shaft); c.position.set(x, 10.5, -21); s.add(c); const b = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.7, 0.4, 14), bulb); b.position.set(x, 20.7, -21); s.add(b); }
    // Banners hung over the terrace
    [['BOILERMEN', '#0c5f76', '#e9e2d2'], ['STEAM', '#c98a1e', '#15171a'], ['PRESSURE', '#c98a1e', '#15171a'], ['BOILERMEN', '#0c5f76', '#e9e2d2']].forEach(([t, paper, ink], i) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 8.4), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 1, map: canvas(192, 620, (g) => { g.fillStyle = paper; g.fillRect(0, 0, 192, 620); g.fillStyle = ink; g.fillRect(0, 0, 192, 14); g.fillRect(0, 606, 192, 14); g.translate(96, 310); g.rotate(-Math.PI / 2); g.font = `128px ${HEAVY}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 0, 6, 560); }) }));
      m.position.set([-29, -15, 15, 29][i], 14.6, -27.4); s.add(m);
    });
    const puff = canvas(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(255,240,220,.5)'); r.addColorStop(1, 'rgba(255,240,220,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
    for (let i = 0; i < 20; i++) {
      const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, opacity: 0, depthWrite: false, color: 0xd8c4ac })), n = i % 4;
      this.steam.push({ s: q, x: [-33.5, -14, 14, 33.5][n], y: n % 3 ? 10.5 : 2.6, t: (i * 0.61) % 3, v: 0.8 + (i % 5) * 0.12 }); q.position.z = n % 3 ? -27 : -16; s.add(q);
    }
    for (let i = 0; i < 72; i++) { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, opacity: 0, depthWrite: false, color: 0xd6cfc4 })); q.visible = false; s.add(q); this.smokes.push({ s: q, t: 9 }); }
  }

  private buildGoal(k: number, add: (w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material) => THREE.Mesh): void {
    const { halfX: hx } = ARENA, g = GOAL.half;
    const frame = new THREE.MeshStandardMaterial({ color: 0x050505, emissive: COLORS.amber, emissiveIntensity: 1.6 });
    const pit = new THREE.MeshStandardMaterial({ color: 0x14171b, roughness: 0.8, metalness: 0.4 });
    add(3, 0.1, g * 2, k * (hx + 1.5), 0, 0, pit); add(0.3, 2.4, g * 2, k * (hx + 3), 1.2, 0, pit);
    for (let i = -4; i <= 4; i++) add(3, 0.06, 0.08, k * (hx + 1.5), 0.08, (i / 4) * g, frame);
    for (const q of [-1, 1]) add(0.3, 2.6, 0.3, k * hx, 1.3, q * (g + 0.1), frame);
    add(0.3, 0.3, g * 2 + 0.5, k * hx, 2.6, 0, frame);
    this.goals.push(frame);
      }

  private buildPylon(p: Pylon): void {
    const group = new THREE.Group(); group.position.set(p.x, 0, p.y);
    const tex = concrete(97, false);
    const stone = new THREE.MeshStandardMaterial({ map: tex, color: 0xf2ece2, roughness: 0.92 });
    const whole = new THREE.Mesh(new THREE.CylinderGeometry(PYLON_R * 0.94, PYLON_R, 3, 8), stone); whole.position.y = 1.5;
    const core = new THREE.Mesh(new THREE.CylinderGeometry(PYLON_BROKEN_R * 0.55, PYLON_BROKEN_R, 2.1, 5), stone);
    core.position.y = 0.95; core.rotation.set(0.12, 0.5, 0.2 * p.twist); core.visible = false;
    const ring = new THREE.MeshStandardMaterial({ color: 0x120c00, emissive: COLORS.amber, emissiveIntensity: 1 });
    const band = new THREE.Mesh(new THREE.TorusGeometry(PYLON_R + 0.04, 0.09, 8, 40), ring); band.rotation.x = Math.PI / 2; band.position.y = 0.7;
    for (const q of [whole, core]) { q.castShadow = q.receiveShadow = true; }
    group.add(whole, core, band); this.scene.add(group);
    this.pylons.push({ group, ring, whole, core, glow: 0 });
  }

  private buildMachines(): void {
    const steel = new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.5, metalness: 0.6 }), dark = new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: 0.7, metalness: 0.4 }), bone = new THREE.MeshStandardMaterial({ color: 0xe9e2d2, roughness: 0.6 });
    for (const q of BREAKERS) {
      const side = Math.sign(q.y), group = new THREE.Group(), glow = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, emissive: 0xe9e2d2, emissiveIntensity: 0.5 }), w = BREAKER_HALF * 2;
      const put = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, to: THREE.Object3D = group) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; to.add(o); return o; };
      // Built facing the arena along +z, then turned to its wall.
      put(new THREE.BoxGeometry(w, 2.9, 0.5), steel, 0, 1.45, -0.18); put(new THREE.BoxGeometry(w - 0.5, 2.1, 0.12), dark, 0, 1.4, 0.1);
      for (const k of [-1, 1]) put(new THREE.BoxGeometry(0.22, 2.5, 0.16), glow, k * (BREAKER_HALF - 0.14), 1.45, 0.12);
      put(new THREE.BoxGeometry(w, 0.24, 0.75), glow, 0, 3, -0.2); put(new THREE.BoxGeometry(w, 0.03, 0.42), glow, 0, 0.03, 0.75);
      const lever = new THREE.Group(); lever.position.set(0, 1.4, 0.2); put(new THREE.CylinderGeometry(0.3, 0.3, 1.1, 12).rotateZ(Math.PI / 2), steel, 0, 0, 0, lever);
      for (const k of [-1, 1]) put(new THREE.BoxGeometry(0.16, 1.05, 0.16), bone, k * 0.42, 0.5, 0.12, lever); put(new THREE.CylinderGeometry(0.13, 0.13, 1.2, 10).rotateZ(Math.PI / 2), glow, 0, 1.02, 0.12, lever);
      group.add(lever); group.position.set(q.x, 0, q.y); group.rotation.y = side > 0 ? Math.PI : 0; this.scene.add(group);
      // The wall is often out of the picture: arrows painted on the floor say where it is and who holds it.
      const path = new THREE.MeshBasicMaterial({ color: 0xe9e2d2, transparent: true, opacity: 0.4, depthWrite: false }), arrow = new THREE.Shape([[-1.5, 0], [0, 1], [1.5, 0], [1.5, -0.5], [0, 0.5], [-1.5, -0.5]].map(([x, y]) => new THREE.Vector2(x, y)));
      for (const d of q.x ? [2.1, 3.5, 4.9] : [1.9, 3.1]) { const o = new THREE.Mesh(new THREE.ShapeGeometry(arrow), path); o.rotation.x = -Math.PI / 2; o.position.set(0, 0.02, d); group.add(o); }
      this.breakers.push({ lever, glow, flash: 0, side, path, aim: 0 });
    }
    const stripes = canvas(1024, 384, (g) => {
      g.fillStyle = '#565b63'; g.fillRect(0, 0, 1024, 384); const rnd = dice(41);
      for (let i = 0; i < 700; i++) { const v = 60 + rnd() * 70; g.fillStyle = `rgba(${v},${v},${v + 6},.35)`; g.fillRect(rnd() * 1024, rnd() * 384, 4 + rnd() * 60, 1 + rnd() * 3); }
      g.save(); g.beginPath(); g.rect(0, 0, 1024, 96); g.clip(); g.fillStyle = '#15171a'; g.fillRect(0, 0, 1024, 96); g.fillStyle = '#e0a020'; for (let x = -120; x < 1100; x += 120) { g.beginPath(); g.moveTo(x, 96); g.lineTo(x + 60, 96); g.lineTo(x + 120, 0); g.lineTo(x + 60, 0); g.fill(); } g.restore();
      g.fillStyle = 'rgba(12,13,16,.8)'; for (const x of [256, 512, 768]) g.fillRect(x - 3, 96, 6, 288); for (let x = 32; x < 1024; x += 64) { g.beginPath(); g.arc(x, 124, 7, 0, 7); g.arc(x, 360, 7, 0, 7); g.fill(); }
    });
    const slabMat = new THREE.MeshStandardMaterial({ map: stripes, roughness: 0.55, metalness: 0.35 });
    for (const q of SHUTTERS) {
      const lamps = new THREE.MeshStandardMaterial({ color: 0x120c00, emissive: COLORS.amber, emissiveIntensity: 0.4 }), long = SHUTTER.half * 2;
      this.box(SHUTTER.thick * 2 + 0.36, 0.03, long + 0.4, 0, 0.012, q.y, dark);
      for (const k of [-1, 1]) this.box(0.11, 0.05, long + 0.4, k * (SHUTTER.thick + 0.24), 0.03, q.y, lamps);
      for (const k of [-1, 1]) this.box(0.75, 0.1, 0.24, 0, 0.05, q.y + k * (SHUTTER.half + 0.3), lamps);
      const slab = this.box(SHUTTER.thick * 2, SHUTTER.height, long, 0, -SHUTTER.height / 2 - 0.05, q.y, slabMat); slab.castShadow = true;
      this.shutters.push({ slab, lamps, shake: 0 });
    }
  }
  updateBreaker(i: number, holder: number, dt: number, going = false, aimed = false): void {
    const b = this.breakers[i], want = holder === 0 ? -0.95 : holder === 1 ? 0.95 : 0; b.flash = Math.max(0, b.flash - dt * 2.2);
    // Thrown one way or the other for each club: the lever reads even without the colour.
    b.lever.rotation.z += (want * b.side * -1 - b.lever.rotation.z) * (1 - Math.exp(-dt * 26));
    b.glow.emissive.setHex(holder === 0 ? COLORS.cyan : holder === 1 ? COLORS.red : 0xe9e2d2); b.glow.emissiveIntensity = (holder < 0 ? 0.35 : going && Math.sin(this.clock * 26) < 0 ? 0.2 : 1.5) + b.flash * 5;
    // Aimed at by the person's carrier: the arrows beat in amber.
    b.aim += ((aimed ? 1 : 0) - b.aim) * (1 - Math.exp(-dt * 18)); b.path.color.copy(b.glow.emissive).lerp(AMBER, b.aim);
    b.path.opacity = Math.min(1, (holder < 0 ? 0.3 : going && Math.sin(this.clock * 26) < 0 ? 0.15 : 0.65) + b.flash + b.aim * (0.5 + 0.3 * Math.sin(this.clock * 14)));
  }
  updateShutter(i: number, lift: number, warns: boolean, dt: number): void {
    const s = this.shutters[i]; s.shake = Math.max(0, s.shake - dt * 4);
    s.slab.position.y = -SHUTTER.height / 2 - 0.05 + lift * (SHUTTER.height + 0.05); s.slab.visible = lift > 0; s.slab.position.x = Math.sin(this.clock * 90) * 0.07 * s.shake;
    s.lamps.emissive.setHex(lift >= 1 ? COLORS.red : COLORS.amber); s.lamps.emissiveIntensity = lift >= 1 ? 1.5 : warns ? (Math.sin(this.clock * 32) > 0 ? 2.6 : 0.2) : 0.4;
  }

  updatePylon(i: number, hits: number, dt: number): void {
    const p = this.pylons[i], broken = hits >= 3;
    p.glow = Math.max(0, p.glow - dt * 2.6);
    p.whole.visible = !broken; p.core.visible = broken;
    p.ring.emissive.setHex(broken ? COLORS.red : COLORS.amber);
    p.ring.emissiveIntensity = (broken ? 0.6 : 0.7 + hits * 0.5) + p.glow * 6;
    const shake = p.glow * 0.12; p.group.scale.set(1 + shake, 1 - shake, 1 + shake);
  }

  setQuality(q: Quality): void {
    this.quality = q; this.renderer.setPixelRatio(Math.min(devicePixelRatio, q === 'high' ? 1.5 : 0.8));
    if (this.sun.castShadow !== (q === 'high')) {
      this.sun.castShadow = q === 'high';
      this.scene.traverse((o) => { if (o instanceof THREE.Mesh) for (const m of [o.material].flat()) (m as THREE.Material).needsUpdate = true; });
    }
    this.resize();
  }
  /** Damage stays: cracks where heavy bodies land, scars where the ball bites the wall, rings of dust. */
  private buildMarks(): void {
    const tex = canvas(256, 256, (g) => {
      const rnd = dice(19); g.translate(128, 128); const dark = g.createRadialGradient(0, 0, 0, 0, 0, 70); dark.addColorStop(0, 'rgba(0,0,0,.75)'); dark.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = dark; g.fillRect(-128, -128, 256, 256); g.strokeStyle = 'rgba(0,0,0,.9)'; g.lineCap = 'round';
      for (let i = 0; i < 13; i++) { let a = (i / 13) * 6.28 + rnd() * 0.4, x = 0, y = 0; const l = 4 + Math.floor(rnd() * 4); for (let k = 0; k < l; k++) { g.lineWidth = 5.5 * (1 - k / l) + 0.8; g.beginPath(); g.moveTo(x, y); a += (rnd() - 0.5) * 0.9; x += Math.cos(a) * 17; y += Math.sin(a) * 17; g.lineTo(x, y); g.stroke(); } }
    }), mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, opacity: 0.8 });
    for (let i = 0; i < 40; i++) { const q = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); q.visible = false; q.renderOrder = 1; this.marks.push(q); this.scene.add(q); }
    for (let i = 0; i < 12; i++) { const q = new THREE.Mesh(new THREE.RingGeometry(0.72, 1, 40), new THREE.MeshBasicMaterial({ color: 0xc9bda8, transparent: true, opacity: 0, depthWrite: false })); q.rotation.x = -Math.PI / 2; q.position.y = 0.04; q.visible = false; this.puffs.push({ m: q, t: 9, r: 1 }); this.scene.add(q); }
  }
  private mark(): THREE.Mesh { const q = this.marks[this.nextMark]; this.nextMark = (this.nextMark + 1) % this.marks.length; q.visible = true; return q; }
  crack(x: number, z: number, size: number): void { const q = this.mark(); q.position.set(x, 0.012 + this.nextMark * 0.0002, z); q.rotation.set(-Math.PI / 2, 0, x * 7 + z); q.scale.setScalar(size); }
  scar(x: number, y: number, z: number, size: number): void {
    const q = this.mark(), end = ARENA.halfX - Math.abs(x) < ARENA.halfY - Math.abs(z);
    if (end) { q.position.set(Math.sign(x) * (ARENA.halfX - 0.05), y, z); q.rotation.set(0, (-Math.sign(x) * Math.PI) / 2, 0); } else { q.position.set(x, y, Math.sign(z) * (ARENA.halfY - 0.05)); q.rotation.set(0, z > 0 ? Math.PI : 0, 0); }
    q.scale.setScalar(size);
  }
  private readonly smokes: { s: THREE.Sprite; t: number }[] = []; private nextSmoke = 0;
  /** A wisp from cracked armour. */
  smoke(x: number, y: number, z: number): void { const p = this.smokes[this.nextSmoke]; this.nextSmoke = (this.nextSmoke + 1) % this.smokes.length; p.t = 0; p.s.position.set(x, y, z); p.s.visible = true; }
  dust(x: number, z: number, r: number): void { const p = this.puffs[this.nextPuff]; this.nextPuff = (this.nextPuff + 1) % this.puffs.length; p.t = 0; p.r = r; p.m.position.set(x, 0.04, z); p.m.visible = true; }
  clean(): void { this.smokes.forEach((q) => { q.s.visible = false; }); this.marks.forEach((q) => { q.visible = false; }); }
  /** The title fades the hall back, so that the name stands out. */
  private sign!: THREE.Object3D;
  /** Darker behind the title, where the game's own sign hangs in place of the arena's. */
  backdrop(dim: boolean): void { this.sign.visible = !dim; const f = this.scene.fog as THREE.Fog; f.near = dim ? 15 : 45; f.far = dim ? 44 : 120; f.color.setHex(dim ? 0x120b08 : 0x0d0b0c); }
  /** Moves the crowd, the steam and the furnaces. */
  animate(dt: number): void {
    this.clock += dt; this.crowd.update(dt); if (this.near.visible) { this.gallery.excite(this.crowd.mood); this.gallery.update(dt); }
    for (const p of this.puffs) if (p.m.visible) { p.t += dt; const a = p.t / 0.38; p.m.visible = a < 1; p.m.scale.setScalar(0.4 + p.r * (1 - (1 - Math.min(1, a)) ** 3)); p.m.material.opacity = 0.42 * (1 - a) ** 2; }
    this.fires.forEach((m, i) => m.color.setHex(0xff8424).multiplyScalar(0.85 + 0.2 * Math.sin(this.clock * (3 + (i % 3)) + i * 2) + 0.12 * Math.sin(this.clock * 11 + i)));
    for (const p of this.smokes) if (p.s.visible) { p.t += dt; const a = p.t / 0.85; p.s.visible = a < 1; p.s.position.y += dt * 2.1; p.s.scale.setScalar(0.7 + a * 1.1); p.s.material.opacity = 1 * (1 - a * 0.5) * Math.sin(Math.min(1, a + 0.12) * Math.PI); }
    for (const p of this.steam) { p.t = (p.t + dt * p.v) % 3; const a = p.t / 3; p.s.position.x = p.x + Math.sin(p.t * 2 + p.x) * 0.6; p.s.position.y = p.y + a * 8; p.s.scale.setScalar(1.5 + a * 5.5); p.s.material.opacity = 0.3 * Math.sin(a * Math.PI); }
  }
  /** On a phone held upright the picture stops above the thumbs. */
  deck = 0;
  get height(): number { return Math.max(1, innerHeight - this.deck); }
  resize(): void {
    this.renderer.setSize(innerWidth, this.height, false); this.composer.setPixelRatio(this.renderer.getPixelRatio()); this.composer.setSize(innerWidth, this.height);
    this.camera.aspect = innerWidth / this.height; this.camera.updateProjectionMatrix();
  }
  /** On a narrow window the view widens, so that the same width of arena stays visible. */
  lens(fov: number): void {
    const a = this.camera.aspect, want = a >= 1.5 ? fov : Math.min(78, (2 * Math.atan((Math.tan((fov * Math.PI) / 360) * 1.5) / a) * 180) / Math.PI);
    if (Math.abs(this.camera.fov - want) > 0.01) { this.camera.fov = want; this.camera.updateProjectionMatrix(); }
  }
  /** 0: seen from the side of the pitch. 1: from right above it: no roof, no haze, and the paint turned to be read. */
  above(k: number): void {
    const f = this.scene.fog as THREE.Fog, high = k > 0.2, map = this.paint[k > 0.5 ? 1 : 0]; f.near = 45 + 75 * k; f.far = 120 + 80 * k;
    if (this.ground.map !== map) this.ground.map = map; if (this.roof[0].visible === high) for (const o of this.roof) o.visible = !high; this.near.visible = k > 0.6;
  }
  render(): void { if (this.lost) return; if (this.quality === 'high') this.composer.render(); else this.renderer.render(this.scene, this.camera); }
}
