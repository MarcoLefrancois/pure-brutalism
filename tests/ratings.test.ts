import { describe, expect, it } from 'vitest';
import { RATINGS } from '../src/core/ratings';
import { crew } from '../src/core/purse';
import { ALL, blankSeason } from '../src/core/season';
import { ARCHETYPE, CLUBS, WANTED, type Attributes, type Member } from '../src/core/squads';
import { LINES } from '../src/game/versus';

const twelve = CLUBS.map((c) => [...c.members, ...c.bench!]), all = twelve.flat(), sum = (p: Member) => Object.values(RATINGS[p.name!][0]).reduce((n, v) => n + v, 0);
describe('what sets each man apart', () => {
  it('is written for the seventy-two and for nobody else', () => { expect(all.map((p) => p.name).sort()).toEqual(Object.keys(RATINGS).sort()); expect(all).toHaveLength(72); });
  it('is added to his trade, exactly', () => { for (const p of all) for (const k of Object.keys(p.attr) as (keyof Attributes)[]) expect(p.attr[k], `${p.name} ${k}`).toBe(ARCHETYPE[p.role][k] + (RATINGS[p.name!][0][k] ?? 0)); });
  it('never gains more than ten, and always costs something', () => { for (const p of all) { const v = Object.values(RATINGS[p.name!][0]); expect(Math.max(...v), p.name).toBeLessThanOrEqual(10); expect(Math.min(...v), p.name).toBeLessThan(0); } });
  it('leaves the ordinary starter at the level of his trade, and puts the star above him', () => {
    CLUBS.forEach((c, i) => { const was = WANTED[i - 1]?.was; for (const p of c.members) { if (p.star) expect(sum(p), p.name).toBeGreaterThanOrEqual(10); else if (p.number !== was) expect(Math.abs(sum(p)), p.name).toBeLessThanOrEqual(4); } for (const p of c.bench!) expect(sum(p), p.name).toBe(-4); });
  });
  it('makes no two men of a club alike', () => { for (const l of twelve) expect(new Set(l.map((p) => JSON.stringify(p.attr))).size).toBe(12); });
  it('is not counted twice for the men everybody wants', () => { for (const c of ALL.slice(1)) { const { was } = WANTED[c - 1]; expect(crew(blankSeason(1), c).find((p) => p.number === was)!.attr).toEqual(CLUBS[c].members[was - 1].attr); } });
  it('has a line for every man, on the poster or on his card', () => { for (const p of all) expect(LINES[p.name!] ?? RATINGS[p.name!][1], p.name).toBeTruthy(); });
});
