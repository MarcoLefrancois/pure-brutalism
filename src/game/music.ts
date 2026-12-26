import type { Match, Phase } from '../core/match';

/** `files`: one, or several layers that turn together. `from` and `lasts`, in seconds: the loop, a little inside the file, away from the silence a compressor adds at both ends. `level`: against the volume of SETTINGS. */
export interface Song { files: readonly string[]; from: number; lasts: number; level: number; /** Played once, before the first turn. */ opens?: true }
/** Made by `tools/music/make.py`, from songs Marco made with Suno. */
export const SONGS = {
  /** The Cascade: it opens with its voice, then turns without end on 16 bars that have none. */
  title: { files: ['cascade.m4a'], from: 1833120 / 48000 + 0.15, lasts: 1554131 / 48000, level: 1, opens: true },
  /** Gridlock: drums and machines, then the guitars, then the bass (`layersOf`). Well behind the blows: 0.5, 0.35 and 0.25 were too loud (Marco, 2026-12-25). */
  match: { files: ['gridlock-base.m4a', 'gridlock-guitar.m4a', 'gridlock-bass.m4a'], from: 0.5, lasts: 1526923 / 48000, level: 0.158 },
  /** Meltdown Protocol, on the great nights: the drums, then guitar, synths and brass, then the bass (Marco, 2026-12-26: the three steps sounded the same). Its drums are quieter than the base of Gridlock and the whole song a little louder. */
  great: { files: ['meltdown-base.m4a', 'meltdown-guitar.m4a', 'meltdown-bass.m4a'], from: 0.5, lasts: 768000 / 48000, level: 0.18 },
} as const satisfies Record<string, Song>;
export type Tune = keyof typeof SONGS;

/** Which song a match gets: Meltdown Protocol on a Rivalry Night (Heat above 75) and in a final, Gridlock on every other evening. */
export const songOf = (m: Pick<Match, 'mood' | 'golden'>): Tune => ((m.mood?.risk ?? 0) > 0 || m.golden ? 'great' : 'match');
/** Seconds on the clock when the bass comes in. */
export const LAST = 20;
/** What plays of a match, layer by layer. The base alone until the first point; then the guitars, as long as one goal at most lies between the two,
 *  or from start to end before a full house (Crowd Hype of 75 and more). The bass for the last seconds
 *  of the second half, whatever the score. Everything in overtime, the base alone at half time. */
export function layersOf(m: Pick<Match, 'phase' | 'half' | 'clock' | 'score' | 'mood'>, goal: number): [boolean, boolean, boolean] {
  const [a, b] = m.score; if (m.phase === 'half') return [true, false, false]; if (m.half === 3) return [true, true, true];
  return [true, (m.mood?.breath ?? 1) > 1 || (a + b > 0 && Math.abs(a - b) <= goal), m.half === 2 && m.clock <= LAST * 60];
}
/** An injury silences the music until the ball is back in play: the walk back to the kick-off is still part of it. */
export const stillOf = (was: boolean, phase: Phase): boolean => phase === 'injury' || (was && phase === 'kickoff');
/** Under a big blow the music drops by 6 dB at once, and is back in a third of a second. */
export const DIP = { to: 0.5, down: 0.01, back: 1 / 3 };
/** Seconds for a layer to come in, and to leave. */
export const FADE = { in: 1, out: 3 };

/** Compression never writes the same bar twice alike: the last 10 ms of the loop melt into what comes just before its start, or the turn would click. */
export function seam(b: AudioBuffer, song: Song): AudioBuffer {
  const n = Math.round(b.sampleRate / 100), from = Math.round(song.from * b.sampleRate), to = Math.round((song.from + song.lasts) * b.sampleRate);
  for (let c = 0; c < b.numberOfChannels; c++) { const x = b.getChannelData(c); for (let i = 1; i <= n && to <= x.length; i++) x[to - n + i - 1] += (x[from - n + i - 1] - x[to - n + i - 1]) * (i / n); }
  return b;
}

/** One press on MUSIC: silence, or the level it had before. Somebody who never had one gets the usual. */
export const flip = (now: number, before: number): number => (now > 0 ? 0 : before > 0 && before <= 1 ? before : 0.6);

/** Music has its own way out: through the compressor of the sounds, it would push the blows down. A missing file is a silent game, nothing more. */
export class Music {
  private volume = 0.6; private wanted?: Tune; private away = false; private held = false; private still = false; private opened = false; private loading = false;
  private readonly out: GainNode; /** Between the songs and the way out: it dips under a blow, whatever the level. */ private readonly dip: GainNode; private on: readonly boolean[] = [true];
  private song?: { of: Tune; buffers: (AudioBuffer | undefined)[] }; private now?: { of: Tune; sources: AudioBufferSourceNode[]; layers: (GainNode | undefined)[]; gain: GainNode; since: number };
  constructor(private readonly ctx: BaseAudioContext, /** The sounds come first. */ private readonly after: Promise<unknown>) { this.out = ctx.createGain(); this.out.gain.value = this.volume; this.out.connect(ctx.destination); this.dip = ctx.createGain(); this.dip.connect(this.out); }

