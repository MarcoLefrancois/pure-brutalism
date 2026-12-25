// @ts-expect-error no types for Node
import { readdirSync, readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CASCADE, flip, LOOP, Music, seam } from '../src/game/music';

const DIR = 'public/music/', gain = () => { const g = { gain: { value: 1, setTargetAtTime: vi.fn() }, connect: vi.fn((n: unknown) => n) }; return g; };
const room = () => { const sources: { start: ReturnType<typeof vi.fn>; stop: ReturnType<typeof vi.fn>; loopStart: number; loopEnd: number }[] = []; const ctx = { currentTime: 0, destination: {}, createGain: gain, decodeAudioData: async () => ({ sampleRate: 48000, numberOfChannels: 0 }), createBufferSource: () => { const s = { start: vi.fn(), stop: vi.fn(), connect: (n: unknown) => n, loopStart: 0, loopEnd: 0 }; sources.push(s); return s; } }; return { ctx, sources }; };
const tick = () => new Promise((r) => setTimeout(r, 0));
afterEach(() => { vi.unstubAllGlobals(); });

describe('the music of the game', () => {
  it('goes silent at one press, and comes back at the level it had', () => { expect(flip(0.3, 0.6)).toBe(0); expect(flip(0, 0.3)).toBe(0.3); expect(flip(0, 0)).toBe(0.6); });
  it('ships the song of the title screen, light, and says it comes from Suno', () => {
    expect(readdirSync(DIR)).toEqual([CASCADE]); const b = readFileSync(DIR + CASCADE); expect(b.length).toBeLessThan(1_000_000); expect(b.includes('Suno')).toBe(true);
  });
  it('opens with the voice, then comes back on the loop after a match', async () => {
    vi.stubGlobal('fetch', async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(0) })); const { ctx, sources } = room(), m = new Music(ctx as unknown as BaseAudioContext, Promise.resolve());
    m.title(true); await tick(); expect(sources).toHaveLength(1); expect(sources[0].start).toHaveBeenCalledWith(0, 0); expect(sources[0].loopEnd - sources[0].loopStart).toBeCloseTo(LOOP.lasts, 6);
    ctx.currentTime = 30; m.title(false); expect(sources[0].stop).toHaveBeenCalled(); m.title(true); await tick(); expect(sources[1].start).toHaveBeenCalledWith(0, LOOP.from);
  });
  it('turns without a click', () => {
    const rate = 1000, x = Float32Array.from({ length: 71000 }, (_, i) => (i < 60000 ? 0.4 : -0.4)); seam({ sampleRate: rate, numberOfChannels: 1, getChannelData: () => x } as unknown as AudioBuffer);
    expect(x[Math.round((LOOP.from + LOOP.lasts) * rate) - 1]).toBeCloseTo(x[Math.round(LOOP.from * rate) - 1], 5);
  });
  it('fetches nothing at volume 0', async () => { const f = vi.fn(); vi.stubGlobal('fetch', f); const m = new Music(room().ctx as unknown as BaseAudioContext, Promise.resolve()); m.setVolume(0); m.title(true); await tick(); expect(f).not.toHaveBeenCalled(); });
  it('plays nothing if the player has left before the song is in', async () => {
    vi.stubGlobal('fetch', async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(0) })); const { ctx, sources } = room(), m = new Music(ctx as unknown as BaseAudioContext, Promise.resolve()); m.title(true); m.title(false); await tick(); expect(sources).toHaveLength(0);
  });
  it('goes on without a word when the file is missing', async () => { vi.stubGlobal('fetch', async () => { throw new Error('offline'); }); const { ctx, sources } = room(), m = new Music(ctx as unknown as BaseAudioContext, Promise.resolve()); m.title(true); await tick(); expect(sources).toHaveLength(0); });
});
