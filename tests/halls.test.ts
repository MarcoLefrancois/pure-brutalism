import { describe, expect, it } from 'vitest';
import { cast, hall, ROOMS } from '../src/game/foundry';
import { STUFF } from '../src/game/ground';
import { HOUSES, type Club } from '../src/game/houses';

const CLUBS = Object.keys(HOUSES) as Club[], GOALS = ['goal', 'goalAnvil', 'goalIronport', 'goalVespera', 'goalValkyrion', 'goalTarragona'] as const, RATE = 24000;
const light = (hex: number) => 0.2126 * (hex >> 16) + 0.7152 * ((hex >> 8) & 255) + 0.0722 * (hex & 255);
/** Share of the energy above `hz`, with a filter of one pole. */
function above(d: Float32Array, hz: number): number { const a = 1 - Math.exp((-2 * Math.PI * hz) / RATE); let x = 0, y = 0, high = 0, all = 0; for (const v of d) { x += a * (v - x); y += a * (x - y); high += (v - y) ** 2; all += v * v; } return high / all; }

describe('an arena for each club', () => {
  it('is made of something of its own', () => { for (const of of [(c: Club) => HOUSES[c].air.matter, (c: Club) => String(HOUSES[c].air.fire[0]), (c: Club) => HOUSES[c].air.neon, (c: Club) => ROOMS[c].join()]) expect(new Set(CLUBS.map(of)).size).toBe(CLUBS.length); });
  it('leaves the Iron Boiler as it was: blind tests are played there', () => { const { air } = HOUSES.BOILERMEN; expect(air).toMatchObject({ matter: 'plate', sun: [0xfff0da, 3.1], sky: [0x9aa9b4, 0x2c2622, 1.1], fire: [0xc85a1c, 1, 1], coats: {} }); expect(air.falls).toBeUndefined(); });
  it('is never much darker nor brighter than the Iron Boiler', () => { const lit = (c: Club) => light(HOUSES[c].air.sun[0]) * HOUSES[c].air.sun[1], own = lit('BOILERMEN'); for (const c of CLUBS) { expect(lit(c) / own).toBeGreaterThan(0.75); expect(lit(c) / own).toBeLessThan(1.15); } });
  it('never turns a floor so pale that a man in white is lost on it', () => { for (const s of Object.values(STUFF)) expect(0.2126 * s.tone[0] + 0.7152 * s.tone[1] + 0.0722 * s.tone[2]).toBeLessThanOrEqual(1.04); });
  it('answers a goal with a voice of its own, low, and never shrill', () => {
    const l = GOALS.map((n) => cast(n, 0, RATE)); for (const d of [...l, cast('alarm', 0, RATE), cast('pile', 0, RATE)]) { expect(d.every(Number.isFinite)).toBe(true); expect(above(d, 2000)).toBeLessThan(0.12); }
    for (let i = 0; i < l.length; i++) for (let k = i + 1; k < l.length; k++) { let same = 0, a = 0, b = 0; for (let n = 0; n < Math.min(l[i].length, l[k].length); n++) { same += l[i][n] * l[k][n]; a += l[i][n] ** 2; b += l[k][n] ** 2; } expect(Math.abs(same) / Math.sqrt(a * b)).toBeLessThan(0.75); }
  });
  it('echoes in its own way', () => { const tail = (c: Club) => { const [d] = hall(RATE, c); let e = 0; for (let i = Math.floor(0.4 * RATE); i < d.length; i++) e += d[i] ** 2; return e; }; expect(tail('ANVIL')).toBeGreaterThan(tail('BOILERMEN') * 1.5); expect(tail('VESPERA')).toBeLessThan(tail('BOILERMEN') / 2); });
});
