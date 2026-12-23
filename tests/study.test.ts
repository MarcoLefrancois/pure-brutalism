import { describe, expect, it } from 'vitest';
import { sheetOf } from '../src/agent/prompt';
import { coach, compare, end, FEWEST, interval, result, type Result } from '../src/agent/study';
import { playMatch, type MatchFile, type Side } from '../src/agent/turns';
import cases from '../sheets/benchmark/cases.md?raw';
import clear from '../sheets/benchmark/clear.md?raw';
import vague from '../sheets/benchmark/vague.md?raw';

const row = (seed: number, own: number, foe = 0): Result => ({ seed, own, foe, lost: 0, turns: 60, changes: 0, cost: 0, empty: 0, failed: 0 });
const rows = (n: number, of: (i: number) => number) => Array.from({ length: n }, (_, i) => row(i, of(i)));

describe('a comparison', () => {
  it('goes seed by seed, and leaves out a seed only one arm has played', () => { const c = compare([row(1, 10), row(2, 30), row(3, 99)], [row(2, 10), row(1, 0)]); expect(c.pairs).toBe(2); expect(c.gain).toBe(15); expect(c.a).toBe(20); });
  it('two arms that play the same are never told apart', () => { const noise = rows(40, (i) => (i * 37) % 50); expect(compare(noise, noise).verdict).toBe('undecided'); expect(compare(rows(40, (i) => (i % 2 ? 20 : -20)), rows(40, () => 0)).verdict).toBe('undecided'); });
  it('says which way it goes, both ways', () => { const good = rows(40, (i) => 20 + (i % 7)), bad = rows(40, (i) => i % 5); expect(compare(good, bad).verdict).toBe('supported'); expect(compare(bad, good).verdict).toBe('contradicted'); });
  it('a few matches prove nothing, however far apart', () => { expect(compare(rows(FEWEST - 1, () => 156), rows(FEWEST - 1, () => 2)).verdict).toBe('undecided'); expect(compare([], []).verdict).toBe('undecided'); });
  it('counts how often one match, or three, would have misled', () => { const c = compare(rows(12, (i) => (i % 3 ? 20 : -10)), rows(12, () => 0)); expect(c.fooled).toBeCloseTo(1 / 3); expect(c.fooled3).toBe(0); });
  it('the interval holds the mean, and comes out the same each time', () => { const l = rows(30, (i) => (i * 13) % 17).map((r) => r.own), mean = l.reduce((a, b) => a + b) / 30, [low, high] = interval(l); expect(low).toBeLessThan(mean); expect(high).toBeGreaterThan(mean); expect(interval(l)).toEqual([low, high]); });
});

describe('a match seen from the side under test', () => {
  const me: Side = { kind: 'model', model: 'x' }, play = (seed: number, h: Parameters<typeof coach>[0]): Promise<MatchFile> => playMatch({ seed, every: 180, sides: end(seed) ? [{ kind: 'ai' }, me] : [me, { kind: 'ai' }], build: '', at: '', ask: coach(h) });
  it('the score, the men lost and the empty lists are those of its own team, at both ends', async () => {
    for (const seed of [4, 5]) { const f = await play(seed, 'gaps'), t = end(seed), r = result(f, t); expect([r.own, r.foe]).toEqual([f.end.score[t], f.end.score[1 - t]]); expect(r.lost).toBe(f.numbers['Men put out'][1 - t]); expect(r.turns).toBe(f.turns.length); expect(r.empty).toBeGreaterThan(0.12); expect(r.empty).toBeLessThan(0.25); }
    expect(result(await play(4, 'full'), 0).empty).toBeLessThan(0.05);
  });
  it('one blind line for everybody beats the AI of the game, and loses to a coach who reads the match', async () => {
    let easy = 0, hard = 0; for (let seed = 1; seed <= 12; seed++) { easy += (await play(seed, 'rush')).end.score.reduce((s, v, t) => s + (t === end(seed) ? v : -v), 0); const f = await playMatch({ seed, every: 180, sides: [me, me], build: '', at: '', ask: (m, t) => coach(t === end(seed) ? 'rush' : 'full')(m, t) }); hard += f.end.score[end(seed)] - f.end.score[1 - end(seed)]; }
    expect(easy).toBeGreaterThan(0); expect(hard).toBeLessThan(0);
  });
  it('the habit removed is the only thing that changes', async () => { const { orders } = await play(4, 'bench').then((f) => ({ orders: f.turns.map((t) => t.orders!) })); expect(orders.every((o) => !o.changes)).toBe(true); expect(orders.every((o) => Object.keys(o.men).length === 9)).toBe(true); });
});

it('the clear and the vague sheet are as long as each other, and the third is the clear one with cases added', () => {
  const words = (s: string) => sheetOf(s).split(/\s+/).length; expect(Math.abs(words(clear) - words(vague))).toBeLessThanOrEqual(5); expect(cases.replace(/\r/g, '').startsWith(clear.replace(/\r/g, '').trim())).toBe(true); expect(words(cases)).toBeGreaterThan(words(clear)); expect(vague).not.toMatch(/\d/);
});
