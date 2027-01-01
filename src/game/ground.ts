import { SHUTTERS } from '../core/match';
import type { Matter } from './houses';

/** What each arena is poured, welded or frozen from: its floor, and the wall behind the far terrace. The plate of the Iron Boiler is painted in `stage.ts`. */
type G = CanvasRenderingContext2D; type Dice = () => number;
interface Stuff {
  /** How a grey of the paint leans, red, green, blue. */ tone: [number, number, number];
  /** Inside the wheel of the emblem. */ hollow: string;
  /** Welded plates keep their seams and rivets. */ seams: boolean;
  /** The bare floor, under every line of paint. */ lay: (g: G, W: number, H: number, S: number, rnd: Dice) => void;
  /** What lies on top of the paint. */ finish: (g: G, W: number, H: number, S: number, rnd: Dice) => void;
  /** What gives light of its own, laid last: no shadow of the walls falls on it. */ glow?: (g: G, W: number, H: number, S: number, rnd: Dice) => void;
}
const tint = (t: Stuff['tone'], v: number, a = 1) => `rgba(${Math.round(v * t[0])},${Math.round(v * t[1])},${Math.round(v * t[2])},${a})`;
const blot = (g: G, x: number, y: number, r: number, c: string, a: number) => { const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, `rgba(${c},${a})`); d.addColorStop(1, `rgba(${c},0)`); g.fillStyle = d; g.fillRect(x - r, y - r, r * 2, r * 2); };
/** A line that wanders, as ice and concrete split. */
function split(g: G, x: number, y: number, step: number, n: number, rnd: Dice): void { let a = rnd() * 7; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < n; i++) { a += (rnd() - 0.5) * 1.1; x += Math.cos(a) * step; y += Math.sin(a) * step; g.lineTo(x, y); } g.stroke(); }
/** Something that creeps in from the four walls and never reaches the middle. */
function creep(g: G, W: number, H: number, S: number, rnd: Dice, c: string, n: number, far: number, a: number): void {
  for (let i = 0; i < n; i++) { const along = rnd(), deep = far * S * rnd() ** 2.2, r = S * (0.25 + rnd() * 1.1), long = rnd() < W / (W + H), x = long ? along * W : rnd() < 0.5 ? deep : W - deep, y = long ? (rnd() < 0.5 ? deep : H - deep) : along * H; blot(g, x, y, r, c, a * (0.4 + rnd() * 0.6)); }
}
/** How far the lanes of the shutters are from the middle, in metres. */
const LANE = Math.abs(SHUTTERS[0].y);
const CONCRETE: Stuff['tone'] = [1.02, 1.03, 1.07], HULL: Stuff['tone'] = [0.72, 0.95, 0.95], VAULT: Stuff['tone'] = [0.74, 0.71, 0.88], ICE: Stuff['tone'] = [0.68, 0.9, 1.12], BRICKS: Stuff['tone'] = [0.98, 0.83, 0.76], GLASS: Stuff['tone'] = [0.76, 0.88, 0.98], ALLOY: Stuff['tone'] = [0.92, 0.99, 1.02], SAND: Stuff['tone'] = [1.02, 0.97, 0.93], SCRAP: Stuff['tone'] = [1.02, 0.98, 0.9], BUNKER: Stuff['tone'] = [1.05, 1.02, 0.94], SLAB: Stuff['tone'] = [1, 1, 0.97], KEYS: Stuff['tone'] = [0.95, 0.97, 1];
/** What was left of the paint on the containers: rust, blue, green, bare steel. Nearly grey, or a man would be lost on one of them. */
const FADED: Stuff['tone'][] = [[1.24, 0.86, 0.68], [0.78, 0.97, 1.16], [0.84, 1.04, 0.86], [1, 0.99, 0.95], [1.1, 0.92, 0.8]];

/** The slabs of the Assembly Hall: top and height of a row, and where it is cut. */
const SLABS: readonly (readonly [y: number, h: number, cuts: readonly number[]])[] = [[0, 0.26, [0.12, 0.34, 0.55, 0.81, 1]], [0.26, 0.24, [0.21, 0.42, 0.67, 0.88, 1]], [0.5, 0.24, [0.08, 0.31, 0.58, 0.76, 1]], [0.74, 0.26, [0.18, 0.46, 0.7, 0.93, 1]]];
/** How the sheets of the scrapyard are laid: four rows, none of the same height, and joints that never meet. Left, top, width, height. */
function sheets(W: number, H: number): [number, number, number, number][] {
  const l: [number, number, number, number][] = []; let y = 0;
  for (const [h, cuts] of [[0.27, [0.17, 0.44, 0.71, 0.9, 1]], [0.22, [0.09, 0.31, 0.6, 0.83, 1]], [0.29, [0.22, 0.4, 0.68, 0.93, 1]], [0.22, [0.13, 0.36, 0.53, 0.8, 1]]] as [number, number[]][]) { let x = 0; for (const c of cuts) { l.push([x * W, y * H, (c - x) * W, h * H]); x = c; } y += h; }
  return l;
}
/** The floor of the Pendulum Hall: how many keys lie across the pitch from one cage to the other. The wave of `wave.ts` runs along their joints. */
export const PLATES = 16;
/** Brass of the joints and of the dial. */
const BRASS = '196,152,66';
/** How many frames the floor of the bunker is cast in, from a wall to the middle. */
const FRAMES = 6;

