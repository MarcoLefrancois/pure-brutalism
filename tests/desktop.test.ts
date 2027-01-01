// @ts-expect-error: the tests run in Node, the game does not.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
// @ts-expect-error: the same.
import { tmpdir } from 'node:os';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
// @ts-expect-error: a script of the desktop version, without types.
import { stale } from '../desktop/stale.mjs';
import { packLent } from '../src/game/lent-pack';

describe('the desktop version', () => {
  let root = ''; const put = (f: string, at: number, text = 'x') => { const p = `${root}/${f}`; mkdirSync(p.slice(0, p.lastIndexOf('/')), { recursive: true }); writeFileSync(p, text); utimesSync(p, at, at); };
  const packed = (...names: string[]) => { put('dist/sounds/lent.bin', 200); writeFileSync(`${root}/dist/sounds/lent.bin`, packLent(names.map((n) => [n, new Uint8Array(3)]))); };
  /** Folders carry a date too: they get the one of the sources. */
  const old = (at: number) => { for (const d of ['src/game', 'src', 'public/lent', 'public']) utimesSync(`${root}/${d}`, at, at); };
  beforeEach(() => { root = mkdtempSync(`${tmpdir()}/pure-brutalism-test-`); put('src/game/lent.ts', 100, "'mix-7' 'mix-12'"); put('public/lent/mix-7.mp3', 100); put('index.html', 100); put('CHANGELOG.md', 900); put('dist/index.html', 200); packed('mix-7', 'mix-12'); old(100); });
  afterEach(() => rmSync(root, { recursive: true, force: true }));
  it('asks for the strong graphics chip before its window opens', () => { const code: string = readFileSync('desktop/main.mjs', 'utf8'), at = code.indexOf("appendSwitch('force_high_performance_gpu')"); expect(at).toBeGreaterThan(0); expect(at).toBeLessThan(code.indexOf('whenReady()')); });
  it('is packed from a game just built', () => { expect(stale(root)).toBeUndefined(); });
  it('is not packed without a game, nor from one older than its sources', () => { put('src/game/main.ts', 300); old(100); expect(stale(root)).toContain('main.ts'); rmSync(`${root}/dist`, { recursive: true }); expect(stale(root)).toContain('npm run build'); });
  it('is not packed when a file was taken away since', () => { utimesSync(`${root}/src/game`, 300, 300); expect(stale(root)).toContain('src/game'); });
  it('is not packed without the lent sounds', () => { packed('mix-7'); expect(stale(root)).toContain('mix-12'); rmSync(`${root}/dist/sounds/lent.bin`); expect(stale(root)).toContain('mix-7'); });
  it('is not packed with a lent sound as a loose file', () => { put('dist/lent/mix-7.mp3', 200); expect(stale(root)).toContain('loose'); });
});
