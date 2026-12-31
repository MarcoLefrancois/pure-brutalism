// @ts-expect-error: the tests run in Node, the game does not.
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { start, type Season } from '../src/core/season';
import type { Question } from '../src/game/ask';
import { Halt, quitNote } from '../src/game/halt';
import { LEDGER, Shelf } from '../src/game/shelf';
import { leaving, wayOut } from '../src/game/way-out';

const read = (f: string): string => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

describe('QUIT GAME is only there where the game can close', () => {
  const close = vi.fn(), postMessage = vi.fn();
  it('is not in a browser tab, nor in the game on a home screen', () => {
    for (const protocol of ['https:', 'http:']) expect(wayOut({ protocol }, { close })).toBeUndefined();
  });
  it('closes the window of the Windows and Linux app', () => { wayOut({ protocol: 'app:' }, { close })!(); expect(close).toHaveBeenCalledOnce(); });
  it('tells the Android app, and is not there in an older one', () => {
    close.mockClear(); wayOut({ protocol: 'https:' }, { close, PhoneExit: { postMessage } })!(); expect(postMessage).toHaveBeenCalledOnce(); expect(close).not.toHaveBeenCalled();
  });
  it('is in the pause behind the question of QUIT MATCH, where KEEP PLAYING has the cursor, and only with a way out', () => {
    type Item = { name: string; act(): void; go?: boolean; back?: boolean }; const exit = vi.fn(), leave = vi.fn();
    const quit = (told: object) => { const h = new Halt(told as never) as unknown as { s: object; list(page: string): Item[] }; h.s = { match: {}, season: true }; return h.list('quit'); };
    expect(quit({ leave }).map((i) => i.name)).toEqual(['KEEP PLAYING', 'QUIT']);
    const l = quit({ leave, exit }); expect(l.map((i) => i.name)).toEqual(['KEEP PLAYING', 'QUIT MATCH', 'QUIT GAME']); expect(l.filter((i) => i.go)).toEqual([l[0]]);
    l[2].act(); expect(exit).toHaveBeenCalledOnce(); expect(leave).not.toHaveBeenCalled(); l[1].act(); expect(leave).toHaveBeenCalledOnce();
  });
  it('is hidden until the game knows, and has the names the apps use', () => {
    expect(read('index.html')).toMatch(/<button id="exit" hidden>/);
    expect(read('desktop/main.mjs')).toContain("'app://game/index.html'"); expect(read('desktop/main.mjs')).toContain("app.on('window-all-closed', () => app.quit())");
    expect(read('android/app/src/main/java/io/github/marcolefrancois/purebrutalism/GameActivity.java')).toMatch(/"PhoneExit".*finishAndRemoveTask\(\)/);
  });
});

describe('leaving the game', () => {
  /** A device that can refuse to write. */
  const device = (full = false) => { const m = new Map<string, string>(); return { full, m, getItem: (k: string) => m.get(k) ?? null, setItem(k: string, v: string) { if (this.full) throw new Error('full'); m.set(k, v); } }; };
  const setup = (full: boolean, refused?: Season) => { const d = device(full), shelf = new Shelf(() => d), out = vi.fn(), asked: Question[] = []; return { d, shelf, out, asked, go: leaving(out, () => refused, (s) => shelf.keep(s), (q) => asked.push(q)) }; };
  it('closes at once when everything is kept', () => { const t = setup(false); t.go(); expect(t.out).toHaveBeenCalledOnce(); expect(t.asked).toEqual([]); });
  it('writes the career the device had refused, then closes', () => {
    const s = start(7, 0), t = setup(false, s); t.out.mockImplementation(() => expect(t.d.m.has(LEDGER)).toBe(true)); t.go();
    expect(t.out).toHaveBeenCalledOnce(); expect(t.shelf.read()).toEqual(s);
  });
  it('asks before losing one it still cannot write, and closes only on a yes', () => {
    const t = setup(true, start(7, 0)); t.go(); expect(t.out).not.toHaveBeenCalled(); expect(t.asked).toHaveLength(1); expect(t.asked[0].lost).toBe(true);
    t.asked[0].then(); expect(t.out).toHaveBeenCalledOnce();
  });
  it('says what a match left costs, and where each way out leads', () => {
    expect(quitNote(true, false, false)).toBe('You go back to the season. This match does not count: it waits for you, from the kick-off.');
    expect(quitNote(true, false, true)).toBe('This match does not count: it waits for you, from the kick-off. QUIT MATCH goes back to the season, QUIT GAME closes the game.');
    expect(quitNote(true, true, true)).toContain('The final is not lost'); expect(quitNote(false, false, true)).toContain('The score is lost.');
  });
});
