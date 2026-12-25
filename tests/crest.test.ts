import { describe, expect, it } from 'vitest';
import { PLAYABLE, invited } from '../src/core/invited';
import { badge, badgeOf, painted, stamp } from '../src/game/crest';
import { EMBLEMS } from '../src/game/emblems';
import { hooded } from '../src/game/blind';
import type { Badge } from '../src/game/houses';
import { mottoOf } from '../src/game/versus';

const all = PLAYABLE.map((_, i) => i);
/** A sheet that only writes down what it is asked. */
function drawing(club: Badge, size: number): string {
  const said: string[] = [], g = new Proxy({} as Record<string, unknown>, { get: (o, k) => (k in o ? o[k as string] : (...a: unknown[]) => { said.push(`${String(k)}(${a.map((v) => (typeof v === 'number' ? v.toFixed(2) : v)).join()})`); }), set: (o, k, v) => { o[k as string] = v; return true; } });
  stamp(g as unknown as CanvasRenderingContext2D, club, 0, 0, size, '#fff'); return said.join(';');
}
describe('the identity of a club', () => {
  it('has a logo of its own for each', () => { for (const size of [20, 200]) { const l = all.map((c) => drawing(PLAYABLE[c].short as Badge, size)); expect(new Set(l).size).toBe(PLAYABLE.length); for (const d of l) expect(d).toMatch(/lineTo.*fill\(evenodd\)/); } });
  it('fits its square, and is simpler when it is small', () => {
    for (const c of all) { const e = EMBLEMS[PLAYABLE[c].short as Badge]; expect(e.plain.length).toBeLessThan(e.fine.length); for (const l of [e.fine, e.plain]) { const n = l.split(/[| ]/).map(Number); expect(n.every(Number.isFinite)).toBe(true); expect(Math.max(...n.map(Math.abs))).toBeLessThanOrEqual(504); } }
  });
  it('has its painting on the site', () => { const there = Object.keys(import.meta.glob('../public/logos/*.webp')); for (const c of all) expect(there).toContain(`../public${painted(PLAYABLE[c].short as Badge).slice(1)}`); });
  it('has a motto of its own for each, short enough for a phone', () => { const l = all.map(mottoOf); expect(new Set(l).size).toBe(PLAYABLE.length); for (const m of l) { expect(m).toMatch(/\.$/); expect(m.length).toBeLessThanOrEqual(26); } });
  it('gives no logo away in a blind test', () => {
    const e = { dataset: { club: '3' } } as unknown as HTMLElement;
    for (const c of all) for (const side of [0, 1] as const) { if (invited(c)) continue; const h = hooded(c, side); expect(badgeOf(h.short)).toBeUndefined(); badge(e, PLAYABLE[c].short); expect(e.dataset.club).toBe(String(c)); badge(e, h.short); expect('club' in e.dataset).toBe(false); }
  });
});
