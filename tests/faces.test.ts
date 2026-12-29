// @ts-expect-error no types for Node
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ALL, close, enter, isFinal, mine, next, over, revive, sheet, start, type Club, type Season } from '../src/core/season';
import CLOSEUPS from '../tools/portraits/close.json';
import GUESTS from '../tools/portraits/guests.json';
import RIVALS from '../tools/portraits/rivals.json';
import { BANK, CLOSE, DARK, FIRST, HOME, MARKED, WORN, buildOf, facesOf, lookOf } from '../src/core/faces';
import { KIN, SON, boyOf, choose, isBoy, waiting } from '../src/core/relief';
import { crew, sell } from '../src/core/purse';
import { ageOf } from '../src/core/years';
import { isWoman } from '../src/core/women';
import { PLAYABLE } from '../src/core/invited';
import { face, pictured } from '../src/game/versus';

const CLUBS = ['boilermen', 'anvil', 'ironport', 'vespera', 'valkyrion', 'tarragona'];
const won = { ...sheet(), score: [10, 0] as [number, number] };
/** Seasons one after the other. `each` sees every one of them as it opens, before and after I choose; `sold` sells a recruit when it can. */
function career(seed: number, years: number, each: (s: Season, when: 'open' | 'chosen' | 'sold') => void, sold = false): Season {
  let s = start(seed, (seed % 6) as Club);
  for (let y = 0; y < years; y++) {
    while (!over(s)) { if (sold && trade(s, seed + y)) each(s, 'sold'); if (mine(s)) { enter(s, won, true); close(s, ...(isFinal(s) ? [] : [won, won])); } else close(s, won); }
    s = next(s, seed * 100 + y); each(s, 'open'); let i = 0; for (let r = waiting(s); r; r = waiting(s)) choose(s, r, (seed + y + i++) % 2 ? r.other : r.number); each(s, 'chosen');
  } return s;
}
/** Careers of twenty-five years without a sale, played once for all the tests. */
const plain = new Map<number, Season>(), quiet = (seed: number): Season => { const s = plain.get(seed) ?? career(seed, 25, () => {}); plain.set(seed, s); return s; };
/** A recruit of mine goes to the first club that takes him. */
const trade = (s: Season, k: number): boolean => { const l = crew(s, s.club ?? 0).filter((p) => isBoy(p.name!)), before = s.buys.length; for (let i = 0; i < l.length && s.buys.length === before; i++) sell(s, l[(i + k) % l.length].number); return s.buys.length > before; };
const twins = (s: Season, c: Club): number => { const l = crew(s, c).map((p) => facesOf(s).get(p.name!)).filter((f) => f); return l.length - new Set(l).size; };

/** Everybody of a team by the face he was painted from, the first men included. Whoever was bought or signed is left out: he comes with the face he has. */
const alike = (s: Season, c: Club): number => { const own = new Set([...PLAYABLE[c].members, ...PLAYABLE[c].bench!].map((p) => p.name!)), l = crew(s, c).filter((p) => own.has(p.name!) || isBoy(p.name!)).map((p) => facesOf(s).get(p.name!) ?? FIRST[p.name!]).filter((f) => f); return l.length - new Set(l).size; };

describe('the faces of the first men', () => {
  it('are painted as the list says, each with his own number', () => {
    const numbers = new Map(ALL.flatMap((c) => [...PLAYABLE[c].members, ...PLAYABLE[c].bench!].map((p) => [`${CLUBS[c]}/${p.name}`, p.number])));
    for (const [club, name, number, look] of RIVALS as [string, string, number, string][]) { expect(look.replace('-old', ''), name).toBe(FIRST[name]); const his = numbers.get(`${club}/${name}`); if (his) expect(number, name).toBe(his); }
    expect(new Set([...RIVALS.map(([, name]) => name), ...Object.keys(CLOSE).filter((name) => name in FIRST)])).toEqual(new Set(Object.keys(FIRST)));
  });
  it('are painted from close up, or from the bank in the invited clubs, each with his own number', () => {
    const numbers = new Map(PLAYABLE.flatMap((c) => [...c.members, ...c.bench!].map((p) => [`${c.short.toLowerCase()}/${p.name}`, p.number])));
    for (const [club, name, number, painting] of CLOSEUPS as [string, string, number, string][]) { expect(painting, name).toBe(`portrait-${CLOSE[name]}`); const his = numbers.get(`${club}/${name}`); if (his) expect(number, name).toBe(his); }
    expect(new Set(CLOSEUPS.map(([, name]) => name))).toEqual(new Set(Object.keys(CLOSE)));
    for (const [club, name, number] of GUESTS as [string, string, number][]) expect(numbers.get(`${club}/${name}`), name).toBe(number);
    // Nobody of an invited club is left with a picture of his figure, and no close portrait serves twice in a team.
    const painted = new Set([...CLOSEUPS, ...GUESTS].map(([club, name]) => `${club}/${name}`)); for (const c of PLAYABLE.slice(ALL.length)) for (const p of [...c.members, ...c.bench!]) if (!p.star) expect(painted, p.name).toContain(`${c.short.toLowerCase()}/${p.name}`);
    for (const c of PLAYABLE) { const l = [...c.members, ...c.bench!].map((p) => CLOSE[p.name!]).filter((f) => f); expect(new Set(l).size, c.short).toBe(l.length); }
  });
  it('are never twice in a club, on the first day or later, when the career began with them', () => {
    let all = 0; for (let seed = 1; seed <= 8; seed++) career(seed, 12, (s) => { for (const c of ALL) { all++; expect(alike(s, c), `${seed}/${s.year}/${c} ${crew(s, c).map((p) => `${p.name}:${facesOf(s).get(p.name!) ?? FIRST[p.name!]}`)}`).toBe(0); } }); expect(all).toBeGreaterThan(500);
  });
  it('change nothing in a career begun before them', () => {
    const s = structuredClone(quiet(2)), now = facesOf(s); expect(s.apart).toBe(true); expect(revive(JSON.stringify(s))!.apart).toBe(true); delete s.apart; const then = facesOf(s);
    expect([...now.keys()].filter((n) => !then.has(n)).every((n) => n in FIRST)).toBe(true); expect([...then].some(([n, f]) => now.get(n) !== f)).toBe(true); expect(revive(JSON.stringify(s))!.apart).toBeUndefined();
  });
});

