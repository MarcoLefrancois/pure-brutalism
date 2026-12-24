import { describe, expect, it } from 'vitest';
import text from '../CHANGELOG.md?raw';
import { SEEN, look, missed, newer, versions } from '../src/game/news';

const all = versions();
const shelf = (kept: Record<string, string> = {}) => ({ kept, getItem: (k: string) => kept[k] ?? null, setItem: (k: string, v: string) => { kept[k] = v; } });
const order = (id: string) => id.split('.').reduce((n, p) => n * 1000 + Number(p), 0);

describe('the changelog', () => {
  it('loses no heading: one written another way would vanish from the game', () => expect(all.length).toBe(text.split(/\r?\n/).filter((l) => l.startsWith('## ')).length));
  it('goes from the newest version to the oldest', () => { for (let i = 1; i < all.length; i++) { expect(order(all[i].id), all[i].id).toBeLessThan(order(all[i - 1].id)); expect(all[i].date <= all[i - 1].date, all[i].id).toBe(true); } });
  it('fits on a phone', () => { for (const v of all) { expect(v.changes.length, v.id).toBeGreaterThan(0); expect(v.changes.length, v.id).toBeLessThanOrEqual(5); for (const c of v.changes) expect(c.length, c).toBeLessThanOrEqual(110); } });
  it('is read the same with Windows line endings', () => expect(versions(text.replace(/\r?\n/g, '\r\n'))).toEqual(all));
});

describe('a page left open', () => {
  it('hears of a newer version only', () => { expect(newer(all.slice(1), all)).toBe(all[0]); expect(newer(all, all)).toBeUndefined(); expect(newer(all, all.slice(1))).toBeUndefined(); });
  it('counts 0.4.10 after 0.4.9', () => { const v = (id: string) => versions(`## ${id} · 2026-12-23 · Test`); expect(newer(v('0.4.9'), v('0.4.10'))?.id).toBe('0.4.10'); });
  it('is not fooled by a page that is not a changelog', () => expect(newer(all, versions('<!doctype html><h1>Not found</h1>'))).toBeUndefined());
});

describe('what a player has missed', () => {
  it('is nothing on a first visit, then every version that follows', () => {
    const s = shelf(), old = all.slice(2); expect(missed(old, () => s)).toBe(0); expect(s.kept[SEEN]).toBe(old[0].id);
    expect(missed(all, () => s)).toBe(2); look(all, () => s); expect(missed(all, () => s)).toBe(0);
  });
  it('is the newest for whoever played before this page existed', () => expect(missed(all, () => shelf({ 'pure-brutalism': '{}' }))).toBe(1));
  it('stays quiet when the browser keeps nothing', () => { const shut = () => { throw new Error('blocked'); }; expect(missed(all, shut)).toBe(0); expect(() => look(all, shut)).not.toThrow(); });
});
