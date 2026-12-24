import type { Save } from '../core/match';
import { cast, hall, TAKES, type Cast } from './foundry';
import type { Club } from './houses';
/** All sound is synthesised: no recording, nothing borrowed. Heavy ones are cast in `foundry.ts`, the rest is built live here. Three layers per impact (see the audio sheet). */
/** Plate modes: [Hz, level]. Deliberately not multiples of one another, which is what makes them sound like steel. */
const STEEL = [[187, 0.13], [311, 0.15], [494, 0.12], [743, 0.075], [1097, 0.035]] as const;
/** What each hall answers to a goal. The first is the boiler's own horn. */
const HORNS: Record<Club, Cast> = { BOILERMEN: 'goal', ANVIL: 'goalAnvil', IRONPORT: 'goalIronport', VESPERA: 'goalVespera', VALKYRION: 'goalValkyrion', TARRAGONA: 'goalTarragona' };
/** What a hall never stops doing, under the crowd: rain on plate, a hum in the steel, wind under the ice, metal running. Kept low: one hears it when the stand is quiet. */
const BEDS: Partial<Record<Club, [BiquadFilterType, hz: number, q: number, level: number]>> = { IRONPORT: ['bandpass', 2700, 0.4, 0.014], VESPERA: ['bandpass', 100, 9, 0.16], VALKYRION: ['bandpass', 430, 4, 0.022], TARRAGONA: ['lowpass', 85, 1, 0.16] };
const SATURATION = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 2.4));

export class Sound {
  private ctx?: AudioContext;
  private master!: GainNode;
  private tail!: GainNode;
  private crowd!: GainNode;
  /** What the stand sounds like from the floor: open, or muffled while the Impact Cam runs. */
  private stand!: BiquadFilterNode;
  private noise!: AudioBuffer;
  volume = 0.8;
  /** Cast sounds have their own way out: the old path squeezes the first instant of a blow, which is where its weight is. */
  private front!: GainNode;
  private room!: GainNode;
  private echo!: ConvolverNode;
  private waves = new Map<string, Float32Array[]>();
  private buffers = new Map<string, AudioBuffer>();
  private last = new Map<Cast, number>();
  /** Live tuning: body of the hit, and steel ring. */
  weight = 1;
  metal = 1;

  private club: Club = 'BOILERMEN'; private readonly rooms = new Map<string, AudioBuffer>(); private bed!: GainNode; private under!: BiquadFilterNode;
  /** The match moves to the hall of this club: its echo, its horn, what it hums. */
  place(club: Club): void {
    if (club === this.club) return; this.club = club; if (!this.ctx) return; this.settle(); const b = BEDS[club], t = this.ctx.currentTime;
    if (b) { this.under.type = b[0]; this.under.frequency.value = b[1]; this.under.Q.value = b[2]; } this.bed.gain.setTargetAtTime(b?.[3] ?? 0, t, 0.4);
  }
  private settle(): void { const r = this.rooms.get(this.club); if (r && this.echo.buffer !== r) this.echo.buffer = r; }

  /** Browsers only allow audio after a key press or a click. */
  unlock(): void { if (this.ctx?.state === 'suspended') void this.ctx.resume(); }

