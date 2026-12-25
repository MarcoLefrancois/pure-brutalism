import { describe, expect, it } from 'vitest';
import { PLAYABLE } from '../src/core/invited';
import { CLUB_COLOURS } from '../src/game/colours';

const light = (c: number) => [16, 8, 0].map((s) => ((c >> s) & 255) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
/** OKLab: a distance in it is close to what the eye sees. */
const lab = (c: number) => {
  const [r, g, b] = light(c), l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
};
const apart = (a: number, b: number) => Math.hypot(...lab(a).map((v, i) => v - lab(b)[i])), lum = (c: number) => { const [r, g, b] = light(c); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const AMBER = 0xffae00, BONE = 0xece4d4, SOOT = 0x101215, all = PLAYABLE.map((c) => [c.short, CLUB_COLOURS[c.short]] as const);
describe('the colours of the clubs', () => {
  it('never pass for one another', () => { all.forEach(([a, x], i) => all.slice(i + 1).forEach(([b, y]) => expect(apart(x, y), `${a} and ${b}`).toBeGreaterThan(0.12))); });
  it('never pass for the clock or for plain text', () => { for (const [a, x] of all) { expect(apart(x, AMBER), `${a} and amber`).toBeGreaterThan(0.12); expect(apart(x, BONE), `${a} and text`).toBeGreaterThan(0.12); } });
  it('can be read in small letters on the board', () => { for (const [a, x] of all) expect((lum(x) + 0.05) / (lum(SOOT) + 0.05), a).toBeGreaterThan(4.5); });
});
