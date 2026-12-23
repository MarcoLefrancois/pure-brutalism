import { describe, expect, it } from 'vitest';
import { CLUBS, FREE, IMPLANTS, WANTED, type Role } from '../src/core/squads';
import { KIN, boys } from '../src/core/relief';
import { PLACE, SLOTS } from '../src/game/roster';
import { face, pictured } from '../src/game/versus';

const portraits = Object.keys(import.meta.glob('../public/portraits/**/*.webp'));
describe('the men of YOUR NINE', () => {
  it('have a portrait each in the colours of every club they may play for', () => {
    const used = new Set<string>(); CLUBS.forEach((c, i) => { for (const p of [...c.members, ...c.bench!, ...FREE, ...WANTED.map((w, k) => (k + 1 === i ? w.boy : w.man)), ...boys(i as 0).filter((p) => p.number < KIN)]) { const file = `../public${face(p.name!, i).slice(1)}`; expect(pictured(p, i), p.name).toBe(true); expect(portraits, `${p.name}, ${c.short}`).toContain(file); used.add(file); } });
    expect(portraits.filter((f) => !used.has(f))).toEqual([]);
  });
  it('have none when they are the sons and nephews who come up after five winters', () => { for (const p of boys(0).filter((q) => q.number >= KIN)) expect(pictured(p, 0), p.name).toBe(false); });
  it('are never shown in our colours while they play for somebody else', () => { WANTED.forEach((w, i) => { expect(face(w.man.name!, i + 1)).not.toBe(face(w.man.name!)); expect(pictured(w.boy, 0), w.boy.name).toBe(false); }); expect(pictured(CLUBS[1].members[2], 2)).toBe(false); });
  it('each have one place for the implant of their trade', () => { for (const role of Object.keys(IMPLANTS) as Role[]) expect(SLOTS).toContain(PLACE[role]); });
});
