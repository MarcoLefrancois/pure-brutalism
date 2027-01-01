import { Pack, RATE } from './made';
import type { Save } from '../core/match';
import type { Role } from '../core/squads';
import { forceOf, throwOf, USUAL } from './throwing';
import { blast, buzz, cast, floored, hall, hum, pendulum, rain, stomp, LOOSE, TAKES, type Cast, type Floor } from './foundry';
import type { Club } from './houses';
import { VOICES, voiceOf } from './kept';
import { LENT, loudest } from './lent';
import { short, wide } from './light-echo';
import { LENT_PACK, openLent } from './lent-pack';
import { LOOPS, ONCE, sirenOf, type Loop } from './samples';
/** Sound is synthesised, except the few files of `samples.ts`, made from the game's own songs, and what `lent.ts` borrows. Heavy ones are cast in `foundry.ts`, the rest is built live here. Three layers per impact (see the audio sheet). */
/** Plate modes: [Hz, level]. Deliberately not multiples of one another, which is what makes them sound like steel. */
const STEEL = [[187, 0.13], [311, 0.15], [494, 0.12], [743, 0.075], [1097, 0.035]] as const;
/** What a hall never stops doing, under the crowd: rain on plate, a hum in the steel, wind under the ice, metal running. Kept low: one hears it when the stand is quiet. */
const BEDS: Partial<Record<Club, [BiquadFilterType, hz: number, q: number, level: number]>> = { IRONPORT: ['bandpass', 2700, 0.4, 0.014], VESPERA: ['bandpass', 100, 9, 0.16], VALKYRION: ['bandpass', 430, 4, 0.022], TARRAGONA: ['lowpass', 85, 1, 0.16] };
/** How loud each loop turns. `lively` goes through the swell of the crowd, `ball` follows the speed of the ball. */
const LEVELS: Record<Loop, number> = { calm: 0.05, lively: 1.5, foundry: 0.06, ball: 0.27 };
/** What six arenas let in under the crowd, and how loud: the rain on the glass of Shinkuro, the hum of the steel of Aetheris, the furnace of Cinderfall, the lamps of Dusthaven, the boots of Oakhaven, the pendulum of Rheinwerk. */
const AIRS: Partial<Record<Club, number>> = { SHINKURO: 0.043, AETHERIS: 0.03, CINDERFALL: 0.04, DUSTHAVEN: 0.022, OAKHAVEN: 0.06, RHEINWERK: 0.055 };
const SATURATION = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 2.4));

/** Safari has one more state than the others: `interrupted`, when the phone took the sound away. */
type Clock = AudioContextState | 'interrupted';
/** On an iPhone, sounds made by code obey the Silent switch, unless the page says that it plays media. Safari alone knows this word. The music of another app stops then. */
export function aloud(n: object = navigator): void { const s = (n as { audioSession?: { type: string } }).audioSession; if (s) try { s.type = 'playback'; } catch { /* an older Safari: the switch decides */ } }

export class Sound {
  /** Lent to the music (`music.ts`). */
  ctx?: AudioContext;
  private master!: GainNode;
  private tail!: GainNode;
  private crowd!: GainNode;
  /** What the stand sounds like from the floor: open, or muffled while the Impact Cam runs. */
  private stand!: BiquadFilterNode;
  private noise!: AudioBuffer;
  /** The stand and what the hall hums: heard during a match, never behind a menu. */
  private house!: GainNode; private open = true; private crowded = true;
  doors(open: boolean): void { this.open = open; if (this.ctx) this.house.gain.setTargetAtTime(+(open && this.crowded), this.ctx.currentTime, open ? 0.25 : 0.12); }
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
  /** The rain of the Neon Circuit Arena, the hum of The Chrome Spire, the furnace of The Smelter Pit, the lamps of The Scrapyard Bowl: they never stop, and each is let in at home only. */
  private shower(of: Club, d: Float32Array): void {
    const c = this.ctx!, b = c.createBuffer(1, d.length, c.sampleRate), s = c.createBufferSource(); b.copyToChannel(d as Float32Array<ArrayBuffer>, 0); s.buffer = b; s.loop = true;
    const g = c.createGain(); g.gain.value = this.club === of ? AIRS[of]! : 0; this.airs.set(of, g); s.connect(g).connect(this.stand); s.start();
  }
  private readonly airs = new Map<Club, GainNode>();
  /** The match moves to the hall of this club: its echo, its horn, what it hums. */
  place(club: Club): void {
    if (club === this.club) return; this.club = club; if (!this.ctx) return; this.settle(); const b = this.loops.foundry && club === 'TARRAGONA' ? undefined : BEDS[club], t = this.ctx.currentTime;
    if (b) { this.under.type = b[0]; this.under.frequency.value = b[1]; this.under.Q.value = b[2]; } this.bed.gain.setTargetAtTime(b?.[3] ?? 0, t, 0.4); this.loops.foundry?.gain.setTargetAtTime(club === 'TARRAGONA' ? LEVELS.foundry : 0, t, 0.4); for (const [of, g] of this.airs) g.gain.setTargetAtTime(club === of ? AIRS[of]! : 0, t, 0.4);
  }
  private settle(): void { const r = this.rooms.get(this.club); if (r && this.echo.buffer !== r) this.echo.buffer = r; }

