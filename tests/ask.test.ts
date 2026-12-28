import { describe, expect, it } from 'vitest';
import { crew } from '../src/core/purse';
import { start } from '../src/core/season';
import { paying } from '../src/game/ask';
import { leavers, lots, wares } from '../src/game/choices';
import { buying } from '../src/game/market';
import { parting } from '../src/game/sell';

const rich = () => { const s = start(0); s.purse.fill(9000); return s; };

describe('the question before what cannot be taken back', () => {
  it('says what is left once it is paid', () => expect(paying(3757, 300)).toEqual([['Cost', '300'], ['Credits', '3,757 › 3,457']]));
  it('names the man who comes, the one who goes, and the price', () => {
    const s = rich(), on = wares(s)[0], out = leavers(s, 0, on).find((l) => !l.no)!, q = buying(s, 0, on, out.man, false, () => {});
    expect(q.head).toContain(on.man.name!); expect(q.text).toContain(out.man.name!); expect(q.text).toContain('Nothing is paid back'); expect(q.go).toContain(on.price.toLocaleString('en-US')); expect(q.lost).toBeFalsy();
  });
  it('waits on BACK when a man is sold', () => {
    for (let day = 0; day < 10; day++) {
      const s = rich(); s.day = day; const lot = lots(s).find((l) => !l.no && typeof l.bid !== 'string'); if (!lot || typeof lot.bid === 'string') continue;
      const q = parting(s, 0, lot.man, lot.bid, () => {}); expect(q.lost).toBe(true); expect(q.head).toBe(`Sell ${lot.man.name}?`); expect(crew(s, 0)).toContainEqual(expect.objectContaining({ name: lot.man.name })); return;
    }
    throw new Error('nobody to sell on any day');
  });
});
