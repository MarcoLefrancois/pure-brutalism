import { describe, expect, it } from 'vitest';
import text from '../CHANGELOG.md?raw';
import { pictured } from '../src/game/pictures';
import past from '../src/game/past.md?raw';
import { PER, SEEN, beyond, look, missed, newer, shelfOf, spanOf, told, versions } from '../src/game/news';

const all = versions(), page = told(all), sums = page.filter((v) => v.since), files = Object.keys(import.meta.glob(['../public/{rules,relics,ways,settings,devices}/*.webp', '../public/portraits/**/*.webp', '../public/icons/*.png', '../public/name.webp', '../public/names/*.webp'])).map((f) => f.replace('../public/', './'));
const shelf = (kept: Record<string, string> = {}) => ({ kept, getItem: (k: string) => kept[k] ?? null, setItem: (k: string, v: string) => { kept[k] = v; } });
const order = (id: string) => id.split('.').reduce((n, p) => n * 1000 + Number(p), 0);

describe('the changelog', () => {
  it('loses no heading: one written another way would vanish from the game', () => expect(all.length).toBe(text.split(/\r?\n/).filter((l) => l.startsWith('## ')).length));
  it('goes from the newest version to the oldest', () => { for (let i = 1; i < all.length; i++) { expect(order(all[i].id), all[i].id).toBeLessThan(order(all[i - 1].id)); expect(all[i].date <= all[i - 1].date, all[i].id).toBe(true); } });
  it('fits on a phone', () => { for (const v of all) { expect(v.changes.length, v.id).toBeGreaterThan(0); expect(v.changes.length, v.id).toBeLessThanOrEqual(5); for (const c of v.changes) expect(c.length, c).toBeLessThanOrEqual(110); } });
  it('is read the same with Windows line endings', () => expect(versions(text.replace(/\r?\n/g, '\r\n'))).toEqual(all));
});

describe('the past, in short', () => {
  it('leaves no version out, and tells none twice', () => {
    expect(sums).toHaveLength(past.split(/\r?\n/).filter((l) => l.startsWith('## ')).length); expect(page.reduce((n, v) => n + spanOf(v, all), 0)).toBe(all.length);
    let at = 0; for (const v of page) { expect(all[at].id, v.name).toBe(v.id); expect(spanOf(v, all), v.name).toBeGreaterThan(v.since ? 1 : 0); at += spanOf(v, all); }
  });
  it('keeps the page short: past sixteen versions told one by one, sum up the eight oldest in src/game/past.md', () => { expect(page.length - sums.length).toBeLessThanOrEqual(2 * PER); expect(page.length).toBeLessThanOrEqual(4 * PER); });
  it('fits like a version', () => { for (const v of sums) { expect(v.changes.length, v.name).toBeGreaterThan(0); expect(v.changes.length, v.name).toBeLessThanOrEqual(5); for (const c of v.changes) expect(c.length, c).toBeLessThanOrEqual(110); } });
  it('tells every version when the summaries meet none of them', () => expect(told(all.slice(0, 3))).toEqual(all.slice(0, 3)));
});

describe('the pictures of the versions', () => {
  it('are one for each line of the page, made from files the game has', () => { for (const v of page) { expect(v.picture, v.id).toBeTruthy(); for (const f of pictured(v.picture!).files) expect(files, `${v.id}: ${f}`).toContain(f); } });
  it('never come twice in a row', () => { for (let i = 1; i < page.length; i++) expect(page[i].picture, page[i].id).not.toBe(page[i - 1].picture); });
  it('refuse a kind or a club nobody knows', () => { expect(() => pictured('cartoon mercer')).toThrow(); expect(() => pictured('star nobody')).toThrow(); expect(() => pictured('star')).toThrow(); });
  it('are not read as one of the changes', () => { for (const v of [...all, ...page]) expect(v.changes.join(' ')).not.toContain('picture:'); });
});

describe('eight versions at a time', () => {
  it('turn from the newest to the oldest and back, and stop at both ends', () => {
    let at = 3, seen = 1; expect(shelfOf(at)).toBe(0); expect(beyond(at, -1, all.length)).toBeUndefined();
    for (let to = beyond(at, 1, all.length); to !== undefined; to = beyond(at, 1, all.length)) { expect(to).toBe(shelfOf(at) + PER); at = to; seen++; }
    expect(seen).toBe(Math.ceil(all.length / PER)); expect(beyond(at, -1, all.length)).toBe(shelfOf(at) - PER); expect(beyond(0, 1, PER)).toBeUndefined();
  });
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
