/** `from` and `lasts`, in seconds: the loop, a little inside the file, away from the silence a compressor adds at both ends. `level`: against the volume of SETTINGS. */
export interface Song { file: string; from: number; lasts: number; level: number; /** Played once, before the first turn. */ opens?: true }
/** Made by `tools/music/make.py`, from songs Marco made with Suno. */
export const SONGS = {
  /** The Cascade: it opens with its voice, then turns without end on 16 bars that have none. */
  title: { file: 'cascade.m4a', from: 1833120 / 48000 + 0.15, lasts: 1554131 / 48000, level: 1, opens: true },
  /** Gridlock, its base alone: drums and machines, without the guitars or the bass. Well behind the blows: 0.5, 0.35 and 0.25 were too loud (Marco, 2026-12-25). */
  match: { file: 'gridlock-base.m4a', from: 0.5, lasts: 1526923 / 48000, level: 0.158 },
} as const satisfies Record<string, Song>;
export type Tune = keyof typeof SONGS;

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
  private volume = 0.6; private wanted?: Tune; private away = false; private held = false; private opened = false; private loading = false;
  private readonly out: GainNode; private song?: { of: Tune; buffer: AudioBuffer }; private now?: { of: Tune; source: AudioBufferSourceNode; gain: GainNode; since: number };
  constructor(private readonly ctx: BaseAudioContext, /** The sounds come first. */ private readonly after: Promise<unknown>) { this.out = ctx.createGain(); this.out.gain.value = this.volume; this.out.connect(ctx.destination); }

  /** The song of the moment, or none. What was playing leaves in `fade` seconds. The browser holds it all until the first key or click. */
  play(tune: Tune | undefined, fade = 1): void { this.wanted = tune; this.settle(fade); }
  setVolume(v: number): void { this.volume = v; this.level(); this.settle(); }
  /** The window is behind another one. */
  hide(away: boolean): void { this.away = away; this.level(); }
  /** The match is paused: half as loud. Asked at every image. */
  pause(held: boolean): void { if (held !== this.held) { this.held = held; this.level(); } }

  private level(): void { this.out.gain.setTargetAtTime(this.away ? 0 : this.volume * (this.held ? 0.5 : 1), this.ctx.currentTime, 0.05); }
  private settle(fade = 1): void {
    const want = this.volume > 0 ? this.wanted : undefined, n = this.now, t = this.ctx.currentTime;
    if (n && n.of !== want) { if (n.of === 'title' && t - n.since > 2) this.opened = true; this.now = undefined; n.gain.gain.setTargetAtTime(0, t, fade / 5); n.source.stop(t + fade * 1.2); }
    // Decoded, a song weighs 12 to 27 MB: one at a time.
    if (this.song && this.song.of !== want) this.song = undefined;
    if (!want) return; if (!this.song) void this.load(want); else if (!this.now) this.start(this.song);
  }
  /** At volume 0 nothing is fetched. */
  private async load(of: Tune): Promise<void> {
    if (this.loading) return; this.loading = true; let buffer: AudioBuffer | undefined;
    try { await this.after; const r = await fetch(`${import.meta.env.BASE_URL}music/${SONGS[of].file}`); if (r.ok) buffer = seam(await this.ctx.decodeAudioData(await r.arrayBuffer()), SONGS[of]); } catch { /* no music */ }
    this.loading = false; if (buffer) this.song = { of, buffer };
    // The player may have gone elsewhere meanwhile. A file that is missing is not asked for again.
    if (buffer || this.wanted !== of) this.settle();
  }
  /** The voice opens the game once; coming back from a match finds the loop. */
  private start({ of, buffer }: { of: Tune; buffer: AudioBuffer }): void {
    const song: Song = SONGS[of], source = this.ctx.createBufferSource(), gain = this.ctx.createGain(); source.buffer = buffer; source.loop = true; source.loopStart = song.from; source.loopEnd = song.from + song.lasts; gain.gain.value = song.level;
    source.connect(gain).connect(this.out); source.start(0, song.opens && !this.opened ? 0 : song.from); this.now = { of, source, gain, since: this.ctx.currentTime };
  }
}
