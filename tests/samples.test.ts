// @ts-expect-error: the types of node are not installed here. The test runner hands styles over empty, so they are read from the disk.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { countdown, SAMPLES } from '../src/game/samples';

const DIR = 'public/sounds/', files = Object.values(SAMPLES).map((s) => s.file);
const wav = (name: string) => { const b = readFileSync(DIR + name), at = b.indexOf('data', 12, 'latin1'), n = b.readUInt32LE(at + 4) / 2; return { b, channels: b.readUInt16LE(22), rate: b.readUInt32LE(24), x: Float32Array.from({ length: n }, (_, i) => b.readInt16LE(at + 8 + i * 2) / 32768) }; };

describe('sounds cut from the songs of the game', () => {
  it('ships every file it names, and nothing else', () => { for (const f of files) expect(existsSync(DIR + f), f).toBe(true); expect(readdirSync(DIR).sort()).toEqual([...files].sort()); });
  it('weighs less than 150 KB in all', () => { expect(files.reduce((n, f) => n + readFileSync(DIR + f).length, 0)).toBeLessThan(150_000); });
  it.each(files)('%s starts at once, ends in silence and never clips', (f) => {
    const { x, rate, channels } = wav(f), peak = (a: number, b: number) => x.subarray(a, b).reduce((m, v) => Math.max(m, Math.abs(v)), 0);
    expect(channels).toBe(1); expect(peak(0, rate * 0.05)).toBeGreaterThan(0.2); expect(peak(x.length - 6, x.length)).toBeLessThan(0.03); expect(peak(0, x.length)).toBeLessThan(0.95);
  });
  it.each(files)('%s says it comes from Suno', (f) => { expect(readFileSync(DIR + f).includes('Suno')).toBe(true); });
  it('counts the last five seconds louder and higher at each blow', () => {
    const blows = [5, 4, 3, 2, 1].map(countdown);
    for (let i = 1; i < 5; i++) { expect(blows[i].level).toBeGreaterThan(blows[i - 1].level); expect(blows[i].rate).toBeGreaterThan(blows[i - 1].rate); }
    expect(blows[4].level).toBeLessThanOrEqual(1);
  });
});
