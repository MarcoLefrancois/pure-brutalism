/** The song of the title screen: it opens with its voice, then turns without end on 16 bars that have none. Made by `tools/music/make.py`. */
export const CASCADE = 'cascade.m4a';
/** Seconds. A little inside the loop, away from the silence a compressor adds at both ends of a file. */
export const LOOP = { from: 1833120 / 48000 + 0.15, lasts: 1554131 / 48000 };

/** Compression never writes the same bar twice alike: the last 10 ms of the loop melt into what comes just before its start, or the turn would click. */
export function seam(b: AudioBuffer): AudioBuffer {
  const n = Math.round(b.sampleRate / 100), from = Math.round(LOOP.from * b.sampleRate), to = Math.round((LOOP.from + LOOP.lasts) * b.sampleRate);
  for (let c = 0; c < b.numberOfChannels; c++) { const x = b.getChannelData(c); for (let i = 1; i <= n && to <= x.length; i++) x[to - n + i - 1] += (x[from - n + i - 1] - x[to - n + i - 1]) * (i / n); }
  return b;
}

/** One press on MUSIC: silence, or the level it had before. Somebody who never had one gets the usual. */
export const flip = (now: number, before: number): number => (now > 0 ? 0 : before > 0 && before <= 1 ? before : 0.6);

/** Music has its own way out: through the compressor of the sounds, it would push the blows down. A missing file is a silent title screen, nothing more. */
export class Music {
  private volume = 0.6; private wanted = false; private away = false; private opened = false; private loading = false;
  private readonly out: GainNode; private song?: AudioBuffer; private now?: { source: AudioBufferSourceNode; gain: GainNode; since: number };
  constructor(private readonly ctx: BaseAudioContext, /** The sounds come first. */ private readonly after: Promise<unknown>) { this.out = ctx.createGain(); this.out.gain.value = this.volume; this.out.connect(ctx.destination); }

  /** On the title screen, and nowhere else. The browser holds it until the first key or click. */
  title(on: boolean): void { this.wanted = on; this.settle(); }
  setVolume(v: number): void { this.volume = v; this.level(); this.settle(); }
  /** The window is behind another one. */
  hide(away: boolean): void { this.away = away; this.level(); }

  private level(): void { this.out.gain.setTargetAtTime(this.away ? 0 : this.volume, this.ctx.currentTime, 0.05); }
  private settle(): void {
    if (this.wanted && this.volume > 0) { if (!this.song) void this.load(); else if (!this.now) this.play(this.song); return; }
    // Decoded, the song weighs 27 MB: it does not stay for a match.
    const n = this.now, t = this.ctx.currentTime; this.song = this.now = undefined; if (!n) return;
    if (t - n.since > 2) this.opened = true; n.gain.gain.setTargetAtTime(0, t, 0.2); n.source.stop(t + 1.2);
  }
  /** At volume 0 nothing is fetched. */
  private async load(): Promise<void> {
    if (this.loading) return; this.loading = true;
    try { await this.after; const r = await fetch(`${import.meta.env.BASE_URL}music/${CASCADE}`); if (r.ok) this.song = seam(await this.ctx.decodeAudioData(await r.arrayBuffer())); } catch { /* no music */ }
    this.loading = false; if (this.song) this.settle();
  }
  /** The voice opens the game once; coming back from a match finds the loop. */
  private play(song: AudioBuffer): void {
    const source = this.ctx.createBufferSource(), gain = this.ctx.createGain(); source.buffer = song; source.loop = true; source.loopStart = LOOP.from; source.loopEnd = LOOP.from + LOOP.lasts;
    source.connect(gain).connect(this.out); source.start(0, this.opened ? LOOP.from : 0); this.now = { source, gain, since: this.ctx.currentTime };
  }
}
