import { describe, expect, it } from 'vitest';
import audio from '../src/game/audio.ts?raw';
import ignored from '../.gitignore?raw';
import { CAST_NAMES } from '../src/game/foundry';
import { LENT, loudest } from '../src/game/lent';
import { openLent, packLent } from '../src/game/lent-pack';
import { HEARD, REPLACED } from '../src/game/soundlist';

describe('the sounds lent to the game', () => {
  it('names only casts that exist, or files of Mixkit', () => { for (const [key, l] of Object.entries(LENT)) { expect(l.from.length, key).toBeGreaterThan(0); for (const f of l.from) expect(f.startsWith('mix-') || (CAST_NAMES as string[]).includes(f), f).toBe(true); } });
  it('is asked for by the game under each of its names', () => {
    const made = ['claim 0', 'claim 1', 'claim 2', 'coin up', 'coin taken', 'kit up', 'kit taken', 'kit lost'];
    for (const key of Object.keys(LENT)) expect(made.includes(key) || (CAST_NAMES as string[]).includes(key) || audio.includes(`'${key}'`), key).toBe(true);
  });
  it('keeps the files out of a public repository', () => expect(ignored).toMatch(/^public\/lent\/\r?$/m));
  it('gives each sound of the pack back, byte for byte', () => {
    const a = new Uint8Array([1, 2, 3]), b = new Uint8Array([250, 0]), back = openLent(packLent([['mix-1', a], ['mix-22', b]]).buffer);
    expect([...back.keys()]).toEqual(['mix-1', 'mix-22']); expect([...new Uint8Array(back.get('mix-1')!)]).toEqual([...a]); expect([...new Uint8Array(back.get('mix-22')!)]).toEqual([...b]);
  });
  it('measures the loudest tenth of a second, even of a shorter sound', () => { const x = new Float32Array(4410 * 3); x.fill(0.5, 4410, 8820); expect(loudest(x, 44100)).toBeGreaterThan(0.45); expect(loudest(new Float32Array(500).fill(0.25), 44100)).toBeCloseTo(0.25); });
  it('lets the page play what each one replaced', () => { for (const id of REPLACED) expect(HEARD.find((h) => h.id === id)?.ok, id).toBe(true); });
});
