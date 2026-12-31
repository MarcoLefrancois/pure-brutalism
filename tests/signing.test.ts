import { describe, expect, it } from 'vitest';
import { PRICE, WINDOW, buy, coming, crew, market, offer, opened, pass, spare } from '../src/core/purse';
import { overall } from '../src/core/overall';
import { CLUBS, DAYS, close, enter, foeOf, mine, ours, over, sheet, start, type Club, type Season, type Sheet } from '../src/core/season';
import { news, signing } from '../src/game/signing';

const score = (): Sheet => ({ ...sheet(), score: [40, 10] }), rich = (s: Season): Season => { s.purse = s.purse.map(() => 9000); return s; };
const day = (s: Season): Season => { enter(s, score(), true); close(s, score(), score()); return s; };
/** A morning somebody is free, once the club of the day has taken him. */
const taken = (seed = 3, me: Club = 0): Season => { const s = rich(start(seed, me)); while (!offer(s)) day(s); expect(pass(s, foeOf(s))).toBeDefined(); return s; };

describe('a man I left alone', () => {
  it('stands next to the man he replaces, with his Overall and the two numbers of his trade', () => {
    const s = taken(), c = foeOf(s), { man, out, gains } = signing(s); expect(crew(s, c).map((p) => p.number)).toContain(man.number); expect(crew(s, c).map((p) => p.number)).not.toContain(out.number); expect(out.number).not.toBe(man.number);
    expect(gains).toHaveLength(3); expect(gains[0]).toEqual({ name: 'Overall', was: overall(out), now: overall(man) }); expect(news(s)[0]).toBe(`${CLUBS[c].short} SIGN ${man.name!.toUpperCase()}`);
  });
  it('leaves the season as it was', () => { const s = taken(), was = JSON.stringify(s); signing(s); coming(s); expect(JSON.stringify(s)).toBe(was); });
});

describe('who may be signed next', () => {
  it('is nobody of today, soonest first', () => { const s = taken(), l = coming(s); expect(l.length).toBeGreaterThan(4); expect(l.every((q) => q.day > s.day && q.day <= DAYS)).toBe(true); expect(l.map((q) => q.day)).toEqual(l.map((q) => q.day).sort((a, b) => a - b)); expect(l.map((q) => q.man.number)).not.toContain(signing(s).man.number); });
  it('is who comes on the day, at the price of the day', () => {
    for (const seed of [1, 2, 3]) for (const me of [0, 3] as Club[]) {
      const s = rich(start(seed, me)), said = coming(s); while (!over(s) && s.day < DAYS) {
        day(s); if (!mine(s)) break; const now = said.filter((q) => q.day === s.day), free = offer(s); expect(now.filter((q) => q.club === undefined).map((q) => [q.man.number, q.price])).toEqual(free ? [[free.number, PRICE.sign]] : []);
        if (s.day === WINDOW[0]) expect(now.filter((q) => q.club !== undefined).map((q) => q.club).sort()).toEqual(market(s).map((q) => q.club).sort());
      }
    }
  });
  it('forgets a man somebody signed, and is nobody once the final has come', () => { const s = rich(start(3, 0)); while (!offer(s)) day(s); const p = offer(s)!; expect(buy(s, ours(s), 'sign', p.number, spare(s, ours(s)))).toBe(true); expect(coming(s).map((q) => q.man.number)).not.toContain(p.number); s.day = DAYS; expect(coming(opened(s))).toEqual([]); });
});
