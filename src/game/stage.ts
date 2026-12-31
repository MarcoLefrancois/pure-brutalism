import { HAND, LIGHT, TV } from './device';
import { UNSEEN } from './look';
import { Rehearsals } from './rehearsals';
import { dots } from './pace';
import { Queue } from './queue';
import { SIDES } from './colours';
import * as THREE from 'three';
import { stamp } from './crest';
import { HEAVY } from './lettering';
import { Falls } from './falls';
import { Finish, Glow } from './glow';
import { greyOf, MASONRY, STUFF } from './ground';
import { raise, type Hall, type Signal } from './halls';
import { HOUSES, type Club, type Coat, type House } from './houses';
import { weather, Wear } from './wear';
import { glowing, lines } from './tubes';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Crowd, type Seat } from './crowd';
import { enamel, inked, inkedInPlace } from './ink';
import { DIALS, LOOK } from './look-config';
import { Shock } from './shock';
import { Wave } from './wave';
import { ARENA, BREAKERS, BREAKER_HALF, SHUTTER, SHUTTERS, GOAL, PYLON_BROKEN_R, PYLON_R, type Pylon } from '../core/match';

export const COLORS = { amber: 0xffae00, red: 0xff2a2a };
/** What each club wears: paint, shadow, lettering and the neon that cuts its outline. */
export const KITS = {
  boilermen: { main: 0x125872, dark: 0x14181d, trim: 0xb9b3a4, rim: 0x00e5ff, steel: 0x5f6164 }, boilermenKeeper: { main: 0x125872, dark: 0x14181d, trim: 0xb9b3a4, rim: 0x00e5ff, steel: 0x5f6164 },
  anvil: { main: 0x7c1716, dark: 0x160f10, trim: 0xb3a996, rim: 0xff2a2a, steel: 0x55555a }, anvilKeeper: { main: 0x7c1716, dark: 0x160f10, trim: 0xb3a996, rim: 0xff2a2a, steel: 0x55555a },
};
/** Those who joined for The Season. */
export const GUESTS = {
  IRONPORT: { main: 0x8a5a14, dark: 0x17130d, trim: 0xb3a996, rim: 0xffae00, steel: 0x5a5852 },
  VESPERA: { main: 0x4a2a80, dark: 0x130f1a, trim: 0xb0a8b4, rim: 0xb388ff, steel: 0x55545c },
  VALKYRION: { main: 0xdfe6ea, dark: 0x111820, trim: 0x39495a, rim: 0xe4f6ff, steel: 0x6a7075 },
  TARRAGONA: { main: 0x5a6b1c, dark: 0x12140d, trim: 0xb3a996, rim: 0xb9ef3a, steel: 0x57584f },
  SHINKURO: { main: 0xa81f68, dark: 0x170d13, trim: 0xb8a9b2, rim: 0xff3ca5, steel: 0x58545a },
  AETHERIS: { main: 0x4fb98a, dark: 0x0f1614, trim: 0xb4beb8, rim: 0x87f0b4, steel: 0x5a6068 },
  CINDERFALL: { main: 0xb84a56, dark: 0x181010, trim: 0xb8aca4, rim: 0xff8796, steel: 0x58524f },
  DUSTHAVEN: { main: 0xb0a82c, dark: 0x15140d, trim: 0x8f8672, rim: 0xe1e14b, steel: 0x5c584c },
  OAKHAVEN: { main: 0x5f6c3b, dark: 0x12140f, trim: 0xa8aca0, rim: 0x9fb068, steel: 0x5c6064 },
  /** Amber plates over bare steel, from Marco's sheet; their keeper is amber all over. */
  MANIACS: { main: 0xc87c0a, dark: 0x15120c, trim: 0x15130f, rim: 0xffa51f, steel: 0x5f6368, sealed: true },
  RHEINWERK: { main: 0x56657f, dark: 0x101318, trim: 0xa2a8b0, rim: 0x8fa2c4, steel: 0x5c6269 },
} as const;
/** A blind test, Marco's choice of 2026-12-23: yellow against purple. Drawn by lot, so the purple of Vespera says nothing. */
export const PLAIN = {
  YELLOW: { main: 0xe8b400, dark: 0x2a2410, trim: 0x1d1a10, rim: 0xffe14a, steel: 0xb8923a }, PURPLE: { main: 0x6a1fb8, dark: 0x150d1f, trim: 0xd9c8ee, rim: 0xb45cff, steel: 0x5b4676 },
} as const;
/** How thick the air is: from the side the stands sink into it; from above everything is far away, the men too, so it has to clear. */
const HAZE = { low: 0.012, above: 0.0018 };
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
function gear(g: CanvasRenderingContext2D, x: number, y: number, r: number, teeth: number): void {
  g.beginPath();
  for (let i = 0; i < teeth * 4; i++) { const a = ((i - 0.5) / (teeth * 4)) * Math.PI * 2, q = i % 4 < 2 ? r : r * 0.86; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  g.closePath(); g.fill();
}

/** Lines sprayed on steel years ago: the plate shows through. */
const LINE = '#aaa99c', YARD = '#a8822a';
/** Gunmetal plates and poured concrete, washed-out paint, oil, cracks, and pools of light already baked under the lamps. */
/** `standing`: painted to be read with a goal at the top of the picture, for the Classic View. */
/** `worn`: after the match. Fresh, it was repainted this morning: few chips, no oil, no cracks. */
function floorArt(standing: boolean, worn: boolean, house: House): THREE.CanvasTexture {
  const WASH = house.wash;
  const S = LIGHT ? 24 : 34, some = (n: number, kept: number) => Math.round(worn ? n : n * kept), W = ARENA.halfX * 2 * S, H = ARENA.halfY * 2 * S, rnd = dice(77), ph = H / 7, made = house.air.matter, stuff = made === 'plate' ? undefined : STUFF[made], grey = greyOf(made);
  return canvas(W, H, (g) => {
    g.fillStyle = '#4c4d4c'; g.fillRect(0, 0, W, H);
    if (stuff) stuff.lay(g, W, H, S, rnd); else for (let x = 0; x < W; x += 5 * S) for (let y = 0; y < H - 2; y += ph) {
      const v = 68 + rnd() * 20, tread = rnd() < 0.2; g.fillStyle = `rgb(${v + 1},${v + 1},${v})`; g.fillRect(x, y, 5 * S, ph);
      // Some plates are tread steel: small bars laid crosswise.
      if (tread) { g.lineWidth = 2.5; for (let a = 8; a < 5 * S; a += 15) for (let b = 8; b < ph; b += 15) { const up = ((a + b) / 15) & 1; g.strokeStyle = 'rgba(150,152,150,.34)'; g.beginPath(); g.moveTo(x + a - 4, y + b - (up ? 4 : -4)); g.lineTo(x + a + 4, y + b + (up ? 4 : -4)); g.stroke(); } }
    }
    const to = lines(g, S), line = (color: string, w: number, path: () => void) => { g.strokeStyle = color; g.lineWidth = w * S; g.beginPath(); path(); g.stroke(); };
    // The club's emblem, almost walked away
    g.save(); g.translate(W / 2, H / 2); if (standing) g.rotate(Math.PI / 2); g.globalAlpha = worn ? 0.5 : 0.85; g.fillStyle = house.wheel; gear(g, 0, 0, 7.6 * S, 18); g.globalAlpha = 1; g.fillStyle = stuff?.hollow ?? '#454645'; g.beginPath(); g.arc(0, 0, 5.7 * S, 0, 7); g.fill();
    g.globalAlpha = worn ? 0.55 : 0.9; g.fillStyle = house.mark; stamp(g, house.club, 0, -0.75 * S, 7 * S, house.mark);
    g.globalAlpha = 0.8; g.fillStyle = LINE; g.font = `${1.5 * S}px ${HEAVY}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('2075', 0, 4.1 * S); g.restore();
    g.globalAlpha = worn ? 0.85 : 1; line(LINE, 0.16, to.ring); line(YARD, 0.18, to.yard);
    line(LINE, 0.18, () => { g.moveTo(W / 2, 0); g.lineTo(W / 2, H / 2 - 8.1 * S); g.moveTo(W / 2, H / 2 + 8.1 * S); g.lineTo(W / 2, H); });
    for (const k of [-1, 1]) {
      const at = (d: number) => (k < 0 ? d * S : W - d * S), gx = at(0);
      g.save(); g.translate(W / 2 + k * 18.2 * S, H / 2); g.rotate(((standing ? -1 : k) * -Math.PI) / 2); g.fillStyle = 'rgba(200,198,186,.12)'; g.font = `${5.6 * S}px ${HEAVY}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(house.ends[k < 0 ? 0 : 1], 0, 0, H * 0.94); g.restore();
      // The box in front of the cage, twice: white for the league, blue and yellow for older games.
      line(WASH, 0.3, () => to.box(k));
      line(LINE, 0.2, () => { g.moveTo(at(0), H / 2 - 7.6 * S); g.lineTo(at(8.2), H / 2 - 5.6 * S); g.lineTo(at(8.2), H / 2 + 5.6 * S); g.lineTo(at(0), H / 2 + 7.6 * S); });
      line(LINE, 0.16, () => g.arc(at(8.2), H / 2, 2.7 * S, k < 0 ? -Math.PI / 2 : Math.PI / 2, k < 0 ? Math.PI / 2 : Math.PI * 1.5));
      for (const q of [-1, 1]) line(YARD, 0.24, () => to.corner(k, q));
      g.save(); g.beginPath(); g.rect(k < 0 ? 0 : W - 0.7 * S, 0, 0.7 * S, H); g.clip(); for (let y = -4 * S; y < H + 4 * S; y += 1.5 * S) { g.fillStyle = YARD; g.beginPath(); g.moveTo(gx - 2 * S, y + 1.4 * S); g.lineTo(gx + 2 * S, y - 1.4 * S); g.lineTo(gx + 2 * S, y - 0.6 * S); g.lineTo(gx - 2 * S, y + 2.2 * S); g.fill(); } g.restore();
    }
    // Old blue paint, dragged by boots
    for (let i = 0; i < some(46, 0); i++) { g.globalAlpha = 0.1 + rnd() * 0.22; g.strokeStyle = WASH; g.lineWidth = 5 + rnd() * 16; const x = rnd() * W, y = rnd() * H, up = rnd() < 0.5, l = 30 + rnd() * 120; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (up ? rnd() * 12 : l), y + (up ? l : rnd() * 12)); g.stroke(); }
    // Flaking: bare plate eats every line
    g.globalAlpha = 1; for (let i = 0; i < some(9000, 0.06); i++) { const v = 66 + rnd() * 20; g.fillStyle = grey(v, 0.4 + rnd() * 0.5); const q = 1 + rnd() * 6; g.fillRect(rnd() * W, rnd() * H, q * (0.5 + rnd() * 2), q * 0.6); }
    // Seams, rivets
    if (stuff) stuff.finish(g, W, H, S, rnd); else {
    for (const [o, c] of [[0, 'rgba(8,9,11,.75)'], [2.5, 'rgba(170,172,168,.16)']] as const) { g.strokeStyle = c; g.lineWidth = o ? 1.5 : 3.5; for (let x = 0; x <= W; x += 5 * S) { g.beginPath(); g.moveTo(x + o, 0); g.lineTo(x + o, H); g.stroke(); } for (let y = 0; y <= H + 1; y += ph) { g.beginPath(); g.moveTo(0, y + o); g.lineTo(W, y + o); g.stroke(); } }
    for (let x = 0; x <= W; x += 5 * S) for (let y = 0; y <= H; y += ph / 6) for (const q of [-8, 9]) { g.fillStyle = 'rgba(10,11,13,.6)'; g.beginPath(); g.arc(x + q, y, 2.6, 0, 7); g.fill(); g.fillStyle = 'rgba(190,192,188,.3)'; g.fillRect(x + q - 1.5, y - 2, 1.6, 1.6); }
    }
    // Oil, rust, skid marks
    const stain = (x: number, y: number, r: number, c: string, a: number) => { const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, `rgba(${c},${a})`); d.addColorStop(0.65, `rgba(${c},${a * 0.6})`); d.addColorStop(1, `rgba(${c},0)`); g.fillStyle = d; g.fillRect(x - r, y - r, r * 2, r * 2); };
    for (let i = 0; i < some(60, 0.05); i++) { const x = rnd() * W, y = rnd() * H; for (let q = 0; q < 4; q++) stain(x + (rnd() - 0.5) * 70, y + (rnd() - 0.5) * 50, 12 + rnd() * 46, '14,14,15', 0.14 + rnd() * 0.2); }
    for (let i = 0; i < some(70, 0.15); i++) stain(Math.round((rnd() * W) / (5 * S)) * 5 * S, rnd() * H, 12 + rnd() * 34, '104,58,30', 0.1 + rnd() * 0.18);
    for (let i = 0; i < some(9000, 0.3); i++) { const d = rnd() > 0.45; g.fillStyle = d ? `rgba(14,15,17,${rnd() * 0.3})` : `rgba(190,190,184,${rnd() * 0.12})`; const q = 1 + rnd() * 4; g.fillRect(rnd() * W, rnd() * H, q, q * (0.4 + rnd())); }
    for (let i = 0; i < some(120, 0.04); i++) { g.strokeStyle = `rgba(12,13,15,${0.1 + rnd() * 0.26})`; g.lineWidth = 1 + rnd() * 6; const x = rnd() * W, y = rnd() * H, a = rnd() * 7, l = 30 + rnd() * 190; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 20, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    // Cracks where heavy men have landed for years
    for (let i = 0; i < some(26, 0); i++) { const x0 = rnd() * W, y0 = rnd() * H; for (let b = 0; b < 3 + rnd() * 4; b++) { let x = x0, y = y0, a = rnd() * 7; const l = 4 + Math.floor(rnd() * 7); for (let q = 0; q < l; q++) { g.strokeStyle = 'rgba(8,9,10,.8)'; g.lineWidth = 3 * (1 - q / l) + 0.6; g.beginPath(); g.moveTo(x, y); a += (rnd() - 0.5) * 1.3; x += Math.cos(a) * 15; y += Math.sin(a) * 15; g.lineTo(x, y); g.stroke(); } } }
    // Light pools
    g.globalCompositeOperation = 'multiply'; g.fillStyle = house.air.tubes ? (standing ? '#83888f' : '#74797f') : standing ? '#aeb2b6' : '#989b9e'; g.fillRect(0, 0, W, H);
    if (standing) {
      // Nothing but floor on this screen: the light has to give it depth. Dark along the walls, a lit lane down the middle.
      for (const [y0, y1] of [[0, 0.2], [1, 0.8]]) { const d = g.createLinearGradient(0, H * y0, 0, H * y1); d.addColorStop(0, '#62666c'); d.addColorStop(1, '#ffffff'); g.fillStyle = d; g.fillRect(0, 0, W, H); }
    }
    g.globalCompositeOperation = 'color-dodge';
    for (const x of [0.1, 0.37, 0.63, 0.9]) for (const y of [0.24, 0.76]) { const r = g.createRadialGradient(W * x, H * y, 0, W * x, H * y, 11 * S); r.addColorStop(0, standing ? 'rgba(120,124,118,.62)' : 'rgba(124,128,122,.6)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H); }
    if (stuff?.glow) { g.globalCompositeOperation = 'source-over'; stuff.glow(g, W, H, S, rnd); }
  });
}
/** The light of the floor itself. Every arena has one, black where nothing is lit: with or without it, the floor would be two shaders, and the picture would freeze from one arena to the next. */
function lightArt({ air: { tubes } }: House): THREE.CanvasTexture { const S = LIGHT ? 12 : 20; return tubes ? canvas(ARENA.halfX * 2 * S, ARENA.halfY * 2 * S, (g) => glowing(g, S, tubes)) : canvas(1, 1, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, 1, 1); }); }
/** Boiler plate for the walls: ribs, rivets, and rust running down from every seam. */
const plating = () => canvas(1024, 256, (g) => {
  const rnd = dice(23); for (let x = 0; x < 1024; x += 256) { const v = 92 + rnd() * 22; g.fillStyle = `rgb(${v - 4},${v},${v + 1})`; g.fillRect(x, 0, 256, 256); }
  for (let i = 0; i < 1500; i++) { g.fillStyle = rnd() < 0.5 ? `rgba(24,26,28,${rnd() * 0.3})` : `rgba(170,176,176,${rnd() * 0.14})`; g.fillRect(rnd() * 1024, rnd() * 256, 2 + rnd() * 30, 1 + rnd() * 3); }
  for (let i = 0; i < 150; i++) { const x = rnd() < 0.6 ? Math.round(rnd() * 4) * 256 + (rnd() - 0.5) * 40 : rnd() * 1024, y = rnd() < 0.7 ? 18 : rnd() * 160, l = 30 + rnd() * 170, d = g.createLinearGradient(0, y, 0, y + l); d.addColorStop(0, `rgba(122,62,30,${0.25 + rnd() * 0.45})`); d.addColorStop(1, 'rgba(96,48,26,0)'); g.fillStyle = d; g.fillRect(x, y, 3 + rnd() * 16, l); }
  const low = g.createLinearGradient(0, 170, 0, 256); low.addColorStop(0, 'rgba(12,12,13,0)'); low.addColorStop(1, 'rgba(12,12,13,.75)'); g.fillStyle = low; g.fillRect(0, 0, 1024, 256);
  for (let x = 0; x <= 1024; x += 256) { g.fillStyle = 'rgba(10,11,12,.85)'; g.fillRect(x - 3, 0, 6, 256); g.fillStyle = 'rgba(200,204,200,.18)'; g.fillRect(x + 3, 0, 2, 256); } g.fillStyle = 'rgba(10,11,12,.7)'; g.fillRect(0, 14, 1024, 4);
  for (let x = 0; x <= 1024; x += 256) for (let y = 34; y < 256; y += 34) for (const q of [-18, 18]) { g.fillStyle = 'rgba(12,12,13,.8)'; g.beginPath(); g.arc(x + q, y, 5, 0, 7); g.fill(); g.fillStyle = 'rgba(190,194,190,.6)'; g.beginPath(); g.arc(x + q - 1, y - 1.5, 2.6, 0, 7); g.fill(); }
});
/** Chain-link, tiled by the metre. */
const mesh = (w: number, h: number) => { const t = canvas(64, 64, (g) => { g.clearRect(0, 0, 64, 64); g.strokeStyle = '#8b8f90'; g.lineWidth = 7; g.beginPath(); for (const o of [-64, 0, 64]) { g.moveTo(o, 0); g.lineTo(o + 64, 64); g.moveTo(o + 64, 0); g.lineTo(o, 64); } g.stroke(); }, [w * 1.7, h * 1.7]); return new THREE.MeshStandardMaterial({ map: t, transparent: true, side: THREE.DoubleSide, roughness: 0.6, metalness: 0.5, depthWrite: false }); };
const brick = () => canvas(512, 512, (g) => {
  const rnd = dice(5); g.fillStyle = '#0c0c0e'; g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 16; r++) for (let c = -1; c < 8; c++) { const v = 22 + rnd() * 22; g.fillStyle = `rgb(${v + 9 * rnd()},${v},${v})`; g.fillRect(c * 64 + (r % 2) * 32 + 2, r * 32 + 2, 60, 28); }
}, [13, 3]);
const masonry = (h: House) => { const m = h.air.matter; return m === 'plate' ? brick() : canvas(512, 512, (g) => MASONRY[m].draw(g, dice(5)), MASONRY[m].tiles); };
/** `house`: the board carries the name of the club, between two logos. */
const board = (text: string, ink: string, paper: string, house?: House, w = 1024, size = 100) => canvas(w, 128, (g) => {
  g.fillStyle = paper; g.fillRect(0, 0, w, 128); g.fillStyle = ink; g.font = `${size}px ${HEAVY}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, 68, house ? w - 290 : w * 0.94); if (house) for (const x of [76, w - 76]) stamp(g, house.club, x, 64, 108, ink);
  const rnd = dice(text.length * 91 + 7); g.fillStyle = paper; for (let i = 0; i < 90; i++) g.fillRect(rnd() * w, rnd() * 128, rnd() * 16, 1 + rnd() * 3);
});

const AMBER = new THREE.Color(COLORS.amber), RED = new THREE.Color(0xff1a1a);
const COATS = new Set<string>(['plate', 'cap', 'step', 'rail', 'iron'] satisfies Coat[]);
/** How long the red lamps of The Vault turn, in seconds: play has stopped, the crane is working. One slow swell a second, never a strobe. */
const ALARM = 3.4;
/** How much of an image goes to getting the low quality ready, in ms. */
const SHARE = 8;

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
  /** What this match has done to the floor. */
  readonly wear = new Wear(); private ruin: THREE.Texture[] = []; private under!: { value: THREE.Texture };
  /** Everything the home club paints: where it hangs, and how to paint it again. */
  private readonly dress: [{ map: THREE.Texture | null }, (h: House) => THREE.Texture][] = []; private home: Club = 'BOILERMEN'; private split?: Club;
  private paint: THREE.Texture[] = []; private ground!: THREE.MeshStandardMaterial;
  /** Trusses, lamps and pipes: between the pitch and a camera that hangs over it. */
  private roof: THREE.Object3D[] = [];
  /** The two banners in the middle: the curtains of the Maniacs hang there instead. */
  private readonly inner: THREE.Material[] = [];
  private readonly sun: THREE.DirectionalLight; private readonly lamps: { l: THREE.Light; full: number }[]; private dimmed = 0;
  /** The giant of the home club, built the first time it plays at home. */
  private hall!: Hall; private readonly built = new Map<Club, Hall>(); private readonly falls = new Falls(); private flare = 0; private high = false;
  /** Every material an arena may colour, and what it wears in the Iron Boiler. */
  private readonly coats = new Map<THREE.Material & { color: THREE.Color }, number>();
  private readonly bulb = new THREE.MeshBasicMaterial(); private readonly beam = { value: new THREE.Color() };
  /** Pre-match walk-in blackout: dims roof banks and shutter tracks, pools club light at the team's boots. */
  private ripple!: Wave;
  private walkGlow!: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>; private walkTrack: THREE.Object3D[] = []; private walkK = 0;
  /** Takes away a share of the light of the whole arena, 0 to 1. Only strengths change: no shader is rebuilt. */
  dim(k: number, again = false): void { if (k === this.dimmed && !again) return; this.dimmed = k; for (const { l, full } of this.lamps) l.intensity = full * (1 - k); this.scene.environmentIntensity = 0.32 * (1 - k); }
  /** Pre-match atmosphere during the team walk-in: dims the stands, roof lamps and shutter strips while pooling club light on the floor. */
  prematch(k: number, tint?: number): void {
    const c = Math.max(0, Math.min(1, k)); const { air } = HOUSES[this.home];
    this.walkK = c; this.dim(0.46 * c);
    this.bulb.color.setHex(air.lamp).multiplyScalar(2 - 1.62 * c);
    this.beam.value.setHex(air.lamp).multiplyScalar(1 - 0.78 * c);
    for (const s of this.shutters) s.lamps.emissiveIntensity = 0.4 * (1 - c);
    for (const o of this.walkTrack) o.visible = c < 0.05;
    this.walkGlow.visible = c > 0.01 && tint !== undefined;
    if (tint !== undefined) { this.walkGlow.material.color.setHex(tint); this.walkGlow.material.opacity = 0.34 * c; }
  }
  private readonly composer: EffectComposer; private readonly bloom: Glow;
  private readonly steam: { s: THREE.Sprite; x: number; y: number; t: number; v: number }[] = [];
  private readonly fires = [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ color: 0xff8a24 })); private clock = 0;
  private readonly marks: THREE.Mesh[] = []; private nextMark = 0;
  quality: Quality = 'high'; lost = false;
  /** Goal frames, left then right: they take the colour of the team that attacks them. */
  readonly goals: THREE.MeshStandardMaterial[] = [];

  constructor(canvas: HTMLCanvasElement, pylons: Pylon[]) {
    // A computer draws into the composer, which smooths the edges itself: asked of the page as well, that is paid twice.
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: LIGHT && !TV, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; });
    // The reflections were drawn once, on the chip only: a chip that comes back has forgotten them, and the arena would stay darker.
    canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.reflect(); });
    const s = this.scene;
    s.background = new THREE.Color(0x07080b); s.fog = new THREE.FogExp2(0x0a090c, HAZE.low);
    const sky = new THREE.HemisphereLight(0x9aa9b4, 0x2c2622, 1.1); s.add(sky);
    const sun = (this.sun = new THREE.DirectionalLight(0xfff0da, 3.1));
    sun.position.set(-15, 34, 17); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 26, bottom: -26, near: 5, far: 80 });
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
    const back = new THREE.DirectionalLight(0x79b4c6, 0.7); back.position.set(14, 12, -30);
    s.add(sun, back);
    this.reflect(); s.environmentIntensity = 0.32; this.lamps = [sky, sun, back].map((l) => ({ l, full: l.intensity }));
    this.buildArena(); this.crowd = new Crowd(s, this.buildStands()); const built = new Set(s.children); this.buildHall(); this.roof = s.children.filter((o) => !built.has(o) && o !== this.sign && !(o instanceof THREE.Sprite) && o.position.y > 9); this.buildGallery(); pylons.forEach((p) => this.buildPylon(p)); this.buildMarks(); this.buildMachines(); this.ink(); s.add(this.falls.group);
    s.traverse((o) => { if (o instanceof THREE.Mesh) for (const m of [o.material].flat()) if (COATS.has(m.name)) this.coats.set(m, m.color.getHex()); }); this.settle('BOILERMEN');
    // Light above white for the glow, in half the memory of a half float: nothing here needs an alpha.
    const target = new THREE.WebGLRenderTarget(4, 4, { format: THREE.RGBFormat, type: THREE.UnsignedInt101111Type, samples: 4, /* Nothing reads the depth afterwards: merging its four samples as well took a quarter of the time of an image on an Intel chip. */ resolveDepthBuffer: false });
    this.composer = new EffectComposer(this.renderer, target);
    this.bloom = new Glow(LOOK.bloom.strength, LOOK.bloom.radius, LOOK.bloom.threshold);
    this.composer.addPass(new RenderPass(s, this.camera)); this.composer.addPass(this.bloom); this.composer.addPass(new Finish(this.bloom));
    this.resize(); addEventListener('resize', () => this.resize());
  }

  /** Steel needs something to reflect: a plain lit room, seen only in the metal. How strong it is stays with `dim`. What came before needs no freeing: it went with the chip. */
  private reflect(): void {
    const pm = new THREE.PMREMGenerator(this.renderer), room = new RoomEnvironment();
    this.scene.environment = pm.fromScene(room, 0.04).texture; room.dispose(); pm.dispose();
  }
  private readonly beams: THREE.Mesh[][] = [];
  /** Bare pieces to draw, by what they are made of. */
  private readonly bare: Record<'wall' | 'rail' | 'hall', THREE.Material[]> = { wall: [], rail: [], hall: [] };
  /** The arena is drawn like the players: black line, banded light. The floor is left alone, so that the men come first. */
  private ink(): void {
    const redo = (m: THREE.Mesh, to: THREE.Material) => { m.material = to; m.receiveShadow = false; }; // Banded light shows its own shadow as a weave on the faces that turn away from the lamp.
    // Turned steel keeps its reflections: banded, the bumper goes flat. It only takes the line.
    for (const p of this.pylons) for (const o of [p.whole, p.core]) o.add(inked([o.geometry], 0.05));
    for (const l of this.beams) { const paint = enamel(l[0].material as THREE.MeshStandardMaterial, 0.8); for (const m of l) redo(m, paint); this.scene.add(inkedInPlace(l, 0.045)); }
    for (const { slab } of this.shutters) { redo(slab, enamel(slab.material as THREE.MeshStandardMaterial)); slab.add(inked([slab.geometry], 0.045)); }
    const pieces = (from: THREE.Object3D, of: THREE.Material[]) => from.children.filter((o): o is THREE.Mesh => o instanceof THREE.Mesh && !(o instanceof THREE.InstancedMesh) && of.includes(o.material as THREE.Material));
    const paints = new Map<THREE.Material, THREE.Material>(), coat = (l: THREE.Mesh[], shine: number) => { for (const m of l) { const old = m.material as THREE.MeshStandardMaterial; if (!paints.has(old)) paints.set(old, enamel(old, shine)); redo(m, paints.get(old)!); } };
    for (const { lever, glow } of this.breakers) for (const o of [lever.parent!, lever]) {
      const l = o.children.filter((m): m is THREE.Mesh => m instanceof THREE.Mesh && m.material instanceof THREE.MeshStandardMaterial); o.add(inkedInPlace(l, 0.045, 31)); coat(l.filter((m) => m.material !== glow), 0.3);
    }
    // The walls keep their plate, and the shadows of the men who run along them.
    this.scene.add(inkedInPlace(pieces(this.scene, this.bare.wall), 0.05));
    const rail = pieces(this.scene, this.bare.rail); this.scene.add(inkedInPlace(rail, 0.03)); coat(rail, 0.2);
    // Far away, the line has to be thicker to be seen at all. It leaves with the roof when the camera hangs over the pitch.
    const hall = pieces(this.scene, this.bare.hall), drawn = inkedInPlace(hall, 0.08, 31); coat(hall, 0.2);
    this.scene.add(drawn); this.roof.push(drawn);
  }

  private box(w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material): THREE.Mesh {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); mesh.position.set(x, y, z); mesh.receiveShadow = true; this.scene.add(mesh); return mesh;
  }

  private lay(h: House): void { this.paint = [floorArt(false, false, h), floorArt(true, false, h)]; this.ruin = [floorArt(false, true, h), floorArt(true, true, h)]; for (const t of [...this.paint, ...this.ruin]) this.renderer.initTexture(t); }
  /** What is left to paint for the club at home, one brush at a time: a whole floor takes a quarter of a second. */
  private todo: (() => void)[] = []; private brush = 0; private readonly arriving: (() => void)[] = [];
  /** The club at home dresses the place, while a menu is on the screen. `against`: a final, where each half of the crowd has come for one club. */
  host(home: Club, against?: Club): void {
    if (home === this.home && against === this.split) return;
    const h = HOUSES[home], moved = home !== this.home, swap = (l: THREE.Texture[], i: number, worn: boolean) => () => { const old = l[i], t = (l[i] = floorArt(i === 1, worn, h)); this.renderer.initTexture(t); if (this.ground.map === old) this.ground.map = t; if (this.under.value === old) this.under.value = t; old.dispose(); };
    this.home = home; this.split = against; if (moved) this.todo = [];
    if (moved) for (const i of [1, 0]) this.todo.push(swap(this.paint, i, false), swap(this.ruin, i, true));
    if (moved) this.todo.push(() => { const t = lightArt(h); this.renderer.initTexture(t); this.ground.emissiveMap!.dispose(); this.ground.emissiveMap = t; }, () => this.settle(home));
    if (moved) for (const [m, art] of this.dress) this.todo.push(() => { m.map?.dispose(); m.map = art(h); });
    for (const c of [this.crowd, this.gallery]) this.todo.push(() => c.wear(h, against && HOUSES[against]));
    this.work();
  }
  /** Light, colours, weather and giant of an arena, all at once: strengths and colours only, no lamp comes or goes. */
  private settle(home: Club): void {
    const { air } = HOUSES[home], s = this.scene, [sky, sun, rear] = this.lamps, fog = s.fog as THREE.FogExp2, lit = sky.l as THREE.HemisphereLight;
    (s.background as THREE.Color).setHex(air.dark); fog.color.setHex(air.haze); lit.color.setHex(air.sky[0]); lit.groundColor.setHex(air.sky[1]); sky.full = air.sky[2];
    sun.l.color.setHex(air.sun[0]); sun.full = air.sun[1]; rear.l.color.setHex(air.rear[0]); rear.full = air.rear[1]; this.dim(this.dimmed, true);
    this.bulb.color.setHex(air.lamp).multiplyScalar(2 - 1.62 * this.walkK); this.beam.value.setHex(air.lamp).multiplyScalar(1 - 0.78 * this.walkK); this.ground.roughness = air.gloss; for (const [m, own] of this.coats) m.color.setHex(air.coats[m.name as Coat] ?? own);
    this.falls.set(air.falls); this.flare = this.alarm = 0; this.ripple.stop(); for (const m of this.inner) m.visible = home !== 'MANIACS';
    if (this.hall) s.remove(this.hall.group); let h = this.built.get(home); if (!h) this.built.set(home, (h = raise(home, this.fires))); this.hall = h; h.group.visible = !this.high; s.add(h.group);
  }
  /** Something the whole arena answers: its giant moves, its fires flare. */
  signal(what: Signal): void { this.hall.on(what); if (what !== 'beat' && HOUSES[this.home].air.falls !== undefined) this.flare = 1; if (what === 'injury' && this.home === 'VESPERA') this.alarm = ALARM; }
  /** The pendulum of Rheinwerk, as the floor of its own arena shows it. `way`: where they attack. */
  wave(way: number): void { if (this.home === 'RHEINWERK') this.ripple.run(way); }
  /** The closing door of Oakhaven, as its own arena shows it. */
  shut(n: number): void { this.hall.shut?.(n); }
  private alarm = 0;
  private work(): void { clearTimeout(this.brush); this.brush = window.setTimeout(() => { const must = this.arriving.shift() ?? this.todo.shift(); if (must) must(); else if (!this.direct) this.rehearsals.next(); if (this.arriving.length + this.todo.length + (this.direct ? 0 : this.rehearsals.left)) this.work(); }, 60); }
  private readonly rehearsals = new Rehearsals();
  /** Nothing between the scene and the page: a phone or a television in low quality. */
  private get direct(): boolean { return this.quality !== 'high' && LIGHT; }
  /** Something the menus hide and the match shows at once is drawn ahead, its programs first. Drawn into the page, it waits for an image that covers it: see `prepare`. `gone`: he has left meanwhile. `later`: the match shows it well after its first image, so it is still prepared once the match is on. */
  expect(o: THREE.Object3D, gone = () => false, later = false): void {
    const target = () => (this.direct ? null : this.composer.readBuffer), into = (f: () => void) => { const { renderer } = this, was = renderer.getRenderTarget(); renderer.setRenderTarget(target()); f(); renderer.setRenderTarget(was); };
    const off = () => gone() || this.lost;
    this.rehearsals[later ? 'keep' : 'add'](
      () => { if (!off()) into(() => this.renderer.compile(o, this.camera, this.scene)); },
      // `isReady` is missing from the types.
      () => off() || (this.renderer.info.programs as (THREE.WebGLProgram & { isReady(): boolean })[]).every((p) => p.isReady()),
      () => { if (off()) return; const seen = o.visible; o.visible = true; into(() => this.rehearse(o)); o.visible = seen; },
    );
    this.work();
  }
  /** What a man needs before he walks out, his body or his painting, each in its turn: a whole club at once would freeze the picture. */
  bring(then: () => void): void { this.arriving.push(then); this.work(); }
  /** Somebody walks out: the paint has to be dry. */
  dry(): void { clearTimeout(this.brush); this.rehearsals.drop(); for (const f of [...this.arriving.splice(0), ...this.todo.splice(0)]) f(); if (this.rehearsals.left) this.work(); }
  private buildArena(): void {
    const { halfX: hx, halfY: hy } = ARENA, s = this.scene;
    this.lay(HOUSES.BOILERMEN); this.under = { value: this.ruin[0] }; this.ground = new THREE.MeshStandardMaterial({ map: this.paint[0], roughness: 0.62, metalness: 0.12, emissive: 0xffffff, emissiveMap: lightArt(HOUSES.BOILERMEN) }); weather(this.ground, this.wear, this.under);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(hx * 2, hy * 2), this.ground);
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; s.add(floor);
    const wallTex = plating(); wallTex.wrapS = THREE.RepeatWrapping; wallTex.repeat.set(4, 1);
    const wall = new THREE.MeshStandardMaterial({ name: 'plate', map: wallTex, color: 0xb4b6b6, roughness: 0.7, metalness: 0.3 }); this.bare.wall.push(wall);
    const strip = new THREE.MeshStandardMaterial({ color: 0x100a00, emissive: COLORS.amber, emissiveIntensity: 0.75 });
    const add = this.box.bind(this);
    for (const k of [-1, 1]) {
      add(hx * 2 + 8, 2.4, 3, 0, 1.2, k * (hy + 1.5), wall);
      const side = hy - GOAL.half, mid = GOAL.half + side / 2;
      for (const q of [-1, 1]) { add(4, 2.4, side, k * (hx + 2), 1.2, q * mid, wall); add(0.1, 0.1, side, k * (hx - 0.02), 2.2, q * mid, strip); }
      this.buildGoal(k, add);
      add(hx * 2, 0.1, 0.1, 0, 2.2, k * (hy - 0.02), strip);
    }
    // House boards along the far wall and behind the goals
    HOUSES.BOILERMEN.boards.forEach(([t, ink, paper], i) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 1.42), new THREE.MeshStandardMaterial({ map: board(t, ink, paper, i === 1 ? HOUSES.BOILERMEN : undefined), roughness: 0.8 })); m.position.set(-24 + i * 12, 1.15, -hy + 0.03); m.receiveShadow = true; s.add(m); this.dress.push([m.material, (h) => board(...h.boards[i], i === 1 ? h : undefined)]);
    });
    for (const k of [-1, 1]) for (const q of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(11, 1.42), new THREE.MeshStandardMaterial({ map: board(q < 0 ? 'NO WAY THROUGH' : 'PUSH HARDER', '#15171a', '#8d8a82'), roughness: 0.8 })); m.position.set(k * (hx - 0.03), 1.15, q * 10.6); m.rotation.y = (-k * Math.PI) / 2; s.add(m); }
  }

  /** Raked terraces on three sides. The camera side stays open. */
  private buildStands(): Seat[] {
    const { halfX: hx, halfY: hy } = ARENA, seats: Seat[] = [], step = new THREE.MeshStandardMaterial({ name: 'step', color: 0x25272c, roughness: 0.95 }), rust = new THREE.MeshStandardMaterial({ name: 'rail', color: 0x6b3a22, roughness: 0.8, metalness: 0.3 });
    this.bare.rail.push(rust);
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
    // Chain-link between the crowd and the ball
    const fence = new THREE.Mesh(new THREE.PlaneGeometry(hx * 2 + 8, 2), mesh(hx * 2 + 8, 2)); fence.position.set(0, 3.4, -(hy + 2.75)); this.scene.add(fence);
    for (let x = -32; x <= 32; x += 8) this.box(0.14, 2.2, 0.14, x, 3.4, -(hy + 2.7), rust); this.box(hx * 2 + 8, 0.1, 0.1, 0, 4.42, -(hy + 2.7), rust);
    return seats;
  }

  private buildGallery(): void {
    const { halfX: hx, halfY: hy } = ARENA, seats: Seat[] = [], step = new THREE.MeshStandardMaterial({ name: 'step', color: 0x25272c, roughness: 0.95 }), rust = new THREE.MeshStandardMaterial({ name: 'rail', color: 0x6b3a22, roughness: 0.8, metalness: 0.3 });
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
      g.save(); g.beginPath(); g.rect(0, 0, W, 12); g.clip(); g.fillStyle = '#15171a'; g.fillRect(0, 0, W, 12); g.fillStyle = '#96702a'; for (let x = -24; x < W + 24; x += 32) { g.beginPath(); g.moveTo(x, 12); g.lineTo(x + 16, 12); g.lineTo(x + 28, 0); g.lineTo(x + 12, 0); g.fill(); } g.restore();
      if (text) { g.fillStyle = 'rgba(170,166,150,.5)'; g.font = `40px ${HEAVY}`; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 3; i++) { g.save(); g.translate((W * (i + 0.5)) / 3, 40); if (flip) g.rotate(Math.PI); g.fillText(text, 0, 2); g.restore(); } }
      if (ends) { g.fillStyle = 'rgba(201,138,30,.5)'; g.fillRect(0, 60, W, 4); }
    });
    // Each plate is laid with its striped edge toward the pitch. The stencils on the long walls climb the screen, like the boards.
    const lay = (w: number, d: number, x: number, z: number, turn: number, side?: 0 | 1) => { const art = (h: House) => cap(Math.round(w), side === undefined ? '' : h.caps[side], side === undefined, turn === Math.PI), o = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ name: 'cap', map: art(HOUSES.BOILERMEN), roughness: 0.6, metalness: 0.25 })); if (side !== undefined) this.dress.push([o.material, art]); o.position.set(x, 2.412, z); o.rotation.y = turn; o.receiveShadow = true; this.scene.add(o); };
    lay(hx * 2 + 8, 3, 0, hy + 1.5, 0, 0); lay(hx * 2 + 8, 3, 0, -hy - 1.5, Math.PI, 1);
    const side = hy - GOAL.half, mid = GOAL.half + side / 2; for (const k of [-1, 1]) for (const q of [-1, 1]) lay(side, 4, k * (hx + 2), q * mid, (k * Math.PI) / 2);
    const bar = new THREE.MeshStandardMaterial({ color: 0x17191d, roughness: 0.6, metalness: 0.5 }); let pits = 0;
    for (const x of [-32.2, -11.3, 11.3, 32.2]) for (const k of [-1, 1]) {
      const pit = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.3).rotateX(-Math.PI / 2), this.fires[pits++ % 3]); pit.position.set(x, 2.425, k * (hy + 1.75)); this.scene.add(pit);
      for (let i = 0; i <= 8; i++) this.box(0.17, 0.1, 1.5, x - 1.7 + i * 0.425, 2.46, k * (hy + 1.75), bar); for (const q of [-0.72, 0.72]) this.box(3.6, 0.12, 0.14, x, 2.47, k * (hy + 1.75) + q, bar);
    }
  }

  private readonly tally = canvas(1536, 262, (g) => { g.fillStyle = '#0a0806'; g.fillRect(0, 0, 1536, 262); }); private told = '';
  /** What the board over the terrace shows. Painted again only when something on it has changed. */
  score(names: [string, string], score: [number, number], clock: string, half: string): void {
    const now = [...names, ...score, clock, half].join('|'); if (now === this.told) return; this.told = now;
    const g = (this.tally.image as HTMLCanvasElement).getContext('2d')!, put = (t: string, x: number, y: number, size: number, ink: string, wide: number) => { g.font = `${size}px ${HEAVY}`; g.fillStyle = ink; g.fillText(t, x, y, wide); };
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#0a0806'; g.fillRect(0, 0, 1536, 262); g.textAlign = 'center'; g.textBaseline = 'middle';
    names.forEach((n, i) => { const k = i ? 1 : -1; put(n, 768 + k * 570, 136, 118, `#${new THREE.Color(SIDES[i]).getHexString()}`, 350); g.fillStyle = '#1f150c'; g.fillRect(768 + k * 280 - 98, 22, 196, 218); put(String(score[i]), 768 + k * 280, 140, 210, '#ff9a3c', 180); });
    put(clock, 768, 104, 168, '#ffc24a', 320); put(half.toUpperCase(), 768, 220, 58, '#d8cbb4', 300);
    g.fillStyle = 'rgba(0,0,0,.24)'; for (let y = 0; y < 262; y += 6) g.fillRect(0, y, 1536, 1.8); this.tally.needsUpdate = true;
  }
  /** What every hall has: four walls, a sign, lamps, chains, banners, steam. The giant over the far terrace is built in `halls.ts`. */
  private buildHall(): void {
    const s = this.scene, iron = new THREE.MeshStandardMaterial({ name: 'iron', color: 0x2f3238, roughness: 0.6, metalness: 0.5 }); this.bare.hall.push(iron);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(130, 32), new THREE.MeshStandardMaterial({ map: masonry(HOUSES.BOILERMEN), color: 0xa89a92, roughness: 1 })); wall.position.set(0, 14, -34); s.add(wall); this.dress.push([wall.material, masonry]);
    for (const k of [-1, 1]) { const w = wall.clone(); w.position.set(k * 50, 14, 0); w.rotation.y = (-k * Math.PI) / 2; s.add(w); }
    const neon = (h: House) => canvas(1200, 184, (g) => { g.fillStyle = '#120d08'; g.fillRect(0, 0, 1200, 184); g.fillStyle = h.air.neon; g.font = `150px ${HEAVY}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(h.hall, 600, 98, 820); for (const x of [96, 1104]) stamp(g, h.club, x, 92, 146, h.air.neon); });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(15, 2.3), new THREE.MeshBasicMaterial({ map: neon(HOUSES.BOILERMEN) })); this.dress.push([sign.material, neon]); sign.position.set(0, 13.4, -26); s.add(sign); this.sign = sign;
    // The scoreboard hangs under the name of the hall, never above it: everything that moves in the giants is over 15 m.
    const hang = new THREE.Mesh(new THREE.PlaneGeometry(15, 2.56), new THREE.MeshBasicMaterial({ map: this.tally })); hang.position.set(0, 10.8, -26); s.add(hang);
    this.box(15.6, 5.4, 0.3, 0, 12.05, -26.2, iron); for (const y of [9.35, 12.16, 14.7]) this.box(15.9, 0.24, 0.5, 0, y, -26.1, iron); for (const k of [-1, 1]) this.box(0.4, 5.7, 0.6, k * 7.8, 12.05, -26.1, iron);
    // Lamps and their shafts of light
    const shaft = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { tone: this.beam },
      vertexShader: 'varying float h; varying vec3 n, v; void main(){ h = uv.y; vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalMatrix * normal; v = -p.xyz; gl_Position = projectionMatrix * p; }',
      fragmentShader: 'uniform vec3 tone; varying float h; varying vec3 n, v; void main(){ float f = pow(abs(dot(normalize(n), normalize(v))), 2.5); gl_FragColor = vec4(tone * f * h * h * 0.2, 1.0); }' });
    // Banks of stadium lamps, five by three, and a cold shaft under each
    const spots = new THREE.InstancedMesh(new THREE.CircleGeometry(0.34, 12), this.bulb, 60), one = new THREE.Object3D(); spots.position.y = 19.4; spots.frustumCulled = false; s.add(spots);
    [-25, -9, 9, 25].forEach((x, n) => {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 6, 20, 28, 1, true), shaft); c.position.set(x, 9.6, -20.5); s.add(c);
      const rack = this.box(4.7, 2.9, 0.3, x, 19.4, -21, iron); rack.rotation.x = 0.5;
      for (let i = 0; i < 15; i++) { one.position.set(x + ((i % 5) - 2) * 0.88, (Math.floor(i / 5) - 1) * 0.86 * Math.cos(0.5) - 0.1, -20.8 + (Math.floor(i / 5) - 1) * 0.86 * Math.sin(0.5)); one.rotation.set(0.5, 0, 0); one.updateMatrix(); spots.setMatrixAt(n * 15 + i, one.matrix); }
    });
    // Chains left hanging from the trusses
    const hung: [number, number, number][] = [[-19, 9, -19], [-3.5, 6, -20], [16, 8, -19.5], [31, 11, -18], [-31, 7, -18]], links = hung.reduce((n, h) => n + Math.floor(h[1] / 0.42), 0), chain = new THREE.InstancedMesh(new THREE.TorusGeometry(0.2, 0.06, 5, 10).scale(0.7, 1.25, 1), iron, links); let at = 0; chain.position.y = 21; chain.frustumCulled = false; s.add(chain);
    for (const [x, l, z] of hung) for (let i = 0; i < Math.floor(l / 0.42); i++) { one.position.set(x, -i * 0.42, z); one.rotation.set(0, i % 2 ? Math.PI / 2 : 0, 0); one.updateMatrix(); chain.setMatrixAt(at++, one.matrix); }
    // Banners hung over the terrace
    HOUSES.BOILERMEN.banners.forEach((_, i) => {
      const cloth = (h: House) => { const [t, ink, paper] = h.banners[i];
      return canvas(192, 620, (g) => { g.fillStyle = paper; g.fillRect(0, 0, 192, 620); g.fillStyle = ink; g.fillRect(0, 0, 192, 14); g.fillRect(0, 606, 192, 14); stamp(g, h.club, 96, 104, 156, ink); g.translate(96, 396); g.rotate(-Math.PI / 2); g.font = `128px ${HEAVY}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 0, 6, 390); }); };
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 8.4), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 1, map: cloth(HOUSES.BOILERMEN) })); this.dress.push([m.material, cloth]);
      m.position.set([-29, -15, 15, 29][i], 14.6, -27.4); s.add(m); if (i === 1 || i === 2) this.inner.push(m.material);
    });
    const puff = canvas(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(255,240,220,.5)'); r.addColorStop(1, 'rgba(255,240,220,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
    for (let i = 0; i < 20; i++) {
      const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, opacity: 0, depthWrite: false, color: 0xb9c0c2 })), n = i % 4;
      this.steam.push({ s: q, x: [-33.5, -14, 14, 33.5][n], y: n % 3 ? 10.5 : 2.6, t: (i * 0.61) % 3, v: 0.8 + (i % 5) * 0.12 }); q.position.z = n % 3 ? -27 : -16; s.add(q);
    }
  }

  private buildGoal(k: number, add: (w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material) => THREE.Mesh): void {
    const { halfX: hx } = ARENA, g = GOAL.half;
    const frame = new THREE.MeshStandardMaterial({ color: 0x050505, emissive: COLORS.amber, emissiveIntensity: 1.6 });
    const pit = new THREE.MeshStandardMaterial({ color: 0x14171b, roughness: 0.8, metalness: 0.4 });
    add(3, 0.1, g * 2, k * (hx + 1.5), 0, 0, pit); add(0.3, 2.4, g * 2, k * (hx + 3), 1.2, 0, pit);
    for (let i = -4; i <= 4; i++) add(3, 0.05, 0.06, k * (hx + 1.5), 0.07, (i / 4) * g, frame);
    // A cage of riveted beams and chain-link. The only light on it says who attacks it.
    const beam = new THREE.MeshStandardMaterial({ color: 0x6c7072, roughness: 0.5, metalness: 0.55 }), top = GOAL.height;
    for (const q of [-1, 1]) {
      add(0.5, top + 0.2, 0.5, k * (hx + 0.1), top / 2 + 0.1, q * (g + 0.22), beam); add(0.12, top - 0.5, 0.12, k * (hx - 0.17), top / 2, q * (g + 0.2), frame); add(0.3, top, 0.3, k * (hx + 3), top / 2, q * (g + 0.2), beam);
      add(3, 0.22, 0.22, k * (hx + 1.5), top + 0.1, q * (g + 0.2), beam); for (let y = 0.3; y < top; y += 0.55) add(0.08, 0.13, 0.13, k * (hx - 0.16), y, q * (g + 0.38), beam);
    }
    add(0.5, 0.42, g * 2 + 1, k * (hx + 0.1), top + 0.15, 0, beam); add(0.12, 0.13, g * 2, k * (hx - 0.18), top + 0.12, 0, frame); add(0.26, 0.26, g * 2 + 0.6, k * (hx + 3), top + 0.1, 0, beam); add(3, 0.18, 0.18, k * (hx + 1.5), top + 0.12, 0, beam);
    for (const q of [-0.62, 0.62]) add(0.5, 0.34, 0.8, k * (hx + 0.1), top + 0.52, q * g, frame);
    const net = (w: number, h: number, x: number, y: number, z: number, rx: number, ry: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mesh(w, h)); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); this.scene.add(m); };
    net(3, g * 2, k * (hx + 1.5), top + 0.1, 0, -Math.PI / 2, 0); net(g * 2, top, k * (hx + 2.82), top / 2, 0, 0, Math.PI / 2);
    this.goals.push(frame); this.beams.push(this.scene.children.filter((o): o is THREE.Mesh => o instanceof THREE.Mesh && o.material === beam));
      }

  private buildPylon(p: Pylon): void {
    const group = new THREE.Group(); group.position.set(p.x, 0, p.y);
    // A bumper of turned steel, bolted down, with its lamp under the cap.
    const tex = concrete(97, false), R = PYLON_R, steel = new THREE.MeshStandardMaterial({ map: tex, color: 0xf2f4f2, roughness: 0.36, metalness: 0.45 }), turned = (pts: [number, number][], n = 28) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), n);
    const whole = new THREE.Mesh(turned([[R, 0], [R, 0.22], [R * 0.86, 0.3], [R * 0.8, 0.5], [R * 0.8, 1.15], [R * 0.98, 1.3], [R * 0.98, 1.62], [R * 0.9, 1.82], [R * 0.62, 2.1], [R * 0.58, 2.24], [R * 0.3, 2.42], [0, 2.48]]), steel);
    const core = new THREE.Mesh(turned([[PYLON_BROKEN_R, 0], [PYLON_BROKEN_R, 0.2], [PYLON_BROKEN_R * 0.7, 0.34], [PYLON_BROKEN_R * 0.62, 1.2], [PYLON_BROKEN_R * 0.78, 1.36], [PYLON_BROKEN_R * 0.3, 1.1], [0, 0.9]], 9), steel);
    core.rotation.set(0.12, 0.5, 0.2 * p.twist); core.visible = false;
    const ring = new THREE.MeshStandardMaterial({ color: 0x120c00, emissive: COLORS.amber, emissiveIntensity: 1 });
    const band = new THREE.Mesh(new THREE.TorusGeometry(R + 0.03, 0.08, 8, 40), ring); band.rotation.x = Math.PI / 2; band.position.y = 0.16;
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.83, R * 0.83, 0.3, 28, 1, true), ring); lamp.position.y = 0.92; whole.add(lamp); const halo = new THREE.Mesh(new THREE.TorusGeometry(R * 0.6, 0.045, 6, 32), ring); halo.rotation.x = Math.PI / 2; halo.position.y = 2.17; whole.add(halo);
    const bolt = new THREE.CylinderGeometry(0.1, 0.1, 0.12, 6); for (let i = 0; i < 8; i++) { const b = new THREE.Mesh(bolt, steel), t = (i / 8) * Math.PI * 2; b.position.set(Math.cos(t) * R * 0.92, 0.3, Math.sin(t) * R * 0.92); whole.add(b); }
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
      g.save(); g.beginPath(); g.rect(0, 0, 1024, 96); g.clip(); g.fillStyle = '#15171a'; g.fillRect(0, 0, 1024, 96); g.fillStyle = '#a67c24'; for (let x = -120; x < 1100; x += 120) { g.beginPath(); g.moveTo(x, 96); g.lineTo(x + 60, 96); g.lineTo(x + 120, 0); g.lineTo(x + 60, 0); g.fill(); } g.restore();
      g.fillStyle = 'rgba(12,13,16,.8)'; for (const x of [256, 512, 768]) g.fillRect(x - 3, 96, 6, 288); for (let x = 32; x < 1024; x += 64) { g.beginPath(); g.arc(x, 124, 7, 0, 7); g.arc(x, 360, 7, 0, 7); g.fill(); }
    });
    const slabMat = new THREE.MeshStandardMaterial({ map: stripes, roughness: 0.55, metalness: 0.35 });
    for (const q of SHUTTERS) {
      const lamps = new THREE.MeshStandardMaterial({ color: 0x120c00, emissive: COLORS.amber, emissiveIntensity: 0.4 }), long = SHUTTER.half * 2;
      const track = [
        this.box(SHUTTER.thick * 2 + 0.36, 0.03, long + 0.4, 0, 0.012, q.y, dark),
        ...([-1, 1] as const).map((k) => this.box(0.11, 0.05, long + 0.4, k * (SHUTTER.thick + 0.24), 0.03, q.y, lamps)),
        ...([-1, 1] as const).map((k) => this.box(0.75, 0.1, 0.24, 0, 0.05, q.y + k * (SHUTTER.half + 0.3), lamps)),
      ];
      if (q.y > 0) this.walkTrack.push(...track);
      const slab = this.box(SHUTTER.thick * 2, SHUTTER.height, long, 0, -SHUTTER.height / 2 - 0.05, q.y, slabMat); slab.castShadow = true;
      this.shutters.push({ slab, lamps, shake: 0 });
    }
    const pool = canvas(256, 256, (g) => { const r = g.createRadialGradient(128, 128, 8, 128, 128, 124); r.addColorStop(0, 'rgba(255,255,255,.95)'); r.addColorStop(0.45, 'rgba(255,255,255,.42)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); });
    this.walkGlow = new THREE.Mesh(new THREE.PlaneGeometry(17, 11).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: pool, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.walkGlow.position.set(0, 0.026, 1.4); this.walkGlow.visible = false; this.walkGlow.frustumCulled = false; this.scene.add(this.walkGlow);
    this.ripple = new Wave(this.scene, canvas(64, 8, (g) => { const l = g.createLinearGradient(0, 0, 64, 0); for (const [at, a] of [[0, 0], [0.4, 0.14], [0.47, 1], [0.53, 1], [0.6, 0.14], [1, 0]]) l.addColorStop(at, `rgba(255,255,255,${a})`); g.fillStyle = l; g.fillRect(0, 0, 64, 8); }));
  }
  updateBreaker(i: number, holder: number, dt: number, going = false, aimed = false): void {
    const b = this.breakers[i], want = holder === 0 ? -0.95 : holder === 1 ? 0.95 : 0; b.flash = Math.max(0, b.flash - dt * 2.2);
    // Thrown one way or the other for each club: the lever reads even without the colour.
    b.lever.rotation.z += (want * b.side * -1 - b.lever.rotation.z) * (1 - Math.exp(-dt * 26));
    b.glow.emissive.setHex(holder < 0 ? 0xe9e2d2 : SIDES[holder]); b.glow.emissiveIntensity = (holder < 0 ? 0.35 : going && Math.sin(this.clock * 26) < 0 ? 0.2 : 1.5) + b.flash * 5;
    // Aimed at by the person's carrier: the arrows beat in amber.
    b.aim += ((aimed ? 1 : 0) - b.aim) * (1 - Math.exp(-dt * 18)); b.path.color.copy(b.glow.emissive).lerp(AMBER, b.aim);
    b.path.opacity = Math.min(1, (holder < 0 ? 0.3 : going && Math.sin(this.clock * 26) < 0 ? 0.15 : 0.65) + b.flash + b.aim * (0.5 + 0.3 * Math.sin(this.clock * 14)));
  }
  updateShutter(i: number, lift: number, warns: boolean, dt: number): void {
    const s = this.shutters[i]; s.shake = Math.max(0, s.shake - dt * 4);
    s.slab.position.y = -SHUTTER.height / 2 - 0.05 + lift * (SHUTTER.height + 0.05); s.slab.visible = lift > 0; s.slab.position.x = Math.sin(this.clock * 90) * 0.07 * s.shake;
    s.lamps.emissive.setHex(lift >= 1 ? COLORS.red : COLORS.amber); s.lamps.emissiveIntensity = lift >= 1 ? 1.5 : warns ? (Math.sin(this.clock * 32) > 0 ? 2.6 : 0.2) : 0.4;
  }

  /** The four of them, where the match has them. */
  placePylons(at: Pylon[]): void { at.forEach((p, i) => this.pylons[i].group.position.set(p.x, 0, p.y)); }
  updatePylon(i: number, hits: number, dt: number): void {
    const p = this.pylons[i], broken = hits >= 3;
    p.glow = Math.max(0, p.glow - dt * 2.6);
    p.whole.visible = !broken; p.core.visible = broken;
    p.ring.emissive.setHex(broken ? COLORS.red : COLORS.amber);
    p.ring.emissiveIntensity = (broken ? 0.6 : 0.7 + hits * 0.5) + p.glow * 6;
    const shake = p.glow * 0.12; p.group.scale.set(1 + shake, 1 - shake, 1 + shake);
  }

  /** What is left to do before the low quality shows, a little before each image. A step that says false is asked again at the next one. */
  private due: (() => boolean | void)[] = [];
  /** A phone that loses its shadows and its glow needs other programs for nearly everything it draws. Built inside one image they freeze it for over a second: they are built first, a few at a time, and the picture stays as it was until then. */
  setQuality(q: Quality): void {
    this.due = []; if (!HAND || q === 'high' || this.quality === 'low' || !this.renderer.info.render.frame) { this.switchTo(q); return; }
    const all = [...this.scene.children], { renderer, camera, scene, sun } = this, bare = (f: () => void) => () => { sun.castShadow = false; f(); sun.castShadow = true; };
    // `isReady` is missing from the types.
    const built = () => renderer.info.programs as (THREE.WebGLProgram & { isReady(): boolean })[];
    // The first look at the names inside a program is slow too, and pieces out of sight would keep it for later.
    const read = () => { if (!built().every((p) => p.isReady())) return false; this.due.splice(1, 0, ...built().map((p) => () => { if (built().includes(p)) { p.getUniforms(); p.getAttributes(); } })); };
    this.due = [...all.map((o) => bare(() => renderer.compile(o, camera, scene))), read, ...all.map((o) => bare(() => this.rehearse(o))), () => this.switchTo(q)];
  }
  private switchTo(q: Quality): void {
    const high = q === 'high', turned = this.sun.castShadow !== high; this.quality = q; this.bloom.enabled = UNSEEN.visible = high; this.sun.castShadow = high;
    // A television has no shadows from its first image on. A phone has its programs built ahead: asking for them again here would freeze it.
    if (TV && turned) this.scene.traverse((o) => { if (o instanceof THREE.Mesh) for (const m of [o.material].flat()) (m as THREE.Material).needsUpdate = true; });
    this.resize();
  }
  /** The chip only finishes a program when it first draws with it. Each piece is drawn once in a corner of the page: the image that follows covers it. */
  private rehearse(o: THREE.Object3D): void {
    if (!o.visible || o instanceof THREE.Light) return;
    const hidden = this.scene.children.filter((c) => c !== o && c.visible && !(c instanceof THREE.Light)); for (const c of hidden) c.visible = false;
    const culled: THREE.Object3D[] = []; o.traverse((c) => { if (c.frustumCulled) { c.frustumCulled = false; culled.push(c); } }); // Out of sight now, in sight a moment later.
    // A picture off the page has a scissor of its own.
    const t = this.renderer.getRenderTarget(), full = t?.scissor.clone();
    if (t) { t.scissor.set(0, 0, 1, 1); t.scissorTest = true; this.renderer.setRenderTarget(t); } else { this.renderer.setScissor(0, 0, 1, 1); this.renderer.setScissorTest(true); }
    this.renderer.render(this.scene, this.camera);
    if (t) { t.scissor.copy(full!); t.scissorTest = false; } else this.renderer.setScissorTest(false);
    for (const c of hidden) c.visible = true; for (const c of culled) c.frustumCulled = true;
  }
  private prepare(): void { if (!this.due.length && this.direct) this.rehearsals.next(); for (const end = performance.now() + SHARE; this.due.length && performance.now() < end; this.due.shift()) if (this.due[0]() === false) return; }
  /** Damage stays: cracks where heavy bodies land, scars where the ball bites the wall, rings of dust. */
  private buildMarks(): void {
    const tex = canvas(256, 256, (g) => {
      const rnd = dice(19); g.translate(128, 128); const dark = g.createRadialGradient(0, 0, 0, 0, 0, 70); dark.addColorStop(0, 'rgba(0,0,0,.75)'); dark.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = dark; g.fillRect(-128, -128, 256, 256); g.strokeStyle = 'rgba(0,0,0,.9)'; g.lineCap = 'round';
      for (let i = 0; i < 13; i++) { let a = (i / 13) * 6.28 + rnd() * 0.4, x = 0, y = 0; const l = 4 + Math.floor(rnd() * 4); for (let k = 0; k < l; k++) { g.lineWidth = 5.5 * (1 - k / l) + 0.8; g.beginPath(); g.moveTo(x, y); a += (rnd() - 0.5) * 0.9; x += Math.cos(a) * 17; y += Math.sin(a) * 17; g.lineTo(x, y); g.stroke(); } }
    }), mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, opacity: 0.8 });
    for (let i = 0; i < 40; i++) { const q = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); q.visible = false; q.renderOrder = 1; this.marks.push(q); this.scene.add(q); }
  }
  private mark(): THREE.Mesh { const q = this.marks[this.nextMark]; this.nextMark = (this.nextMark + 1) % this.marks.length; q.visible = true; return q; }
  crack(x: number, z: number, size: number): void { this.wear.hit(x, z, 0.3, size * 0.8); const q = this.mark(); q.position.set(x, 0.012 + this.nextMark * 0.0002, z); q.rotation.set(-Math.PI / 2, 0, x * 7 + z); q.scale.setScalar(size); }
  scar(x: number, y: number, z: number, size: number): void {
    const q = this.mark(), end = ARENA.halfX - Math.abs(x) < ARENA.halfY - Math.abs(z);
    if (end) { q.position.set(Math.sign(x) * (ARENA.halfX - 0.05), y, z); q.rotation.set(0, (-Math.sign(x) * Math.PI) / 2, 0); } else { q.position.set(x, y, Math.sign(z) * (ARENA.halfY - 0.05)); q.rotation.set(0, z > 0 ? Math.PI : 0, 0); }
    q.scale.setScalar(size);
  }
  /** Rings, bolts and smoke of the match. */
  readonly shock = new Shock(this.scene);
  smoke(x: number, y: number, z: number): void { this.shock.smoke(x, y, z); }
  dust(x: number, z: number, r: number): void { this.shock.dust(x, z, r); }
  clean(): void { this.shock.clear(); this.marks.forEach((q) => { q.visible = false; }); }
  private sign!: THREE.Object3D;
  /** Moves the crowd, the steam and the furnaces. */
  animate(dt: number): void {
    this.shock.update(dt, this.camera.quaternion); this.ripple.update(dt);
    this.clock += dt; this.crowd.update(dt); if (this.near.visible) { this.gallery.excite(this.crowd.mood); this.gallery.update(dt); }
    const { fire: [glow, power, unrest], sky } = HOUSES[this.home].air; this.flare = Math.max(0, this.flare - dt * 0.6);
    this.fires.forEach((m, i) => m.color.setHex(glow).multiplyScalar(power * (0.45 + unrest * (0.12 * Math.sin(this.clock * (3 + i) + i * 2) + 0.12 * Math.sin(this.clock * 11 + i)) + 0.9 * this.flare)));
    this.hall.move(dt, this.clock); if (this.falls.group.visible) this.falls.update(dt, this.renderer.domElement.height, this.camera.fov);
    if (this.alarm > 0) { this.alarm = Math.max(0, this.alarm - dt); const k = 0.5 - 0.5 * Math.cos((ALARM - this.alarm) * Math.PI * 2), on = k * Math.min(1, this.alarm * 2); (this.lamps[0].l as THREE.HemisphereLight).color.setHex(sky[0]).lerp(RED, 0.75 * on); for (const m of this.fires) m.color.lerp(RED, on); }
    for (const p of this.steam) { p.t = (p.t + dt * p.v) % 3; const a = p.t / 3; p.s.position.x = p.x + Math.sin(p.t * 2 + p.x) * 0.6; p.s.position.y = p.y + a * 8; p.s.scale.setScalar(1.5 + a * 5.5); p.s.material.opacity = 0.3 * Math.sin(a * Math.PI); }
  }
  /** On a phone held upright the picture stops above the thumbs. */
  deck = 0;
  get height(): number { return Math.max(1, innerHeight - this.deck); }
  /** Set by the pace of the images: see `Pace`. */
  scale = 1;
  resize(): void {
    this.forget(); // A new size wipes the picture: the next one does not wait.
    this.renderer.setPixelRatio(this.quality === 'high' ? dots(devicePixelRatio, LIGHT && !TV) * this.scale : Math.min(devicePixelRatio, LIGHT && !TV ? 1.2 : 0.8));
    this.renderer.setSize(innerWidth, this.height, false); this.composer.setPixelRatio(this.renderer.getPixelRatio()); this.composer.setSize(innerWidth, this.height);
    // A glow is soft: past 720 lines it only costs more, and shrinks.
    const high = this.height * this.renderer.getPixelRatio(), k = Math.min(1, 720 / high); this.bloom.setSize(innerWidth * this.renderer.getPixelRatio() * k, high * k);
    DIALS.grid.value = [Math.round((LOOK.vfx.lines * innerWidth) / this.height), LOOK.vfx.lines];
    this.camera.aspect = innerWidth / this.height; this.camera.updateProjectionMatrix();
  }
  /** On a narrow window the view widens, so that the same width of arena stays visible: `across`, against its height. */
  lens(fov: number, across = 1.5): void {
    const a = this.camera.aspect, want = a >= across ? fov : Math.min(78, (2 * Math.atan((Math.tan((fov * Math.PI) / 360) * across) / a) * 180) / Math.PI);
    if (Math.abs(this.camera.fov - want) > 0.01) { this.camera.fov = want; this.camera.updateProjectionMatrix(); }
  }
  /** 0: seen from the side of the pitch. 1: from right above it: no roof, no haze, and the paint turned to be read, unless the floor lies on its side. */
  above(k: number, lying = false): void {
    const f = this.scene.fog as THREE.FogExp2, high = k > 0.2, turned = k > 0.5 && !lying ? 1 : 0, map = this.paint[turned]; f.density = HAZE.low + (HAZE.above - HAZE.low) * k;
    if (this.ground.map !== map) { this.ground.map = map; this.under.value = this.ruin[turned]; } if (this.roof[0].visible === high) for (const o of this.roof) o.visible = !high; this.high = high; this.hall.group.visible = !high; if (TV) this.crowd.shown = !high; this.near.visible = k > 0.6;
  }
  private flags: WebGLSync[] = []; private readonly queue = new Queue(LIGHT); private asking = 0;
  /** `ask` ran since the last refresh; on a phone, when it could not, the chip is not heard either: a finger is landing. */
  private heard = true; private deaf = false;
  /** The chip still has enough to do. One more in the queue would only show the buttons later: see `Queue`. */
  get busy(): boolean {
    if (this.lost) return false;
    this.deaf = LIGHT && !this.heard && this.asking > 0; this.heard = false; this.look();
    if (this.deaf) while (this.flags.length && this.queue.assume(performance.now())) (this.renderer.getContext() as WebGL2RenderingContext).deleteSync(this.flags.shift()!);
    const wait = this.queue.waits(performance.now()); if (this.flags.length > this.queue.length) this.forget(); return wait;
  }
  /** Which images the chip is done with. */
  private look(): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    while (this.flags.length && gl.getSyncParameter(this.flags[0], gl.SYNC_STATUS) === gl.SIGNALED) { gl.deleteSync(this.flags.shift()!); this.queue.done(performance.now(), this.deaf); }
  }
  /** Looks again between two refreshes: only then is it known how long an image takes. */
  private readonly ask = (): void => { this.asking = 0; this.heard = true; if (this.lost) return; this.look(); if (this.flags.length) this.asking = window.setTimeout(this.ask, 1); };
  private forget(): void { const gl = this.renderer.getContext(); for (const f of this.flags) (gl as WebGL2RenderingContext).deleteSync(f); this.flags = []; this.queue.clear(); }
  render(): void {
    if (this.lost) { this.forget(); return; }
    this.prepare();
    DIALS.view.value = 2 * Math.tan((this.camera.fov * Math.PI) / 360);
    if (this.quality === 'high' || !LIGHT) this.composer.render(); else this.renderer.render(this.scene, this.camera);
    // The bench and the other test pages draw without asking first: they do not pile up flags.
    if (this.flags.length > 2) this.forget();
    const gl = this.renderer.getContext() as WebGL2RenderingContext, flag = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); if (!flag) return;
    this.flags.push(flag); this.queue.sent(performance.now()); if (!this.asking) this.asking = window.setTimeout(this.ask, 1);
  }
}
