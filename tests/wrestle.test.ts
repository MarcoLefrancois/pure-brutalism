import { describe, expect, it } from 'vitest';
import { defaultTuning } from '../src/core/tuning';
import { floored } from '../src/game/foundry';
import { loudest } from '../src/game/lent';
import { FLIGHT, peeled, STUCK, taken, type Move } from '../src/game/wrestle';

const MOVES: Move[] = ['spear', 'clothesline', 'crush'], TICK = 1 / 60;
/** The last of his time on the floor is spent getting up. */
const LYING = (defaultTuning.heavyDownTicks - 26) * TICK;
/** For the Wall Crush: he meets the wall a sixth of a second after the blow. */
const at = (m: Move, t: number) => taken(m, t, m === 'crush' ? t - 0.16 : -1);

describe('Wrestling moves, on trial', () => {
  it('fit in the time the rules leave a man on the floor, with a moment to lie there', () => { for (const m of MOVES) expect(FLIGHT[m] + (m === 'crush' ? 0.16 : 0) + 0.2, m).toBeLessThan(LYING); });
  it('start standing and end on the floor, once', () => { for (const m of MOVES) { expect(at(m, 0).y, m).toBeGreaterThan(0.9); let falls = 0, was = false; for (let t = 0; t < LYING; t += TICK) { const s = at(m, t); if (s.down && !was) falls++; was = s.down; expect(s.y, `${m} ${t}`).toBeGreaterThan(0.17); } expect(falls, m).toBe(1); expect(was, m).toBe(true); } });
  it('never jump in height from one tick to the next', () => { for (const m of MOVES) for (let t = TICK; t < LYING; t += TICK) expect(Math.abs(at(m, t).y - at(m, t - TICK).y), `${m} ${t.toFixed(2)}`).toBeLessThan(0.17); });
  it('a Clothesline goes three quarters round, always the same way', () => { let was = 0; for (let t = TICK; t < FLIGHT.clothesline; t += TICK) { const s = taken('clothesline', t).spin!; expect(s).toBeLessThan(was); was = s; } expect(was).toBeLessThan(-4.2); });
  it('leaves him on the wall, then where the rules have put him', () => { expect(peeled(-1)).toBe(1); expect(peeled(0)).toBe(0); expect(peeled(STUCK)).toBe(0); expect(peeled(FLIGHT.crush)).toBe(1); });
  it('has three floors to choose from, as loud as one another', () => { const l = (['slab', 'plates', 'boards'] as const).map((k) => loudest(floored(k), 48000)); for (const v of l) expect(Math.abs(20 * Math.log10(v / l[0]))).toBeLessThan(3); });
});
