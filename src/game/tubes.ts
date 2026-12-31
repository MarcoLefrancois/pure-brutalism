import { ARENA } from '../core/match';

type G = CanvasRenderingContext2D;
/** The lines of the floor that some arenas light from inside. The paint (`floorArt` in stage.ts) and the light follow the same paths, so that a tube never leaves its line. `S`: dots per metre. */
export interface Lines { /** Round the emblem. */ ring(): void; /** The wide circle. */ yard(): void; /** In front of the cage, `k`: -1 the left one, 1 the right one. */ box(k: number): void; /** `q`: -1 the far wall, 1 the near one. */ corner(k: number, q: number): void }
export function lines(g: G, S: number): Lines {
  const W = ARENA.halfX * 2 * S, H = ARENA.halfY * 2 * S, at = (k: number, d: number) => (k < 0 ? d * S : W - d * S), down = (q: number, d: number) => (q < 0 ? d * S : H - d * S);
  return {
    ring: () => g.arc(W / 2, H / 2, 5.7 * S, 0, 7), yard: () => g.arc(W / 2, H / 2, 8.1 * S, 0, 7),
    box: (k) => { g.moveTo(at(k, 0), H / 2 - 8.6 * S); g.lineTo(at(k, 9.4), H / 2 - 8.6 * S); g.lineTo(at(k, 9.4), H / 2 + 8.6 * S); g.lineTo(at(k, 0), H / 2 + 8.6 * S); },
    corner: (k, q) => { g.moveTo(at(k, 0.9), down(q, 8)); g.lineTo(at(k, 0.9), down(q, 3.2)); g.lineTo(at(k, 3.2), down(q, 0.9)); g.lineTo(at(k, 15), down(q, 0.9)); },
  };
}

/** Colours of the light: `club` round the emblem and in front of the cages, `yard` on the wide circle and in the corners. */
export interface Tubes { club: string; yard: string }
/** How far a tube lights the steel around it, in metres from side to side, and in how many strokes: laid one over the other, from the widest to the thinnest, they fade without the blur of a canvas, which not every browser has. */
const HALO = { wide: 3.4, strokes: 14, each: 0.036 };
/** What the floor gives of light: black, then the tubes and what they throw around them. */
export function glowing(g: G, S: number, { club, yard }: Tubes): void {
  const to = lines(g, S); g.fillStyle = '#000'; g.fillRect(0, 0, ARENA.halfX * 2 * S, ARENA.halfY * 2 * S); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round';
  const tube = (color: string, width: number, power: number, path: () => void) => {
    const stroke = (w: number, a: number) => { g.globalAlpha = a * power; g.lineWidth = w * S; g.beginPath(); path(); g.stroke(); }; g.strokeStyle = color;
    for (let i = 0; i < HALO.strokes; i++) stroke(width + (HALO.wide - width) * (1 - i / HALO.strokes) ** 1.8, HALO.each);
    stroke(width * 1.5, 0.35); stroke(width, 0.6);
  };
  // The wide circle has the colour of the ring under the man on the ball: it stays the weaker of the two.
  tube(club, 0.15, 1, to.ring); tube(yard, 0.13, 0.6, to.yard);
  for (const k of [-1, 1]) { tube(club, 0.17, 1, () => to.box(k)); for (const q of [-1, 1]) tube(yard, 0.17, 0.8, () => to.corner(k, q)); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
}
