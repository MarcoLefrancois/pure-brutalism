// @ts-expect-error no types for Node
import { readdirSync, readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { flip, Music, seam, SONGS } from '../src/game/music';

const DIR = 'public/music/', files = Object.values(SONGS).map((s) => s.file as string);
type Gain = { gain: { value: number; setTargetAtTime: ReturnType<typeof vi.fn> }; connect: unknown };
/** A room without a loudspeaker. The first gain is the way out, then one for each song that starts. */
const room = (fetches: (url: string) => Promise<unknown> = async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(0) })) => {
  const sources: { start: ReturnType<typeof vi.fn>; stop: ReturnType<typeof vi.fn>; loopStart: number; loopEnd: number }[] = [], gains: Gain[] = [], asked: string[] = [];
  vi.stubGlobal('fetch', (url: string) => { asked.push(url.split('/').pop()!); return fetches(url); });
  const ctx = { currentTime: 0, destination: {}, decodeAudioData: async () => ({ sampleRate: 48000, numberOfChannels: 0 }), createGain: () => { const g = { gain: { value: 1, setTargetAtTime: vi.fn() }, connect: (n: unknown) => n }; gains.push(g); return g; },
    createBufferSource: () => { const s = { start: vi.fn(), stop: vi.fn(), connect: (n: unknown) => n, loopStart: 0, loopEnd: 0 }; sources.push(s); return s; } };
  return { ctx, sources, gains, asked, m: new Music(ctx as unknown as BaseAudioContext, Promise.resolve()) };
};
const tick = () => new Promise((r) => setTimeout(r, 0));
afterEach(() => { vi.unstubAllGlobals(); });

describe('the music of the game', () => {
  it('goes silent at one press, and comes back at the level it had', () => { expect(flip(0.3, 0.6)).toBe(0); expect(flip(0, 0.3)).toBe(0.3); expect(flip(0, 0)).toBe(0.6); });
  it('ships its songs, 3 MB at most together, and says they come from Suno', () => {
    expect(readdirSync(DIR).sort()).toEqual([...files].sort()); let all = 0; for (const f of files) { const b = readFileSync(DIR + f); all += b.length; expect(b.includes('Suno'), f).toBe(true); } expect(all).toBeLessThan(3_000_000);
  });
  it('opens with the voice, then comes back on the loop after a match', async () => {
    const { ctx, sources, m } = room(); m.play('title'); await tick(); expect(sources).toHaveLength(1); expect(sources[0].start).toHaveBeenCalledWith(0, 0); expect(sources[0].loopEnd - sources[0].loopStart).toBeCloseTo(SONGS.title.lasts, 6);
    ctx.currentTime = 30; m.play(undefined); expect(sources[0].stop).toHaveBeenCalled(); m.play('title'); await tick(); expect(sources[1].start).toHaveBeenCalledWith(0, SONGS.title.from);
  });
  it('plays Gridlock in a match, from its first beat, behind the blows', async () => {
    const { sources, gains, asked, m } = room(); m.play('match'); await tick(); expect(asked).toEqual([SONGS.match.file]); expect(sources).toHaveLength(1);
    expect(sources[0].start).toHaveBeenCalledWith(0, SONGS.match.from); expect(sources[0].loopEnd - sources[0].loopStart).toBeCloseTo(SONGS.match.lasts, 6); expect(gains[1].gain.value).toBe(SONGS.match.level); expect(SONGS.match.level).toBeLessThan(SONGS.title.level);
  });
  it('goes from the title to a match without the two playing on', async () => {
    const { sources, m } = room(); m.play('title'); await tick(); m.play('match'); await tick(); expect(sources).toHaveLength(2); expect(sources[0].stop).toHaveBeenCalled(); expect(sources[1].stop).not.toHaveBeenCalled();
  });
  it('plays the match when the player left the title before its song was in', async () => { const { sources, asked, m } = room(); m.play('title'); m.play('match'); await tick(); await tick(); expect(asked).toEqual([SONGS.title.file, SONGS.match.file]); expect(sources).toHaveLength(1); expect(sources[0].loopStart).toBe(SONGS.match.from); });
  it('does not start again when the same match is played over', async () => { const { sources, m } = room(); m.play('match'); await tick(); m.play('match'); await tick(); expect(sources).toHaveLength(1); expect(sources[0].stop).not.toHaveBeenCalled(); });
  it('leaves in three seconds at the final whistle, and comes back for the next match', async () => {
    const { ctx, sources, m } = room(); m.play('match'); await tick(); ctx.currentTime = 100; m.play(undefined, 3); const at = sources[0].stop.mock.calls[0][0]; expect(at).toBeGreaterThanOrEqual(103); expect(at).toBeLessThan(104); m.play('match'); await tick(); expect(sources).toHaveLength(2);
  });
  it('is half as loud in a pause, and silent behind another window', () => {
    const { gains, m } = room(), last = () => gains[0].gain.setTargetAtTime.mock.lastCall![0]; m.setVolume(0.6); m.pause(true); expect(last()).toBeCloseTo(0.3); m.hide(true); expect(last()).toBe(0); m.hide(false); m.pause(false); expect(last()).toBeCloseTo(0.6);
    const n = gains[0].gain.setTargetAtTime.mock.calls.length; m.pause(false); expect(gains[0].gain.setTargetAtTime).toHaveBeenCalledTimes(n);
  });
  it('turns without a click', () => {
    for (const s of Object.values(SONGS)) { const rate = 1000, end = Math.round((s.from + s.lasts) * rate), x = Float32Array.from({ length: end + 300 }, (_, i) => (i < end - 5000 ? 0.4 : -0.4)); seam({ sampleRate: rate, numberOfChannels: 1, getChannelData: () => x } as unknown as AudioBuffer, s); expect(x[end - 1], s.file).toBeCloseTo(x[Math.round(s.from * rate) - 1], 5); }
  });
  it('fetches nothing at volume 0', async () => { const { asked, m } = room(); m.setVolume(0); m.play('title'); m.play('match'); await tick(); expect(asked).toEqual([]); });
  it('plays nothing if the player has left before the song is in', async () => { const { sources, m } = room(); m.play('title'); m.play(undefined); await tick(); expect(sources).toHaveLength(0); });
  it('goes on without a word when the file is missing, and does not ask again and again', async () => { const { sources, asked, m } = room(async () => { throw new Error('offline'); }); m.play('match'); await tick(); await tick(); expect(sources).toHaveLength(0); expect(asked).toHaveLength(1); });
});
