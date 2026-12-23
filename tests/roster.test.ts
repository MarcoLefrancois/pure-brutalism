import { describe, expect, it } from 'vitest';
import { CLUBS, FREE, IMPLANTS, WANTED, type Role } from '../src/core/squads';
import { PLACE, SLOTS } from '../src/game/roster';
import { face, pictured } from '../src/game/versus';

const portraits = Object.keys(import.meta.glob('../public/portraits/*.webp'));
describe('the men of YOUR NINE', () => {
  it('have a portrait each, whoever may ever wear our colours', () => {
    for (const p of [...CLUBS[0].members, ...CLUBS[0].bench!, ...FREE, ...WANTED.map((w) => w.man)]) { expect(pictured(p, 0), p.name).toBe(true); expect(portraits, p.name).toContain(`../public${face(p.name!).slice(1)}`); }
  });
  it('are never shown in our colours while they play for somebody else', () => { for (const w of WANTED) expect(pictured(w.man, 1), w.man.name).toBe(false); });
  it('each have one place for the implant of their trade', () => { for (const role of Object.keys(IMPLANTS) as Role[]) expect(SLOTS).toContain(PLACE[role]); });
});
