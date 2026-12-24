import { describe, expect, it } from 'vitest';
import { CLUBS } from '../src/core/squads';
import { badge, badgeOf } from '../src/game/crest';
import { hooded } from '../src/game/blind';
import { HOUSES, type Club } from '../src/game/houses';
import { mottoOf } from '../src/game/versus';

const all = CLUBS.map((_, i) => i);
/** A sheet that only writes down what it is asked. */
function drawing(club: Club): string {
  const said: string[] = [], g = new Proxy({} as Record<string, unknown>, { get: (o, k) => (k in o ? o[k as string] : (...a: unknown[]) => { said.push(`${String(k)}(${a.map((v) => (typeof v === 'number' ? v.toFixed(2) : v)).join()})`); }), set: (o, k, v) => { o[k as string] = v; return true; } });
  HOUSES[club].emblem(g as unknown as CanvasRenderingContext2D, 1); return said.join(';');
}
describe('the identity of a club', () => {
  it('has a logo of its own for each', () => { const l = all.map((c) => drawing(CLUBS[c].short as Club)); expect(new Set(l).size).toBe(CLUBS.length); for (const d of l) expect(d).toMatch(/fill|stroke/); });
  it('has a motto of its own for each, short enough for a phone', () => { const l = all.map(mottoOf); expect(new Set(l).size).toBe(CLUBS.length); for (const m of l) { expect(m).toMatch(/\.$/); expect(m.length).toBeLessThanOrEqual(26); } });
  it('gives no logo away in a blind test', () => {
    const e = { dataset: { club: '3' } } as unknown as HTMLElement;
    for (const c of all) for (const side of [0, 1] as const) { const h = hooded(c, side); expect(badgeOf(h.short)).toBeUndefined(); badge(e, CLUBS[c].short); expect(e.dataset.club).toBe(String(c)); badge(e, h.short); expect('club' in e.dataset).toBe(false); }
  });
});
