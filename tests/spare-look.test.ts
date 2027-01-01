import { describe, expect, it, vi } from 'vitest';
import { spareLook } from '../src/core/faces';
import { start } from '../src/core/season';
import { CLUBS, FREE } from '../src/core/squads';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
const { filesOf, recruit } = await import('../src/game/recruit'), { bodyOf, isSculpted, portrait } = await import('../src/game/sculpt');
const there = new Set(Object.keys(import.meta.glob('../public/sculpt/**/*.{webp,bin}')).map((f) => f.replace('../public/sculpt/', '')));
describe('a man in a club he was never painted for', () => {
  it('wears the armour of that club, on a sculpted body, with files that are there', () => {
    const all = [...CLUBS.flatMap((c) => [...c.members, ...c.bench!]), ...FREE]; let spare = 0;
    for (const p of all) for (const c of CLUBS) {
      if (portrait(p.name, c.short)) continue; spare++;
      for (const s of [undefined, start(1), { ...start(1), year: 12 }]) { const who = recruit(spareLook(p.name!, p.role, s), c.short, p.number, p.name!); expect(isSculpted(who)).toBe(true); expect(there.has(`${bodyOf(who)}.bin`), who).toBe(true); for (const f of filesOf(who)) for (const small of ['', '.s']) expect(there.has(`bank/${f}${small}.webp`), f).toBe(true); }
    }
    expect(spare).toBeGreaterThan(300);
  });
  it('keeps the face his portrait came from, and gets older', () => { expect(portrait('Lockhart', 'VALKYRION')).toBe(''); expect(spareLook('Lockhart', 'Striker')).toBe('runner-9'); expect(spareLook('Lockhart', 'Striker', { ...start(1), year: 6 })).toBe('runner-9-old'); });
});
