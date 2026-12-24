// @ts-expect-error: the types of node are not installed here. The test runner hands styles over empty, so they are read from the disk.
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (f: string) => readFileSync(f, 'utf8') as string, dir = 'src/game/';
const files = (readdirSync(dir) as string[]).filter((f) => /\.(css|ts)$/.test(f) && !f.startsWith('lettering.')).map((f): [string, string] => [f, read(dir + f)]), shipped = readdirSync('public/fonts') as string[];

describe('Lettering', () => {
  // A font only one system has looks right on the computer it was chosen on, and wrong on every phone.
  it('names no font of the system: pages and canvases go through lettering.css and lettering.ts', () => {
    expect(files.length).toBeGreaterThan(50);
    expect(files.filter(([, t]) => /Bahnschrift|Consolas|monospace|Menlo|Courier|Haettenschweiler|Segoe|Arial|Roboto|Helvetica|(px |font-family: *|["'`]|--heavy: *)Impact["']? *,/.test(t)).map(([f]) => f)).toEqual([]);
  });
  it('ships every font it declares, with the licences beside them', () => {
    const fonts = [...read(`${dir}lettering.css`).matchAll(/url\('\/fonts\/(.+?)'\)/g)].map((m) => m[1]);
    expect(fonts).toHaveLength(4); expect(shipped).toEqual(expect.arrayContaining([...fonts, 'OFL-archivo.txt', 'OFL-barlow.txt', 'OFL-inconsolata.txt']));
  });
  it('waits for the fonts before an arena is painted', () => {
    const painters = files.filter(([, t]) => /new Stage\(/.test(t)); expect(painters.length).toBeGreaterThan(2);
    for (const [f, t] of painters) expect(t, f).toMatch(/await lettered\(\);\s+const stage = new Stage\(/);
  });
});