  /** Built at load time: doing it on the first key press caused a visible hitch. */
  prepare(into?: BaseAudioContext): void {
    const c = (this.ctx = (into ?? new AudioContext({ latencyHint: 'interactive' })) as AudioContext);
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6; comp.attack.value = 0.002; comp.release.value = 0.12;
    this.master = c.createGain(); this.master.gain.value = this.volume; 
    // Transparent up to three quarters of full scale, then it rounds off instead of cracking.
    const lid = c.createWaveShaper(); lid.curve = Float32Array.from({ length: 4097 }, (_, i) => { const x = (i / 2048 - 1) * 2, a = Math.abs(x); return a < 0.75 ? x : Math.sign(x) * (0.75 + 0.24 * Math.tanh((a - 0.75) / 0.24)); });
    const half = c.createGain(); half.gain.value = 0.5; half.connect(lid).connect(c.destination); this.master.connect(comp).connect(half);
    this.front = c.createGain(); this.front.gain.value = this.volume; this.front.connect(half); this.echo = c.createConvolver(); this.room = c.createGain(); this.room.connect(this.echo).connect(this.front);
    this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const ir = c.createBuffer(2, c.sampleRate * 1.7, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const q = ir.getChannelData(ch); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * (1 - i / q.length) ** 3.2; }
    const conv = c.createConvolver(); conv.buffer = ir; this.tail = c.createGain(); this.tail.gain.value = 0.32; this.tail.connect(conv).connect(this.master);
    const crowd = c.createBufferSource(); crowd.buffer = this.noise; crowd.loop = true;
    const lp = c.createBiquadFilter(); lp.type = 'bandpass'; lp.frequency.value = 380; lp.Q.value = 0.7;
    this.crowd = c.createGain(); this.crowd.gain.value = 0.022; this.stand = c.createBiquadFilter(); this.stand.type = 'lowpass'; this.stand.frequency.value = 18000; this.stand.Q.value = 0.3;
    crowd.connect(lp).connect(this.crowd).connect(this.stand).connect(this.master); crowd.start();
    this.under = c.createBiquadFilter(); this.bed = c.createGain(); this.bed.gain.value = 0; crowd.connect(this.under).connect(this.bed).connect(this.stand);
    if (into) this.furnish('BOILERMEN', hall(c.sampleRate));
    else { const w = new Worker(new URL('./foundry.worker.ts', import.meta.url), { type: 'module' }); w.onmessage = (e: MessageEvent<{ key: string; waves: Float32Array[] }>) => { if (e.data.key.startsWith('hall ')) this.furnish(e.data.key.slice(5), e.data.waves); else this.waves.set(e.data.key, e.data.waves); }; w.postMessage(c.sampleRate); }
  }
  /** The shock takes the whole foreground: the stand loses its top end, then it all comes back at once. */
  private rolling?: GainNode;
  hush(on: boolean): void {
    if (!this.ctx) return; const f = this.stand.frequency, t = this.ctx.currentTime; f.cancelScheduledValues(t); f.setValueAtTime(f.value, t); f.exponentialRampToValueAtTime(on ? 170 : 18000, t + (on ? 0.05 : 0.45));
    if (on) { const out = this.stone(150, 0.7 * this.weight, 0.7); this.voice('sine', 46, 27, 0.9, 1.1, out, 0.02, 0.1); }
  }
  setVolume(v: number): void { this.volume = v; if (this.ctx) this.master.gain.value = this.front.gain.value = v; }

