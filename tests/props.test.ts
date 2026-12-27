// @ts-expect-error: the tests run in Node, the game does not.
import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { bring } from '../src/game/props';

afterEach(() => vi.unstubAllGlobals());
describe('what a man brings to his celebration', () => {
  it('is asked for again after a failed read, and only once when it worked', async () => {
    const file = readFileSync('public/props/valve.bin'); let calls = 0;
    vi.stubGlobal('fetch', async () => { if (++calls === 1) throw new Error('offline'); return new Response(file); });
    await expect(bring('valve')).rejects.toThrow('offline'); expect(Object.keys((await bring('valve')).parts).length).toBeGreaterThan(0); await bring('valve'); expect(calls).toBe(2);
  });
});