  /** Browsers only allow audio after a key press or a click. */
  unlock(): void { const c = this.ctx; if (c && !this.hidden && (c.state as Clock) !== 'running' && (c.state as Clock) !== 'closed') void c.resume().catch(() => {}); }
  /** Every touch, click and key wakes the sound, for as long as the page lives: an iPhone cuts it for a call, for Siri or behind a locked screen, and does not always give it back.
   *  A finger counts for a browser when it lifts, not when it lands. */
  listen(on: Pick<EventTarget, 'addEventListener'> = window): void { for (const e of ['touchend', 'click', 'keydown']) on.addEventListener(e, () => this.unlock(), { capture: true, passive: true }); }
  private hidden = false;
  /** The page went away, or came back: silence in between, the crowd and the hall included. What was silent before stays silent. */
  away(on: boolean): void { const c = this.ctx; if (!c) return; if (!on) { if (this.hidden) void c.resume().catch(() => {}); this.hidden = false; } else if (['running', 'interrupted'].includes(c.state as Clock)) { this.hidden = true; void c.suspend().catch(() => {}); } }

  /** Built at load time: doing it on the first key press caused a visible hitch. */
  prepare(into?: BaseAudioContext, ahead?: string, /** For a television: one short echo instead of two long ones. */ light = false): void {
    this.light = light; if (!into) aloud();
    const c = (this.ctx = (into ?? new AudioContext({ latencyHint: 'interactive' })) as AudioContext);
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6; comp.attack.value = 0.002; comp.release.value = 0.12;
    this.master = c.createGain(); this.master.gain.value = this.volume; 
    // Transparent up to three quarters of full scale, then it rounds off instead of cracking.
    const lid = c.createWaveShaper(); lid.curve = Float32Array.from({ length: 4097 }, (_, i) => { const x = (i / 2048 - 1) * 2, a = Math.abs(x); return a < 0.75 ? x : Math.sign(x) * (0.75 + 0.24 * Math.tanh((a - 0.75) / 0.24)); });
    const half = c.createGain(); half.gain.value = 0.5; half.connect(lid).connect(c.destination); this.master.connect(comp).connect(half);
    this.front = c.createGain(); this.front.gain.value = this.volume; this.front.connect(half); this.echo = c.createConvolver(); this.room = c.createGain(); this.room.connect(this.echo); if (light) { this.echo.normalize = false; wide(c, this.echo, this.front); } else this.echo.connect(this.front);
    this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.tail = c.createGain(); this.tail.gain.value = 0.32;
    if (light) this.tail.connect(this.room);
    else {
      const ir = c.createBuffer(2, c.sampleRate * 1.7, c.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const q = ir.getChannelData(ch); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * (1 - i / q.length) ** 3.2; }
      const conv = c.createConvolver(); conv.buffer = ir; this.tail.connect(conv).connect(this.master);
    }
    const crowd = c.createBufferSource(); crowd.buffer = this.noise; crowd.loop = true;
    const lp = c.createBiquadFilter(); lp.type = 'bandpass'; lp.frequency.value = 380; lp.Q.value = 0.7;
    this.house = c.createGain(); this.house.gain.value = +this.open; this.crowd = c.createGain(); this.crowd.gain.value = 0.022; this.stand = c.createBiquadFilter(); this.stand.type = 'lowpass'; this.stand.frequency.value = 18000; this.stand.Q.value = 0.3;
    crowd.connect(lp); lp.connect(this.crowd).connect(this.stand).connect(this.house).connect(this.master); crowd.start();
    this.under = c.createBiquadFilter(); this.bed = c.createGain(); this.bed.gain.value = 0; crowd.connect(this.under).connect(this.bed).connect(this.stand);
    this.loaded = this.load(c, lp);
    if (into) { this.furnish('BOILERMEN', hall(c.sampleRate)); this.shower('SHINKURO', rain(c.sampleRate)); this.shower('AETHERIS', hum(c.sampleRate)); this.shower('CINDERFALL', blast(c.sampleRate)); this.shower('DUSTHAVEN', buzz(c.sampleRate)); this.shower('OAKHAVEN', stomp(c.sampleRate)); this.shower('RHEINWERK', pendulum(c.sampleRate)); }
    else if (ahead) this.loaded = Promise.all([this.loaded, this.unpack(ahead).catch(() => this.forge())]).then(() => undefined);
    else this.forge();
  }
  /** Makes every sound away from the frame loop. */
  private forge(): void { const c = this.ctx!; const w = new Worker(new URL('./foundry.worker.ts', import.meta.url), { type: 'module' }); w.onmessage = (e: MessageEvent<{ key: string; waves: Float32Array[] }>) => { if (e.data.key.startsWith('hall ')) this.furnish(e.data.key.slice(5), e.data.waves); else if (e.data.key === 'rain') this.shower('SHINKURO', e.data.waves[0]); else if (e.data.key === 'hum') this.shower('AETHERIS', e.data.waves[0]); else if (e.data.key === 'blast') this.shower('CINDERFALL', e.data.waves[0]); else if (e.data.key === 'buzz') this.shower('DUSTHAVEN', e.data.waves[0]); else if (e.data.key === 'stomp') this.shower('OAKHAVEN', e.data.waves[0]); else if (e.data.key === 'pendulum') this.shower('RHEINWERK', e.data.waves[0]); else this.waves.set(e.data.key, e.data.waves); }; w.postMessage(c.sampleRate); }
  private pack?: Pack;
  /** The sounds made ahead (`made.ts`): nothing is left to compute during a match. */
  private async unpack(file: string): Promise<void> {
    const r = await fetch(`${import.meta.env.BASE_URL}${file}`); if (!r.ok || this.ctx!.sampleRate !== RATE) throw new Error('no sounds made ahead'); const p = new Pack(await r.arrayBuffer());
    for (const n of p.names) if (n.startsWith('hall ')) this.furnish(n.slice(5), p.take(n)!);
    for (const [n, of] of [['rain', 'SHINKURO'], ['hum', 'AETHERIS'], ['blast', 'CINDERFALL'], ['buzz', 'DUSTHAVEN'], ['stomp', 'OAKHAVEN'], ['pendulum', 'RHEINWERK']] as const) this.shower(of, p.take(n)![0]);
    this.pack = p;
  }
  /** Settles once the files are in, or known to be missing. The game does not wait for it. */
  loaded: Promise<void> = Promise.resolve();
  private loops: Partial<Record<Loop, GainNode>> = {};
  private async load(c: BaseAudioContext, hiss: AudioNode): Promise<void> {
    const get = async (file: string): Promise<AudioBuffer | undefined> => { try { const r = await fetch(`${import.meta.env.BASE_URL}sounds/${file}`); return r.ok ? await c.decodeAudioData(await r.arrayBuffer()) : undefined; } catch { return undefined; } };
    const turn = (name: Loop, b: AudioBuffer, level: number, out: AudioNode) => { const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; g.gain.value = level; s.connect(g).connect(out); s.start(); this.loops[name] = g; };
    const names = Object.keys(LOOPS) as Loop[], once = Object.entries(ONCE).flatMap(([n, l]) => l.map((file, i) => ({ key: `${n}${i}`, file }))), [beds, takes] = await Promise.all([Promise.all(names.map((n) => get(LOOPS[n]))), Promise.all(once.map((o) => get(o.file)))]), of = (n: Loop) => beds[names.indexOf(n)];
    takes.forEach((b, i) => { if (b) this.buffers.set(once[i].key, b); });
    // The dev server reads the loose files; a built game has them all in one.
    const lent = import.meta.env.DEV ? undefined : await fetch(`${import.meta.env.BASE_URL}sounds/${LENT_PACK}`).then(async (r) => r.ok ? openLent(await r.arrayBuffer()) : undefined).catch(() => undefined);
    await Promise.all([...new Set(Object.values(LENT).flatMap((l) => l.from))].filter((f) => f.startsWith('mix-')).map(async (f) => { const own = lent?.get(f), b = import.meta.env.DEV ? await get(`../lent/${f}.mp3`) : own && await c.decodeAudioData(own).catch(() => undefined); if (b) this.buffers.set(f, b); }));
    const calm = of('calm'), lively = of('lively'), foundry = of('foundry'), ball = of('ball');
    // Voices take the place of the filtered noise, all or nothing.
    if (calm && lively) { hiss.disconnect(); turn('calm', calm, LEVELS.calm, this.stand); turn('lively', lively, LEVELS.lively, this.crowd); }
    if (foundry) { const here = this.club === 'TARRAGONA'; turn('foundry', foundry, here ? LEVELS.foundry : 0, this.stand); if (here) this.bed.gain.setTargetAtTime(0, c.currentTime, 0.4); }
    if (ball) { this.rolling?.disconnect(); turn('ball', ball, 0, this.master); this.rolling = this.loops.ball; }
  }
  private rolling?: GainNode;
  /** The shock takes the whole foreground: the stand loses its top end, then it all comes back at once. */
  hush(on: boolean): void {
    if (!this.ctx) return; const f = this.stand.frequency, t = this.ctx.currentTime; f.cancelScheduledValues(t); f.setValueAtTime(f.value, t); f.exponentialRampToValueAtTime(on ? 170 : 18000, t + (on ? 0.05 : 0.45));
    if (on) this.hit('deep', 0.4, { at: 0.1, wet: 0.2 });
  }
  setVolume(v: number): void { this.volume = v; if (this.ctx) { this.front.gain.value = v; this.master.gain.value = v; } }
  /** Only what is on the list is heard (`kept.ts`): the rest of the game goes on calling, and nothing answers. */
  keep(list: readonly string[]): void {
    const real = Sound.prototype as unknown as Record<string, (...a: unknown[]) => void>; if (this.ctx) real.roll.call(this, 0);
    for (const v of VOICES) Object.assign(this, { [v]: (...a: unknown[]) => { if (list.includes(voiceOf(v, a))) real[v].apply(this, a); } });
    this.crowded = list.includes('stand'); this.doors(this.open);
  }

