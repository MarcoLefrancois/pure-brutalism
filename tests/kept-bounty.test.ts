import { describe, expect, it } from 'vitest';
import { crew, pass } from '../src/core/purse';
import { RETURN, bout, close, enter, foeOf, sheet, side, start, type Season } from '../src/core/season';
import { hire, safe } from '../src/core/underworld';

/** On the morning of a match, with a club across that can pay for the free man. */
const morning = (seed: number, day: number): Season => { const s = start(seed); s.day = day; s.purse[0] = 9000; s.purse[foeOf(s)] = 5000; s.under = { scrutiny: 0, worn: [] }; return s; };
describe('a man I paid to have hurt', () => {
  it('plays, whoever his club signs that morning, and however tired he is', () => {
    let signed = 0; const lost: string[] = [];
    for (let seed = 1; seed <= 6; seed++) for (const day of [0, 1, 2, RETURN, RETURN + 1, RETURN + 2]) for (let i = 0; i < 9; i++) {
      const s = morning(seed, day), foe = foeOf(s), prey = side(s, foe).members[i]; s.men[foe][prey.number].energy = 45;
      const target = side(s, foe).members.find((p) => p.name === prey.name); if (!target || safe(s, target.number)) continue; expect(hire(s, target.number)).toBe(true);
      if (pass(s, foe)) signed++; if (bout(s, 0).bounty?.on !== target.number) lost.push(`${seed}/${day}/${target.role}`);
    }
    expect(signed).toBeGreaterThan(50); expect(lost).toEqual([]);
  });
  it('plays hurt when his club had nobody left, even with a free man at the door', () => {
    const s = morning(1, 0), foe = foeOf(s), all = crew(s, foe), prey = all[4]; for (const p of [all[9], all[10], all[11], prey]) s.men[foe][p.number].miss = p === prey ? 1 : 2;
    expect(side(s, foe).members.some((p) => p.name === prey.name)).toBe(true); expect(hire(s, prey.number)).toBe(true); pass(s, foe); expect(bout(s, 0).bounty?.on).toBe(prey.number);
  });
  it('plays too when the reserve who has something against me comes off their bench', () => {
    const lost: string[] = []; let came = 0;
    for (let k = 0; k < 3; k++) {
      const s = start(4), foe = foeOf(s), by = crew(s, foe)[9 + k], man = crew(s, 0)[7], score = (o = {}) => ({ ...sheet(), score: [10, 0] as [number, number], ...o });
      enter(s, score({ hurt: [{ team: 0, man: { name: man.name!, number: man.number, role: man.role }, by: { name: by.name!, number: by.number, role: by.role }, starter: true, grave: false }] }), true); close(s, score(), score());
      while (s.day < RETURN) { enter(s, score(), true); close(s, score(), score()); }
      expect(foeOf(s)).toBe(foe); if (bout(s, 0).squads[1].members.some((p) => p.number === by.number)) came++;
      for (const p of side(s, foe).members) { const t = structuredClone(s); t.purse[0] = 9000; t.under = { scrutiny: 0, worn: [] }; if (hire(t, p.number) && bout(t, 0).bounty?.on !== p.number) lost.push(`${by.name} for ${p.name}`); }
    }
    expect(came).toBeGreaterThan(0); expect(lost).toEqual([]);
  });
});