  private furnish(of: string, ir: Float32Array[]): void { const b = this.ctx!.createBuffer(2, ir[0].length, this.ctx!.sampleRate); ir.forEach((d, i) => b.copyToChannel(d as Float32Array<ArrayBuffer>, i)); this.rooms.set(of, b); this.settle(); }
  /** Plays a cast sound. `rate` under 1 is a bigger object; `dull` closes the top end, for soft or distant blows; never the same casting twice in a row. */
  private hit(name: Cast, level: number, o: { rate?: number; wet?: number; dull?: number; at?: number; take?: number; crowd?: boolean } = {}): void {
    if (!this.ctx || !(level > 0.004)) return; const c = this.ctx, n = TAKES[name] ?? 1, take = o.take ?? ((this.last.get(name) ?? -1) + 1 + Math.floor(Math.random() * Math.max(1, n - 1))) % n, key = name + take; this.last.set(name, take);
    let b = this.buffers.get(key);
    if (!b) { const d = this.waves.get(key)?.[0] ?? cast(name, take, c.sampleRate); this.waves.delete(key); b = c.createBuffer(1, d.length, c.sampleRate); b.copyToChannel(d as Float32Array<ArrayBuffer>, 0); this.buffers.set(key, b); }
    const s = c.createBufferSource(), g = c.createGain(), w = c.createGain(); s.buffer = b; s.playbackRate.value = (o.rate ?? 1) * (n > 1 ? 0.97 + Math.random() * 0.06 : 1); g.gain.value = level; w.gain.value = o.wet ?? 0.25;
    let from: AudioNode = s; if (o.dull) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.dull; f.Q.value = 0.3; s.connect(f); from = f; }
    from.connect(g); g.connect(o.crowd ? this.stand : this.front); g.connect(w).connect(this.room); s.start(c.currentTime + (o.at ?? 0));
  }

  private env(peak: number, dur: number, wet = 1): GainNode {
    const c = this.ctx!, g = c.createGain(), t = c.currentTime;
    g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    g.connect(this.master); if (wet) { const w = c.createGain(); w.gain.value = wet; g.connect(w).connect(this.tail); }
    return g;
  }
  private hiss(freq: number, q: number, peak: number, dur: number, wet = 1, type: BiquadFilterType = 'bandpass'): void {
    const c = this.ctx!, s = c.createBufferSource(), f = c.createBiquadFilter(); s.buffer = this.noise;
    f.type = type; f.frequency.value = freq; f.Q.value = q; s.connect(f).connect(this.env(peak, dur, wet)); s.start(0, Math.random()); s.stop(c.currentTime + dur);
  }

  /**
   * A temple pillar that wobbles: stone mass first, reinforcing steel ringing inside it.
   * `power` (0 to 1) comes from the real closing speed. A standard tackle is one short knock; only a heavy one rocks.
   */
  tackle(heavy: boolean, power: number, near = 1): void {
    if (!this.ctx) return;
    // Hits away from the action stay a short, distant knock: the wobble is kept for the ones that matter.
    if (near < 0.6) { this.strike((heavy ? 0.42 : 0.26) * near, 0.2); return; }
    const force = 0.36 + 0.24 * power;
    if (heavy) { this.hit('slam', 0.62 + 0.38 * power, { rate: 1.1 - 0.14 * power, wet: 0.3, take: +(power > 0.6) }); this.cheer(0.1 + 0.14 * power); } else this.strike(force, 0.32);
  }

  /** The contact itself. The harder the hit, the lower and longer it is. */
  private strike(force: number, ring: number): void {
    const out = this.stone(840 - 330 * force, 0.6 * this.weight, 0.25 + 0.35 * force);
    this.voice('sine', 112 - 28 * force, 36, 0.9 * force, 0.2 + 0.26 * force, out);
    this.voice('triangle', 290 - 75 * force, 125 - 30 * force, 1.6 * force, 0.14 + 0.18 * force, out);
    this.thud(420 - 140 * force, 2.4 * force, 0.07 + 0.1 * force, out);
    const plate = this.ctx!.createBiquadFilter(); plate.type = 'lowpass'; plate.frequency.value = 1500; plate.Q.value = 0.5;
    this.send(plate, this.metal, 0.9);
    STEEL.forEach(([f, level], n) => {
      for (const detune of [1, 1.011]) this.voice('sine', f * detune * (1.05 - 0.18 * force), f * detune * (1.04 - 0.18 * force), level * force, ring / (1 + n * 0.28), plate, 0.007);
    });
  }

  /** The pillar rocks on its base: each swing lands softer and sooner than the last, with stone grinding under it. */
  private wobble(force: number, swings: number): void {
    const out = this.stone(430, 0.62 * this.weight, 0.7);
    let at = 0.24, gap = 0.25 + 0.05 * force, level = 0.62 * force;
    for (let n = 0; n < swings; n++) {
      const low = n % 2 ? 78 : 66;
      this.voice('sine', low, low * 0.72, level, gap * 0.95, out, 0.045, at);
      this.voice('triangle', low * 2.6, low * 2, level * 0.8, gap * 0.85, out, 0.04, at);
      this.thud(210, level * 1.5, gap * 0.7, out, at);
      STEEL.slice(0, 3).forEach(([f, l]) => this.voice('sine', f * 0.87, f * 0.86, l * level * 0.5 * this.metal, gap, out, 0.03, at));
      at += gap; gap *= 0.86; level *= 0.66;
    }
  }

  /** Shared path for stone: saturation adds harmonics to the lows, so the mass survives small laptop speakers. */
  private stone(cutoff: number, dry: number, wet: number): AudioNode {
    const c = this.ctx!, body = c.createGain(), drive = c.createWaveShaper(), dull = c.createBiquadFilter();
    drive.curve = SATURATION; drive.oversample = '2x'; dull.type = 'lowpass'; dull.frequency.value = cutoff; dull.Q.value = 0.4;
    body.connect(drive).connect(dull); this.send(dull, dry, wet);
    return body;
  }
  /** A huge steel plate struck inside the stone. Low, slow to fade, no edge: used for goals and for the clock. */
  private gong(level: number, dur: number, pitch: number): void {
    const c = this.ctx!, f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 0.3;
    // The brightness dies first, as it does on a real plate.
    f.frequency.setValueAtTime(1100, c.currentTime); f.frequency.exponentialRampToValueAtTime(240, c.currentTime + dur * 0.7);
    this.send(f, level * (0.6 + 0.4 * this.metal), 0.7);
    [[1, 0.5], [1.52, 0.26], [2.09, 0.3], [2.74, 0.16], [3.61, 0.1], [4.83, 0.05]].forEach(([k, l], n) => {
      for (const d of [1, 1.006]) this.voice('sine', pitch * k * d, pitch * k * d * 0.995, l * 0.5, dur / (1 + n * 0.22), f, 0.012);
    });
  }
  /** A knife switch thrown in a stone hall: contactor slam, a dull arc, and a hum that climbs with each one held. */
  breaker(held: number, near: number): void {
    if (!this.ctx) return; const k = 0.45 + 0.55 * near, out = this.stone(900, 0.6 * this.weight, 0.5);
    this.strike(0.42 * k, 0.35); this.thud(1300, 1.3 * k, 0.05, out); this.thud(700, 1.1 * k, 0.09, out, 0.07);
    for (const [n, f] of [55, 82.5, 110].slice(0, held).entries()) this.voice('sawtooth', f, f * 0.99, 0.28 * k, 0.7 + 0.2 * held, out, 0.03, 0.08 + n * 0.04);
    if (held === 3) { this.gong(0.7, 2.6, 110); this.gong(0.5, 2.6, 165); this.cheer(0.2, 1.4); } else if (held === 2) this.cheer(0.12, 0.6);
  }
  /** The switch falls back on its own: a slack spring and one dull contact. */
  spring(near: number): void {
    if (!this.ctx || near < 0.08) return; const out = this.stone(620, 0.5 * this.weight, 0.5);
    this.voice('triangle', 165, 82, 0.4 * near, 0.22, out, 0.004); this.thud(420, 1.1 * near, 0.09, out, 0.14); this.strike(0.18 * near, 0.3);
  }
  /** An injury: something breaks, the stand groans, and only the crane is left. */
  injury(): void { if (this.club === 'VESPERA') this.hit('alarm', 0.5, { at: 0.55, wet: 0.5 }); this.hit('snap', 1, { wet: 0.35 }); this.hit('groan', 0.42, { at: 0.35, crowd: true, wet: 0.5 }); this.hit('crane', 0.62, { at: 0.75, wet: 0.45 }); }
  /** The last of a man's strength: a dull crack, then the air going out of him. */
  spent(near: number): void {
    if (!this.ctx || near < 0.08) return; const out = this.stone(480, 0.6 * this.weight, 0.5);
    this.strike(0.4 * near, 0.25); this.voice('sine', 92, 38, 0.8 * near, 0.7, out, 0.01, 0.05); this.thud(520, 1.2 * near, 0.55, out, 0.12); this.cheer(0.14 * near, 0.9);
  }
  /** Two dull knocks announce it, then stone and steel meet. */
  shutter(move: 'warn' | 'shut' | 'open', near: number): void {
    if (!this.ctx || near < 0.08) return; const out = this.stone(move === 'warn' ? 620 : 380, 0.5 * this.weight, 0.45);
    if (move === 'warn') { for (const at of [0, 0.3]) this.voice('triangle', 196, 150, 0.4 * near, 0.12, out, 0.005, at); this.thud(240, 0.5 * near, 0.7, out, 0.1); }
    else if (move === 'shut') { this.strike(0.4 * near, 0.4); this.voice('sine', 64, 38, 0.9 * near, 0.35, out); }
    else this.thud(260, 0.9 * near, 0.35, out);
  }
  /** Stone hatch, then each overload in its own matter: gate, current, chain. */
  overload(kind: number, move: 'warn' | 'up' | 'gone' | 'taken' | 'end', near: number): void {
    if (!this.ctx) return; const k = 0.35 + 0.65 * near, out = this.stone(move === 'taken' ? 760 : 460, 0.5 * this.weight, 0.5);
    if (move === 'warn') { this.thud(220, 0.8 * k, 0.8, out); this.voice('triangle', 82, 123, 0.4 * k, 0.9, out, 0.3); return; }
    if (move === 'up') { this.voice('triangle', 147, 146, 0.55 * k, 0.3, out, 0.01); this.voice('triangle', 220, 219, 0.5 * k, 0.5, out, 0.01, 0.13); return; }
    if (move !== 'taken') { this.thud(240, 0.6 * k, 0.3, out); return; }
    this.cheer(0.12, 0.6);
    if (kind === 0) { this.strike(0.75, 0.7); this.gong(0.5, 1.6, 87); }
    else if (kind === 1) { this.voice('sawtooth', 55, 110, 0.4, 0.7, out, 0.1); for (let n = 0; n < 6; n++) this.thud(2200, 0.7, 0.03, out, n * 0.07 + Math.random() * 0.04); }
    else { this.strike(0.6, 0.3); this.voice('sine', 70, 34, 0.9, 0.6, out); for (let n = 0; n < 7; n++) this.voice('triangle', 420 - n * 24, 300 - n * 18, 0.22, 0.09, out, 0.002, 0.08 + n * 0.055); }
  }
  /** Credits ring like a nut dropped on concrete. Armour clamps on, and comes off in pieces. */
  loot(coin: boolean, move: 'up' | 'gone' | 'taken' | 'lost', near: number): void {
    if (!this.ctx || near < 0.08 || move === 'gone') return; const k = 0.3 + 0.7 * near, out = this.stone(coin ? 2400 : 1200, 0.35 * this.weight, 0.4);
    if (move === 'up') { this.voice('triangle', coin ? 740 : 330, coin ? 738 : 328, 0.16 * k, 0.25, out, 0.01); return; }
    if (coin) { [988, 1319, 1976].forEach((f, n) => this.voice('triangle', f, f * 0.995, 0.3 * k * 0.8 ** n, 0.28, out, 0.002, n * 0.06)); return; }
    if (move === 'taken') { this.strike(0.45 * k, 0.35); this.thud(900, 0.6 * k, 0.05, out, 0.09); this.thud(700, 0.6 * k, 0.06, out, 0.17); return; }
    this.strike(0.6 * k, 0.6); for (let n = 0; n < 4; n++) this.thud(1500 - n * 220, 0.45 * k * 0.8 ** n, 0.04, out, 0.07 + n * 0.06);
  }
  /** One spark of the current that crawls over the charged ball. */
  spark(near: number): void { if (this.ctx && near > 0.1) this.hiss(1500 + Math.random() * 1500, 2.5, 0.16 * near, 0.03 + Math.random() * 0.03, 0.4); }
  /** The whole charge at once, like an industrial taser, with the body behind it. */
  shock(near: number): void {
    if (!this.ctx) return; const k = 0.4 + 0.6 * near, out = this.stone(1100, 0.55 * this.weight, 0.5); this.strike(0.65 * k, 0.4);
    for (let n = 0; n < 9; n++) { this.thud(2600, 0.95 * k * 0.9 ** n, 0.035, out, n * 0.042); this.voice('sawtooth', 98, 92, 0.42 * k * 0.88 ** n, 0.036, out, 0.002, n * 0.042); }
    this.cheer(0.18, 0.8);
  }
  clang(hard: number, near: number): void { if (this.ctx && near > 0.08) { this.strike((0.3 + 0.35 * hard) * near, 0.55); this.gong(0.35 * hard * near, 0.9, 123); } }
  /** Three different signals: the buzzer ends a period, a drum puts the ball back in play, a press counts the last seconds. */
  clock(long: boolean): void { if (!this.ctx) return; if (long) { this.hit('buzzer', 0.88, { take: 0, wet: 0.5 }); this.cheer(0.16, 1.4); } else this.hit('second', 0.6, { rate: 0.8, wet: 0.5 }); }
  /** Every tenth second of play. Only the Anvil Dome keeps time aloud, low enough to play over. */
  beat(): void { if (this.club === 'ANVIL') this.hit('pile', 0.34, { at: 0.12, dull: 1400, wet: 0.7 }); }
  second(left: number): void { this.hit('second', 0.42 + 0.07 * (5 - left), { rate: 1 + 0.035 * (5 - left), wet: 0.3 }); }
  goal(): void { if (!this.ctx) return; this.hit(HORNS[this.club], 1, { wet: 0.4 }); this.hit('roar', 0.5, { at: 0.25, crowd: true, wet: 0.4 }); this.cheer(0.16, 2.4); }
  /** A move is called: two plates click together, and the threat hums until it lands. */
  link(kind: number, near: number): void {
    if (!this.ctx || near < 0.08) return; const out = this.stone(1100, 0.5 * this.weight, 0.4);
    for (const at of [0, 0.085]) { this.voice('triangle', 330 + at * 1200, 210, 0.55 * near, 0.09, out, 0.002, at); this.thud(1500, 0.5 * near, 0.04, out, at); }
    if (kind === 1 || kind === 3) this.voice('sawtooth', 52, 88, 0.3 * near, 0.42, this.stone(320, 0.6 * this.weight, 0.4), 0.05, 0.08);
  }
  /** It comes off: a low ringing for the relay, two hammers on one anvil for the Guillotine. */
  linked(kind: number, near: number): void {
    if (!this.ctx || near < 0.08) return;
    if (kind === 2) { const out = this.stone(460, 0.75 * this.weight, 0.7); this.voice('sine', 78, 30, 0.7 * near, 0.5, out, 0.003); this.thud(260, 1.5 * near, 0.35, out); this.cheer(0.19, 1.3); return; }
    // A steel door shut in his face.
    if (kind === 3) { const out = this.stone(520, 0.8 * this.weight, 0.8); this.strike(0.8 * near, 0.7); this.gong(0.4 * near, 1.3, 104); this.thud(300, 1.3 * near, 0.3, out, 0.02); this.cheer(0.16, 1); return; }
    if (kind === 4) { const out = this.stone(700, 0.8 * this.weight, 0.7); this.strike(0.9 * near, 0.5); this.voice('sine', 96, 34, 1 * near, 0.5, out, 0.003); this.gong(0.34 * near, 1, 196); this.gong(0.3 * near, 1.2, 247); this.cheer(0.22, 1.8); return; }
    if (kind) { const out = this.stone(420, 0.9 * this.weight, 0.8); this.strike(1, 0.5); this.voice('sine', 70, 26, 1.1 * near, 0.7, out, 0.003); this.thud(240, 1.6 * near, 0.4, out, 0.03); this.cheer(0.2, 1.4); }
    else { this.gong(0.85 * near, 0.7, 196); this.gong(0.65 * near, 0.8, 294); this.cheer(0.12, 0.8); }
  }
  /** Steel on concrete, long and low, with a short breath of the pistons. */
  slide(near: number): void { if (near >= 0.08) this.hit('slide', 0.62 * near, { wet: 0.18 }); }
  /** Legs taken: a dry knock of shin plates, then the fall. */
  trip(near: number, clean: boolean): void { if (!this.ctx || near < 0.08) return; this.hit('trip', 0.72 * near, { rate: clean ? 0.94 : 1.04 }); this.hit('fall', 0.6 * near, { at: 0.26, rate: 1.06 }); this.cheer(0.1 * near, 0.5); }
  /** The throw: a heavy breath out, and a body cutting the air. */
  hurl(near: number): void {
    if (!this.ctx || near < 0.08) return; const out = this.stone(520, 0.7 * this.weight, 0.4);
    this.voice('sawtooth', 112, 58, 0.5 * near, 0.3, out, 0.02); this.thud(300, 1.2 * near, 0.16, out); this.hiss(520, 0.9, 0.3 * near, 0.65, 0.5); this.cheer(0.13 * near, 0.7);
  }
  /** Broken Link: a chain parts, and the air goes out of the stand. */
  snapped(near: number): void {
    if (!this.ctx || near < 0.08) return; const out = this.stone(760, 0.6 * this.weight, 0.5);
    this.thud(2000, 1.1 * near, 0.03, out); for (const [i, at] of [0.05, 0.11, 0.2].entries()) this.voice('triangle', 250 - i * 45, 120, 0.4 * near, 0.08, out, 0.002, at);
    this.voice('sine', 120, 52, 0.6 * near, 0.6, out, 0.02, 0.08); this.thud(330, 0.6 * near, 0.9, out, 0.1);
  }
  /** The pack wakes: the drums of the terrace, and the whole stand on the last stroke. */
  /** A full house before the whistle. */
  packed(): void { if (!this.ctx) return; this.hit('roar', 0.45, { crowd: true, wet: 0.4 }); this.cheer(0.2, 3); }
  rally(): void { if (!this.ctx) return; this.hit('drums', 0.85, { wet: 0.4 }); this.cheer(0.14, 2.4); }
  /** Heavy Impact: something big gives way a moment after the hit. */
  press(near: number): void { if (near >= 0.08) this.hit('quake', 0.95 * near, { at: 0.05, wet: 0.35 }); }
  /** Gloves on a steel ball: a flat slap when held, a hollow punch when beaten away. */
  save(how: Save, hard: number): void {
    if (!this.ctx) return; const caught = how === 'held';
    // Fingertips: a short scrape and a ring, the ball hardly notices. Off the chest: the whole armour answers.
    if (how === 'touched') { this.hiss(2100, 2, 0.4, 0.09, 0.4); this.strike(0.3 * hard, 0.12); this.cheer(0.13, 0.4); return; }
    if (how === 'spilled') { this.strike(0.55 + 0.3 * hard, 0.4); this.gong(0.12, 0.5, 130); this.cheer(0.17, 0.9); }
    const out = this.stone(caught ? 900 : 620, 0.55 * this.weight, 0.35);
    this.voice('triangle', caught ? 230 : 170, 70, 0.9 + hard, 0.16, out); this.thud(caught ? 1500 : 800, 1.8 * (0.5 + hard), caught ? 0.06 : 0.1, out); this.strike(0.25 + 0.3 * hard, 0.25); this.cheer(0.15, 0.7);
  }
  /** A steel ball on concrete, heard only while it rolls. */
  roll(level: number): void {
    if (!this.ctx) return; const t = this.ctx.currentTime;
    if (!this.rolling) {
      if (level <= 0) return; const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(); s.buffer = this.noise; s.loop = true; s.playbackRate.value = 0.35; f.type = 'lowpass'; f.frequency.value = 230; f.Q.value = 3;
      this.rolling = this.ctx.createGain(); this.rolling.gain.value = 0; s.connect(f).connect(this.rolling).connect(this.master); s.start();
    }
    this.rolling.gain.setTargetAtTime(level * 0.5, t, 0.04);
  }
  /** A boot taking the weight of the body above it. */
  step(mass: number, near: number): void { if (near >= 0.12) this.hit('step', near * Math.max(0, mass - 0.55) * 0.34, { rate: 1.42 - 0.3 * mass, wet: 0.12 }); }
  /** A body in armour dropping flat on concrete. */
  land(mass: number, near: number): void { if (near >= 0.1) this.hit('fall', near * (0.34 + 0.32 * mass), { rate: 1.24 - 0.2 * mass, dull: 1200 + 9000 * near, wet: 0.3 }); }
  /** Steel ball into armour. */
  body(hard: number, near: number): void { if (near > 0.1) this.hit('chest', (0.35 + 0.5 * hard) * near, { rate: 1.12 - 0.14 * hard, dull: 1500 + 9000 * hard }); }
  /** The frame of the goal: stone thud under a long steel note. */
  post(hard: number): void { if (!this.ctx) return; this.hit('post', 0.4 + 0.45 * hard, { dull: 2200 + 9000 * hard, wet: 0.4 }); this.cheer(0.16, 0.6); }
  bounce(hard: number, near: number): void { if (this.ctx && near > 0.1) { const out = this.stone(620, 1.1 * this.weight, 0.3), k = hard * near; this.voice('triangle', 160, 62, k, 0.12, out); this.thud(480, k * 1.4, 0.06, out); } }

  private send(from: AudioNode, dry: number, wet: number): void {
    const c = this.ctx!, d = c.createGain(), w = c.createGain(); d.gain.value = dry; w.gain.value = dry * wet;
    from.connect(d).connect(this.master); from.connect(w).connect(this.tail);
  }
  private voice(type: OscillatorType, from: number, to: number, peak: number, dur: number, out: AudioNode, attack = 0.002, at = 0): void {
    // Too far to be heard. An exponential ramp to zero throws, and would stop the whole frame.
    if (!(peak > 0.001)) return;
    const c = this.ctx!, o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at; o.type = type;
    o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + dur * 0.5);
    g.gain.setValueAtTime(0.0008, t); g.gain.exponentialRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g).connect(out); o.start(t); o.stop(t + dur);
  }
  private thud(cutoff: number, peak: number, dur: number, out: AudioNode, at = 0): void {
    const c = this.ctx!, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + at;
    s.buffer = this.noise; f.type = 'lowpass'; f.frequency.value = cutoff;
    g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(f).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + dur);
  }

  pylon(chain: number, broke: boolean): void {
    if (!this.ctx) return;
    this.hit('pylon', broke ? 0.5 : 0.62, { rate: 2 ** (Math.min(chain - 1, 5) / 12) });
    if (broke) this.collapse();
  }
  /** Same stone family, but this one gives way: strike, two swings, then falling blocks. */
  private collapse(): void {
    this.strike(1, 1.2); this.wobble(1, 2); this.cheer(0.16);
    const out = this.stone(560, 0.5 * this.weight, 0.6);
    for (let n = 0; n < 11; n++) this.thud(180 + Math.random() * 380, 1.5 * 0.86 ** n, 0.09 + Math.random() * 0.12, out, 0.3 + n * 0.075 + Math.random() * 0.05);
  }
  wall(speed: number): void { if (speed <= 5) return; const k = Math.min(1, speed / 34); this.hit('wall', 0.14 + 0.72 * k, { rate: 1.16 - 0.18 * k, dull: 900 + 10000 * k * k, wet: 0.35 }); }
  shot(lob: boolean): void { this.hit(lob ? 'lob' : 'shot', lob ? 0.6 : 0.66, { wet: 0.18 }); }
  pickup(hard: number): void { this.hit('catch', 0.22 + 0.42 * hard, { rate: 1.18 - 0.2 * hard, dull: 1100 + 7000 * hard, wet: 0.12 }); }
  lunge(): void { if (this.ctx) this.hiss(700, 0.6, 0.32, 0.18, 0.2); }
  /** The crowd swells and settles; `hold` keeps it up for the big moments. */
  private cheer(peak: number, hold = 0.45): void {
    const g = this.crowd.gain, t = this.ctx!.currentTime; g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(peak, t + 0.18 + hold * 0.25); g.setTargetAtTime(0.022, t + 0.2 + hold, 0.7);
  }
}
