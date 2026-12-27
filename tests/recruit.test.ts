// @ts-expect-error The types of Node are left out: nothing else in the game needs them.
import { readdirSync, statSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ALL, close, enter, isFinal, mine, next, over, sheet, start, type Club, type Season } from '../src/core/season';
import { BANK, WORN, buildOf, facesOf, lookOf } from '../src/core/faces';
import { choose, waiting } from '../src/core/relief';
import { crew, sell } from '../src/core/purse';
import { shirtOf } from '../src/core/squads';
import { ageOf } from '../src/core/years';
import { PLAYABLE } from '../src/core/invited';
import { face } from '../src/game/versus';
import tool from '../tools/sculpt/recruits.py?raw';
vi.stubGlobal('matchMedia', () => ({ matches: false }));
const { STAND, filesOf, readRecruit, recruit } = await import('../src/game/recruit');
const { arrival, bodyOf, isSculpted, legsOf } = await import('../src/game/sculpt');

const won = { ...sheet(), score: [10, 0] as [number, number] }, DIR = new URL('../public/sculpt/bank/', import.meta.url), there = (readdirSync(DIR) as string[]).sort();
const year = (s: Season, day: () => void = () => {}): void => { while (!over(s)) { day(); if (mine(s)) { enter(s, won, true); close(s, ...(isFinal(s) ? [] : [won, won])); } else close(s, won); } };
/** A career, seen as each season opens. */
function career(seed: number, years: number, each: (s: Season) => void): void { let s = start(seed, (seed % 6) as Club); for (let y = 0; y < years; y++) { year(s); s = next(s, seed * 100 + y); for (let r = waiting(s); r; r = waiting(s)) choose(s, r, r.number); each(s); } }

describe('a recruit on the pitch', () => {
  it('has every armour and every face painted, in two sizes, within the weight, and nothing else', () => {
    const suits = Object.keys(BANK).flatMap((b) => ALL.map((c) => `${b}-${PLAYABLE[c].short.toLowerCase()}`)), faces = Object.entries(BANK).flatMap(([b, n]) => Array.from({ length: n }, (_, i) => `${b}-${i + 1}`)).flatMap((f) => (WORN.includes(f) ? [f] : [f, `${f}-old`]));
    expect(there).toEqual([...suits, ...faces].flatMap((f) => [`${f}.webp`, `${f}.s.webp`]).sort()); expect(there).toHaveLength(124);
    expect(there.reduce((n, f) => n + statSync(new URL(f, DIR)).size, 0)).toBeLessThan(11e6);
  });
  it('wears the face of his card, at the same age, in the colours of his club, on the body of his build', () => {
    let seen = 0; const ages = new Set<boolean>(), builds = new Set<string>();
    for (let seed = 1; seed <= 6; seed++) career(seed, 22, (s) => { for (const c of ALL) for (const p of crew(s, c)) {
      const look = lookOf(s, p.name); if (!look) { expect(facesOf(s).has(p.name!)).toBe(false); continue; }
      const who = recruit(look, PLAYABLE[c].short, shirtOf(p), p.name!), [suit, skin] = filesOf(who), build = buildOf(p.name!, p.role); seen++; builds.add(build); ages.add(look.endsWith('-old'));
      expect(there).toContain(`${suit}.webp`); expect(there).toContain(`${skin}.webp`); expect(face(p.name!, c, s)).toBe(`./portraits/bank/${PLAYABLE[c].short.toLowerCase()}/${skin}.webp`); expect(suit).toBe(`${build}-${PLAYABLE[c].short.toLowerCase()}`);
      expect(isSculpted(who)).toBe(true); expect(bodyOf(who)).toBe(STAND[build]); expect(legsOf(who)).toBeGreaterThan(1); expect(readRecruit(who)).toMatchObject({ number: shirtOf(p), name: p.name }); if (!WORN.includes(skin)) expect(skin.endsWith('-old')).toBe((ageOf(s, p.name!) ?? 0) >= 30);
    } });
    expect(seen).toBeGreaterThan(3000); expect(ages.size).toBe(2); expect(builds.size).toBe(3);
  });
  it('is another man for the game at thirty, in another career, and once sold', () => {
    expect(new Set([recruit('heavy-9', 'ANVIL', 54, 'Hakonsen'), recruit('heavy-9-old', 'ANVIL', 54, 'Hakonsen'), recruit('heavy-3', 'ANVIL', 54, 'Hakonsen'), recruit('heavy-9', 'VESPERA', 54, 'Hakonsen')]).size).toBe(4);
  });
  it('takes the colours of the club that buys him, and keeps his face', () => {
    let sold = 0;
    career(3, 14, (s) => year(s, () => {
      const me = s.club ?? 0; for (const p of crew(s, me)) {
        const look = lookOf(s, p.name); if (!look || !sell(s, p.number)) continue; const to = ALL.find((c) => c !== me && crew(s, c).some((q) => q.name === p.name))!; sold++;
        expect(filesOf(recruit(lookOf(s, p.name)!, PLAYABLE[to].short, 50, p.name!))).toEqual([`${look.split('-')[0]}-${PLAYABLE[to].short.toLowerCase()}`, look]);
      }
    }));
    expect(sold).toBeGreaterThan(0);
  });
  it('stands on the bodies the painter used', () => { for (const [b, body] of Object.entries(STAND)) expect(tool).toContain(`'${b}': '${body}'`); });
});
describe('a picture that does not come', () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });
  it('leaves him the body made in code, and is asked for again the next time', async () => {
    const asked: string[] = []; vi.spyOn(console, 'warn').mockImplementation(() => {}); vi.stubGlobal('fetch', async (u: string) => { asked.push(u); return new Response('', { status: 404 }); });
    const who = recruit('runner-9', 'ANVIL', 61, 'Belov'); expect(await arrival(who)).toBeUndefined(); const n = asked.length; expect(n).toBeGreaterThan(0); expect(await arrival(who)).toBeUndefined(); expect(asked.length).toBe(n * 2);
  });
});
