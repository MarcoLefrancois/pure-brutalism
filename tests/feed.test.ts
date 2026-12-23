import { describe, expect, it } from 'vitest';
import { Feed, type Item } from '../src/game/feed';

const effect = (text: string, left: number): Item => ({ key: text, team: 1, text, sort: 'effect', left }), said = (l: Item[]) => l.map((i) => i.text);
describe('the feed', () => {
  it('never says more than two things, effects first', () => {
    const f = new Feed(); f.tell(0, 'A', 0); f.tell(0, 'B', 0); f.tell(1, 'C', 0);
    expect(said(f.show([], 0))).toEqual(['A', 'B']); expect(said(f.show([effect('Surge', 1)], 10))).toEqual(['Surge', 'A']);
    expect(said(f.show([effect('Surge', 0.2), effect('Lockdown', 0.9), effect('Dead Weight', 0.5)], 20))).toEqual(['Lockdown', 'Dead Weight']);
  });
  it('makes news wait for its turn, then gives it its full time', () => {
    const f = new Feed(), two = [effect('Surge', 1), effect('Lockdown', 1)]; f.tell(0, 'A', 0); expect(said(f.show(two, 0))).not.toContain('A');
    expect(said(f.show([], 2000))).toEqual(['A']); expect(said(f.show([], 3900))).toEqual(['A']); expect(f.show([], 4000)).toEqual([]);
  });
  it('drops news that waited too long', () => { const f = new Feed(), two = [effect('Surge', 1), effect('Lockdown', 1)]; f.tell(0, 'A', 0); f.show(two, 0); expect(f.show([], 2600)).toEqual([]); });
  it('adds up coins taken in a row, each club its own', () => {
    const f = new Feed(); f.credits(0, 100, 0); f.show([], 0); f.credits(0, 100, 1500); f.credits(1, 100, 1500); f.show([], 1500);
    expect(said(f.show([], 3000))).toEqual(['+200 credits', '+100 credits']); expect(f.show([], 3600)).toEqual([]);
    f.credits(0, 100, 4000); expect(said(f.show([], 4000))).toEqual(['+100 credits']);
  });
  it('calls the bench once, ahead of the news, and not again too soon', () => {
    const f = new Feed(); f.tell(0, 'A', 0); f.tell(0, 'B', 0); f.bench(true, 'Bench', 1); expect(said(f.show([], 1))).toEqual(['Bench', 'A']);
    f.bench(true, 'Bench', 4100); expect(said(f.show([], 4100))).not.toContain('Bench');
    f.bench(false, 'Bench', 5000); f.bench(true, 'Bench', 6000); expect(said(f.show([], 6000))).not.toContain('Bench');
    f.bench(false, 'Bench', 7000); f.bench(true, 'Bench', 21000); expect(said(f.show([], 21000))).toContain('Bench');
    f.bench(false, 'Bench', 21100); expect(said(f.show([], 21100))).not.toContain('Bench');
  });
});
