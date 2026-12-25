import * as THREE from 'three';
import { PLAYABLE } from '../core/invited';
import { CLUB_COLOURS, css } from './colours';
import { EMBLEMS } from './emblems';
import type { Badge } from './houses';

/** The logo of a club is Marco's drawing (emblems.ts, traced from his pictures). In one colour everywhere on the floor and in the text; painted, where there is room for it. */
type Paper = CanvasRenderingContext2D;
const read = (line: string): number[][][] => line.split('|').map((l) => { const n = l.split(' ').map(Number), p: number[][] = []; for (let i = 0; i < n.length; i += 2) p.push([n[i], n[i + 1]]); return p; });
const lines = new Map<string, number[][][]>();
/** The logo in a square of `size` round this point. Under a hundred pixels the rivets and the cracks are only dirt: the plain drawing takes over. */
export function stamp(g: Paper, club: Badge, x: number, y: number, size: number, ink: string): void {
  const how = size < 100 ? 'plain' : 'fine', key = club + how, k = size / 1000; let l = lines.get(key); if (!l) lines.set(key, (l = read(EMBLEMS[club][how])));
  g.save(); g.translate(x, y); g.fillStyle = ink; g.beginPath(); for (const p of l) { p.forEach(([a, b], i) => (i ? g.lineTo(a * k, b * k) : g.moveTo(a * k, b * k))); g.closePath(); } g.fill('evenodd'); g.restore();
}
/** The painted logo, cut out. */
export const painted = (club: Badge): string => `./logos/${club.toLowerCase()}.webp`;
const square = (n: number, draw: (g: Paper) => void): HTMLCanvasElement => { const c = document.createElement('canvas'); c.width = c.height = n; draw(c.getContext('2d')!); return c; };

/** For clubs.css, in the order of PLAYABLE: --crest-0 to --crest-6 are masks, the page gives them their colour; --logo-0 to --logo-6 are the paintings. */
export function paintCrests(root: HTMLElement): void { PLAYABLE.forEach((c, i) => { const club = c.short as Badge; root.style.setProperty(`--crest-${i}`, `url(${square(96, (g) => stamp(g, club, 48, 48, 94, '#fff')).toDataURL()})`); root.style.setProperty(`--logo-${i}`, `url(${new URL(painted(club), document.baseURI).href})`); }); }

/** This element speaks of that club: its colour and its logo follow. Two clubs in a blind test are nobody. */
export function badge<T extends HTMLElement>(e: T, short: string): T { const i = PLAYABLE.findIndex((c) => c.short === short); if (i < 0) delete e.dataset.club; else e.dataset.club = String(i); return e; }

const badges = new Map<string, THREE.Texture>();
/** The plate riveted on a shoulder: dark, with the logo and its ring in the colour of the club. Nobody's in a blind test. */
export function badgeOf(short: string): THREE.Texture | undefined {
  const club = short as Badge; if (!EMBLEMS[club]) return undefined; let t = badges.get(short); if (t) return t;
  const ink = css(CLUB_COLOURS[club]);
  t = new THREE.CanvasTexture(square(128, (g) => { g.fillStyle = '#0b0d10'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 6; g.beginPath(); g.arc(64, 64, 57, 0, 7); g.stroke(); stamp(g, club, 64, 64, 80, ink); }));
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; badges.set(short, t); return t;
}
