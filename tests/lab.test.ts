import { describe, expect, it } from 'vitest';
import { simulate } from '../src/core/lab';
import { GUILLOTINE, MOVES, RELAY, SHOWSTOPPER, SLINGSHOT, TRAP } from '../src/core/links';

describe('the averages of the lab', () => {
  it('count every Link-Up Move under its own name', () => {
    const games = 12, start = MOVES.map(() => 0), made = MOVES.map(() => 0), s = simulate(games, undefined, (m) => { for (const e of m.events) if (e.type === 'link') { if (e.move === 'start') start[e.kind]++; if (e.move === 'made') made[e.kind]++; } });
    const name = { [RELAY]: 'relays', [GUILLOTINE]: 'jaws', [SLINGSHOT]: 'slings', [TRAP]: 'traps', [SHOWSTOPPER]: 'shows' }; expect(start.filter((n) => n).length).toBeGreaterThan(2);
    for (const [k, n] of Object.entries(name)) { expect(s[n], n).toBeCloseTo(start[+k] / games, 2); expect(s[`${n}Made`], n).toBeCloseTo(made[+k] / games, 2); }
  });
});