  /** The song of the moment, or none. What was playing leaves in `fade` seconds. The browser holds it all until the first key or click. */
  play(tune: Tune | undefined, fade = 1): void { this.wanted = tune; if (this.still) { this.still = false; this.level(); } this.settle(fade); }
  setVolume(v: number): void { this.volume = v; this.level(); this.settle(); }
  /** The window is behind another one. */
  hide(away: boolean): void { this.away = away; this.level(); }
  /** The match is paused: half as loud. Asked at every image. */
  pause(held: boolean): void { if (held !== this.held) { this.held = held; this.level(); } }

  /** What the match goes through. Asked at every image. */
  follow(phase: Phase): void { const s = stillOf(this.still, phase); if (s !== this.still) { this.still = s; this.level(); } }
  /** A big tackle, or a Link-Up Move that comes off. */
  duck(): void { const g = this.dip.gain, t = this.ctx.currentTime, now = g.value; g.cancelScheduledValues(t); g.setValueAtTime(now, t); g.linearRampToValueAtTime(DIP.to, t + DIP.down); g.linearRampToValueAtTime(1, t + DIP.down + DIP.back); }

  /** The layers that are heard. All of them turn, heard or not, so that none can come in beside the beat. Asked at every image. */
  mix(on: readonly boolean[]): void {
    const was = this.on; if (on.length === was.length && on.every((v, i) => v === was[i])) return; this.on = on;
    // Three time constants: 95 % of the way.
    this.now?.layers.forEach((g, i) => { if (!!on[i] !== !!was[i]) g?.gain.setTargetAtTime(on[i] ? 1 : 0, this.ctx.currentTime, (on[i] ? FADE.in : FADE.out) / 3); });
  }

  private level(): void { this.out.gain.setTargetAtTime(this.away || this.still ? 0 : this.volume * (this.held ? 0.5 : 1), this.ctx.currentTime, 0.05); }
  private settle(fade = 1): void {
    const want = this.volume > 0 ? this.wanted : undefined, n = this.now, t = this.ctx.currentTime;
    if (n && n.of !== want) { if (n.of === 'title' && t - n.since > 2) this.opened = true; this.now = undefined; n.gain.gain.setTargetAtTime(0, t, fade / 5); for (const s of n.sources) s.stop(t + fade * 1.2); }
    // Decoded, a song weighs 18 to 37 MB: one at a time.
    if (this.song && this.song.of !== want) this.song = undefined;
    if (!want) return; if (!this.song) void this.load(want); else if (!this.now) this.start(this.song);
  }
  /** At volume 0 nothing is fetched. */
  private async load(of: Tune): Promise<void> {
    if (this.loading) return; this.loading = true; const song: Song = SONGS[of];
    const get = async (file: string): Promise<AudioBuffer | undefined> => { try { const r = await fetch(`${import.meta.env.BASE_URL}music/${file}`); return r.ok ? seam(await this.ctx.decodeAudioData(await r.arrayBuffer()), song) : undefined; } catch { return undefined; } };
    await this.after.catch(() => {}); const buffers = await Promise.all(song.files.map(get)), first = buffers[0];
    this.loading = false; if (first) this.song = { of, buffers };
    // The player may have gone elsewhere meanwhile. A file that is missing is not asked for again.
    if (first || this.wanted !== of) this.settle();
  }
  /** The voice opens the game once; coming back from a match finds the loop. */
  private start({ of, buffers }: { of: Tune; buffers: (AudioBuffer | undefined)[] }): void {
    const song: Song = SONGS[of], gain = this.ctx.createGain(), sources: AudioBufferSourceNode[] = [], at = this.ctx.currentTime + 0.02; gain.gain.value = song.level; gain.connect(this.dip);
    const layers = buffers.map((buffer, i) => {
      if (!buffer) return undefined; const source = this.ctx.createBufferSource(), layer = this.ctx.createGain(); source.buffer = buffer; source.loop = true; source.loopStart = song.from; source.loopEnd = song.from + song.lasts; layer.gain.value = i === 0 || this.on[i] ? 1 : 0;
      source.connect(layer).connect(gain); source.start(at, song.opens && !this.opened ? 0 : song.from); sources.push(source); return layer;
    });
    this.now = { of, sources, layers, gain, since: at };
  }
}