describe('the faces of the recruits', () => {
  it('are all painted, young and marked, in the colours of the six clubs, and nothing else is', () => {
    const there = Object.keys(import.meta.glob('../public/portraits/bank/**/*.webp')).sort(), asked = ALL.flatMap((c) => Object.entries(BANK).flatMap(([b, n]) => Array.from({ length: n }, (_, i) => (WORN.includes(`${b}-${i + 1}`) ? [''] : ['', '-old']).map((e) => `../public/portraits/bank/${PLAYABLE[c].short.toLowerCase()}/${b}-${i + 1}${e}.webp`)).flat())).sort(); expect(there).toEqual(asked);
    const s = quiet(1); for (const c of ALL) for (const p of crew(s, c)) { expect(pictured(p, c), p.name).toBe(true); if (facesOf(s).has(p.name!)) expect(asked).toContain(`../public${face(p.name!, c, s).slice(1)}`); }
  });
  it('are never twice in a team, whoever I choose', () => { let all = 0; for (let seed = 1; seed <= 8; seed++) career(seed, 25, (s, when) => { for (const c of ALL) { all++; expect(twins(s, c), `${seed}/${s.year}/${when}/${c}`).toBe(0); } }); expect(all).toBeGreaterThan(2000); });
  it('stay the same all a career, through a choice and a sale, and when the file is read again', () => {
    let sold = 0, seen = 0, two = 0;
    for (let seed = 1; seed <= 6; seed++) { const book = new Map<string, string>(), end = career(seed, 20, (s, when) => { if (when === 'sold') sold++; for (const [name, f] of facesOf(s)) { expect(f, `${name} ${seed}/${s.year}`).toBe(book.get(name) ?? f); book.set(name, f); } for (const c of ALL) { const n = twins(s, c); if (c === (s.club ?? 0)) expect(n, 'mine').toBe(0); seen++; two += n ? 1 : 0; } }, true);
      const text = JSON.stringify(end), again = revive(text)!; expect(facesOf(again)).toEqual(facesOf(end)); expect(again).toEqual(end); expect(text).not.toMatch(/(heavy|runner|woman)-\d/); }
    expect(sold).toBeGreaterThan(20); expect(two / seen).toBeLessThan(0.12); // Nine faces of a build, and up to eight of them on the men who stay: it was under 0.07 while the first men had none.
  });
  it('are those of the build, of a woman for a woman, and never darker than the father for a son', () => {
    const local = ALL.map(() => [0, 0]); let sons = 0;
    for (let seed = 1; seed <= 12; seed++) { const s = quiet(seed); for (const r of s.relief!) for (const n of [r.number, r.other]) { const p = boyOf(r.club, n)!, f = facesOf(s).get(p.name!); expect(f, p.name).toBeDefined(); if (n < KIN) continue;
      expect(f!.split('-')[0]).toBe(buildOf(p.name!, p.role)); expect(f!.startsWith('woman')).toBe(isWoman(p.name)); if (n >= SON) { sons++; expect(DARK).not.toContain(f); } local[r.club][0]++; if (HOME[r.club].includes(f!)) local[r.club][1]++; } }
    expect(sons).toBeGreaterThan(30); const share = local.map(([n, k]) => k / n); for (const v of share) { expect(v).toBeGreaterThan(0.3); expect(v).toBeLessThan(0.7); }
  });
  it('are young until the season he is thirty, then marked for good', () => {
    let young = 0, old = 0; career(3, 25, (s) => { for (const c of ALL) for (const p of crew(s, c)) { const f = lookOf(s, p.name); if (!f) continue; const age = ageOf(s, p.name)!; if (WORN.includes(f)) continue; expect(f.endsWith('-old'), `${p.name}, ${age}`).toBe(age >= MARKED); if (age >= MARKED) old++; else young++; } }); expect(young).toBeGreaterThan(200); expect(old).toBeGreaterThan(50);
  });
  it('are not the same from one career to the other, and each of them serves', () => { const used = new Set<string>(), a = facesOf(quiet(1)), b = facesOf(quiet(7)); expect([...a].some(([n, f]) => b.has(n) && b.get(n) !== f)).toBe(true); for (let seed = 1; seed <= 6; seed++) for (const f of facesOf(quiet(seed)).values()) used.add(f); expect(used.size).toBe(BANK.heavy + BANK.runner + BANK.woman); });
  // Every portrait is framed by its helmet, in tools/portraits/portraits.py: a zoom for some of them only would undo it.
  it('are shown in the same frame as everybody', () => {
    for (const [file, frame] of [['neon-brutalism.css', '#season .face'], ['style.css', '#change-on .faced .face'], ['style.css', '#change-off .mini-face'], ['style.css', '#tale .grudge-face']]) expect(readFileSync(`src/game/${file}`, 'utf8'), file).toMatch(new RegExp(`${frame.replace(/[.#]/g, '\\$&')} \\{[^}]*50% 6% / 125% auto no-repeat`));
    for (const file of readdirSync('src/game').filter((f: string) => f.endsWith('.css'))) expect(readFileSync(`src/game/${file}`, 'utf8'), file).not.toMatch(/\.face[^{},]*\[style\*=/);
  });
});
