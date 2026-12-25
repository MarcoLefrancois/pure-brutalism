// @ts-expect-error no types for Node
import { readdirSync, readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { moodOf } from '../src/core/story';
import { DIP, FADE, flip, layersOf, Music, seam, SONGS, songOf, stillOf } from '../src/game/music';

const DIR = 'public/music/', files = Object.values(SONGS).flatMap((s) => [...s.files] as string[]);
type Gain = { gain: Record<'setTargetAtTime' | 'setValueAtTime' | 'linearRampToValueAtTime' | 'cancelScheduledValues', ReturnType<typeof vi.fn>> & { value: number }; connect: unknown };
/** A room without a loudspeaker. The first gain is the way out, the second dips under the blows, then one for each song that starts and one for each of its layers. */
const room = (fetches: (url: string) => Promise<unknown> = async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(0) })) => {
  const sources: { start: ReturnType<typeof vi.fn>; stop: ReturnType<typeof vi.fn>; loopStart: number; loopEnd: number }[] = [], gains: Gain[] = [], asked: string[] = [];
  vi.stubGlobal('fetch', (url: string) => { asked.push(url.split('/').pop()!); return fetches(url); });
  const ctx = { currentTime: 0, destination: {}, decodeAudioData: async () => ({ sampleRate: 48000, numberOfChannels: 0 }), createGain: () => { const g = { gain: { value: 1, setTargetAtTime: vi.fn(), setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), cancelScheduledValues: vi.fn() }, connect: (n: unknown) => n }; gains.push(g); return g; },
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
    const { ctx, sources, m } = room(); m.play('title'); await tick(); expect(sources).toHaveLength(1); expect(sources[0].start).toHaveBeenCalledWith(expect.any(Number), 0); expect(sources[0].loopEnd - sources[0].loopStart).toBeCloseTo(SONGS.title.lasts, 6);
    ctx.currentTime = 30; m.play(undefined); expect(sources[0].stop).toHaveBeenCalled(); m.play('title'); await tick(); expect(sources[1].start).toHaveBeenCalledWith(expect.any(Number), SONGS.title.from);
  });
  it('plays the base alone until the first point, then the guitars while one goal at most lies between the two', () => {
    const at = (a: number, b: number, half: 1 | 2 | 3 = 1, clock = 60 * 60, phase: 'play' | 'half' = 'play') => layersOf({ score: [a, b], half, clock, phase }, 10).map(Number).join('');
    expect(at(0, 0)).toBe('100'); expect(at(2, 0)).toBe('110'); expect(at(10, 0)).toBe('110'); expect(at(0, 11)).toBe('100'); expect(at(30, 22)).toBe('110'); expect(at(12, 0)).toBe('100');
    expect(at(0, 0, 2, 21 * 60)).toBe('100'); expect(at(0, 0, 2, 20 * 60)).toBe('101'); expect(at(40, 0, 2, 60)).toBe('101'); expect(at(10, 10, 2, 60)).toBe('111'); expect(at(10, 10, 1, 60)).toBe('110');
    expect(at(0, 0, 3)).toBe('111'); expect(at(10, 10, 3)).toBe('111'); expect(at(10, 10, 1, 0, 'half')).toBe('100'); expect(at(10, 10, 2, 0, 'half')).toBe('100');
  });
  it('keeps Meltdown Protocol for Rivalry Night and the finals', () => {
    const night = (hype: number, heat: number) => songOf({ mood: moodOf({ hype, heat }) }); expect([night(50, 76), night(90, 76), night(50, 75), night(90, 40)]).toEqual(['great', 'great', 'match', 'match']); expect(songOf({})).toBe('match'); expect(songOf({ golden: true })).toBe('great'); expect(songOf({ golden: false })).toBe('match');
  });
  it('plays the guitars from start to end before a full house', () => {
    const at = (hype: number, score: [number, number], phase: 'play' | 'half' = 'play') => layersOf({ score, half: 1, clock: 3600, phase, mood: moodOf({ hype, heat: 40 }) }, 10)[1]; expect([at(75, [0, 0]), at(75, [50, 0]), at(74, [50, 0]), at(74, [0, 0]), at(75, [50, 0], 'half')]).toEqual([true, true, false, false, false]);
  });
  it('goes from one song of the matches to the other', async () => { const { sources, asked, m } = room(); m.play('match'); await tick(); m.play('great'); await tick(); expect(asked.slice(3)).toEqual([...SONGS.great.files]); expect(sources).toHaveLength(6); for (const s of sources.slice(0, 3)) expect(s.stop).toHaveBeenCalled(); expect(sources[3].loopEnd - sources[3].loopStart).toBeCloseTo(16, 6); });
  it('starts every layer at the same instant, and only opens and closes them', async () => {
    const { sources, gains, m } = room(); m.mix([true, false, false]); m.play('match'); await tick(); expect(sources).toHaveLength(3); for (const s of sources) expect(s.start.mock.calls[0]).toEqual(sources[0].start.mock.calls[0]);
    const [, , , base, guitar, bass] = gains; expect([base, guitar, bass].map((g) => g.gain.value)).toEqual([1, 0, 0]);
    m.mix([true, true, false]); expect(guitar.gain.setTargetAtTime.mock.lastCall).toEqual([1, 0, FADE.in / 3]); m.mix([true, true, false]); expect(guitar.gain.setTargetAtTime).toHaveBeenCalledTimes(1); m.mix([true, false, false]); expect(guitar.gain.setTargetAtTime.mock.lastCall).toEqual([0, 0, FADE.out / 3]);
    expect(base.gain.setTargetAtTime).not.toHaveBeenCalled(); expect(bass.gain.setTargetAtTime).not.toHaveBeenCalled(); expect(sources).toHaveLength(3); for (const s of sources) expect(s.stop).not.toHaveBeenCalled();
  });
  it('keeps the title whole, whatever a match left open', async () => { const { gains, m } = room(); m.mix([true, false, false]); m.play('title'); await tick(); expect(gains).toHaveLength(4); expect(gains[3].gain.value).toBe(1); });
  it('plays on without a layer that is missing, and not at all without the base', async () => {
    const but = (no: string) => async (url: string) => ({ ok: !url.includes(no), arrayBuffer: async () => new ArrayBuffer(0) }), a = room(but('guitar')); a.m.play('match'); await tick(); expect(a.sources).toHaveLength(2); a.m.mix([true, true, true]);
    const b = room(but('base')); b.m.play('match'); await tick(); expect(b.sources).toHaveLength(0);
  });
  it('plays Gridlock in a match, from its first beat, behind the blows', async () => {
    const { sources, gains, asked, m } = room(); m.play('match'); await tick(); expect(asked).toEqual([...SONGS.match.files]); expect(sources).toHaveLength(3);
    expect(sources[0].start).toHaveBeenCalledWith(expect.any(Number), SONGS.match.from); expect(sources[0].loopEnd - sources[0].loopStart).toBeCloseTo(SONGS.match.lasts, 6); expect(gains[2].gain.value).toBe(SONGS.match.level); expect(SONGS.match.level).toBeLessThan(SONGS.title.level);
  });
  it('goes from the title to a match without the two playing on', async () => {
    const { sources, m } = room(); m.play('title'); await tick(); m.play('match'); await tick(); expect(sources).toHaveLength(4); expect(sources[0].stop).toHaveBeenCalled(); expect(sources[1].stop).not.toHaveBeenCalled();
  });
  it('plays the match when the player left the title before its song was in', async () => { const { sources, asked, m } = room(); m.play('title'); m.play('match'); await tick(); await tick(); expect(asked).toEqual([...SONGS.title.files, ...SONGS.match.files]); expect(sources).toHaveLength(3); expect(sources[0].loopStart).toBe(SONGS.match.from); });
  it('does not start again when the same match is played over', async () => { const { sources, m } = room(); m.play('match'); await tick(); m.play('match'); await tick(); expect(sources).toHaveLength(3); expect(sources[0].stop).not.toHaveBeenCalled(); });
  it('leaves in three seconds at the final whistle, and comes back for the next match', async () => {
    const { ctx, sources, m } = room(); m.play('match'); await tick(); ctx.currentTime = 100; m.play(undefined, 3); const at = sources[0].stop.mock.calls[0][0]; expect(at).toBeGreaterThanOrEqual(103); expect(at).toBeLessThan(104); for (const s of sources) expect(s.stop).toHaveBeenCalledWith(at); m.play('match'); await tick(); expect(sources).toHaveLength(6);
  });
  it('is half as loud in a pause, and silent behind another window', () => {
    const { gains, m } = room(), last = () => gains[0].gain.setTargetAtTime.mock.lastCall![0]; m.setVolume(0.6); m.pause(true); expect(last()).toBeCloseTo(0.3); m.hide(true); expect(last()).toBe(0); m.hide(false); m.pause(false); expect(last()).toBeCloseTo(0.6);
    const n = gains[0].gain.setTargetAtTime.mock.calls.length; m.pause(false); expect(gains[0].gain.setTargetAtTime).toHaveBeenCalledTimes(n);
  });
  it('drops by 6 dB under a big blow and is back in a third of a second, without moving the level', () => {
    const { ctx, gains, m } = room(), g = gains[1].gain, n = gains[0].gain.setTargetAtTime.mock.calls.length; ctx.currentTime = 5; g.value = 0.8; m.duck(); expect(20 * Math.log10(DIP.to)).toBeCloseTo(-6, 0);
    expect(g.cancelScheduledValues).toHaveBeenCalledWith(5); expect(g.setValueAtTime).toHaveBeenCalledWith(0.8, 5); expect(g.linearRampToValueAtTime.mock.calls).toEqual([[DIP.to, 5 + DIP.down], [1, 5 + DIP.down + 1 / 3]]); expect(gains[0].gain.setTargetAtTime).toHaveBeenCalledTimes(n);
  });
  it('is silent from an injury until the ball is back in play', () => {
    expect([stillOf(false, 'injury'), stillOf(true, 'kickoff'), stillOf(true, 'play'), stillOf(false, 'kickoff'), stillOf(true, 'half'), stillOf(true, 'over')]).toEqual([true, true, false, false, false, false]);
    const { gains, m } = room(), out = gains[0].gain.setTargetAtTime, last = () => out.mock.lastCall![0]; m.setVolume(0.6); m.follow('play'); const n = out.mock.calls.length; m.follow('injury'); expect(last()).toBe(0); m.follow('kickoff'); m.follow('kickoff'); expect(out).toHaveBeenCalledTimes(n + 1); m.pause(true); expect(last()).toBe(0); m.pause(false); m.follow('play'); expect(last()).toBeCloseTo(0.6);
  });
  it('has its music back when a match is left on an injury', () => { const { gains, m } = room(); m.setVolume(0.6); m.follow('injury'); m.play('title'); expect(gains[0].gain.setTargetAtTime.mock.lastCall![0]).toBeCloseTo(0.6); });
  it('turns without a click', () => {
    for (const s of Object.values(SONGS)) { const rate = 1000, end = Math.round((s.from + s.lasts) * rate), x = Float32Array.from({ length: end + 300 }, (_, i) => (i < end - 5000 ? 0.4 : -0.4)); seam({ sampleRate: rate, numberOfChannels: 1, getChannelData: () => x } as unknown as AudioBuffer, s); expect(x[end - 1], s.files[0]).toBeCloseTo(x[Math.round(s.from * rate) - 1], 5); }
  });
  it('fetches nothing at volume 0', async () => { const { asked, m } = room(); m.setVolume(0); m.play('title'); m.play('match'); await tick(); expect(asked).toEqual([]); });
  it('plays nothing if the player has left before the song is in', async () => { const { sources, m } = room(); m.play('title'); m.play(undefined); await tick(); expect(sources).toHaveLength(0); });
  it('goes on without a word when the file is missing, and does not ask again and again', async () => { const { sources, asked, m } = room(async () => { throw new Error('offline'); }); m.play('match'); await tick(); await tick(); expect(sources).toHaveLength(0); expect(asked).toHaveLength(SONGS.match.files.length); });
});
