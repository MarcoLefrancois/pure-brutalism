/**
 * The echo of a hall for a television. A convolution costs its length times its channels, all match long: on a TCL it took most of a core.
 * One channel instead of two, stopped where nobody hears it any more; `wide` gives the two ears back their difference.
 */
/** Where the echo stops, against its loudest stretch: the sounds send a quarter of themselves there, so it is 50 dB under them. */
const FLOOR = -38, STEP = 0.02, FADE = 0.06;
/** What a ConvolverNode does by itself when it normalises (Web Audio, "normalize"). Done here, on the whole echo: cut short, it would come out quieter. */
const levelOf = (ir: readonly Float32Array[], rate: number): number => { let e = 0, n = 0; for (const d of ir) { for (const v of d) e += v * v; n += d.length; } return (0.00125 * 44100) / rate / Math.max(0.000125, Math.sqrt(e / n)); };

/** One channel, ready for a convolver that does not normalise. */
export function short(ir: readonly Float32Array[], rate: number): Float32Array {
  const d = ir[0], step = Math.round(STEP * rate), power: number[] = []; for (let i = 0; i < d.length; i += step) { let e = 0; const to = Math.min(d.length, i + step); for (let k = i; k < to; k++) e += d[k] * d[k]; power.push(e / (to - i)); }
  const floor = Math.max(...power) * 10 ** (FLOOR / 10); let last = power.length - 1; while (last > 0 && power[last] < floor) last--;
  const n = Math.min(d.length, (last + 1) * step), fade = Math.min(n, Math.round(FADE * rate)), k = levelOf(ir, rate); return Float32Array.from({ length: n }, (_, i) => d[i] * k * Math.min(1, (n - i) / fade));
}

/** One ear hears the echo plus itself a little later, the other the echo less the same: as loud on both sides, and a set with one speaker gets the plain echo. */
export function wide(c: BaseAudioContext, from: AudioNode, to: AudioNode): void {
  const late = c.createDelay(0.1), out = c.createChannelMerger(2), gain = (v: number, input: AudioNode, ...ears: number[]) => { const g = c.createGain(); g.gain.value = v; input.connect(g); for (const e of ears) g.connect(out, 0, e); };
  late.delayTime.value = 0.017; from.connect(late); gain(Math.SQRT1_2, from, 0, 1); gain(Math.SQRT1_2, late, 0); gain(-Math.SQRT1_2, late, 1); out.connect(to);
}
