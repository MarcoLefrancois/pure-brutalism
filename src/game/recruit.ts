import * as THREE from 'three';
import type { Build } from '../core/faces';
import { LIGHT } from './device';
import { PLAIN } from './lettering';

/** A recruit on the pitch. Nobody painted him whole: a bare armour of his club, the skin of his face laid on it, then his number and his name. Both pictures come from tools/sculpt/recruits.py. */

/** Whose body each build stands on: the same as BODY in tools/sculpt/recruits.py. */
export const STAND: Record<Build, string> = { heavy: 'forge_two', runner: 'neon_eight', woman: 'frost_eight' };
const SIGN = '~';
/** What a recruit is called where a painted man has the name of his painting. Another face, club, number or name makes another man. */
export const recruit = (look: string, club: string, number: number, name: string): string => [SIGN, look, club, number, name].join('|');
export const isRecruit = (who = ''): boolean => who.startsWith(SIGN);
export function readRecruit(who: string): { look: string; build: Build; club: string; number: number; name: string } { const [, look, club, number, name] = who.split('|'); return { look, build: look.split('-')[0] as Build, club, number: +number, name }; }
/** His armour, then his skin: files of public/sculpt/bank. */
export function filesOf(who: string): [suit: string, skin: string] { const { look, build, club } = readRecruit(who); return [`${build}-${club.toLowerCase()}`, look]; }

const small = LIGHT ? '.s' : '', K = LIGHT ? 0.5 : 1;
async function picture(name: string): Promise<ImageBitmap> { const r = await fetch(`${import.meta.env.BASE_URL}sculpt/bank/${name}${small}.webp`); if (!r.ok) throw new Error(`${name}: ${r.status}`); return createImageBitmap(await r.blob()); }
/** Armours are shared by a team: the last few stay at hand, for the men who come after. */
const suits = new Map<string, Promise<ImageBitmap>>();
function armour(name: string): Promise<ImageBitmap> {
  let s = suits.get(name); if (s) return s;
  suits.set(name, (s = picture(name))); s.catch(() => suits.delete(name)); if (suits.size > 6) suits.delete(suits.keys().next().value!); return s;
}
/** Where each piece of skin lies in its file, its size, and where it goes: CUT in tools/sculpt/recruits.py. Pixels of a painting 2048 wide, as everything below. */
const CUT = [[0, 0, 684, 268, 1364, 640], [684, 0, 342, 470, 1706, 0], [0, 268, 136, 118, 110, 790], [136, 268, 262, 76, 130, 0]];
/** Middle and height of what is stencilled: chest, back, then the name, how wide it may be, and its ink. A name lies on steel in black, on cloth in bone white. */
const HEAVY = { chest: [256, 197, 94], back: [769, 193, 90], name: [768, 107, 27, 152], ink: '#1c1d1e' }, LIGHT_ARMOUR = { chest: [266, 158, 88], back: [769, 179, 94], name: [761, 46, 36, 144], ink: '#c6cacb' }, BONE = '#d9d5c8';
function stencil(g: CanvasRenderingContext2D, text: string, [x, y, high]: readonly number[], ink: string, wide = Infinity, cut = 0): void {
  g.save(); g.scale(K, K); g.translate(x, y); g.scale(-1, 1); // The painting of a body is laid out in a mirror.
  g.font = `900 ${high / 0.7}px ${PLAIN}`; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = ink; g.globalAlpha = 0.9;
  const w = g.measureText(text).width, squeeze = Math.min(1, wide / w); g.scale(squeeze, 1); let at = -w / 2;
  for (const c of text) {
    const step = g.measureText(c).width;
    if (!cut) g.fillText(c, at, high / 2);
    else for (const [from, to] of [[at - 2, at + (step - cut) / 2], [at + (step + cut) / 2, at + step + 2]]) { g.save(); g.beginPath(); g.rect(from, -high, to - from, high * 2); g.clip(); g.fillText(c, at, high / 2); g.restore(); }
    at += step;
  }
  g.restore();
}
/** The painting of a recruit. It fails when one of the two pictures does. */
export async function dressed(who: string): Promise<THREE.Texture> {
  const { build, number, name } = readRecruit(who), [suit, skin] = filesOf(who), [steel, flesh] = await Promise.all([armour(suit), picture(skin)]), at = build === 'heavy' ? HEAVY : LIGHT_ARMOUR;
  const c = document.createElement('canvas'); c.width = 2048 * K; c.height = 1024 * K; const g = c.getContext('2d', { alpha: false })!; g.drawImage(steel, 0, 0);
  for (const [sx, sy, w, h, x, y] of CUT) g.drawImage(flesh, sx * K, sy * K, w * K, h * K, x * K, y * K, w * K, h * K); flesh.close();
  for (const spot of [at.chest, at.back]) stencil(g, String(number), spot, BONE, 116, 6); stencil(g, name.toUpperCase(), at.name, at.ink, at.name[3]);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; return map;
}
