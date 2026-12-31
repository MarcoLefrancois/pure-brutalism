import { describe, expect, it } from 'vitest';
import { buy, crew } from '../src/core/purse';
import { close, enter, isFinal, mine, next, over, sheet, start, type Club, type Season, type Sheet } from '../src/core/season';
import { give, twin, unclaimed, worth } from '../src/core/gear';
import { choose, waiting } from '../src/core/relief';
import { overall } from '../src/core/overall';
import { IMPLANTS } from '../src/core/squads';
import { candidates, gainsMost, note, pieceOf, veteranOf } from '../src/game/ceremony';

const score = (o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [10, 0], ...o });
const year = (s: Season): Season => { while (!over(s)) { if (mine(s)) { enter(s, score({ spent: [Object.fromEntries(crew(s, s.club ?? 0).slice(0, 9).map((p) => [p.number, 50])), {}] }), true); close(s, ...(isFinal(s) ? [] : [score(), score()])); } else close(s, score()); } return s; };
/** Every ceremony of a career where I fit whoever I can. */
function* ceremonies(seed: number, me: Club, years: number): Generator<Season> {
  let s = start(seed, me); for (let y = 0; y < years; y++) {
    s.purse[me] = 99999; for (const deal of ['fit', 'second'] as const) for (const p of crew(s, me)) buy(s, me, deal, p.number); s = next(year(s), y); for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number);
    for (let g = unclaimed(s); g; g = unclaimed(s)) { yield s; give(s, g, g.number); }
  }
}

describe('what an implant is worth to a man', () => {
  it('is what he becomes when he gets it, first or second, and the season does not move', () => {
    let seen = 0, twins = 0; for (const me of [0, 3] as Club[]) for (const s of ceremonies(3 + me, me, 7)) {
      const open = unclaimed(s)!, two = twin(s, open), was = JSON.stringify(s); if (two) twins++;
      for (const g of two ? [open, two] : [open]) for (const h of candidates(s, g)) {
        const t = structuredClone(s); give(t, t.gear![s.gear!.indexOf(g)], h.man.number); const then = crew(t, me).find((p) => p.number === h.man.number)!; expect(h.now).toBe(overall(then)); for (const m of h.moves) expect(m.now).toBe(then.attr[m.key]); expect(h.moves.length).toBeGreaterThan(0); expect(h.moves.map((m) => m.by)).toEqual(h.moves.map((m) => m.by).sort((a, b) => b - a)); seen++;
      }
      expect(JSON.stringify(s)).toBe(was);
    }
    expect(seen).toBeGreaterThan(20); expect(twins).toBeGreaterThan(3);
  });
  it('is counted from the man without it, though the boy holds it already', () => {
    const s = ceremonies(1, 0, 1).next().value as Season, g = unclaimed(s)!, h = candidates(s, g).find((q) => q.man.number === g.number)!, bare = crew({ ...s, gear: [] }, 0).find((p) => p.number === g.number)!; expect(h.was).toBe(overall(bare)); expect(h.now).toBeGreaterThan(h.was); expect(veteranOf(s, g).name).toBe('Garrick'); expect(pieceOf(s, g)).toBe(IMPLANTS.Tank); expect(note(g, h.man)).toMatch(/^New here/);
  });
  it('is nothing to a man who cannot have it', () => { const s = ceremonies(1, 0, 1).next().value as Season, g = unclaimed(s)!; expect(worth(s, g, crew(s, 0).find((p) => p.role !== 'Tank')!.number)).toBeUndefined(); });
  it('names the one who gains the most, when he is alone to', () => {
    const h = (n: number) => ({ man: crew(start(1), 0)[n], was: 70, now: 70 + n, moves: [], learns: false }); expect(gainsMost([h(1), h(4), h(2)])!.now).toBe(74); expect(gainsMost([h(4), h(4), h(2)])).toBeUndefined(); expect(gainsMost([h(4)])).toBeUndefined();
  });
});