export const STUFF: Record<Exclude<Matter, 'plate'>, Stuff> = {
  /** Poured in long lifts, the grain of the boards still in it, frost along the walls. */
  concrete: {
    tone: CONCRETE, hollow: '#4b4d50', seams: false,
    lay: (g, W, H, S, rnd) => {
      for (let x = 0; x < W; x += 10 * S) for (let y = 0; y < H - 2; y += H / 3) { g.fillStyle = tint(CONCRETE, 80 + rnd() * 14); g.fillRect(x, y, 10 * S, H / 3); for (let b = 0; b < H / 3; b += 0.55 * S) { g.fillStyle = rnd() < 0.5 ? 'rgba(20,22,25,.09)' : 'rgba(200,205,210,.05)'; g.fillRect(x, y + b, 10 * S, 0.5 * S); } }
      for (let i = 0; i < 160; i++) blot(g, rnd() * W, rnd() * H, S * (0.6 + rnd() * 2.6), rnd() < 0.6 ? '28,30,34' : '186,192,198', 0.05 + rnd() * 0.1);
    },
    finish: (g, W, H, S, rnd) => {
      g.strokeStyle = 'rgba(12,13,15,.85)'; g.lineWidth = 0.11 * S; for (let x = 0; x <= W; x += 10 * S) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y <= H + 1; y += H / 3) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      for (let x = 2.5 * S; x < W; x += 5 * S) for (let y = H / 12; y < H; y += H / 6) { g.fillStyle = 'rgba(10,11,13,.7)'; g.beginPath(); g.arc(x, y, 0.13 * S, 0, 7); g.fill(); g.strokeStyle = 'rgba(190,196,202,.22)'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 0.17 * S, 0.4, 2.6); g.stroke(); }
      g.strokeStyle = 'rgba(10,11,13,.5)'; for (let i = 0; i < 9; i++) { g.lineWidth = 1 + rnd() * 2; split(g, rnd() * W, rnd() * H, 0.6 * S, 14, rnd); }
      creep(g, W, H, S, rnd, '206,218,230', 520, 3.6, 0.17);
    },
  },
  /** Ship's plate, laid like bricks, never dry. */
  hull: {
    tone: HULL, hollow: '#35403f', seams: false,
    lay: (g, W, H, S, rnd) => {
      const h = H / 9; for (let r = 0; r < 9; r++) for (let x = -(r % 2) * 3.5 * S; x < W; x += 7 * S) { const rust = rnd() < 0.13; g.fillStyle = rust ? tint([1.12, 0.78, 0.62], 66 + rnd() * 12) : tint(HULL, 64 + rnd() * 22); g.fillRect(x, r * h, 7 * S, h); }
    },
    finish: (g, W, H, S, rnd) => {
      const h = H / 9; for (let r = 0; r < 9; r++) { g.fillStyle = 'rgba(6,10,11,.8)'; g.fillRect(0, r * h - 2, W, 4); g.fillStyle = 'rgba(160,190,188,.16)'; g.fillRect(0, r * h + 2, W, 2); for (let x = -(r % 2) * 3.5 * S; x < W; x += 7 * S) { g.fillStyle = 'rgba(6,10,11,.8)'; g.fillRect(x - 2, r * h, 4, h); for (let q = 0.12; q < 1; q += 0.19) { g.fillStyle = 'rgba(8,11,12,.7)'; g.beginPath(); g.arc(x + 0.28 * S, (r + q) * h, 0.07 * S, 0, 7); g.arc(x - 0.28 * S, (r + q) * h, 0.07 * S, 0, 7); g.fill(); } } }
      // Water stands wherever a plate has sunk: dark, with a rim of light.
      for (let i = 0; i < 34; i++) { const x = rnd() * W, y = rnd() * H, a = rnd() * 3, parts = 3 + Math.floor(rnd() * 3), at = Array.from({ length: parts }, () => [(rnd() - 0.5) * 2.6 * S, (rnd() - 0.5) * 1.5 * S, S * (0.5 + rnd() * 1.1)] as const);
        const pool = (grow: number, style: string) => { g.fillStyle = style; g.beginPath(); for (const [dx, dy, r] of at) { g.moveTo(x + dx + r + grow, y + dy); g.ellipse(x + dx, y + dy, r + grow, r * 0.62 + grow, a, 0, 7); } g.fill(); };
        pool(0.06 * S, 'rgba(120,170,166,.28)'); pool(0, 'rgba(24,38,39,.72)'); blot(g, x - 0.3 * S, y - 0.2 * S, 0.9 * S, '150,205,200', 0.2); }
    },
  },
  /** Polished dark steel, and the works of a lock let into it. */
  vault: {
    tone: VAULT, hollow: '#33313c', seams: false,
    lay: (g, W, H, S, rnd) => { const q = H / 12; for (let x = 0; x < W; x += q) for (let y = 0; y < H - 2; y += q) { const v = 58 + rnd() * 13; g.fillStyle = tint(VAULT, v); g.fillRect(x, y, q, q); g.fillStyle = tint(VAULT, v + 9); g.fillRect(x + 0.16 * S, y + 0.16 * S, q - 0.32 * S, q - 0.32 * S); } },
    finish: (g, W, H, S, rnd) => {
      const q = H / 12; g.strokeStyle = 'rgba(8,7,12,.8)'; g.lineWidth = 0.08 * S; for (let x = 0; x <= W; x += q) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y <= H; y += q) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      const ring = (r: number, w: number, c: string) => { g.strokeStyle = c; g.lineWidth = w * S; g.beginPath(); g.arc(W / 2, H / 2, r * S, 0, 7); g.stroke(); };
      ring(12.4, 0.5, 'rgba(10,9,15,.62)'); ring(12.75, 0.07, 'rgba(176,164,212,.34)'); ring(20, 0.7, 'rgba(10,9,15,.55)'); ring(20.45, 0.07, 'rgba(176,164,212,.28)');
      for (let i = 0; i < 24; i++) { g.save(); g.translate(W / 2, H / 2); g.rotate((i * Math.PI) / 12); g.fillStyle = 'rgba(10,9,15,.55)'; g.fillRect(12.7 * S, -0.34 * S, (i % 2 ? 2.2 : 7) * S, 0.68 * S); g.fillStyle = 'rgba(176,164,212,.2)'; g.fillRect(12.7 * S, -0.34 * S, (i % 2 ? 2.2 : 7) * S, 0.06 * S); g.restore(); }
      for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(190,182,214,${0.04 + rnd() * 0.08})`; g.lineWidth = 1; const x = rnd() * W, y = rnd() * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 6 * S, y + (rnd() - 0.5) * 6 * S); g.stroke(); }
    },
  },
  /** One sheet of ice, cut by every boot that crossed it. */
  ice: {
    tone: ICE, hollow: '#41525f', seams: false,
    lay: (g, W, H, S, rnd) => { g.fillStyle = tint(ICE, 68); g.fillRect(0, 0, W, H); for (let i = 0; i < 320; i++) blot(g, rnd() * W, rnd() * H, S * (1 + rnd() * 5), rnd() < 0.55 ? '26,44,60' : '150,186,206', 0.05 + rnd() * 0.12); },
    finish: (g, W, H, S, rnd) => {
      for (let i = 0; i < 30; i++) { const x = rnd() * W, y = rnd() * H, w = 0.7 + rnd() * 2; g.strokeStyle = `rgba(206,230,242,${0.16 + rnd() * 0.24})`; g.lineWidth = w; split(g, x, y, S, 7 + Math.floor(rnd() * 12), rnd); }
      for (let i = 0; i < 620; i++) { const x = rnd() * W, y = rnd() * H, a = rnd() * 7, l = S * (0.5 + rnd() * 2.6); g.strokeStyle = `rgba(214,234,244,${0.05 + rnd() * 0.13})`; g.lineWidth = 0.8 + rnd() * 1.4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + S * 0.3, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
      creep(g, W, H, S, rnd, '196,218,232', 700, 3, 0.15);
    },
  },
  /** Firebrick, still hot along the walls. */
  brick: {
    tone: BRICKS, hollow: '#4c3e36', seams: false,
    lay: (g, W, H, S, rnd) => { const h = H / 20, l = W / 34; g.fillStyle = '#150f0c'; g.fillRect(0, 0, W, H); for (let r = 0; r < 20; r++) for (let x = -(r % 2) * 0.5 * l; x < W; x += l) { const v = 58 + rnd() * 20; g.fillStyle = tint(BRICKS, v); g.fillRect(x + 2.5, r * h + 2.5, l - 5, h - 5); g.fillStyle = tint(BRICKS, v + 12, 0.5); g.fillRect(x + 2.5, r * h + 2.5, l - 5, 3); } for (let i = 0; i < 120; i++) blot(g, rnd() * W, rnd() * H, S * (0.5 + rnd() * 2), '16,10,8', 0.1 + rnd() * 0.18); },
    finish: () => {},
    glow: (g, W, H, S, rnd) => {
      const h = H / 20, l = W / 34, hot = (x: number, y: number) => Math.max(0, 1 - Math.min(x, W - x, y, H - y) / (3.4 * S));
      for (let r = 0; r <= 20; r++) for (let x = -(r % 2) * 0.5 * l; x < W; x += l) { const k = hot(Math.max(1, x), r * h) * (0.45 + rnd() * 0.55); if (k < 0.08) continue; g.fillStyle = `rgba(255,${Math.round(96 + 90 * k)},36,${0.85 * k})`; g.fillRect(x, r * h - 2.5, l, 5); g.fillRect(x - 2.5, r * h, 5, h); }
      creep(g, W, H, S, rnd, '255,106,26', 300, 2.2, 0.13);
    },
  },
  /** Panes of glass, wet, over circuits that never go out. Two trunks run through the lanes of the shutters, from one cage to the other. */
  glass: {
    tone: GLASS, hollow: '#2f3a42', seams: false,
    lay: (g, W, H, _S, rnd) => { const q = H / 6; for (let x = 0; x < W; x += q) for (let y = 0; y < H - 2; y += q) { const v = 62 + rnd() * 9, d = g.createLinearGradient(x, y, x + q, y + q); d.addColorStop(0, tint(GLASS, v + 12)); d.addColorStop(0.45, tint(GLASS, v)); d.addColorStop(1, tint(GLASS, v + 4)); g.fillStyle = d; g.fillRect(x, y, q, q); } },
    finish: (g, W, H, S, rnd) => {
      const q = H / 6; for (const [o, w, c] of [[0, 0.1, 'rgba(6,9,12,.85)'], [0.09, 0.035, 'rgba(190,220,234,.26)']] as const) { g.strokeStyle = c; g.lineWidth = w * S; for (let x = 0; x <= W; x += q) { g.beginPath(); g.moveTo(x + o * S, 0); g.lineTo(x + o * S, H); g.stroke(); } for (let y = 0; y <= H + 1; y += q) { g.beginPath(); g.moveTo(0, y + o * S); g.lineTo(W, y + o * S); g.stroke(); } }
      // Rain that has not run off: a skin of water, and beads.
      for (let i = 0; i < 90; i++) blot(g, rnd() * W, rnd() * H, S * (0.6 + rnd() * 2.2), rnd() < 0.5 ? '14,22,30' : '176,208,224', 0.05 + rnd() * 0.09);
      for (let i = 0; i < 900; i++) { const x = rnd() * W, y = rnd() * H, r = S * (0.02 + rnd() * 0.05); g.fillStyle = 'rgba(8,12,16,.4)'; g.beginPath(); g.arc(x, y + r * 0.5, r, 0, 7); g.fill(); g.fillStyle = 'rgba(214,236,246,.34)'; g.beginPath(); g.arc(x, y, r * 0.7, 0, 7); g.fill(); }
    },
    glow: (g, W, H, S, rnd) => {
      const p = 0.55 * S, ink = (a: number) => `rgba(134,214,232,${a})`; g.lineCap = g.lineJoin = 'round';
      /** A trace: straight, a bend at forty-five degrees, straight again, and a pad at its end. Wide and faint first, then thin. */
      const trace = (at: [number, number][], a: number, pad = true) => { for (const [w, k] of [[0.24, 0.22], [0.075, 1]]) { g.strokeStyle = ink(a * k); g.lineWidth = w * S; g.beginPath(); at.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); } if (!pad) return; const [x, y] = at[at.length - 1]; g.lineWidth = 0.07 * S; g.strokeStyle = ink(a); g.beginPath(); g.arc(x, y, 0.17 * S, 0, 7); g.stroke(); };
      for (const k of [-1, 1]) {
        const lane = H / 2 + k * LANE * S; for (let i = -2; i <= 2; i++) trace([[0, lane + i * p], [W, lane + i * p]], i ? 0.18 : 0.29, false);
        // What leaves the trunk on its way, towards the wall or towards the middle
        for (let i = 0; i < 26; i++) { const x = (0.03 + 0.94 * ((i + rnd() * 0.7) / 26)) * W, way = rnd() < 0.5 ? -1 : 1, out = rnd() < 0.6 ? k : -k, y = lane + out * 2 * p, bend = (0.6 + rnd() * 1.6) * S, on = (0.8 + rnd() * 3.4) * S; trace([[x, y], [x + way * bend, y + out * bend], [x + way * (bend + on), y + out * bend]], 0.15 + rnd() * 0.11); }
      }
      // Chips under the glass, along the walls: a dark square and its legs
      for (const y of [1.9 * S, H - 1.9 * S]) for (let i = 0; i < 9; i++) { const x = (W * (i + 0.5)) / 9, a = 0.85 * S; g.fillStyle = 'rgba(8,13,17,.6)'; g.fillRect(x - a, y - a * 0.7, a * 2, a * 1.4); g.strokeStyle = ink(0.26); g.lineWidth = 0.05 * S; g.strokeRect(x - a, y - a * 0.7, a * 2, a * 1.4); for (let n = -3; n <= 3; n++) for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x + n * 0.24 * S, y + e * a * 0.7); g.lineTo(x + n * 0.24 * S, y + e * a * 1.05); g.stroke(); } }
    },
  },
  /** Alloy ground until it shines, cut on a slant. Two lines are engraved in it, from one cage to the other: the way a ball goes when it plays every wall. */
  alloy: {
    tone: ALLOY, hollow: '#333b3e', seams: false,
    lay: (g, W, H, _S, rnd) => {
      const l = W / 11, lean = H * 0.3; g.fillStyle = tint(ALLOY, 62); g.fillRect(0, 0, W, H);
      for (let x = -lean; x < W + l; x += l) for (let k = 0; k < 2; k++) { const v = 56 + rnd() * 13, y = (k * H) / 2, a = x + lean * (1 - k / 2), b = x + lean * (0.5 - k / 2), d = g.createLinearGradient(b, y, b + l, y); d.addColorStop(0, tint(ALLOY, v + 34)); d.addColorStop(0.1, tint(ALLOY, v + 14)); d.addColorStop(0.45, tint(ALLOY, v - 4)); d.addColorStop(1, tint(ALLOY, v + 8)); g.fillStyle = d; g.beginPath(); g.moveTo(a, y); g.lineTo(a + l + 1, y); g.lineTo(b + l + 1, y + H / 2 + 1); g.lineTo(b, y + H / 2 + 1); g.fill(); }
    },
    finish: (g, W, H, S, rnd) => {
      const l = W / 11, lean = H * 0.3; for (const [o, w, c] of [[0, 0.07, 'rgba(6,8,9,.8)'], [0.07, 0.03, 'rgba(222,234,238,.3)']] as const) { g.strokeStyle = c; g.lineWidth = w * S; for (let x = -lean; x < W + l; x += l) { g.beginPath(); g.moveTo(x + lean + o * S, 0); g.lineTo(x + o * S, H); g.stroke(); } g.beginPath(); g.moveTo(0, H / 2 + o * S); g.lineTo(W, H / 2 + o * S); g.stroke(); }
      // The grain of the grinder, and the lamps of the roof seen in the steel: painted, so that it costs nothing.
      for (let i = 0; i < 420; i++) { const x = rnd() * W, y = rnd() * H, n = S * (0.6 + rnd() * 3); g.strokeStyle = `rgba(${rnd() < 0.5 ? '232,242,245' : '10,13,15'},${0.03 + rnd() * 0.06})`; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x - (n * lean) / H, y + n); g.stroke(); }
      for (let i = 0; i < 6; i++) { const x = ((i + 0.5) * W) / 6; g.save(); g.translate(x, H * 0.3); g.scale(0.32, 1); blot(g, 0, 0, H * 0.34, '226,238,242', 0.13); g.restore(); }
      // Four walls touched on the way, and each angle is measured.
      const legs = 4, run = W / legs, slope = Math.atan2(H, run); g.lineJoin = 'miter';
      for (const k of [0, 1]) {
        g.beginPath(); g.moveTo(-run / 2, k ? H : 0); for (let i = 0; i <= legs; i++) g.lineTo(run * (i + 0.5), (i + k) % 2 ? 0 : H); g.strokeStyle = 'rgba(8,11,12,.6)'; g.lineWidth = 0.3 * S; g.stroke(); g.strokeStyle = 'rgba(222,240,240,.5)'; g.lineWidth = 0.12 * S; g.stroke();
        for (let i = 0; i < legs; i++) { const x = run * (i + 0.5), up = (i + k) % 2 === 1, y = up ? 0 : H; g.lineWidth = 0.09 * S; for (const r of [1.7, 2.2]) { g.beginPath(); if (up) g.arc(x, y, r * S, slope, Math.PI - slope); else g.arc(x, y, r * S, Math.PI + slope, -slope); g.stroke(); } }
      }
    },
  },
  /** The floor of a cast house: black sand, raked, and the runners cut in it. One spine from cage to cage, ribs that leave it on a slant. The iron in them is cold: nothing glows but the foot of the walls. */
  sand: {
    tone: SAND, hollow: '#302d2b', seams: false,
    lay: (g, W, H, S, rnd) => {
      g.fillStyle = tint(SAND, 50); g.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++) blot(g, rnd() * W, rnd() * H, S * (0.8 + rnd() * 3.4), rnd() < 0.6 ? '16,14,13' : '128,120,112', 0.06 + rnd() * 0.11);
      for (let i = 0; i < 9000; i++) { g.fillStyle = rnd() < 0.55 ? 'rgba(12,10,9,.34)' : 'rgba(178,168,158,.16)'; const q = 1 + rnd() * 2.4; g.fillRect(rnd() * W, rnd() * H, q, q); }
    },
    finish: (g, W, H, S, rnd) => {
      const M = H / 2, hub = 8.4 * S, gap = W / 16, lean = M * 0.62;
      /** A runner: the bank of sand, the trench, the iron that set in it, and the light on one edge. */
      const run = (x: number, y: number, u: number, v: number, w: number) => { for (const [o, k, c] of [[0, 2.1, 'rgba(10,9,8,.6)'], [0, 1.1, 'rgb(96,97,99)'], [-0.26, 0.24, 'rgba(206,208,210,.5)'], [0.3, 0.2, 'rgba(24,23,23,.55)']] as const) { g.strokeStyle = c; g.lineWidth = k * w * S; g.beginPath(); g.moveTo(x, y + o * w * S); g.lineTo(u, v + o * w * S); g.stroke(); } };
      g.lineCap = 'butt';
      // The ribs first, so that the spine closes them. They all lean away from the middle, and stop short of the walls.
      for (const k of [-1, 1]) for (let i = 1; i < 9; i++) { const x = W / 2 + k * i * gap; if (Math.abs(x - W / 2) < hub * 0.72) continue; for (const e of [-1, 1]) run(x, M, x + k * lean * 0.86, M + e * M * 0.86, 0.3); }
      for (const k of [-1, 1]) run(W / 2 + k * hub, M, k < 0 ? 0 : W, M, 0.62);
      // Raked between two casts: thin lines along the runners, and slag where a ladle was knocked
      for (let i = 0; i < 520; i++) { const x = rnd() * W, y = rnd() * H, k = x < W / 2 ? -1 : 1, e = y < M ? -1 : 1, l = S * (0.5 + rnd() * 1.9), a = Math.atan2(e * M, k * lean); g.strokeStyle = rnd() < 0.5 ? 'rgba(8,7,6,.3)' : 'rgba(186,176,166,.1)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
      for (let i = 0; i < 70; i++) { const x = rnd() * W, y = rnd() * H, r = S * (0.06 + rnd() * 0.16); g.fillStyle = 'rgba(9,8,8,.75)'; g.beginPath(); g.ellipse(x + r * 0.3, y + r * 0.4, r * 1.2, r, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(112,110,108,.7)'; g.beginPath(); g.ellipse(x, y, r, r * 0.8, 0, 0, 7); g.fill(); }
      creep(g, W, H, S, rnd, '170,162,154', 260, 2.4, 0.1);
    },
    glow: (g, W, H, S, rnd) => creep(g, W, H, S, rnd, '196,38,18', 420, 1.5, 0.13),
  },
  /** The sides of containers, cut open and laid flat: no two of a colour next to each other, their ribs one way or the other, patched where they gave in. */
  scrap: {
    tone: SCRAP, hollow: '#3a362f', seams: false,
    lay: (g, W, H, S, rnd) => {
      g.fillStyle = '#12100d'; g.fillRect(0, 0, W, H); let last = -1;
      for (const [x, y, w, h] of sheets(W, H)) {
        let c = Math.floor(rnd() * FADED.length); if (c === last) c = (c + 1) % FADED.length; last = c; const v = 60 + rnd() * 9, up = rnd() < 0.36, long = up ? h : w, rib = 0.62 * S;
        g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = tint(FADED[c], v); g.fillRect(x, y, w, h);
        for (let q = 0; q < long; q += rib) { const at = (a: number, b: number, s: string) => { g.fillStyle = s; if (up) g.fillRect(x, y + q + a * S, w, b * S); else g.fillRect(x + q + a * S, y, b * S, h); }; at(0, 0.24, tint(FADED[c], v - 13)); at(0.24, 0.05, tint(FADED[c], v + 24)); at(0.57, 0.05, 'rgba(8,7,6,.4)'); }
        for (let i = 0; i < 9; i++) blot(g, x + rnd() * w, y + rnd() * h, S * (0.4 + rnd() * 1.7), rnd() < 0.65 ? '58,34,20' : '150,142,128', 0.1 + rnd() * 0.16);
        g.restore();
      }
    },
    finish: (g, W, H, S, rnd) => {
      // The frame each sheet was cut from, welded to the next one by somebody in a hurry
      for (const [x, y, w, h] of sheets(W, H)) { g.strokeStyle = 'rgba(9,8,6,.85)'; g.lineWidth = 0.13 * S; g.strokeRect(x, y, w, h); g.strokeStyle = 'rgba(196,186,164,.2)'; g.lineWidth = 0.05 * S; g.strokeRect(x + 0.13 * S, y + 0.13 * S, w - 0.26 * S, h - 0.26 * S); }
      for (let i = 0; i < 15; i++) { const w = S * (0.9 + rnd() * 1.5), h = S * (0.7 + rnd() * 1), v = 62 + rnd() * 12; g.save(); g.translate(rnd() * W, rnd() * H); g.rotate((rnd() - 0.5) * 0.7); g.fillStyle = tint(FADED[i % FADED.length], v); g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = 'rgba(9,8,6,.75)'; g.lineWidth = 0.08 * S; g.strokeRect(-w / 2, -h / 2, w, h); g.fillStyle = 'rgba(9,8,6,.8)'; for (const a of [-1, 1]) for (const b of [-1, 1]) { g.beginPath(); g.arc(a * (w / 2 - 0.17 * S), b * (h / 2 - 0.17 * S), 0.06 * S, 0, 7); g.fill(); } g.restore(); }
      for (let i = 0; i < 260; i++) { const x = rnd() * W, y = rnd() * H, a = rnd() * 7, l = S * (0.3 + rnd() * 1.6); g.strokeStyle = `rgba(${rnd() < 0.5 ? '206,196,174' : '12,10,8'},${0.06 + rnd() * 0.12})`; g.lineWidth = 0.8 + rnd() * 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
      creep(g, W, H, S, rnd, '176,160,128', 460, 2.8, 0.13);
    },
    glow: (g, W, H, S, rnd) => creep(g, W, H, S, rnd, '224,142,26', 260, 1.2, 0.1),
  },
  /** One pour, no joint: frame inside frame, each a little smaller, down to the middle. The boards of the mould left their grain along all four sides, and it turns at every corner. */
  bunker: {
    tone: BUNKER, hollow: '#4a4842', seams: false,
    lay: (g, W, H, S, rnd) => {
      const deep = H / 2 / FRAMES, plank = deep / 5;
      for (let i = 0; i < FRAMES; i++) {
        const o = i * deep, v = i % 2 ? 70 : 84; g.fillStyle = tint(BUNKER, v); g.fillRect(o, o, W - 2 * o, H - 2 * o);
        for (let b = 0; b < 5; b++) { const q = o + (b + 0.5) * plank; if (H - 2 * q <= 0) break; g.strokeStyle = rnd() < 0.5 ? `rgba(22,21,18,${0.05 + rnd() * 0.09})` : `rgba(214,210,196,${0.02 + rnd() * 0.05})`; g.lineWidth = plank * 0.9; g.strokeRect(q, q, W - 2 * q, H - 2 * q); }
      }
      for (let i = 0; i < 170; i++) blot(g, rnd() * W, rnd() * H, S * (0.7 + rnd() * 3), rnd() < 0.6 ? '30,29,25' : '196,192,178', 0.04 + rnd() * 0.08);
    },
    finish: (g, W, H, S, rnd) => {
      const deep = H / 2 / FRAMES;
      // The edge of each frame: a finger's depth, dark on the side of the lamps, pale on the other
      for (let i = 1; i < FRAMES; i++) { const o = i * deep, l = 0.09 * S, x = W - o, y = H - o; for (const [c, d] of [['rgba(16,15,12,.5)', 0], ['rgba(222,218,202,.16)', l]] as const) { g.strokeStyle = c; g.lineWidth = l; g.strokeRect(o + d, o + d, x - o - 2 * d, y - o - 2 * d); } }
      // Where the boards met, cut on the slant, at the four corners
      g.strokeStyle = 'rgba(16,15,12,.34)'; g.lineWidth = 0.06 * S; for (const [x, y] of [[0, 0], [W, 0], [0, H], [W, H]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x ? W - H / 2 : H / 2, H / 2); g.stroke(); }
      for (let i = 0; i < 240; i++) { const x = rnd() * W, y = rnd() * H, a = rnd() * 7, l = S * (0.3 + rnd() * 1.4); g.strokeStyle = `rgba(${rnd() < 0.5 ? '214,210,194' : '16,15,12'},${0.05 + rnd() * 0.09})`; g.lineWidth = 0.8 + rnd() * 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
      // Lime that sweats out along the walls
      creep(g, W, H, S, rnd, '214,210,192', 420, 2.6, 0.13);
    },
  },
  /** The floor of a workshop that nobody has swept: great slabs of concrete, no two rows alike, cracked where something heavy fell. Two rails cross it from cage to cage, for what was built here. */
  slab: {
    tone: SLAB, hollow: '#444543', seams: false,
    lay: (g, W, H, S, rnd) => {
      for (const [y, h, cuts] of SLABS) { let x = 0; for (const c of cuts) { g.fillStyle = tint(SLAB, 72 + rnd() * 17); g.fillRect(x * W, y * H, (c - x) * W + 1, h * H + 1); x = c; } }
      for (let i = 0; i < 230; i++) blot(g, rnd() * W, rnd() * H, S * (0.5 + rnd() * 2.8), rnd() < 0.62 ? '24,25,25' : '182,184,178', 0.05 + rnd() * 0.1);
      for (let i = 0; i < 5200; i++) { g.fillStyle = rnd() < 0.55 ? 'rgba(14,15,15,.24)' : 'rgba(196,198,192,.13)'; const q = 1 + rnd() * 2; g.fillRect(rnd() * W, rnd() * H, q, q); }
    },
    finish: (g, W, H, S, rnd) => {
      for (const [y, h, cuts] of SLABS) for (const [o, w, c] of [[0, 0.12, 'rgba(10,11,11,.85)'], [0.1, 0.03, 'rgba(204,206,200,.24)']] as const) { g.strokeStyle = c; g.lineWidth = w * S; g.beginPath(); g.moveTo(0, y * H + o * S); g.lineTo(W, y * H + o * S); for (const x of cuts) { g.moveTo(x * W + o * S, y * H); g.lineTo(x * W + o * S, (y + h) * H); } g.stroke(); }
      for (const k of [-1, 1]) for (const [o, w, c] of [[0, 0.52, 'rgba(12,13,13,.7)'], [0, 0.2, 'rgba(122,125,124,.9)'], [-0.08, 0.04, 'rgba(222,226,222,.45)']] as const) { g.strokeStyle = c; g.lineWidth = w * S; g.beginPath(); g.moveTo(0, H / 2 + k * H * 0.31 + o * S); g.lineTo(W, H / 2 + k * H * 0.31 + o * S); g.stroke(); }
      // Where something fell: cracks that leave one point, and what broke off there
      for (let i = 0; i < 11; i++) { const x = rnd() * W, y = rnd() * H; blot(g, x, y, S * 1.3, '16,17,17', 0.4); g.strokeStyle = 'rgba(10,11,11,.66)'; for (let k = 0; k < 5; k++) { g.lineWidth = 1 + rnd() * 2.2; split(g, x, y, 0.4 * S, 5 + Math.floor(rnd() * 7), rnd); } for (let k = 0; k < 9; k++) { const r = S * (0.04 + rnd() * 0.1); g.fillStyle = tint(SLAB, 92 + rnd() * 22); g.fillRect(x + (rnd() - 0.5) * 2.4 * S, y + (rnd() - 0.5) * 2.4 * S, r * 1.5, r); } }
      creep(g, W, H, S, rnd, '176,178,170', 420, 3, 0.13);
    },
    glow: (g, W, H, S, rnd) => creep(g, W, H, S, rnd, '134,180,188', 200, 1.1, 0.07),
  },
  /** Graphite steel, brushed, in keys that lie across the pitch, each on its own jack. One in two is cut shorter, as on a piano. Brass in the joints, and a dial engraved at both ends of the halfway line: where the weight would pass. */
  keys: {
    tone: KEYS, hollow: '#3d3f43', seams: false,
    lay: (g, W, H, S, rnd) => {
      const w = W / PLATES;
      for (let i = 0; i < PLATES; i++) { const v = (i % 2 ? 58 : 82) + rnd() * 7; g.fillStyle = tint(KEYS, v); g.fillRect(i * w, 0, w + 1, H); for (let y = 0; y < H; y += 3) { g.fillStyle = rnd() < 0.5 ? `rgba(16,17,19,${rnd() * 0.13})` : `rgba(206,210,216,${rnd() * 0.07})`; g.fillRect(i * w, y, w, 1 + rnd() * 2); } if (i % 2) for (const y of [0, H - 3.4 * S]) { g.fillStyle = tint(KEYS, 82 + rnd() * 6); g.fillRect(i * w, y, w + 1, 3.4 * S); } }
      for (let i = 0; i < 120; i++) blot(g, rnd() * W, rnd() * H, S * (0.6 + rnd() * 2.6), rnd() < 0.6 ? '20,21,24' : '190,194,200', 0.04 + rnd() * 0.07);
    },
    finish: (g, W, H, S, rnd) => {
      const w = W / PLATES, cut = (x: number, y: number, X: number, Y: number) => { for (const [o, l, c] of [[0, 0.17, 'rgba(8,8,9,.88)'], [0, 0.06, `rgba(${BRASS},.75)`], [0.12, 0.03, 'rgba(214,218,222,.24)']] as const) { g.strokeStyle = c; g.lineWidth = l * S; g.beginPath(); g.moveTo(x + (x === X ? o * S : 0), y + (y === Y ? o * S : 0)); g.lineTo(X + (x === X ? o * S : 0), Y + (y === Y ? o * S : 0)); g.stroke(); } };
      for (let i = 1; i < PLATES; i++) cut(i * w, 0, i * w, H); for (let i = 1; i < PLATES; i += 2) for (const y of [3.4 * S, H - 3.4 * S]) cut(i * w, y, (i + 1) * w, y);
      // A pin at each corner of each key
      for (let i = 0; i < PLATES; i++) for (const x of [i * w + 0.42 * S, (i + 1) * w - 0.42 * S]) for (const y of [0.5, 2.9, 4, 30, 31.1, 33.5]) { g.fillStyle = 'rgba(8,8,9,.8)'; g.beginPath(); g.arc(x, y * S, 0.13 * S, 0, 7); g.fill(); g.fillStyle = `rgba(${BRASS},.6)`; g.beginPath(); g.arc(x, y * S, 0.07 * S, 0, 7); g.fill(); }
      // The dial: a tooth every five degrees, a long one every fifteen, on both sides so that neither team has it at its back
      for (const k of [-1, 1]) { const mid = (k * Math.PI) / 2, far = Math.PI / 3.6; for (const [r, l, a] of [[13.6, 0.12, 0.85], [11.2, 0.06, 0.6]] as const) { g.strokeStyle = `rgba(${BRASS},${a})`; g.lineWidth = l * S; g.beginPath(); g.arc(W / 2, H / 2, r * S, mid - far, mid + far); g.stroke(); } for (let i = -10; i <= 10; i++) { const a = mid + (i * Math.PI) / 36, long = i % 5 ? 0.9 : 2.1; g.strokeStyle = `rgba(${BRASS},.85)`; g.lineWidth = (i % 5 ? 0.09 : 0.2) * S; g.beginPath(); g.moveTo(W / 2 + Math.cos(a) * 13.6 * S, H / 2 + Math.sin(a) * 13.6 * S); g.lineTo(W / 2 + Math.cos(a) * (13.6 - long) * S, H / 2 + Math.sin(a) * (13.6 - long) * S); g.stroke(); } }
      creep(g, W, H, S, rnd, '12,12,14', 260, 2.2, 0.2);
    },
  },
};
/** A grey of the paint, as this floor turns it. */
export const greyOf = (m: Matter) => (v: number, a: number) => (m === 'plate' ? `rgba(${v},${v},${v - 2},${a})` : tint(STUFF[m].tone, v, a));

/** The wall behind the far terrace, one tile of 512, and how many tiles it takes across and up. */
export const MASONRY: Record<Exclude<Matter, 'plate'>, { tiles: [number, number]; draw: (g: G, rnd: Dice) => void }> = {
  concrete: { tiles: [9, 2], draw: (g, rnd) => { for (const y of [0, 256]) { const v = 58 + rnd() * 10; g.fillStyle = `rgb(${v},${v + 1},${v + 4})`; g.fillRect(0, y, 512, 256); for (let b = 0; b < 256; b += 21) { g.fillStyle = rnd() < 0.5 ? 'rgba(10,11,13,.13)' : 'rgba(200,206,212,.05)'; g.fillRect(0, y + b, 512, 19); } } g.fillStyle = 'rgba(8,9,11,.85)'; for (const y of [0, 256]) g.fillRect(0, y, 512, 5); g.fillRect(0, 0, 5, 512); for (const x of [128, 384]) for (const y of [64, 192, 320, 448]) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); } for (let i = 0; i < 40; i++) { const x = rnd() * 512, y = rnd() * 400, d = g.createLinearGradient(0, y, 0, y + 110); d.addColorStop(0, 'rgba(206,220,232,.16)'); d.addColorStop(1, 'rgba(206,220,232,0)'); g.fillStyle = d; g.fillRect(x, y, 6 + rnd() * 26, 110); } } },
  hull: { tiles: [12, 2], draw: (g, rnd) => { for (let x = 0; x < 512; x += 32) { const d = g.createLinearGradient(x, 0, x + 32, 0); d.addColorStop(0, '#182022'); d.addColorStop(0.5, '#3c494a'); d.addColorStop(1, '#161d1f'); g.fillStyle = d; g.fillRect(x, 0, 32, 512); } for (let i = 0; i < 70; i++) { const x = rnd() * 512, y = rnd() < 0.5 ? 0 : 256, l = 60 + rnd() * 190, d = g.createLinearGradient(0, y, 0, y + l); d.addColorStop(0, `rgba(118,62,32,${0.2 + rnd() * 0.4})`); d.addColorStop(1, 'rgba(90,46,26,0)'); g.fillStyle = d; g.fillRect(x, y, 5 + rnd() * 24, l); } g.fillStyle = '#0c1112'; g.fillRect(0, 0, 512, 7); g.fillRect(0, 256, 512, 7); } },
  /** Row upon row of deposit boxes. */
  vault: { tiles: [10, 3], draw: (g, rnd) => { g.fillStyle = '#0a0910'; g.fillRect(0, 0, 512, 512); for (let x = 0; x < 512; x += 128) for (let y = 0; y < 512; y += 64) { const v = 38 + rnd() * 16; g.fillStyle = `rgb(${v},${v - 2},${v + 9})`; g.fillRect(x + 4, y + 4, 120, 56); g.fillStyle = 'rgba(190,180,214,.16)'; g.fillRect(x + 4, y + 4, 120, 3); g.fillStyle = '#0a0910'; for (const q of [48, 80]) { g.beginPath(); g.arc(x + q, y + 32, 6, 0, 7); g.fill(); } if (rnd() < 0.12) { g.fillStyle = '#8a1a20'; g.beginPath(); g.arc(x + 108, y + 18, 4, 0, 7); g.fill(); } } } },
  ice: { tiles: [9, 2], draw: (g, rnd) => { for (let x = 0; x < 512; x += 128) for (const y of [0, 256]) { const v = 40 + rnd() * 14; g.fillStyle = `rgb(${v},${v + 13},${v + 24})`; g.fillRect(x, y, 128, 256); } g.fillStyle = '#0b1218'; for (let x = 0; x < 512; x += 128) g.fillRect(x, 0, 5, 512); for (const y of [0, 256]) { g.fillRect(0, y, 512, 5); for (let i = 0; i < 80; i++) { const x = rnd() * 512, l = 20 + rnd() * 130, w = 4 + rnd() * 14, d = g.createLinearGradient(0, y, 0, y + l); d.addColorStop(0, 'rgba(206,230,242,.5)'); d.addColorStop(1, 'rgba(206,230,242,.05)'); g.fillStyle = d; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w / 2, y + l); g.fill(); } } } },
  /** Armour, bolted on. Scorched from below. */
  brick: { tiles: [7, 2], draw: (g, rnd) => { for (let x = 0; x < 512; x += 256) for (const y of [0, 256]) { const v = 46 + rnd() * 12; g.fillStyle = `rgb(${v + 6},${v},${v - 7})`; g.fillRect(x, y, 256, 256); g.strokeStyle = '#0d0906'; g.lineWidth = 9; g.strokeRect(x, y, 256, 256); g.strokeStyle = 'rgba(220,180,140,.14)'; g.lineWidth = 3; g.strokeRect(x + 9, y + 9, 238, 238); g.fillStyle = '#0d0906'; for (const a of [30, 128, 226]) for (const b of [30, 128, 226]) if (a !== 128 || b !== 128) { g.beginPath(); g.arc(x + a, y + b, 9, 0, 7); g.fill(); } } const d = g.createLinearGradient(0, 512, 0, 180); d.addColorStop(0, 'rgba(255,104,28,.34)'); d.addColorStop(1, 'rgba(255,104,28,0)'); g.fillStyle = d; g.fillRect(0, 0, 512, 512); } },
  /** Tall panels, polished like the floor: each takes the light on one edge. */
  alloy: { tiles: [8, 2], draw: (g, rnd) => { for (let x = 0; x < 512; x += 128) { const v = 34 + rnd() * 9, d = g.createLinearGradient(x, 0, x + 128, 0); d.addColorStop(0, `rgb(${v + 44},${v + 50},${v + 53})`); d.addColorStop(0.16, `rgb(${v + 6},${v + 10},${v + 12})`); d.addColorStop(0.7, `rgb(${v - 10},${v - 7},${v - 5})`); d.addColorStop(1, `rgb(${v + 10},${v + 14},${v + 16})`); g.fillStyle = d; g.fillRect(x, 0, 128, 512); g.fillStyle = '#06080a'; g.fillRect(x, 0, 6, 512); } g.fillStyle = '#06080a'; g.fillRect(0, 0, 512, 5); } },
  /** Panes from floor to roof, and the furnaces behind them: a dull red that rises from below. */
  sand: { tiles: [9, 1], draw: (g, rnd) => { const d = g.createLinearGradient(0, 512, 0, 40); d.addColorStop(0, '#8a2412'); d.addColorStop(0.35, '#4a140d'); d.addColorStop(1, '#140a0a'); g.fillStyle = d; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 5; i++) { const x = i * 110 + rnd() * 40, w = 46 + rnd() * 34, y = 120 + rnd() * 150; g.fillStyle = 'rgba(10,7,7,.72)'; g.fillRect(x, y, w, 512 - y); g.fillRect(x + w * 0.3, y - 60, w * 0.4, 70); } for (let i = 0; i < 9; i++) { const x = rnd() * 512; g.fillStyle = 'rgba(226,206,196,.05)'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 34, 0); g.lineTo(x - 90, 512); g.lineTo(x - 124, 512); g.fill(); } g.fillStyle = '#0c0a0a'; for (let x = 0; x < 512; x += 128) g.fillRect(x, 0, 11, 512); for (let y = 0; y < 512; y += 102) g.fillRect(0, y, 512, 9); g.fillStyle = 'rgba(214,190,176,.22)'; for (let x = 0; x < 512; x += 128) g.fillRect(x + 11, 0, 2, 512); } },
  /** The boards of the mould, upright, and one loophole that looks out on nothing. */
  bunker: { tiles: [7, 1], draw: (g, rnd) => { for (let x = 0; x < 512; x += 32) { const v = 66 + rnd() * 16; g.fillStyle = `rgb(${v + 3},${v + 1},${v - 6})`; g.fillRect(x, 0, 32, 512); g.fillStyle = 'rgba(14,13,10,.4)'; g.fillRect(x, 0, 2, 512); } for (let i = 0; i < 60; i++) { const x = rnd() * 512, y = rnd() * 460, l = 40 + rnd() * 130, d = g.createLinearGradient(0, y, 0, y + l); d.addColorStop(0, rnd() < 0.5 ? 'rgba(212,208,190,.15)' : 'rgba(18,17,14,.24)'); d.addColorStop(1, 'rgba(60,58,50,0)'); g.fillStyle = d; g.fillRect(x, y, 5 + rnd() * 22, l); } for (const [m, c] of [[0, '#55534b'], [14, '#34332e'], [30, '#0c0c0a']] as const) { g.fillStyle = c; g.fillRect(156 + m * 1.6, 236 + m, 200 - m * 3.2, 74 - 2 * m); } g.fillStyle = 'rgba(226,222,206,.2)'; g.fillRect(156, 308, 200, 3); } },
  /** Containers stacked by a drunk: their doors, their bars, rust that runs, and sodium from above. */
  scrap: { tiles: [8, 1], draw: (g, rnd) => {
    g.fillStyle = '#0b0a08'; g.fillRect(0, 0, 512, 512); const skin = [[92, 48, 28], [38, 60, 76], [44, 66, 46], [78, 70, 56], [104, 62, 34], [32, 50, 60]];
    for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) for (const wrap of [-512, 0]) {
      const x = ((k * 256 + [0, 74, 28, 110][r]) % 512) + wrap, y = r * 128, [a, b, c] = skin[(r * 2 + k) % skin.length], w = 250, h = 122; g.fillStyle = `rgb(${a},${b},${c})`; g.fillRect(x, y + 3, w, h); g.fillStyle = 'rgba(8,7,5,.34)'; for (let q = 8; q < w; q += 13) g.fillRect(x + q, y + 9, 6, h - 12); g.fillStyle = 'rgba(226,206,170,.15)'; g.fillRect(x, y + 3, w, 5);
      if ((r + k) % 3 === 0) { g.fillStyle = `rgb(${a - 14},${b - 14},${c - 10})`; g.fillRect(x + 4, y + 9, w - 8, h - 12); g.fillStyle = 'rgba(8,7,5,.9)'; g.fillRect(x + w / 2 - 2, y + 6, 4, h - 6); g.fillStyle = 'rgba(190,178,150,.4)'; for (const q of [44, 96, 154, 206]) g.fillRect(x + q, y + 10, 5, h - 16); }
    }
    for (let i = 0; i < 46; i++) { const x = rnd() * 512, y = Math.floor(rnd() * 4) * 128 + 6, l = 24 + rnd() * 84, d = g.createLinearGradient(0, y, 0, y + l); d.addColorStop(0, `rgba(112,58,26,${0.2 + rnd() * 0.35})`); d.addColorStop(1, 'rgba(90,46,22,0)'); g.fillStyle = d; g.fillRect(x, y, 4 + rnd() * 16, l); }
    const d = g.createLinearGradient(0, 0, 0, 330); d.addColorStop(0, 'rgba(255,164,44,.24)'); d.addColorStop(1, 'rgba(255,164,44,0)'); g.fillStyle = d; g.fillRect(0, 0, 512, 512);
  } },
  /** Ribs of raw concrete from floor to roof, stained by what drips from the pipes, and a cold tube between two of them. */
  slab: { tiles: [8, 1], draw: (g, rnd) => {
    g.fillStyle = '#252828'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 26; i++) { const v = 34 + rnd() * 16; g.fillStyle = `rgba(${v},${v + 2},${v + 2},.5)`; g.fillRect(0, i * 20, 512, 18); }
    for (const x of [0, 256]) { const d = g.createLinearGradient(x, 0, x + 96, 0); d.addColorStop(0, '#5c605f'); d.addColorStop(0.6, '#484c4b'); d.addColorStop(0.62, '#262929'); d.addColorStop(1, '#191b1b'); g.fillStyle = d; g.fillRect(x, 0, 96, 512); }
    for (const [y, h] of [[70, 26], [112, 14]]) { const d = g.createLinearGradient(0, y, 0, y + h); d.addColorStop(0, '#6a5548'); d.addColorStop(0.4, '#4a3b32'); d.addColorStop(1, '#17120f'); g.fillStyle = d; g.fillRect(0, y, 512, h); g.fillStyle = '#171412'; for (const x of [40, 170, 296, 426]) g.fillRect(x, y - 3, 9, h + 6); }
    for (let i = 0; i < 34; i++) { const x = rnd() * 512, y = 126 + rnd() * 120, l = 60 + rnd() * 200, d = g.createLinearGradient(0, y, 0, y + l); d.addColorStop(0, `rgba(9,10,10,${0.2 + rnd() * 0.3})`); d.addColorStop(1, 'rgba(9,10,10,0)'); g.fillStyle = d; g.fillRect(x, y, 3 + rnd() * 16, l); }
    const glow = g.createRadialGradient(176, 216, 6, 176, 216, 96); glow.addColorStop(0, 'rgba(190,232,238,.42)'); glow.addColorStop(1, 'rgba(190,232,238,0)'); g.fillStyle = glow; g.fillRect(80, 120, 192, 192); g.fillStyle = '#d8f2f4'; g.fillRect(122, 212, 108, 8);
  } },
  /** Tall plates between thin posts, all at one distance, and a line of brass that runs round the hall. */
  keys: { tiles: [10, 1], draw: (g, rnd) => {
    g.fillStyle = '#1c1e21'; g.fillRect(0, 0, 512, 512); for (let x = 0; x < 512; x += 128) { const v = 40 + rnd() * 8, d = g.createLinearGradient(x, 0, x + 128, 0); d.addColorStop(0, `rgb(${v + 12},${v + 13},${v + 16})`); d.addColorStop(1, `rgb(${v - 6},${v - 5},${v - 2})`); g.fillStyle = d; g.fillRect(x + 12, 0, 104, 512); g.fillStyle = '#0a0b0c'; g.fillRect(x, 0, 12, 512); g.fillStyle = '#6b6f75'; g.fillRect(x + 3, 0, 4, 512); }
    for (const y of [96, 300]) { const d = g.createLinearGradient(0, y - 60, 0, y + 60); d.addColorStop(0, 'rgba(210,162,68,0)'); d.addColorStop(0.5, 'rgba(210,162,68,.36)'); d.addColorStop(1, 'rgba(210,162,68,0)'); g.fillStyle = d; g.fillRect(0, y - 60, 512, 120); g.fillStyle = '#f0cc7c'; g.fillRect(0, y - 3, 512, 6); }
  } },
  /** Racks behind glass: every drawer holds bearings, and says so with a small light. */
  glass: { tiles: [10, 3], draw: (g, rnd) => { g.fillStyle = '#070b0e'; g.fillRect(0, 0, 512, 512); for (let x = 0; x < 512; x += 256) { for (let y = 0; y < 512; y += 64) { const v = 30 + rnd() * 12; g.fillStyle = `rgb(${v},${v + 7},${v + 12})`; g.fillRect(x + 14, y + 5, 228, 54); g.strokeStyle = 'rgba(150,190,204,.3)'; g.lineWidth = 3; for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(x + 48 + n * 46, y + 32, 14, 0, 7); g.stroke(); g.beginPath(); g.arc(x + 48 + n * 46, y + 32, 6, 0, 7); g.stroke(); } g.fillStyle = rnd() < 0.8 ? 'rgba(120,214,232,.8)' : 'rgba(255,134,198,.8)'; g.fillRect(x + 226, y + 26, 6, 12); } g.fillStyle = 'rgba(120,214,232,.22)'; g.fillRect(x + 3, 0, 5, 512); } } },
};
