import { describe, expect, it } from 'vitest';
import { IMPLANTS, type Role } from '../src/core/squads';
import { BONES, buildBody } from '../src/game/body';
import { implantOn } from '../src/game/implants';

const kit = { main: 0x125872, dark: 0x14181d, trim: 0xb9b3a4, rim: 0x00e5ff, steel: 0x5f6164 };
describe('what a clinic bolts on a man', () => {
  for (const role of Object.keys(IMPLANTS) as Role[]) it(`${IMPLANTS[role].name}: seen on his body, never in front of his face`, () => {
    const g = implantOn(IMPLANTS[role].name, buildBody({ role, number: 5, kit, seed: 1 }), kit, 1), p = g.getAttribute('position'), b = g.getAttribute('skinIndex'), head = BONES.indexOf('head'); let face = 0, elsewhere = 0;
    for (let i = 0; i < p.count; i++) { expect(Number.isFinite(p.getX(i) + p.getY(i) + p.getZ(i))).toBe(true); if (b.getX(i) !== head) elsewhere++; if (p.getZ(i) > 0.06 && p.getY(i) > 1.72 && p.getY(i) < 2.06 && Math.abs(p.getX(i)) < 0.13) face++; }
    expect(face).toBe(0); if (role !== 'Playmaker') expect(elsewhere).toBeGreaterThan(0); expect(g.index!.count / 3).toBeLessThan(4000);
  });
});