  private light = false;
  private furnish(of: string, whole: Float32Array[]): void { const ir = this.light ? [short(whole, this.ctx!.sampleRate)] : whole, b = this.ctx!.createBuffer(ir.length, ir[0].length, this.ctx!.sampleRate); ir.forEach((d, i) => b.copyToChannel(d as Float32Array<ArrayBuffer>, i)); this.rooms.set(of, b); this.settle(); }
  /** Plays a cast sound. `rate` under 1 is a bigger object; `dull` closes the top end, for soft or distant blows; never the same casting twice in a row. */
  private hit(name: Cast, level: number, o: { rate?: number; wet?: number; dull?: number; at?: number; take?: number; crowd?: boolean; /** At its own speed: music. */ true?: boolean } = {}): void {
    if (!this.ctx || !(level > 0.004) || this.lend(name, level, o)) return; const c = this.ctx, n = TAKES[name] ?? 1, take = o.take ?? ((this.last.get(name) ?? -1) + 1 + Math.floor(Math.random() * Math.max(1, n - 1))) % n; this.last.set(name, take); const b = this.casting(name, take);
    const s = c.createBufferSource(), g = c.createGain(), w = c.createGain(); s.buffer = b; s.playbackRate.value = (o.rate ?? 1) * (!o.true && (n > 1 || LOOSE.has(name)) ? 0.97 + Math.random() * 0.06 : 1); g.gain.value = level; w.gain.value = o.wet ?? 0.25;
    let from: AudioNode = s; if (o.dull) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.dull; f.Q.value = 0.3; s.connect(f); from = f; }
    if (name === 'launch' || name === 'loft') this.flying = [g, w]; from.connect(g); g.connect(o.crowd && this.open && this.crowded ? this.stand : this.front); g.connect(w).connect(this.room); s.start(c.currentTime + (o.at ?? 0));
  }

  private casting(name: Cast, take: number): AudioBuffer {
    const c = this.ctx!, key = name + take; let b = this.buffers.get(key);
    if (!b) { const d = this.waves.get(key)?.[0] ?? this.pack?.take(key)?.[0] ?? cast(name, take, c.sampleRate); this.waves.delete(key); b = c.createBuffer(1, d.length, c.sampleRate); b.copyToChannel(d as Float32Array<ArrayBuffer>, 0); this.buffers.set(key, b); } return b;
  }
  /** Off, the game plays only what it made itself: the listening page lets one hear both. */
  borrow = true;
  private readonly turns = new Map<string, number>(); private readonly loud = new Map<AudioBuffer, number>();
  /** Plays what `lent.ts` puts in the place of a sound, and says whether there was something to play. */
  private lend(key: string, level: number, o: { rate?: number; wet?: number; at?: number } = {}): boolean {
    const l = LENT[key]; if (!this.borrow || !this.ctx || !l) return false; const c = this.ctx, has = l.from.filter((f) => !f.startsWith('mix-') || this.buffers.has(f)); if (!has.length) return false; if (!(level > 0.004)) return true;
    const turn = this.turns.get(key) ?? 0, f = has[turn % has.length], b = f.startsWith('mix-') ? this.buffers.get(f)! : this.casting(f as Cast, 0); this.turns.set(key, turn + 1); if (!this.loud.has(b)) this.loud.set(b, loudest(b.getChannelData(0), b.sampleRate));
    const s = c.createBufferSource(), g = c.createGain(), w = c.createGain(); s.buffer = b; s.playbackRate.value = o.rate ?? 1; w.gain.value = o.wet ?? 0.2;
    // 0.8: what the volume leaves of a level.
    g.gain.value = ((level / l.at) * 10 ** (l.db / 20)) / this.loud.get(b)! / 0.8; s.connect(g); g.connect(this.front); g.connect(w).connect(this.room); s.start(c.currentTime + (o.at ?? 0)); return true;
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
    if (!this.ctx || near < 0.05) return;
    // The cannon that used to be the shot, low and in the hall. A small one is the breath of a pass that slides along the ground (Marco, 2026-12-25).
    if (!heavy) { this.hit('swipe', (0.34 + 0.18 * power) * near, { wet: 0.08 }); return; }
    this.hit('shot', (0.66 + 0.3 * power) * near, { rate: 0.96 - 0.14 * power, wet: 0.28 }); this.cheer((0.1 + 0.14 * power) * near);
  }
  /** From one line of a menu to the next. Nothing before the browser lets sound out: held back, every step would come at once. */
  move(): void { if (this.ctx?.state === 'running') this.hit('move', 0.5, { wet: 0 }); }
  /** A choice made in a menu. */
  click(): void { this.hit('press', 0.24, { wet: 0 }); }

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
  /** A switch thrown in a stone hall. It counts aloud: one note for one breaker held, two for two, three for the lot. */
  breaker(held: number, near: number): void { if (!this.ctx) return; const k = 0.45 + 0.55 * near; if (held >= 3) this.hit('three', 0.95 * k, { wet: 0.2 }); else this.hit(held === 2 ? 'two' : 'one', (held === 2 ? 0.8 : 0.7) * k, { rate: held === 2 && this.borrow && this.buffers.has('mix-210') ? 1.19 : 1, wet: 0.16 }); if (held >= 3) this.cheer(0.2, 1.4); else if (held === 2) this.cheer(0.12, 0.6); }
  /** The switch falls back on its own: the current dies. */
  spring(near: number): void { if (near >= 0.08) this.hit('unplug', 0.5 * near, { wet: 0.2 }); }
  /** An injury, one thing after the other: the crack, the voice of the man, or the signal lent for it, the stand sees it, and the crane comes for him. The Vault has a voice of its own. */
  injury(): void { if (this.club === 'VESPERA') this.hit('lamps', 0.32, { at: 1.5, wet: 0.4 }); this.hit('broken', 0.75, { wet: 0.2 }); if (!this.lend(this.club === 'VESPERA' ? 'hurt vault' : 'hurt', 1, { at: 0.13 })) this.hit('cry', 0.5, { at: 0.13, take: this.club === 'VESPERA' ? 0 : 1, wet: 0.25 }); this.hit('groan', 0.36, { at: 0.62, crowd: true, wet: 0.5 }); this.hit('lift', 0.34, { at: 1.7, wet: 0.35 }); }
  /** The last of a man's strength. */
  spent(near: number): void { if (!this.ctx || near < 0.08) return; this.hit('drained', 0.5 * near, { wet: 0.08 }); this.cheer(0.14 * near, 0.9); }
  /** It announces itself for a little over a second, then steel meets its frame. */
  shutter(move: 'warn' | 'shut' | 'open', near: number): void { if (near < 0.08) return; if (move === 'warn') this.hit('alert', 0.34 * near, { wet: 0.15 }); else if (move === 'shut') this.hit('shut', 0.6 * near, { wet: 0.3 }); else this.hit('unshut', 0.26 * near, { wet: 0.2 }); }
  /** Neon Circuit Arena only: a short note, the way is open. It comes back every ten seconds, so it stays small. */
  door(near: number): void { if (this.club === 'SHINKURO') this.hit('door', 0.08 + 0.055 * near, { wet: 0.3 }); }
  /** The hatch, the four bells of a prize, then each overload in its own matter: gate, current, chain. */
  overload(kind: number, move: 'warn' | 'up' | 'gone' | 'taken' | 'end', near: number): void {
    if (!this.ctx) return; const k = 0.35 + 0.65 * near;
    // Two moments only: there is something to take, and somebody takes it. Each kind at its own height.
    if (move === 'up') this.hit('prize', 0.42 * k, { wet: 0.2 }); else if (move === 'taken') { this.cheer(0.12, 0.6); if (!this.lend(`claim ${kind}`, 0.75 * k)) this.hit('claim', 0.75 * k, { rate: [0.94, 1.12, 0.79][kind] ?? 1, wet: 0.2 }); }
  }
  /** Credits ring like a nut dropped on concrete. Armour clamps on, and comes off in pieces. */
  loot(coin: boolean, move: 'up' | 'gone' | 'taken' | 'lost', near: number): void {
    if (!this.ctx || near < 0.08 || move === 'gone') return; const k = 0.3 + 0.7 * near; if (this.lend(`${coin ? 'coin' : 'kit'} ${move}`, k)) return; const out = this.stone(coin ? 2400 : 1200, 0.35 * this.weight, 0.4);
    if (move === 'up') { this.voice('triangle', coin ? 740 : 330, coin ? 738 : 328, 0.16 * k, 0.25, out, 0.01); return; }
    if (coin) { [988, 1319, 1976].forEach((f, n) => this.voice('triangle', f, f * 0.995, 0.3 * k * 0.8 ** n, 0.28, out, 0.002, n * 0.06)); return; }
    if (move === 'taken') { this.strike(0.45 * k, 0.35); this.thud(900, 0.6 * k, 0.05, out, 0.09); this.thud(700, 0.6 * k, 0.06, out, 0.17); return; }
    this.strike(0.6 * k, 0.6); for (let n = 0; n < 4; n++) this.thud(1500 - n * 220, 0.45 * k * 0.8 ** n, 0.04, out, 0.07 + n * 0.06);
  }
  /** One spark of the current that crawls over the charged ball. */
  spark(near: number): void { if (this.ctx && near > 0.1) this.hiss(1500 + Math.random() * 1500, 2.5, 0.16 * near, 0.03 + Math.random() * 0.03, 0.4); }
  /** The whole charge at once, through a man. */
  shock(near: number): void { if (!this.ctx) return; this.hit('zap', 0.78 * (0.4 + 0.6 * near), { wet: 0.3 }); this.cheer(0.18, 0.8); }
  clang(hard: number, near: number): void { if (near > 0.08) this.hit('plate', (0.2 + 0.32 * hard) * near, { rate: 1.12 - 0.14 * hard, dull: 1400 + 6000 * hard, wet: 0.3 }); }
  /** Four different signals: the arena buzzer opens the match, the siren ends a period, a short one puts the ball back in play, a press counts the last seconds. */
  kickoff(): void { this.hit('buzzer', 0.55, { take: 0, wet: 0.5 }); }
  clock(long: boolean): void { if (!this.ctx) return; if (long) { this.hit('siren', 0.95, { take: sirenOf(this.club), wet: 0.15 }); this.cheer(0.16, 1.4); } else this.hit('restart', 0.6, { wet: 0.4 }); }
  /** Every tenth second of play. Only the Anvil Dome keeps time aloud, low enough to play over. */
  beat(): void { if (this.club === 'ANVIL') this.hit('hammer', 0.34, { at: 0.12, dull: 1400, wet: 0.7 }); }
  second(left: number): void { const k = 5 - left; this.hit('second', 0.42 * 10 ** (k / 20), { rate: 2 ** (k / 12), wet: 0.12 }); }
  goal(): void { if (!this.ctx) return; if (this.club === 'MANIACS') this.act = 1 - this.act; if (this.club === 'MANIACS' && this.act) this.hit('onair', 1.2, { wet: 0.15 }); else this.hit('siren', this.club === 'MANIACS' ? 1.35 : 1.2, { take: sirenOf(this.club), wet: 0.15 }); if (this.crowded) this.hit('roar', 0.5, { at: 0.25, crowd: true, wet: 0.4 }); this.cheer(0.16, 2.4); }
  /** The game show of the Maniacs has two acts, and they take turns, goal after goal (Marco kept both, 2026-12-28): Reboot, the old till and the band; On air, the machine that pays and the prize wheel. */
  private act = 1;
  /** What follows the siren there, when the picture asks for it: the money as it falls, then the music as the colossus stands up. */
  show(part: 'money' | 'music'): void {
    if (this.club !== 'MANIACS') return; if (part === 'music') /* As loud beside the siren as in the two whole goals he heard. */ this.hit('jingle', this.act ? 0.54 : 0.68, { take: this.act, wet: 0.12, true: true }); else if (!this.act || !this.lend('jackpot', 1, { wet: 0.15 })) this.hit('till', 0.6, { wet: 0.15 });
  }
  /** A move is called: a man shouts for it. */
  link(_kind: number, near: number): void { if (near >= 0.08) this.hit('call', 0.5 * near, { wet: 0.3 }); }
  /** It comes off, and says its name: bumpers, blade, skittles, doors, brass. In the order of the moves. */
  linked(kind: number, near: number): void {
    if (!this.ctx || near < 0.08) return; this.hit((['bumpers', 'blade', 'strike', 'doors', 'fanfare'] as const)[kind], [0.66, 0.92, 0.88, 0.88, 0.9][kind] * near, { wet: 0.38 });
    if (kind === 4) this.hit('roar', 0.4 * near, { at: 0.4, crowd: true, wet: 0.4 }); this.cheer([0.12, 0.2, 0.19, 0.16, 0.22][kind], [0.8, 1.4, 1.3, 1, 1.8][kind]);
  }
  /** Steel on concrete, long and low. */
  slide(near: number): void { if (near >= 0.08) this.hit('skid', 0.42 * near, { wet: 0.12 }); }
  /** Legs taken: the sweep, the knock, the fall, all in one casting and close by. */
  trip(near: number, clean: boolean): void { if (!this.ctx || near < 0.08) return; this.hit('legs', 0.5 * near, { rate: clean ? 0.96 : 1.04, wet: 0.05 }); this.cheer(0.1 * near, 0.5); }
  /** The throw: a cable let go, and a body cutting the air. */
  hurl(near: number): void { if (!this.ctx || near < 0.08) return; this.hit('sling', 0.66 * near); this.cheer(0.13 * near, 0.7); }
  /** Through a shutter as it closes: the sling, short and high. */
  dash(near: number): void { if (near >= 0.08) this.hit('sling', 0.5 * near, { rate: 1.45, take: 0 }); }
  /** Broken Link: a chain parts, and the air goes out of the stand. */
  snapped(near: number): void {
    if (!this.ctx || near < 0.08) return; const out = this.stone(760, 0.6 * this.weight, 0.5);
    this.thud(2000, 1.1 * near, 0.03, out); for (const [i, at] of [0.05, 0.11, 0.2].entries()) this.voice('triangle', 250 - i * 45, 120, 0.4 * near, 0.08, out, 0.002, at);
    this.voice('sine', 120, 52, 0.6 * near, 0.6, out, 0.02, 0.08); this.thud(330, 0.6 * near, 0.9, out, 0.1);
  }
  /** A full house before the whistle. */
  packed(): void { if (!this.ctx) return; this.hit('roar', 0.45, { crowd: true, wet: 0.4 }); this.cheer(0.2, 3); }
  /** The pack wakes: the drums of the terrace, and the whole stand on the last stroke. */
  rally(): void { if (!this.ctx) return; this.hit('drums', 1.1, { wet: 0.4 }); this.cheer(0.14, 2.4); }
  /** Nothing to Lose, made of sounds already here: the gate of the goal thrown open, boots, and the stand that gets up. */
  gamble(): void { if (!this.ctx) return; if (this.lend('gamble', 1)) { this.cheer(0.16, 3); return; } this.hit('plate', 0.6, { rate: 0.8, wet: 0.35 }); this.hit('quake', 0.3, { at: 0.1, wet: 0.35 }); this.hit('drums', 0.7, { at: 0.2, rate: 1.2, wet: 0.4 }); this.cheer(0.16, 3); }
  /** Meltdown, made of sounds already here: the weight of a press, steam let go, and the drums behind. */
  meltdown(): void { if (!this.ctx) return; if (this.lend('meltdown', 1)) { this.cheer(0.1, 2); return; } this.hit('sink', 0.7, { rate: 0.8, wet: 0.35 }); this.hiss(500, 0.5, 0.5, 0.7, 0.1); this.hit('drums', 0.8, { at: 0.15, wet: 0.4 }); this.cheer(0.1, 2); }
  /** The closing door, made of sounds already here: a bolt slides, then strikes home, deeper at the last notch. */
  notch(to: number): void { if (!this.ctx) return; const deep = to > 1 ? 0.82 : 1; this.hit('plate', 0.3, { rate: 1.5 * deep, dull: 3200, wet: 0.25 }); this.hit('plate', 0.62, { at: 0.17, rate: 0.7 * deep, wet: 0.4 }); this.hit('quake', 0.22, { at: 0.18, wet: 0.35 }); }
  /** The pendulum, made of sounds already here: a great weight goes over, then strikes, and the floor answers. */
  swing(): void { if (!this.ctx) return; this.hit('sink', 0.5, { rate: 0.7, wet: 0.35 }); this.hit('plate', 0.6, { at: 0.24, rate: 0.55, wet: 0.45 }); this.hit('quake', 0.3, { at: 0.25, wet: 0.4 }); }
  /** Heavy Impact: something big gives way a moment after the hit. */
  press(near: number): void { if (near >= 0.08) this.hit('sink', 0.24 * near, { at: 0.05, wet: 0.25 }); }
  /** The boots of a club that walks in. Apart from Heavy Impact, so that one can be kept without the other. */
  march(): void { this.hit('quake', 0.18, { at: 0.05, wet: 0.35 }); }
  /** Gloves on a steel ball: a flat slap when held, a hollow punch when beaten away. */
  save(how: Save, hard: number): void {
    if (!this.ctx) return; if (how === 'held' || how === 'beaten') { this.hit(how === 'held' ? 'stop' : 'parry', 0.5 + 0.4 * hard, { rate: 1.06 - 0.1 * hard, wet: 0.14 }); this.cheer(0.15, 0.7); return; }
    // Fingertips: a short scrape and a ring, the ball hardly notices. Off the chest: the whole armour answers.
    if (how === 'touched') { this.hiss(2100, 2, 0.4, 0.09, 0.4); this.strike(0.3 * hard, 0.12); this.cheer(0.13, 0.4); return; }
    if (how === 'spilled') { this.strike(0.55 + 0.3 * hard, 0.4); this.gong(0.12, 0.5, 130); this.cheer(0.17, 0.9); }
    const out = this.stone(620, 0.55 * this.weight, 0.35);
    this.voice('triangle', 170, 70, 0.9 + hard, 0.16, out); this.thud(800, 1.8 * (0.5 + hard), 0.1, out); this.strike(0.25 + 0.3 * hard, 0.25); this.cheer(0.15, 0.7);
  }
  /** A steel ball on concrete, heard only while it rolls. */
  roll(level: number): void {
    if (!this.ctx) return; const t = this.ctx.currentTime;
    if (!this.rolling) {
      if (level <= 0) return; const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(); s.buffer = this.noise; s.loop = true; s.playbackRate.value = 0.35; f.type = 'lowpass'; f.frequency.value = 230; f.Q.value = 3;
      this.rolling = this.ctx.createGain(); this.rolling.gain.value = 0; s.connect(f).connect(this.rolling).connect(this.master); s.start();
    }
    this.rolling.gain.setTargetAtTime(level * (this.loops.ball ? LEVELS.ball : 0.5), t, this.loops.ball ? 0.12 : 0.04);
  }
  /** A body in armour dropping flat on concrete. Eighty times a match, nearly always right after a tackle that already carries the weight: it stays well under it, and a heavy man a little more than a light one (Marco, 2026-12-25). */
  land(mass: number, near: number): void { if (near >= 0.1) this.hit('tumble', near * Math.min(0.07 + 0.11 * mass, Math.max(0.11, 0.22 - 0.06 * mass)), { rate: Math.max(1.02, 1.24 - 0.2 * mass), dull: 900 + 4000 * near, wet: 0.2 }); }
  /** What a man thrown by a wrestling move comes down on. The slab until Marco has chosen between the three, on /wrestling.html. */
  matter: Floor = 'slab';
  /** The second beat of a wrestling move: he meets the floor, or the wall first. `force`: 0 to 1. The tackle itself has sounded already. */
  floored(force: number, near: number, wall = false): void {
    if (!this.ctx || near < 0.1) return; const c = this.ctx, b = this.poured(this.matter), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), w = c.createGain();
    s.buffer = b; s.playbackRate.value = (wall ? 1.16 : 1.04 - 0.12 * force) * (0.98 + Math.random() * 0.04); f.type = 'lowpass'; f.frequency.value = 900 + 17000 * near * near; f.Q.value = 0.3;
    g.gain.value = ((wall ? 0.6 : 0.5) + 0.25 * force) * near; w.gain.value = 0.3; s.connect(f).connect(g); g.connect(this.front); g.connect(w).connect(this.room); s.start(); this.cheer((0.14 + 0.12 * force) * near, 0.9);
  }
  private poured(kind: Floor): AudioBuffer {
    const c = this.ctx!, key = `floor ${kind}`; let b = this.buffers.get(key);
    if (!b) { const d = this.waves.get(key)?.[0] ?? floored(kind, c.sampleRate); this.waves.delete(key); b = c.createBuffer(1, d.length, c.sampleRate); b.copyToChannel(d as Float32Array<ArrayBuffer>, 0); this.buffers.set(key, b); } return b;
  }
  /** Steel ball into armour. */
  body(hard: number, near: number): void { if (near > 0.1) this.hit('chest', (0.2 + 0.36 * hard) * near, { rate: 1.12 - 0.14 * hard, dull: 1100 + 5000 * hard }); }
  /** Mercer's valve gives: the pressure leaves in two breaths, a sharp one and a low one under it. */
  steam(): void { if (!this.ctx) return; this.hiss(3400, 0.5, 0.5, 1.1, 0.25); this.hiss(900, 0.6, 0.3, 0.7, 0.2); this.cheer(0.16, 1.2); }
  /** Reid's chain, one haul of it: heavy links that go over each other. `hard`: 0 to 1, and the last one is the anchor's own. */
  chain(hard: number): void {
    if (!this.ctx) return; const out = this.stone(2600, 0.5 * this.weight, 0.35);
    for (let n = 0; n < 6; n++) { const at = n * (0.05 + 0.02 * hard) + Math.random() * 0.012, k = hard * (1 - n * 0.11); this.voice('triangle', 1050 - n * 60 + Math.random() * 160, 640, 0.22 * k, 0.07, out, 0.002, at); this.thud(1900, 0.6 * k, 0.03, out, at); }
  }
  /** The floor splits like ice under Lindqvist: a dry crack, then smaller ones that run away from it. */
  ice(): void {
    if (!this.ctx) return; const out = this.stone(6000, 0.7 * this.weight, 0.5); this.thud(5200, 1.6, 0.04, out); this.voice('triangle', 1500, 420, 0.4, 0.12, out);
    for (let n = 0; n < 8; n++) { const at = 0.05 + n * 0.035 + Math.random() * 0.02, k = 0.85 ** n; this.voice('sine', 2300 + Math.random() * 1500, 1700, 0.2 * k, 0.09, out, 0.002, at); this.thud(4200, 0.7 * k, 0.02, out, at); }
    this.cheer(0.16, 1.2);
  }
  /** Kowalski's shovel: the blade scrapes the floor, then the load comes down where it burns. */
  coal(hard: number): void {
    if (!this.ctx) return; const out = this.stone(3400, 0.6 * this.weight, 0.3); this.hiss(2100, 0.8, 0.34 + 0.2 * hard, 0.24, 0.2); this.thud(700, 0.8 * hard, 0.08, out);
    for (let n = 0; n < 9; n++) { const at = 0.64 + n * 0.022 + Math.random() * 0.02, k = 0.9 ** n; this.thud(1500 + Math.random() * 1400, 0.9 * k, 0.035, out, at); this.voice('triangle', 420 + Math.random() * 260, 240, 0.13 * k, 0.05, out, 0.002, at); }
  }
  /** Miller brushes a shoulder off: a glove over a plate. */
  brush(): void { if (!this.ctx) return; this.hiss(2600, 0.6, 0.3, 0.16, 0.15); this.thud(900, 0.35, 0.05, this.stone(1800, 0.5 * this.weight, 0.2)); }
  /** The frame of the goal: stone thud under a long steel note. */
  post(hard: number): void { if (!this.ctx) return; this.hit('post', 0.5 + 0.5 * hard, { rate: 1.03 - 0.06 * hard, wet: 0.2 }); this.cheer(0.16, 0.6); }
  /** The ball coming down on the floor. */
  bounce(hard: number, near: number): void { if (near > 0.1) this.hit('bounce', (0.16 + 0.5 * hard) * near, { rate: 1.1 - 0.12 * hard, dull: 900 + 8000 * hard, wet: 0.2 }); }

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
    // Each hit of a chain is a little higher, never enough to lighten the pillar.
    if (broke) { this.hit('crumble', 1.05, { wet: 0.3 }); this.cheer(0.16); } else this.hit('pylon', 0.85, { rate: 2 ** (Math.min(chain - 1, 5) / 24), wet: 0.28 });
  }
  wall(speed: number, near = 1, lift = 1): void { if (speed <= 5) return; const k = Math.min(1, speed / 34); this.hit('wall', (0.08 + 0.5 * k * k) * (0.35 + 0.65 * near), { rate: lift * (1.12 - 0.14 * k) * (0.97 + Math.random() * 0.06), dull: 900 + 4000 * k, wet: 0.16 }); }
  shot(speed = USUAL.shot): void { const f = forceOf('shot', speed); this.hit('launch', 0.62 * f.level, { rate: f.rate * (0.98 + Math.random() * 0.04), wet: 0.14 }); }
  private flying: GainNode[] = [];
  /** The breath of the last shot or lob stops dead: the ball is in somebody's hands. */
  stopped(): void { if (!this.ctx) return; const t = this.ctx.currentTime; for (const g of this.flying) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, 0.012); } this.flying = []; }
  /** A lob: a pass whose breath climbs with the ball. */
  lob(role: Role, near: number, speed = USUAL.lob): void { const f = forceOf('lob', speed); this.hit('loft', 0.17 * f.level * (0.45 + 0.55 * near), { rate: throwOf(role).rate * f.rate, wet: 0.08 }); }
  /** A pass: the breath of the man who throws. The shot is the same arm, slower and lower. */
  pass(role: Role, near: number, speed = USUAL.pass): void { const { cast, rate } = throwOf(role), f = forceOf('pass', speed); this.hit(cast, 0.17 * f.level * (0.45 + 0.55 * near), { rate: rate * f.rate, wet: 0.08 }); }
  /** Once a second in a match: soft, and softer far away. Only a ball that comes in hard is felt in the hands. */
  pickup(hard: number, near = 1): void { this.hit('catch', (0.07 + 0.2 * hard * hard) * (0.35 + 0.65 * near), { rate: 1.18 - 0.2 * hard, dull: 700 + 2600 * hard, wet: 0.08 }); }
  /** The goalkeeper dives, five times a match. */
  dive(near: number): void { if (near >= 0.08) this.hit('leap', 0.24 * near, { wet: 0.08 }); }
  /** The crowd swells and settles; `hold` keeps it up for the big moments. */
  private cheer(peak: number, hold = 0.45): void {
    const g = this.crowd.gain, t = this.ctx!.currentTime; g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(peak, t + 0.18 + hold * 0.25); g.setTargetAtTime(0.022, t + 0.2 + hold, 0.7);
  }
}
