import { describe, expect, it } from 'vitest';
// @ts-expect-error no types for Node
import { readdirSync, readFileSync } from 'node:fs';
import { Sound } from '../src/game/audio';
import { TAKES } from '../src/game/foundry';
import { HOUSES, type Club } from '../src/game/houses';
import { LOOPS, ONCE, sirenOf, SIRENS } from '../src/game/samples';

const DIR = 'public/sounds/', loops: string[] = Object.values(LOOPS), files = [...loops, ...Object.values(ONCE).flat()], songs = [...loops, ...ONCE.drums, ...ONCE.siren, ...ONCE.onair, ...ONCE.jingle, ...ONCE.second];
const wav = (name: string) => { const b = readFileSync(DIR + name), at = b.indexOf('data', 12, 'latin1'), n = b.readUInt32LE(at + 4) / 2; return { rate: b.readUInt32LE(24) as number, channels: b.readUInt16LE(22) as number, x: Float32Array.from({ length: n }, (_, i) => b.readInt16LE(at + 8 + i * 2) / 32768) }; };

describe('sounds made from the songs of the game', () => {
  it('ships every file it names, and nothing else', () => expect(readdirSync(DIR).sort()).toEqual([...files].sort()));
  it('weighs little in all', () => expect(files.reduce((n, f) => n + readFileSync(DIR + f).length, 0)).toBeLessThan(1_335_000));
  it('gives each arena its own siren', () => { expect([...SIRENS].sort()).toEqual(Object.entries(HOUSES).filter(([c, h]) => h.club === c).map(([c]) => c).sort()); expect(ONCE.siren).toEqual(SIRENS.map((c) => `siren-${c.toLowerCase()}.mp3`)); });
  it('never asks for a siren that does not exist', () => { for (const c of Object.keys(HOUSES)) expect(sirenOf(HOUSES[c as Club].club), c).toBeGreaterThanOrEqual(0); });
  it.each(songs)('%s says it comes from Suno', (f) => expect(readFileSync(DIR + f).includes('Suno')).toBe(true));
  it('has one recording for each take', () => { for (const [n, l] of Object.entries(ONCE)) expect(l.length, n).toBe(TAKES[n as keyof typeof ONCE]); });
  it.each([...ONCE.sweep, ...ONCE.magnet, ...ONCE.launch, ...ONCE.loft])('%s swells: nothing strikes when a ball is thrown', (f) => { const { x, rate } = wav(f), top = (a: number, b: number) => x.subarray(a * rate, b * rate).reduce((m, v) => Math.max(m, Math.abs(v)), 0); expect(top(0, 0.01)).toBeLessThan(0.05 * top(0, 0.4)); });
  it.each(loops)('%s closes without a click, never clips, and holds its level', (f) => {
    const { x, channels, rate } = wav(f); let step = 0, top = 0; for (let i = 1; i < x.length; i++) { step = Math.max(step, Math.abs(x[i] - x[i - 1])); top = Math.max(top, Math.abs(x[i])); }
    expect(channels).toBe(1); expect(rate).toBeGreaterThanOrEqual(8000); expect(top).toBeLessThan(0.95); expect(Math.abs(x[0] - x[x.length - 1])).toBeLessThanOrEqual(step);
  });
  it('gives the Maniacs a game show in two acts that take turns, and nobody else one', () => {
    const play = (club: Club) => { const s = new Sound(), heard: string[] = []; Object.assign(s, { ctx: {}, club, hit: (n: string, _: number, o: { take?: number }) => heard.push(n + (o.take ?? '')), lend: (n: string) => heard.push(n) > 0, cheer: () => {}, crowded: false }); for (let i = 0; i < 3; i++) { s.goal(); s.show('money'); s.show('music'); } return heard; };
    const own = `siren${sirenOf('MANIACS')}`; expect(play('MANIACS')).toEqual([own, 'till', 'jingle0', 'onair', 'jackpot', 'jingle1', own, 'till', 'jingle0']);
    expect(play('ANVIL')).toEqual(Array(3).fill(`siren${sirenOf('ANVIL')}`));
  });
});
