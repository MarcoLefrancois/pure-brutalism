// @ts-expect-error: the tests run in Node, the game does not.
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { weave } from '../src/core/training';

const dir = 'src/core/', files = (readdirSync(dir) as string[]).filter((f) => f.endsWith('.ts'));
/** The code without what is said about it. */
const code = (f: string): string => (readFileSync(dir + f, 'utf8') as string).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
describe('the rules of the match', () => {
  it('use no chance of their own, no sine and no clock', () => { expect(files.length).toBeGreaterThan(20); for (const f of files) expect(code(f).match(/Math\.(random|sin)\b|\b(Date\.now|new Date|performance\.now)\b/g), f).toBeNull(); });
  it('weave as wide as before, from one side to the other', () => { const l = Array.from({ length: 568 }, (_, t) => weave(t)); expect([weave(0), weave(71), weave(142), weave(213), weave(284)]).toEqual([0, 1, 0, -1, 0]); expect(Math.max(...l)).toBe(1); expect(Math.min(...l)).toBe(-1); l.forEach((v, t) => expect(Math.abs(v - Math.sin(t / 45))).toBeLessThan(0.26)); });
});
