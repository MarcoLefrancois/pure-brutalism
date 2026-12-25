import { describe, expect, it } from 'vitest';
import { createMatch, faceOff } from '../src/core/match';
import { play } from '../src/core/session';
import { BOILERMEN, CLUBS, VALKYRION, VESPERA } from '../src/core/squads';

describe('the balance of the clubs', () => {
  it('takes half of Pack Mentality from the Boilermen, and nothing from anybody else', () => { for (const c of CLUBS) expect(c.might, c.short).toBe(c === BOILERMEN ? 0.5 : undefined); });
  it('leaves two men on the carrier to Vespera alone, unless a club trails', () => { for (const c of CLUBS) expect(!!c.style!.press, c.short).toBe(c === VESPERA); expect(VALKYRION.style!.trailing!.press).toBeUndefined(); });
  // A wide net, for 80 matches a club leave a margin of eleven points: it catches a club that breaks, not one that drifts. The fine measure is in intent/club-balance/plan.md.
  it('leaves every club a fair chance', { timeout: 180_000 }, () => {
    const won = CLUBS.map(() => 0); let n = 0;
    for (let s = 0; s < 8; s++) for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if (i !== j) { const m = faceOff(createMatch(90_000_00 + s * 100 + i * 6 + j, [CLUBS[i], CLUBS[j]])); while (m.phase !== 'over') play(m); const d = Math.sign(m.score[0] - m.score[1]); won[i] += (1 + d) / 2; won[j] += (1 - d) / 2; n++; }
    for (const [i, w] of won.entries()) { const rate = w / (n / 3); expect(rate, `${CLUBS[i].short} ${rate}`).toBeGreaterThan(0.28); expect(rate, `${CLUBS[i].short} ${rate}`).toBeLessThan(0.75); }
  });
});
