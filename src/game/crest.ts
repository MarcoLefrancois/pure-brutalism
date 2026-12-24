import * as THREE from 'three';
import { CLUBS } from '../core/squads';
import { CLUB_COLOURS, css } from './colours';
import { HOUSES, type Club, type House } from './houses';

/** The logo of a club is the emblem of its floor (houses.ts), the only drawing there is of it: one colour, one shape, so that it reads at the size of a letter. */
type Paper = CanvasRenderingContext2D;
/** What the emblem covers, in its own units: each was drawn round the middle of a floor, none is quite centred. */
const spans = new Map<House, [x: number, y: number, size: number]>();
function spanOf(house: House): [number, number, number] {
  let s = spans.get(house); if (s) return s;
  const n = 120, k = 12, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d', { willReadFrequently: true })!; g.translate(n / 2, n / 2); g.fillStyle = '#fff'; house.emblem(g, k);
  const d = g.getImageData(0, 0, n, n).data; let x0 = n, x1 = 0, y0 = n, y1 = 0;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (d[(y * n + x) * 4 + 3] > 60) { x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1); y0 = Math.min(y0, y); y1 = Math.max(y1, y + 1); }
  spans.set(house, (s = [((x0 + x1) / 2 - n / 2) / k, ((y0 + y1) / 2 - n / 2) / k, Math.max(x1 - x0, y1 - y0) / k])); return s;
}
/** The logo in a square of `size` round this point. */
export function stamp(g: Paper, house: House, x: number, y: number, size: number, ink: string): void {
  const [cx, cy, wide] = spanOf(house), S = size / wide; g.save(); g.translate(x - cx * S, y - cy * S); g.fillStyle = ink; house.emblem(g, S); g.restore();
}
const square = (n: number, draw: (g: Paper) => void): HTMLCanvasElement => { const c = document.createElement('canvas'); c.width = c.height = n; draw(c.getContext('2d')!); return c; };

/** For style.css: --crest-0 to --crest-5, in the order of CLUBS. Masks: the page gives them their colour. */
export function paintCrests(root: HTMLElement): void { CLUBS.forEach((c, i) => root.style.setProperty(`--crest-${i}`, `url(${square(128, (g) => stamp(g, HOUSES[c.short as Club], 64, 64, 122, '#fff')).toDataURL()})`)); }

/** This element speaks of that club: its colour and its logo follow. Two clubs in a blind test are nobody. */
export function badge<T extends HTMLElement>(e: T, short: string): T { const i = CLUBS.findIndex((c) => c.short === short); if (i < 0) delete e.dataset.club; else e.dataset.club = String(i); return e; }

const badges = new Map<string, THREE.Texture>();
/** The plate riveted on a shoulder: dark, with the logo and its ring in the colour of the club. Nobody's in a blind test. */
export function badgeOf(short: string): THREE.Texture | undefined {
  const house = HOUSES[short as Club]; if (!house) return undefined; let t = badges.get(short); if (t) return t;
  const ink = css(CLUB_COLOURS[short as Club]);
  t = new THREE.CanvasTexture(square(128, (g) => { g.fillStyle = '#0b0d10'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 6; g.beginPath(); g.arc(64, 64, 57, 0, 7); g.stroke(); stamp(g, house, 64, 64, 74, ink); }));
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; badges.set(short, t); return t;
}
