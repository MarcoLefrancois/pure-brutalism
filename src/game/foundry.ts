/**
 * The foundry: every heavy sound is cast here, sample by sample, from what it is made of (skin, steel, concrete, air, throats).
 * Pure functions, no recording, nothing borrowed. Built once at load, then only played.
 */
type Wave = Float32Array;
const TAU = Math.PI * 2;
let R = 48000, seed = 1;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), white = () => rnd() * 2 - 1, blank = (sec: number): Wave => new Float32Array(Math.ceil(sec * R));

/** A mass moving: a low tone that falls from `f0` to `f1` in about `fall` seconds, and dies over `tau`.
 *  Its overtones carry the weight on small speakers, which give nothing back under 180 Hz: the ear rebuilds the missing bottom. */
function thump(d: Wave, at: number, f0: number, f1: number, fall: number, tau: number, amp: number): void {
  let ph = 0; const s = Math.floor(at * R);
  for (let i = 0; s + i < d.length; i++) { const t = i / R, e = Math.exp(-t / tau); if (e < 0.0005) break; ph += (f1 + (f0 - f1) * Math.exp(-t / fall)) / R; const a = ph * TAU, short = Math.exp((-t / tau) * 0.7); d[s + i] += (Math.sin(a) + (0.5 * Math.sin(a * 2 + 0.6) + 0.42 * Math.sin(a * 3 + 1.1) + 0.24 * Math.sin(a * 4 + 0.3) + 0.12 * Math.sin(a * 5)) * short) * e * amp * Math.min(1, t / 0.0015); }
}
/** Something struck that rings: its own notes, [Hz, level, seconds]. Each is doubled a hair apart, as real castings are. */
function ring(d: Wave, at: number, notes: readonly (readonly [number, number, number])[], amp: number): void {
  const s = Math.floor(at * R);
  for (const [f, a, tau] of notes) for (const k of [1, 1.004 + rnd() * 0.005]) {
    if (f * k > R * 0.45) continue; const w = (f * k * TAU) / R, p = rnd() * TAU;
    for (let i = 0; s + i < d.length; i++) { const t = i / R, e = Math.exp(-t / tau); if (e < 0.0005) break; d[s + i] += Math.sin(i * w + p) * e * a * amp * 0.5 * Math.min(1, t / 0.0008); }
  }
}
/** Broken matter: noise between `lo` and `hi` Hz, gone after `tau`. `rise` seconds to swell. */
function grit(d: Wave, at: number, lo: number, hi: number, tau: number, amp: number, rise = 0.0008): void {
  const s = Math.floor(at * R), a = 1 - Math.exp((-TAU * hi) / R), b = 1 - Math.exp((-TAU * lo) / R); let x = 0, y = 0, z = 0;
  for (let i = 0; s + i < d.length; i++) { const t = i / R, e = Math.exp(-Math.max(0, t - rise) / tau) * Math.min(1, t / rise); if (t > rise && e < 0.0005) break; x += a * (white() - x); y += a * (x - y); z += b * (y - z); d[s + i] += (y - z) * e * amp * 2; }
}
/** Air or metal dragged: a narrow band of noise that slides from `f0` to `f1`, shaped by `env` (0 to 1 in, level out). */
function drag(d: Wave, at: number, sec: number, f0: number, f1: number, q: number, amp: number, env: (u: number) => number): void {
  const s = Math.floor(at * R), n = Math.floor(sec * R); let lo = 0, band = 0;
  for (let i = 0; i < n && s + i < d.length; i++) { const u = i / n, f = 2 * Math.sin((Math.PI * Math.min(f0 * (f1 / f0) ** u, R / 7)) / R), hi = white() - lo - band / q; band += f * hi; lo += f * band; d[s + i] += (band / Math.sqrt(q)) * env(u) * amp; }
}
/** A stretched skin, hit hard: the notes of a round membrane, the bend of the first instant, the wood of the stick. */
function drum(d: Wave, at: number, f: number, amp: number): void {
  thump(d, at, f * 1.55, f, 0.035, 0.42, amp); thump(d, at, f * 2.4, f * 1.594, 0.03, 0.2, amp * 0.55);
  ring(d, at, [[f * 2.136, 0.4, 0.15], [f * 2.296, 0.3, 0.13], [f * 2.653, 0.26, 0.1], [f * 2.918, 0.2, 0.08], [f * 3.6, 0.14, 0.06], [f * 4.23, 0.1, 0.05]], amp);
  grit(d, at, 180, 2600, 0.012, amp * 1.3); grit(d, at, 60, 420, 0.07, amp * 0.9);
}
/** Throats: many voices that never agree, through the shape of an open mouth. `pitch`: 1 at rest, over 0 to 1. */
function throng(d: Wave, at: number, sec: number, n: number, mouth: readonly (readonly [number, number, number])[], amp: number, pitch: (u: number) => number, env: (u: number) => number): void {
  const s = Math.floor(at * R), len = Math.min(d.length - s, Math.floor(sec * R)), raw = new Float32Array(len);
  for (let v = 0; v < n; v++) { const f = 95 * 2 ** (rnd() * 1.5), late = rnd() * 0.16 * R, wob = 3 + rnd() * 4, wa = 0.012 + rnd() * 0.03, off = rnd() * TAU; let ph = rnd(); for (let i = Math.floor(late); i < len; i++) { ph += (f * pitch(i / len) * (1 + wa * Math.sin((i / R) * wob * TAU + off))) / R; if (ph >= 1) ph--; raw[i] += ph * 2 - 1; } }
  const k = 1 / Math.sqrt(n); for (let i = 0; i < len; i++) raw[i] = raw[i] * k + white() * 0.55;
  for (const [f, q, a] of mouth) { const g = 2 * Math.sin((Math.PI * f) / R); let lo = 0, band = 0; for (let i = 0; i < len; i++) { const hi = raw[i] - lo - band / q; band += g * hi; lo += g * band; d[s + i] += (band / q) * a * env(i / len) * amp; } }
}
/** One man, not a crowd: his breath, or his voice at `f` Hz over 0 to 1, through the shape of his mouth. `air`: how much of it is only breath. */
function throat(d: Wave, at: number, sec: number, mouth: readonly (readonly [number, number, number])[], amp: number, air: number, f: (u: number) => number, env: (u: number) => number): void {
  const s = Math.floor(at * R), len = Math.min(d.length - s, Math.floor(sec * R)), raw = new Float32Array(len); let ph = 0;
  for (let i = 0; i < len; i++) { ph += (f(i / len) * (1 + 0.02 * white())) / R; ph -= Math.floor(ph); raw[i] = (1 - air) * (1 - 2 * ph) + air * white(); }
  for (const [hz, q, a] of mouth) { const g = 2 * Math.sin((Math.PI * hz) / R); let lo = 0, band = 0; for (let i = 0; i < len; i++) { const hi = raw[i] - lo - band / q; band += g * hi; lo += g * band; d[s + i] += (band / q) * a * env(i / len) * amp; } }
}
/** A voice under strain, for one man who is hurt: a soft throat instead of a buzz, a pitch that shakes, a rasp, and a mouth that moves from one shape (`from`) to another (`to`). `air`: breath over the voice. */
function strain(d: Wave, at: number, sec: number, from: readonly number[], to: readonly number[], amp: number, air: number, rasp: number, f: (u: number) => number, env: (u: number) => number): void {
  const s = Math.floor(at * R), len = Math.min(d.length - s, Math.floor(sec * R)), raw = new Float32Array(len), a = 1 - Math.exp((-TAU * 1100) / R); let ph = 0, shake = 0, x = 0;
  for (let i = 0; i < len; i++) {
    shake += (white() - shake) * 0.0012; ph += (f(i / len) * (1 + 1.6 * shake)) / R; const p = ph - Math.floor(ph), odd = Math.floor(ph) % 2 ? 1 - rasp : 1;
    // The throat opens slowly and shuts at once: that is where a voice gets its colour.
    const w = p < 0.6 ? Math.sin((Math.PI * p) / 1.2) ** 2 : p < 0.68 ? 1 - (p - 0.6) / 0.08 : 0; x += a * (w * odd - 0.34 + air * white() * (0.35 + w) - x); raw[i] = x;
  }
  [1, 0.62, 0.22].forEach((k, n) => { let lo = 0, band = 0; const q = [4.5, 6, 7][n]; for (let i = 0; i < len; i++) { const u = i / len, g = 2 * Math.sin((Math.PI * from[n] * (to[n] / from[n]) ** u) / R), hi = raw[i] - lo - band / q; band += g * hi; lo += g * band; d[s + i] += (band / q) * k * env(u) * amp; } });
}
/** Air through a pipe or current through a diaphragm: a rich steady note, dulled above `dull` Hz. */
function horn(d: Wave, at: number, sec: number, f: number, amp: number, dull: number, shape: number, on: number, off: number): void {
  const s = Math.floor(at * R), n = Math.floor(sec * R), a = 1 - Math.exp((-TAU * dull) / R); let ph = rnd(), x = 0, y = 0; const rest = 0.825 * (2 * shape - 1);
  for (let i = 0; i < n && s + i < d.length; i++) { const t = i / R, left = sec - t, e = Math.min(1, t / on) * Math.min(1, left / off), bend = 1 - 0.09 * Math.exp(-t / (on * 0.8)) - 0.07 * Math.max(0, 1 - left / (off * 1.4)); ph += (f * bend) / R; if (ph >= 1) ph--; const w = ph < shape ? 1 - (2 * ph) / shape * 0.35 : -0.65 - (0.35 * (ph - shape)) / (1 - shape); x += a * (w - rest - x); y += a * (x - y); d[s + i] += y * e * amp; }
}
/** A motor, a current or a string: a buzzing note that goes where `pitch` leads it (Hz, over 0 to 1), dulled above `dull` Hz. */
function glide(d: Wave, at: number, sec: number, pitch: (u: number) => number, amp: number, dull: number, env: (u: number) => number): void {
  const s = Math.floor(at * R), n = Math.floor(sec * R), a = 1 - Math.exp((-TAU * dull) / R); let ph = 0, x = 0, y = 0;
  for (let i = 0; i < n && s + i < d.length; i++) { const u = i / n; ph += pitch(u) / R; ph -= Math.floor(ph); x += a * (ph * 2 - 1 - x); y += a * (x - y); d[s + i] += y * env(u) * amp * Math.min(1, i / (0.004 * R)); }
}
/** Links running over an edge: `n` of them, faster and faster when `rush` is above 1. */
function chain(d: Wave, at: number, sec: number, n: number, amp: number, rush = 1): void { for (let i = 0; i < n; i++) { const t = at + sec * (1 - (1 - i / n) ** rush) + rnd() * 0.006, k = amp * (0.7 + 0.3 * rnd()); ring(d, t, steel(330 + rnd() * 190, 0.035), 0.5 * k); grit(d, t, 400, 2600, 0.005, 0.6 * k); } }
/** A struck bell with a clear note: what an arcade counts with. */
const bell = (f: number, long: number): [number, number, number][] => [[f, 1, long], [f * 2, 0.35, long * 0.6], [f * 2.76, 0.3, long * 0.3], [f * 5.4, 0.08, long * 0.12]];
/** Two tons of steel plate meeting its frame. */
function gate(d: Wave, at: number, f: number, amp: number): void { thump(d, at, 118, 36, 0.045, 0.2, 1.7 * amp); grit(d, at, 90, 1500, 0.03, 1.2 * amp); ring(d, at, steel(f, 0.45), 1.1 * amp); ring(d, at + 0.006, steel(f * 1.37, 0.28), 0.6 * amp); }
/** A bolt thrown home: two dry clicks. */
function bolt(d: Wave, at: number, amp: number): void { for (const [t, k] of [[0, 0.7], [0.07, 1]] as const) { grit(d, at + t, 300, 3000, 0.007, 1.1 * k * amp); ring(d, at + t, steel(287, 0.06), 0.9 * k * amp); thump(d, at + t, 150, 70, 0.02, 0.05, 0.8 * k * amp); } }
/** One man calls another: HEY. The mouth opens on the first half and closes on the second. */
function hey(d: Wave, at: number, amp: number): void { throng(d, at, 0.24, 2, [[560, 6, 1], [1720, 8, 0.55], [2500, 8, 0.2]], amp, (u) => 1.25 + 0.3 * Math.sin(Math.PI * Math.min(1, u * 1.3)), (u) => Math.min(1, u * 9) * (1 - u) ** 0.8); throng(d, at + 0.12, 0.24, 2, [[340, 6, 1], [2050, 9, 0.4]], amp * 0.8, (u) => 1.45 - 0.5 * u, (u) => Math.min(1, u * 5) * (1 - u) ** 1.3); }
/** A contactor: the arm swings, the copper meets, the current settles in. `held` notes say how many are yours. */
function contactor(d: Wave, held: number): void {
  grit(d, 0, 300, 2600, 0.008, 0.8); ring(d, 0, steel(310, 0.05), 0.6); gate(d, 0.06, 158, 0.9); for (let n = 0; n < 5; n++) grit(d, 0.075 + n * 0.021 + rnd() * 0.012, 700, 3400, 0.006, 0.8 * rnd());
  glide(d, 0.08, 0.5 + 0.15 * held, () => 60, 0.5, 420, (u) => (1 - u) ** 1.2); [392, 494, 587].slice(0, held).forEach((f, n) => ring(d, 0.24 + n * 0.17, bell(f, n === held - 1 ? 0.5 : 0.16), 1));
}
const push = (d: Wave, k: number): Wave => { let top = 0; for (const v of d) top = Math.max(top, Math.abs(v)); const g = k / (top || 1); for (let i = 0; i < d.length; i++) d[i] = Math.tanh(d[i] * g); return d; };
/** No standing offset, full scale, and an end that does not click. */
function pour(d: Wave): Wave {
  const a = 1 - Math.exp((-TAU * 22) / R); let z = 0, top = 0; for (let i = 0; i < d.length; i++) { z += a * (d[i] - z); d[i] -= z; top = Math.max(top, Math.abs(d[i])); }
  const end = Math.floor(0.03 * R); for (let i = 0; i < d.length; i++) d[i] *= (0.98 / (top || 1)) * Math.min(1, (d.length - 1 - i) / end); return d;
}
const steel = (f: number, long: number): [number, number, number][] => [[f, 0.5, long], [f * 1.51, 0.42, long * 0.8], [f * 2.23, 0.36, long * 0.62], [f * 2.87, 0.26, long * 0.5], [f * 3.94, 0.18, long * 0.36], [f * 5.31, 0.1, long * 0.25]];
/** A long tube hung free: the frame of the goal. */
const tube = (f: number, long: number): [number, number, number][] => [[f, 0.5, long], [f * 2.756, 0.5, long * 0.75], [f * 5.404, 0.3, long * 0.45], [f * 8.933, 0.13, long * 0.22]];
const AH = [[640, 5, 1], [1080, 7, 0.6], [2500, 7, 0.14], [260, 2, 0.5]] as const, OH = [[430, 5, 1], [820, 7, 0.45], [2300, 7, 0.07], [220, 2, 0.6]] as const;
const swell = (up: number, hold: number) => (u: number) => (u < up ? (u / up) ** 1.5 : u < hold ? 1 : ((1 - u) / (1 - hold)) ** 1.8);

/** The rocking pillar: each swing softer and sooner, on a base that grinds. */
function sway(d: Wave, at: number, swings: number, amp: number): void {
  let gap = 0.31; for (let n = 0; n < swings; n++) { thump(d, at, n % 2 ? 74 : 62, n % 2 ? 52 : 44, 0.09, 0.11, amp); thump(d, at, 150, 104, 0.06, 0.06, amp * 0.5); grit(d, at, 70, 520, 0.07, amp * 0.8, 0.03); ring(d, at + 0.02, steel(163, 0.12), amp * 0.14); at += gap; gap *= 0.85; amp *= 0.68; }
}
/** The ball in the net of steel: every goal starts with it, whatever the arena answers. */
function blow(d: Wave): void { thump(d, 0, 120, 30, 0.07, 0.4, 1.6); grit(d, 0, 60, 900, 0.12, 1.2); ring(d, 0, steel(98, 0.7), 0.7); push(d, 2.2); }
/** The blow of the ball, then the voice of the hall over it. */
const answer = (sec: number, voice: (h: Wave) => void, k: number): Wave => { const d = blank(sec), h = blank(sec); voice(h); push(h, k); blow(d); for (let i = 0; i < d.length; i++) d[i] = d[i] * 0.95 + h[i] * 0.72; return d; };
/** Ten tons let go: the mass, the anvil under it, then the valves that take it up again. */
function pile(d: Wave, at: number, amp: number): void { thump(d, at, 96, 29, 0.05, 0.34, 1.9 * amp); thump(d, at, 190, 62, 0.04, 0.12, amp); grit(d, at, 60, 700, 0.06, 1.3 * amp); ring(d, at, steel(121, 0.42), 1.1 * amp); ring(d, at, steel(203, 0.3), 0.7 * amp); drag(d, at + 0.34, 0.5, 700, 1500, 1.4, 0.16 * amp, (u) => Math.sin(Math.PI * u) ** 2); }
/** An old arcade voice: a pulse that is on for `duty` of its turn, its loudness in sixteen steps, as those machines had. `f`: Hz, over 0 to 1. */
function pulse(d: Wave, at: number, sec: number, duty: number, amp: number, f: (u: number) => number, env: (u: number) => number): void {
  const s = Math.floor(at * R), n = Math.floor(sec * R), a = 1 - Math.exp((-TAU * 5200) / R); let ph = 0, x = 0, y = 0;
  // Four points for each sample, then a round top: the edges of a pulse would hiss otherwise.
  for (let i = 0; i < n && s + i < d.length; i++) { const u = i / n; let v = 0; for (let k = 0; k < 4; k++) { ph += f(u) / R / 4; v += ph % 1 < duty ? 1 - duty : -duty; } x += a * (v / 4 - x); y += a * (x - y); d[s + i] += y * (Math.ceil(env(u) * 15) / 15) * amp * Math.min(1, i / (0.001 * R), (n - i) / (0.002 * R)); }
}
/** A beam of pine, hollowed and struck: short, warm, no metal. */
function log(d: Wave, at: number, f: number, amp: number): void { thump(d, at, f * 1.3, f, 0.02, 0.14, amp); ring(d, at, [[f * 2.02, 0.5, 0.09], [f * 3.31, 0.36, 0.06], [f * 4.9, 0.2, 0.035]], amp); grit(d, at, 300, 2200, 0.007, amp * 0.8); }
const CASTS = {
  /** A piston throws a cannonball: latch, burst of air, the mass leaving, its wake. */
  shot: () => { const d = blank(0.6); ring(d, 0, steel(410, 0.035), 0.5); grit(d, 0, 300, 3800, 0.012, 0.9); drag(d, 0.004, 0.13, 1500, 260, 1.2, 1.1, (u) => (1 - u) ** 2); thump(d, 0.006, 190, 58, 0.03, 0.075, 1.5); drag(d, 0.05, 0.42, 950, 230, 2.2, 0.55, (u) => Math.sin(Math.PI * Math.min(1, u * 1.6 + 0.25)) ** 2 * (1 - u)); return push(d, 1.7); },
  /** The same arm, thrown upward: a softer push and a wake that climbs. */
  lob: () => { const d = blank(0.95); grit(d, 0, 200, 1800, 0.014, 0.6); thump(d, 0, 130, 50, 0.05, 0.12, 1.4); drag(d, 0.02, 0.2, 420, 300, 1.2, 0.7, (u) => (1 - u) ** 2); drag(d, 0.08, 0.78, 280, 1250, 3.2, 0.75, (u) => Math.sin(Math.PI * u ** 0.7) ** 1.5); return push(d, 1.4); },
  /** Forty kilos of steel stopped by a gauntlet: the mass, then the fingers locking. */
  catch: () => { const d = blank(0.5); thump(d, 0, 135, 46, 0.03, 0.1, 1.6); grit(d, 0, 90, 900, 0.03, 1); ring(d, 0, steel(168, 0.07), 0.55); grit(d, 0.055, 500, 3000, 0.008, 0.6); ring(d, 0.055, steel(330, 0.05), 0.42); return push(d, 2); },
  wall: () => { const d = blank(1.1); thump(d, 0, 125, 37, 0.045, 0.2, 1.7); grit(d, 0, 400, 5200, 0.009, 1.2); grit(d, 0, 70, 700, 0.09, 1.3); ring(d, 0, steel(690, 0.12), 0.3); for (let n = 0; n < 9; n++) grit(d, 0.09 + rnd() * 0.4, 500, 3200, 0.006 + rnd() * 0.012, 0.22 * rnd()); return push(d, 2.4); },
  /** The ball in an armoured chest: plate caves in, the body behind it takes the rest. */
  chest: () => { const d = blank(0.9); thump(d, 0, 118, 38, 0.04, 0.17, 1.7); ring(d, 0, steel(147, 0.2), 0.75); grit(d, 0, 200, 2600, 0.016, 1); for (let n = 0; n < 7; n++) grit(d, 0.012 + n * 0.011, 250, 1700, 0.009, 0.5 * 0.8 ** n); grit(d, 0.02, 60, 380, 0.1, 0.9); return push(d, 2.3); },
  post: () => { const d = blank(3.4); ring(d, 0, tube(152, 1.5), 1); ring(d, 0, tube(203, 1.1), 0.55); ring(d, 0, steel(640, 0.3), 0.22); thump(d, 0, 140, 60, 0.03, 0.09, 1.1); grit(d, 0, 500, 5200, 0.006, 0.8); return push(d, 1.5); },
  /** The pylon: concrete outside, a steel bar inside. Low, and dull on top. */
  pylon: () => { const d = blank(1.5); thump(d, 0, 150, 66, 0.03, 0.12, 1.3); grit(d, 0, 90, 1100, 0.03, 0.9); ring(d, 0, [[196, 0.7, 0.55], [294, 0.4, 0.45], [541, 0.26, 0.28], [830, 0.12, 0.16]], 0.9); return push(d, 1.6); },
  step: () => { const d = blank(0.5); thump(d, 0, 98, 36, 0.035, 0.09, 1.6); grit(d, 0, 80, 620, 0.028, 1.2); grit(d, 0.004, 700, 2600, 0.014, 0.22); ring(d, 0.035, steel(290, 0.045), 0.16); return push(d, 2.2); },
  /** A man in armour, flat on concrete: the trunk first, then every plate finds the floor. */
  fall: () => { const d = blank(1.1); thump(d, 0, 104, 33, 0.05, 0.17, 1.8); grit(d, 0, 70, 800, 0.06, 1.4); ring(d, 0, steel(131, 0.14), 0.5); for (let n = 0; n < 8; n++) { const at = 0.05 + n * 0.038 + rnd() * 0.03, k = 0.8 ** n; ring(d, at, steel(210 + rnd() * 260, 0.05), 0.4 * k); grit(d, at, 300, 2400, 0.008, 0.5 * k); } thump(d, 0.17, 84, 40, 0.03, 0.08, 0.7); return push(d, 2.3); },
  /** Hip hits the floor, then steel dragged over concrete, catching and letting go, slower and slower. */
  slide: () => { const d = blank(1), g = blank(1); thump(d, 0, 110, 42, 0.03, 0.09, 1.2); grit(d, 0, 100, 1200, 0.025, 0.9); drag(g, 0.03, 0.8, 1500, 620, 3, 1, (u) => (1 - u) ** 0.8); drag(g, 0.03, 0.8, 760, 330, 3, 1.3, (u) => (1 - u) ** 0.8); drag(g, 0.03, 0.8, 2700, 1500, 4, 0.35, (u) => (1 - u) ** 1.2); let ph = 0; for (let i = 0; i < g.length; i++) { const u = i / g.length; ph += (46 - 30 * u) * (1 + 0.25 * white()) / R; const saw = 1 - (ph % 1); d[i] += g[i] * (0.35 + 0.65 * saw * saw) * 1.1; } return push(d, 1.7); },
  /** Shin plates meet, and one gives. */
  trip: () => { const d = blank(0.8); grit(d, 0, 700, 5600, 0.005, 1.3); ring(d, 0, steel(262, 0.09), 0.9); thump(d, 0, 170, 62, 0.02, 0.08, 1.2); grit(d, 0.032, 900, 4200, 0.006, 0.9); ring(d, 0.032, steel(391, 0.06), 0.5); drag(d, 0.06, 0.26, 700, 240, 1.6, 0.5, (u) => Math.sin(Math.PI * u)); return push(d, 1.9); },
  /** Heavy Impact: the floor itself gives way under the blow. */
  quake: () => { const d = blank(1.9); thump(d, 0, 92, 27, 0.1, 0.5, 1.8); thump(d, 0, 175, 55, 0.07, 0.22, 0.9); grit(d, 0, 40, 260, 0.4, 1.6); for (let n = 0; n < 14; n++) grit(d, 0.05 + 0.06 * n * rnd() + rnd() * 0.1, 300, 2200, 0.01 + rnd() * 0.02, 0.45 * rnd()); return push(d, 2.8); },
  slam: (n: number) => { const d = blank(2.1); thump(d, 0, 112, 31, 0.06, 0.3, 2); thump(d, 0, 210, 72, 0.045, 0.14, 1); grit(d, 0, 250, 4200, 0.01, 1.3); grit(d, 0, 60, 560, 0.11, 1.5); ring(d, 0, steel(112, 0.38), 0.85); ring(d, 0.012, steel(173, 0.2), 0.4); for (let i = 0; i < 9; i++) grit(d, 0.015 + i * 0.013, 220, 1900, 0.01, 0.6 * 0.84 ** i); sway(d, 0.27, 3 + (n % 2), 0.95); return push(d, 2.9); },
  /** The boiler's own horn, three pipes full of steam, over the blow of the ball in the net of steel. */
  goal: () => { const d = blank(3.6), h = blank(3.6); for (const [f, a] of [[65.4, 1], [98.1, 0.8], [130.8, 0.55], [164.8, 0.4]] as const) { horn(h, 0.2, 2.5, f, a, 900, 0.36, 0.1, 0.35); horn(h, 0.2, 2.5, f * 1.006, a * 0.7, 900, 0.36, 0.13, 0.4); } drag(h, 0.18, 2.6, 520, 420, 0.8, 0.5, (u) => (u < 0.06 ? u / 0.06 : 1 - u)); push(h, 1.8); thump(d, 0, 120, 30, 0.07, 0.4, 1.6); grit(d, 0, 60, 900, 0.12, 1.2); ring(d, 0, steel(98, 0.7), 0.7); push(d, 2.2); for (let i = 0; i < d.length; i++) d[i] = d[i] * 0.95 + h[i] * 0.72; return d; },
  /** End of the period: the arena buzzer. Current through a steel diaphragm: starts at once, stops dead. */
  buzzer: (n: number) => { const sec = n % 2 ? 0.8 : 1.7, d = blank(sec + 0.05); for (const [f, a] of [[139, 1], [175, 0.85], [208, 0.6], [69.5, 0.7]] as const) { horn(d, 0, sec, f, a, 2300, 0.28, 0.006, 0.012); horn(d, 0, sec, f * 1.009, a * 0.6, 2300, 0.28, 0.006, 0.012); } for (let i = 0; i < d.length; i++) d[i] *= 0.82 + 0.18 * Math.sign(Math.sin((i / R) * 60 * TAU)); return push(d, 2.6); },
  /** Each of the last seconds: a press comes down. */
  second: () => { const d = blank(0.9); drum(d, 0, 58, 1); ring(d, 0, steel(247, 0.16), 0.5); grit(d, 0, 500, 3400, 0.006, 0.7); return push(d, 1.8); },
  /** Something breaks that should not. Three cracks in a breath, the weight, and nothing. */
  snap: () => { const d = blank(1.1); for (const [at, k] of [[0, 1], [0.028, 0.75], [0.047, 1.1]] as const) { grit(d, at, 900, 7000, 0.004, 1.5 * k); grit(d, at, 250, 1500, 0.014, 1.1 * k); ring(d, at, [[520 + rnd() * 200, 0.5, 0.018], [930 + rnd() * 240, 0.4, 0.012]], k); } for (let n = 0; n < 9; n++) grit(d, 0.06 + n * 0.012, 500, 3400, 0.004, 0.7 * rnd()); thump(d, 0.05, 100, 32, 0.05, 0.22, 1.7); ring(d, 0.05, steel(123, 0.12), 0.4); return push(d, 2.2); },
  /** The crane: a motor under load, a ratchet, the claw, the slow lift. */
  crane: () => { const d = blank(3.4); horn(d, 0.1, 1, 49, 0.5, 260, 0.4, 0.25, 0.15); horn(d, 1.45, 1.8, 43, 0.6, 300, 0.4, 0.4, 0.4); horn(d, 1.45, 1.8, 64.6, 0.3, 300, 0.4, 0.5, 0.4); for (let n = 0; n < 17; n++) { const at = 1.5 + n * 0.1; grit(d, at, 300, 1500, 0.007, 0.4); ring(d, at, steel(230, 0.03), 0.2); } grit(d, 0.1, 50, 320, 0.7, 0.5, 0.3); thump(d, 1.22, 130, 48, 0.03, 0.13, 1.5); ring(d, 1.22, steel(184, 0.3), 0.8); grit(d, 1.22, 200, 2400, 0.02, 1); return push(d, 1.6); },
  /** The drums of the terrace: three players on big skins, never quite together, and the stand answers. */
  drums: () => { const d = blank(3.2); for (const [at, f, a] of [[0, 60, 1], [0.34, 60, 0.75], [0.51, 79, 0.7], [0.68, 60, 1], [1.19, 79, 0.65], [1.36, 60, 1], [1.53, 79, 0.75], [1.7, 60, 0.85], [1.87, 79, 0.9], [2.04, 53, 1.35]] as const) for (let p = 0; p < 3; p++) drum(d, at + rnd() * 0.014, f * (0.97 + rnd() * 0.06), a * 0.5); push(d, 1.6); throng(d, 2.03, 0.55, 34, OH, 2.2, (u) => 1.25 - 0.4 * u, (u) => Math.min(1, u * 14) * (1 - u) ** 1.4); return d; },
  roar: () => { const d = blank(4.4); throng(d, 0, 4.4, 60, AH, 1, (u) => 1.1 + 0.35 * Math.sin(Math.min(1, u * 3) * 1.5) - 0.25 * u, swell(0.09, 0.4)); return d; },
  /** The stand sees it too: a long falling groan. */
  groan: () => { const d = blank(2.6); throng(d, 0, 2.6, 46, OH, 1, (u) => 1.35 - 0.55 * u, swell(0.14, 0.3)); return d; },
  /** The Anvil Dome: the hammer, on every tenth second. */
  pile: () => { const d = blank(1.5); pile(d, 0, 1); return push(d, 2); },
  /** And three times for a goal, as the ram on the wall falls. */
  goalAnvil: () => answer(3.6, (h) => { for (const [at, k] of [[0.14, 1], [0.84, 0.95], [1.54, 1.25]] as const) pile(h, at, k); }, 4.6),
  /** The Shipyard Vault: a foghorn, two notes so low that the plates answer. */
  goalIronport: () => answer(4.2, (h) => { for (const [f, a] of [[49, 1], [73.5, 0.8], [98, 0.6], [147, 0.4]] as const) { horn(h, 0.2, 3.3, f, a, 720, 0.42, 0.28, 0.7); horn(h, 0.2, 3.3, f * 1.007, a * 0.6, 720, 0.42, 0.34, 0.75); } drag(h, 0.2, 3.3, 260, 210, 0.9, 0.35, (u) => (u < 0.1 ? u / 0.1 : 1 - u)); }, 2),
  /** The Vault: three short blasts of a horn in a steel box. */
  goalVespera: () => answer(3.2, (h) => { for (const at of [0.2, 0.95, 1.7]) for (const [f, a] of [[87.3, 1], [130.8, 0.8], [174.6, 0.35]] as const) { horn(h, at, at > 1 ? 1.1 : 0.52, f, a, 820, 0.32, 0.03, 0.09); horn(h, at, at > 1 ? 1.1 : 0.52, f * 1.008, a * 0.6, 820, 0.32, 0.03, 0.09); } }, 2.2),
  /** Its alarm, when a man is carried off: two low notes that turn with the lamps, one second each. Never a siren. */
  alarm: () => { const d = blank(3.6); for (let n = 0; n < 4; n++) for (const [f, a] of [[n % 2 ? 77.8 : 92.5, 1], [n % 2 ? 116.5 : 138.6, 0.6]] as const) { horn(d, n * 0.85, 0.78, f, a * (1 - n * 0.16), 560, 0.36, 0.09, 0.22); horn(d, n * 0.85, 0.78, f * 1.006, a * 0.6 * (1 - n * 0.16), 560, 0.36, 0.09, 0.22); } return push(d, 1.7); },
  /** Frostforge Dome: logs and skins on the rail of the stand, faster and faster, and one shout. */
  goalValkyrion: () => answer(3.8, (h) => { let at = 0.2, gap = 0.36, n = 0; while (at < 2.3) { log(h, at, n % 3 ? 128 : 92, n % 3 ? 0.75 : 1.1); if (n % 3 === 0) drum(h, at, 56, 0.6); at += gap; gap = Math.max(0.11, gap * 0.88); n++; } drum(h, 2.4, 50, 1.4); log(h, 2.4, 84, 1.3); throng(h, 2.38, 0.9, 34, OH, 2, (u) => 1.25 - 0.4 * u, swell(0.08, 0.4)); }, 4),
  /** La Fundición: the ladle tips. A mountain of metal starts to run, and the wall beats time under it. */
  goalTarragona: () => answer(4.2, (h) => { grit(h, 0.15, 30, 210, 1.5, 2.4, 0.7); drag(h, 0.3, 3.2, 130, 90, 1.1, 1.2, (u) => Math.sin(Math.PI * u) ** 0.7); drag(h, 0.4, 2.8, 900, 420, 0.8, 0.22, (u) => Math.sin(Math.PI * u)); for (const at of [0.3, 0.98, 1.66, 2.0, 2.34]) { drum(h, at, 52, 0.9); throng(h, at, 0.3, 20, OH, 1.5, () => 0.95, swell(0.1, 0.4)); } }, 3.2),
  /** Play! The short sister of the buzzer that ends a half, and the latch that lets the ball go. */
  restart: () => { const d = blank(0.8); for (const [f, a] of [[208, 1], [262, 0.8], [104, 0.6]] as const) { horn(d, 0, 0.26, f, a, 1900, 0.3, 0.006, 0.03); horn(d, 0, 0.26, f * 1.008, a * 0.6, 1900, 0.3, 0.006, 0.03); } push(d, 1.6); bolt(d, 0.27, 0.6); thump(d, 0.34, 140, 50, 0.03, 0.12, 0.9); return d; },
  /** A solid steel ball on a stone floor: it knocks, and it rings a little. */
  bounce: () => { const d = blank(0.5); thump(d, 0, 165, 74, 0.02, 0.06, 1.4); grit(d, 0, 300, 2600, 0.006, 0.9); ring(d, 0, [[612, 0.8, 0.11], [987, 0.5, 0.08], [1630, 0.25, 0.05]], 0.9); return push(d, 1.6); },
  one: () => { const d = blank(1.3); contactor(d, 1); return push(d, 1.7); },
  two: () => { const d = blank(1.5); contactor(d, 2); return push(d, 1.7); },
  /** All three: the count runs to the top, the lamps come on one bank after the other, the current climbs. */
  three: () => { const d = blank(2.6); contactor(d, 3); glide(d, 0.3, 1, (u) => 60 * 4 ** u, 0.6, 900, (u) => u * (1 - u ** 8)); for (const [n, f] of [392, 494, 587, 784].entries()) ring(d, 0.86 + n * 0.012, bell(f, 0.8), 0.6); for (const at of [0.86, 1.04, 1.22]) gate(d, at, 121, 0.7); return push(d, 1.9); },
  /** The current dies: the note falls, the arm drops back. */
  slack: () => { const d = blank(0.9); glide(d, 0, 0.55, (u) => 250 * 0.2 ** u, 1.1, 800, (u) => (1 - u) ** 0.7); bolt(d, 0.5, 0.7); return push(d, 1.5); },
  /** Something heavy is about to move: two pips of a reversing truck, over a motor and its chain. */
  warning: () => { const d = blank(1.3); for (const at of [0, 0.36]) for (const f of [330, 332.5]) horn(d, at, 0.19, f, 0.8, 1300, 0.45, 0.008, 0.03); glide(d, 0.1, 1.1, (u) => 42 + 26 * u, 0.7, 360, (u) => Math.min(1, u * 3) * Math.min(1, (1 - u) * 8)); chain(d, 0.3, 0.85, 13, 0.45); return push(d, 1.5); },
  /** The steel wall is up: it hits its stop, and the frame rings. */
  gate: () => { const d = blank(1.5); chain(d, 0, 0.09, 3, 0.6); gate(d, 0.08, 104, 1.2); bolt(d, 0.3, 0.45); return push(d, 2.2); },
  /** A loose sheet of steel struck flat: it booms, then shudders. */
  sheet: () => { const d = blank(1.7); thump(d, 0, 130, 52, 0.03, 0.12, 1.2); grit(d, 0, 200, 3000, 0.012, 1); ring(d, 0, [[88, 0.8, 0.7], [139, 0.7, 0.6], [201, 0.6, 0.5], [317, 0.5, 0.36], [452, 0.36, 0.26], [688, 0.22, 0.18], [1040, 0.12, 0.1]], 1.5); for (let i = 0; i < d.length; i++) { const t = i / R; d[i] *= 1 - 0.55 * Math.min(1, t * 8) * (0.5 + 0.5 * Math.sin(TAU * (13 - 3 * t) * t)); } for (let n = 0; n < 8; n++) grit(d, 0.05 + n * 0.075, 350, 1900, 0.012, 0.45 * 0.78 ** n); return push(d, 1.9); },
  /** The floor opens: a hydraulic ram, and the slab that slides. */
  hatch: () => { const d = blank(1.3); bolt(d, 0, 0.6); drag(d, 0.08, 0.95, 260, 520, 1.6, 0.7, (u) => Math.sin(Math.PI * u) ** 0.6); glide(d, 0.08, 0.95, (u) => 48 + 40 * u, 0.7, 300, (u) => Math.sin(Math.PI * u) ** 0.5); grit(d, 0.1, 60, 420, 0.6, 0.6, 0.25); return push(d, 1.4); },
  /** Something to take: four bells going up, as in every arcade. */
  prize: () => { const d = blank(1.1); [392, 494, 587, 784].forEach((f, n) => ring(d, n * 0.075, bell(f, n === 3 ? 0.42 : 0.14), 1)); thump(d, 0, 140, 70, 0.02, 0.06, 0.6); return push(d, 1.2); },
  /** Your goal closes: the chain runs out, the portcullis lands, two bolts go home. */
  lockdown: () => { const d = blank(2); chain(d, 0, 0.42, 14, 0.75, 1.6); drag(d, 0, 0.42, 420, 900, 2.4, 0.4, (u) => u); gate(d, 0.44, 92, 1.5); bolt(d, 0.8, 1); bolt(d, 1.02, 1.1); return push(d, 2.1); },
  /** The ball fills up: a dynamo that climbs and starts to spit. */
  charge: () => { const d = blank(1.25); glide(d, 0, 1.05, (u) => 58 * 7 ** u, 1, 1500, (u) => (0.25 + 0.75 * u) * Math.min(1, (1 - u) * 20)); glide(d, 0, 1.05, (u) => 58.8 * 7 ** u, 0.3, 1500, (u) => (0.25 + 0.75 * u) * Math.min(1, (1 - u) * 20)); for (let n = 0; n < 12; n++) grit(d, 0.35 + 0.7 * (n / 12) ** 0.7, 900, 3800, 0.008, 0.5 + 0.5 * (n / 12)); return push(d, 1.6); },
  /** And lets go through a man: the arc tears, the body drops. */
  zap: () => { const d = blank(1.1), g = blank(1.1); grit(d, 0, 300, 4600, 0.012, 1.6); glide(g, 0, 0.5, () => 100, 1.4, 2400, (u) => (1 - u) ** 0.8); drag(g, 0, 0.5, 2400, 1500, 1.2, 1.3, (u) => (1 - u) ** 0.8); let open = 1, left = 0; for (let i = 0; i < g.length; i++) { if (--left < 0) { open = rnd() > 0.35 ? 0.6 + 0.4 * rnd() : 0.05; left = (0.004 + rnd() * 0.022) * R; } d[i] += g[i] * open; } thump(d, 0, 130, 40, 0.04, 0.2, 1.4); thump(d, 0.42, 104, 36, 0.04, 0.14, 1.1); ring(d, 0.43, steel(150, 0.12), 0.5); return push(d, 2); },
  /** Everything gets heavy: the note sinks, and a ball and chain lands on their feet. */
  burden: () => { const d = blank(1.7); for (const [k, l] of [[1, 1.2], [1.01, 0.35]]) glide(d, 0, 0.75, (u) => 290 * k * 0.15 ** u, l, 900, (u) => Math.min(1, (1 - u) * 5)); gate(d, 0.7, 84, 1.3); thump(d, 0.7, 86, 27, 0.08, 0.35, 1.2); chain(d, 0.78, 0.5, 9, 0.6, 0.7); return push(d, 1.9); },
  /** A team-mate shouts HEY, and nothing else (Marco, 2026-12-26: the knock on his chest plate is gone). */
  call: () => { const d = blank(0.5); hey(d, 0.01, 2.6); return push(d, 1.3); },
  /** Pinball Relay: three bumpers, each higher than the last. */
  bumpers: () => { const d = blank(1.3); [392, 523, 784].forEach((f, n) => { const at = n * 0.13; thump(d, at, 190, 70, 0.02, 0.06, 1.1); grit(d, at, 300, 2200, 0.007, 0.7); ring(d, at, bell(f, n === 2 ? 0.55 : 0.2), 1.1); }); return push(d, 1.6); },
  /** The Guillotine: the blade runs down its rails, and the block. */
  blade: () => { const d = blank(1.7); drag(d, 0, 0.19, 2600, 1100, 5, 1.1, (u) => 0.3 + 0.7 * u); chain(d, 0, 0.17, 6, 0.35, 1.4); grit(d, 0.19, 500, 5000, 0.007, 1.5); thump(d, 0.19, 132, 30, 0.05, 0.36, 2); grit(d, 0.19, 80, 800, 0.05, 1.3); ring(d, 0.19, steel(196, 0.42), 0.9); thump(d, 0.52, 96, 48, 0.03, 0.08, 0.7); return push(d, 2.4); },
  /** Slingshot: the cable is let go, twangs, and a body tears through the air. */
  sling: () => { const d = blank(1.1); grit(d, 0, 250, 2200, 0.01, 0.9); for (const k of [1, 1.006]) glide(d, 0, 0.65, (u) => 98 * k * (1 + 0.42 * Math.exp(-u * 4) * Math.cos(TAU * 7 * u)), 1.2, 1300, (u) => (1 - u) ** 1.6); drag(d, 0.05, 0.75, 380, 1150, 1.6, 0.9, (u) => Math.sin(Math.PI * u ** 0.8) ** 1.4); return push(d, 1.5); },
  /** He lands in the middle of them like a ball among skittles. */
  strike: () => { const d = blank(1.8); thump(d, 0, 116, 31, 0.05, 0.32, 2); grit(d, 0, 80, 1600, 0.04, 1.4); for (let n = 0; n < 15; n++) { const at = 0.015 + (n / 15) ** 1.5 * 0.7 + rnd() * 0.03, k = 0.9 * (1 - n / 19); ring(d, at, steel(190 + rnd() * 330, 0.07), 0.8 * k); grit(d, at, 250, 2500, 0.009, 0.8 * k); thump(d, at, 180, 80, 0.02, 0.04, 0.5 * k); } return push(d, 2.3); },
  /** Iron Wall Trap: one door, the other, and the key turns. */
  doors: () => { const d = blank(1.7); gate(d, 0, 118, 1.2); gate(d, 0.17, 97, 1.5); grit(d, 0.17, 60, 500, 0.1, 1); bolt(d, 0.5, 1); return push(d, 2.3); },
  /** Showstopper Finish: the blow, then the brass stands up. */
  fanfare: () => { const d = blank(2.7), h = blank(2.7); for (const [at, sec, notes] of [[0.16, 0.15, [175, 220, 262]], [0.36, 0.15, [175, 220, 262]], [0.56, 1.5, [233, 294, 349, 117]]] as const) for (const f of notes) for (const k of [1, 1.006]) horn(h, at, sec, f * k, 0.6, 1500, 0.3, 0.025, sec > 1 ? 0.7 : 0.05); push(h, 1.7); thump(d, 0, 120, 30, 0.06, 0.36, 2); grit(d, 0, 80, 1600, 0.05, 1.4); ring(d, 0, steel(112, 0.4), 0.9); drum(d, 0.56, 55, 1.2); push(d, 2.3); for (let i = 0; i < d.length; i++) d[i] = d[i] * 0.85 + h[i] * 0.7; return d; },
  /** A heavy man throws: air pushed, and no blow. Kept last, so that the casting of the others does not move. */
  sweep: () => { const d = blank(0.42); drag(d, 0, 0.38, 170, 330, 1.6, 1, (u) => Math.sin(Math.PI * u ** 0.6) ** 2); return push(d, 1); },
  /** A quick one: the same, higher, with the coil that lets go. */
  magnet: () => { const d = blank(0.42); drag(d, 0, 0.36, 210, 420, 1.6, 1, (u) => Math.sin(Math.PI * u ** 0.6) ** 2); glide(d, 0.05, 0.12, (u) => 3600 - 900 * u, 0.12, 5000, (u) => Math.sin(Math.PI * u)); return push(d, 1); },
  /** The shot at goal: a pass, slower and lower, a great mass set in motion. */
  launch: () => { const d = blank(0.5); drag(d, 0, 0.46, 110, 360, 1.4, 1, (u) => Math.sin(Math.PI * u ** 0.45) ** 2); glide(d, 0, 0.4, (u) => 130 - 80 * u, 1, 700, (u) => Math.sin(Math.PI * u ** 0.45) ** 2); return push(d, 1.5); },
  /** The lob: a pass that goes up, and the breath climbs with the ball. */
  loft: () => { const d = blank(0.5); drag(d, 0, 0.48, 170, 900, 1.6, 1, (u) => Math.sin(Math.PI * u ** 0.8) ** 2); return push(d, 1); },
  /** The siren of a goal, when its file is missing: a chord that holds. */
  siren: (n: number) => { const d = blank(1.75); for (const f of [110, 165, 220]) horn(d, 0, 1.7, f * [1, 0.75, 0.6, 0.89, 1.06, 0.84, 1.12, 0.94, 0.8, 0.67, 0.71, 1.19, 0.63][n], 0.7, 1500, 0.35, 0.01, 0.05); return push(d, 1.8); },
  /** A save that is held: a heavy ball stops against a chest, and that is all. */
  stop: () => { const d = blank(0.4); thump(d, 0, 230, 90, 0.03, 0.07, 1.4); drag(d, 0, 0.12, 700, 260, 1.4, 0.7, (u) => (1 - u) ** 2); return push(d, 1.4); },
  /** A save beaten away: the same blow, and the ball leaves again. */
  parry: () => { const d = blank(0.6); thump(d, 0, 260, 105, 0.03, 0.07, 1.4); drag(d, 0.04, 0.5, 300, 900, 1.6, 0.5, (u) => Math.sin(Math.PI * u ** 0.5) ** 2); return push(d, 1.4); },
  /** The third hit on a pylon: it gives way, and the pieces come down. */
  crumble: () => { const d = blank(1.7); thump(d, 0, 130, 45, 0.05, 0.3, 1.6); for (let n = 0; n < 8; n++) thump(d, 0.28 + 0.12 * n, 220, 90, 0.03, 0.05, 0.8 * 0.82 ** n); return push(d, 1.5); },
  /** Somebody takes an overload. */
  claim: () => { const d = blank(1); thump(d, 0, 200, 70, 0.04, 0.12, 1.4); for (const f of [98, 196]) horn(d, 0.05, 0.8, f, 0.5, 900, 0.3, 0.02, 0.5); return push(d, 1.4); },
  /** Menus (Marco, 2026-12-26). The hand goes from one line to the next: a fingernail on stone. */
  move: () => { const d = blank(0.06); grit(d, 0, 1400, 5200, 0.004, 1); grit(d, 0, 500, 1500, 0.006, 0.5); return push(d, 1); },
  /** The choice itself: a knuckle on thick wood. */
  press: () => { const d = blank(0.24); thump(d, 0, 170, 118, 0.012, 0.03, 1); grit(d, 0, 120, 620, 0.012, 0.5); return push(d, 0.9); },
  /** The alerts of the arena, all diesel, as the breaker that is won (Marco, 2026-12-25). A shutter is about to rise: 70 ticks, and the blow lands. It never
   *  climbs, because a breaker that is won does; and it comes back every ten seconds, so it stays low. */
  alert: () => { const d = blank(1.16); for (const at of [0, 0.27]) { thump(d, at, 130, 70, 0.02, 0.04, 0.6); glide(d, at, 0.17, () => 74, 1, 620, (u) => Math.sin(Math.PI * u) ** 0.6); } glide(d, 0.52, 0.62, () => 92, 1, 620, (u) => Math.min(1, u * 8) * Math.min(1, (1 - u) * 8) * (0.6 + 0.4 * Math.cos(TAU * 9 * u))); return push(d, 1.4); },
  /** The wall is up, and the motor stops. */
  shut: () => { const d = blank(1.3); gate(d, 0, 104, 1.1); glide(d, 0, 0.5, (u) => 92 * 0.35 ** u, 0.7, 520, (u) => (1 - u) ** 1.2); return push(d, 2); },
  /** The way is open again: the motor lets go, much softer. */
  unshut: () => { const d = blank(0.6); thump(d, 0, 130, 70, 0.02, 0.05, 0.8); glide(d, 0.02, 0.5, (u) => 88 * 0.6 ** u, 0.9, 480, (u) => (1 - u) ** 1.2); return push(d, 1.2); },
  /** A man or the ball against the wall that is up. */
  plate: () => { const d = blank(1.2); thump(d, 0, 130, 52, 0.03, 0.12, 1.3); grit(d, 0, 150, 1900, 0.014, 1); ring(d, 0, [[88, 0.8, 0.4], [139, 0.7, 0.34], [201, 0.6, 0.28], [317, 0.45, 0.2], [452, 0.25, 0.14]], 1.3); return push(d, 1.8); },
  /** A breaker lost: the motor dies, and the arm drops. */
  unplug: () => { const d = blank(1); glide(d, 0, 0.72, (u) => 118 * 0.26 ** u, 1.2, 620, (u) => (1 - u) ** 0.6 * (0.65 + 0.35 * Math.cos(TAU * 8 * u * (1 - 0.35 * u)))); thump(d, 0.7, 130, 55, 0.03, 0.08, 1.2); grit(d, 0.7, 150, 1500, 0.012, 0.7); return push(d, 1.5); },
  /** The Anvil Dome keeps time, far away: ten tons let go. */
  hammer: () => { const d = blank(1.5); pile(d, 0, 1); return push(d, 1.8); },
  /** The bodies, all armour: plates of steel (Marco, 2026-12-25). Never a dying motor: that is a breaker lost.
   *  A man goes down. */
  tumble: () => {
    const d = blank(0.9); thump(d, 0, 106, 36, 0.045, 0.14, 1.7); grit(d, 0, 70, 700, 0.05, 1.1); ring(d, 0, steel(131, 0.09), 0.6);
    for (let i = 0; i < 5; i++) { const at = 0.07 + i * 0.05 + rnd() * 0.02, k = 0.7 ** i; ring(d, at, steel(190 + rnd() * 120, 0.035), 0.5 * k); grit(d, at, 250, 1700, 0.007, 0.5 * k); }
    return push(d, 2);
  },
  /** Legs swept: a leg goes round, it knocks, and the man comes down on his back. No plate, nothing that rings (Marco, 2026-12-25). */
  legs: () => { const d = blank(0.85); drag(d, 0, 0.2, 260, 620, 1.6, 0.9, (u) => Math.sin(Math.PI * u ** 1.5) ** 2); thump(d, 0.15, 210, 95, 0.02, 0.035, 1.1); grit(d, 0.15, 250, 1600, 0.008, 0.6); thump(d, 0.46, 120, 44, 0.035, 0.08, 1.6); grit(d, 0.46, 80, 700, 0.03, 0.9); return push(d, 1.5); },
  /** A sliding tackle: down, then along the ground, and it stops. Short: nothing here may roll. */
  skid: () => { const d = blank(0.95); thump(d, 0, 115, 46, 0.03, 0.08, 1.1); grit(d, 0, 90, 900, 0.025, 0.8); drag(d, 0.03, 0.6, 1050, 460, 2.6, 0.9, (u) => (1 - u) ** 0.9); drag(d, 0.03, 0.6, 520, 250, 2.6, 1.1, (u) => (1 - u) ** 0.9); return push(d, 1.6); },
  /** A goalkeeper throws himself: air, and hardly anything else. */
  leap: () => { const d = blank(0.45); drag(d, 0, 0.4, 260, 560, 1.5, 1, (u) => Math.sin(Math.PI * u ** 0.6) ** 2); ring(d, 0.02, steel(262, 0.03), 0.25); return push(d, 1.1); },
  /** Nothing left in him: he pants, in and out, twice, and the second time his voice is in it; then a knee on the ground (Marco, 2026-12-25). */
  drained: () => {
    const d = blank(1.75), IN = [[850, 3, 0.8], [1700, 4, 0.25]] as const, OUT = [[560, 3, 1], [1100, 4, 0.5], [2000, 5, 0.07]] as const, puff = (u: number) => Math.min(1, u * 7) * (1 - u) ** 1.3;
    throat(d, 0, 0.2, IN, 0.6, 1, () => 100, (u) => Math.sin(Math.PI * u)); throat(d, 0.21, 0.42, OUT, 1.3, 0.85, (u) => 135 - 40 * u, puff);
    throat(d, 0.68, 0.24, IN, 0.7, 1, () => 100, (u) => Math.sin(Math.PI * u)); throat(d, 0.93, 0.55, OUT, 1.5, 0.6, (u) => 125 - 45 * u, puff);
    thump(d, 1.42, 110, 46, 0.03, 0.07, 0.55); grit(d, 1.42, 80, 600, 0.02, 0.3); return push(d, 1.5);
  },
  /** Heavy Impact: under the tackle, the floor gives. It is added to a sound that is not to be touched, so it lives below it. */
  sink: () => { const d = blank(1.25); thump(d, 0, 84, 28, 0.09, 0.32, 1.7); ring(d, 0, steel(73, 0.3), 0.7); grit(d, 0, 40, 300, 0.12, 0.8); return push(d, 1.8); },
  /** The great blow, while time crawls: one very low plate. */
  deep: () => { const d = blank(1.6); thump(d, 0, 66, 33, 0.3, 0.5, 1.5); ring(d, 0, steel(55, 0.6), 0.8); return push(d, 1.6); },
  /** An injury, first instant: one dull crack, and the weight behind it. Then his cry (Marco, 2026-12-25: three cracks of steel did not say that a man was hurt). */
  broken: () => { const d = blank(0.6); thump(d, 0.02, 120, 38, 0.04, 0.13, 1.6); for (const [at, k] of [[0, 1], [0.024, 0.7]] as const) { grit(d, at, 300, 2400, 0.009, 1.5 * k); thump(d, at, 420, 190, 0.012, 0.022, 0.8 * k); } return push(d, 1.8); },
  /** Then only the crane that carries him off. */
  lift: () => {
    const d = blank(3.2); horn(d, 0, 0.9, 49, 0.6, 260, 0.4, 0.2, 0.15); thump(d, 1.05, 130, 48, 0.03, 0.12, 1.4); ring(d, 1.05, steel(147, 0.2), 0.9); horn(d, 1.3, 1.7, 43, 0.6, 300, 0.4, 0.3, 0.5);
    for (let i = 0; i < 6; i++) { grit(d, 1.4 + i * 0.24, 200, 1300, 0.007, 0.4); ring(d, 1.4 + i * 0.24, steel(196, 0.04), 0.3); } return push(d, 1.5);
  },
  /** The red lamps of The Vault turn over an injury: two low notes. Never a shrill siren. */
  lamps: () => {
    const d = blank(3.4);
    for (let i = 0; i < 4; i++) { const at = i * 0.82, f = i % 2 ? 77.8 : 92.5, k = 1 - i * 0.18; horn(d, at, 0.74, f, k, 520, 0.36, 0.09, 0.2); horn(d, at, 0.74, f * 1.006, k * 0.6, 520, 0.36, 0.09, 0.2); }
    return push(d, 1.5);
  },
  /** Neon Circuit Arena: a shutter goes down, the way is open. One small bell of glass (Marco, 2026-12-25, out of two). */
  door: () => { const d = blank(0.9); ring(d, 0, [[587, 1, 0.22], [1174, 0.16, 0.1], [294, 0.5, 0.16]], 1); return push(d, 0.9); },
  /** A simple tackle: the breath of a pass, but it comes down instead of leaving, and rubs along the ground until it stops (Marco, 2026-12-25). Kept last, for the same reason as the passes. */
  swipe: () => {
    const d = blank(0.6), g = blank(0.6); drag(d, 0, 0.36, 430, 170, 1.6, 1, (u) => Math.sin(Math.PI * u ** 0.55) ** 2); drag(g, 0.08, 0.46, 720, 330, 1.5, 0.8, (u) => Math.min(1, u * 8) * (1 - u) ** 1.3);
    // The ground is not smooth: it holds and lets go, slower and slower.
    let ph = 0; for (let i = 0; i < g.length; i++) { const u = i / g.length; ph += (38 - 24 * u) / R; d[i] += g[i] * (0.55 + 0.45 * Math.cos(TAU * ph)); }
    thump(d, 0.06, 130, 62, 0.03, 0.06, 0.55); return push(d, 1.1);
  },
  /** The man who is hurt, in two voices Marco kept (2026-12-26). In The Vault, the breath knocked out of him and a groan through his teeth; everywhere else a cry, low and rough, that breaks. */
  cry: (n: number) => {
    const d = blank(1.15), out = (up: number, fall: number) => (u: number) => Math.min(1, u * up) * (1 - u) ** fall;
    if (n % 2) { strain(d, 0, 0.95, [560, 1000, 2350], [430, 820, 2200], 3, 0.35, 0.35, (u) => (u < 0.16 ? 125 + 500 * u : 205 * 0.5 ** ((u - 0.16) / 0.84)), out(16, 1.1)); return push(d, 1.4); }
    strain(d, 0, 0.3, [620, 1080, 2300], [420, 880, 2200], 3, 0.8, 0.2, (u) => 135 - 45 * u, out(22, 1.4)); strain(d, 0.42, 0.66, [330, 980, 2150], [290, 900, 2100], 1.7, 0.25, 0.45, (u) => 112 - 26 * u, (u) => Math.sin(Math.PI * u ** 0.6) ** 1.5); return push(d, 1.4);
  },
  /** In the manner of an old arcade, with the steel of the game under it (Marco, 2026-12-26): five steps up a chord, then the piece locks on the shoulder. */
  gear: () => { const d = blank(0.75); [294, 440, 587, 740, 880].forEach((f, i) => pulse(d, i * 0.055, i < 4 ? 0.05 : 0.2, 0.25, 0.75, () => f, (u) => 1 - 0.7 * u)); thump(d, 0.3, 190, 105, 0.02, 0.06, 1); ring(d, 0.3, steel(320, 0.09), 0.5); grit(d, 0.3, 500, 3200, 0.008, 0.6); return push(d, 1); },
  /** The game show of the Maniacs, when its files are missing: the second siren, three stabs and a chord, a drawer that rings. */
  onair: () => { const d = blank(1.75); for (const [at, sec, k] of [[0, 0.15, 0.67], [0.19, 0.15, 0.67], [0.38, 1.3, 1]]) for (const f of [110, 165, 220]) horn(d, at, sec, f * k, 0.6, 1500, 0.35, 0.01, 0.05); return push(d, 1.8); },
  jingle: (n: number) => { const d = blank(2.3); for (const [at, sec, k] of [[0, 0.13, 1], [0.19, 0.13, 1], [0.38, 0.3, n ? 0.89 : 1.33], [1.15, 1.1, 1]]) for (const f of [110, 165, 277]) horn(d, at, sec, f * k, 0.5, 1700, 0.35, 0.01, 0.05); return push(d, 1.6); },
  till: () => { const d = blank(1); thump(d, 0, 190, 105, 0.02, 0.06, 0.7); ring(d, 0.26, steel(440, 0.3), 0.6); thump(d, 0.5, 170, 95, 0.02, 0.08, 0.7); return push(d, 1); },
} satisfies Record<string, (n: number) => Wave>;
export type Cast = keyof typeof CASTS;
export const CAST_NAMES = Object.keys(CASTS) as Cast[];
/** Sounds heard often come in several castings, so that no two in a row are the same. */
export const TAKES: Partial<Record<Cast, number>> = { shot: 3, catch: 3, wall: 1, post: 1, chest: 2, step: 4, fall: 3, slide: 2, trip: 2, slam: 2, buzzer: 2, siren: 13, onair: 1, jingle: 2, till: 1, stop: 1, parry: 1, one: 1, two: 1, three: 1, pylon: 1, crumble: 1, prize: 1, second: 1, bounce: 2, sheet: 2, call: 3, drums: 2, sweep: 3, magnet: 3, launch: 1, loft: 1, cry: 2 };
/** One casting only, but played a little higher or lower each time: a man falls eighty times a match. */
export const LOOSE: ReadonlySet<Cast> = new Set<Cast>(['tumble', 'legs', 'skid', 'leap', 'drained', 'sink', 'deep', 'broken', 'lift', 'lamps', 'swipe', 'cry']);
/** Rain on glass, five seconds that close on themselves: a soft sheet of water, and drops that tap the panes. Neon Circuit Arena only. */
export function rain(rate = 48000): Wave {
  R = rate; seed = 90721; const n = 5 * R, over = Math.floor(0.5 * R), long = new Float32Array(n + over), d = new Float32Array(n);
  let x = 0, y = 0, z = 0; const a = 1 - Math.exp((-TAU * 1250) / R), b = 1 - Math.exp((-TAU * 260) / R); for (let i = 0; i < long.length; i++) { x += a * (white() - x); y += a * (x - y); z += b * (y - z); long[i] = (y - z) * 0.5; }
  // The end melts into what comes before the start; a drop that falls late goes on ringing at the beginning.
  for (let i = 0; i < n; i++) { const u = i / over; d[i] = u < 1 ? long[i] * Math.sqrt(u) + long[n + i] * Math.sqrt(1 - u) : long[i]; }
  for (let k = 0; k < 170; k++) { const s = Math.floor(rnd() * n), f = 620 + 1300 * rnd() ** 1.6, tau = 0.006 + 0.016 * rnd(), l = 0.05 + 0.3 * rnd() ** 3, w = (f * TAU) / R; for (let i = 0; i < tau * 7 * R; i++) { const t = i / R; d[(s + i) % n] += Math.sin(i * w) * Math.exp(-t / tau) * l * Math.min(1, t / 0.0008); } }
  let top = 0; for (const v of d) top = Math.max(top, Math.abs(v)); return d.map((v) => (v * 0.9) / top);
}
/** The hum of polished steel, eight seconds that close on themselves: a few still notes that swell in turn, and now and then an edge that rings. The Chrome Spire only. */
export function hum(rate = 48000): Wave {
  R = rate; seed = 50117; const long = 8, n = long * R, d = new Float32Array(n);
  // Every note turns a whole number of times in the loop, and so does its swell: the end meets the start by itself.
  for (const [f, l, turns] of [[147, 0.5, 1], [220, 0.42, 2], [294, 0.36, 1], [440.5, 0.2, 3], [587.5, 0.1, 2]]) for (const by of [-0.125, 0.125]) { const w = (TAU * (f + by)) / R, at = rnd() * TAU, s = rnd() * TAU; for (let i = 0; i < n; i++) d[i] += Math.sin(i * w + at) * l * (0.55 + 0.45 * Math.sin((i / n) * TAU * turns + s)); }
  for (const [at, f] of [[1.3, 880], [3.9, 1174.5], [6.4, 987.5]]) { const s = Math.floor(at * R), w = (TAU * f) / R; for (let i = 0; i < 1.8 * R; i++) { const t = i / R; d[(s + i) % n] += Math.sin(i * w) * Math.exp(-t / 0.36) * 0.26 * Math.min(1, t / 0.012); } }
  let top = 0; for (const v of d) top = Math.max(top, Math.abs(v)); return d.map((v) => (v * 0.9) / top);
}
/** A furnace behind glass, seven seconds that close on themselves: air blown through coke, in slow gusts, and metal that turns over. Higher than the pour of La Fundición, which is felt more than heard. The Smelter Pit only. */
export function blast(rate = 48000): Wave {
  R = rate; seed = 60413; const n = 7 * R, over = Math.floor(0.6 * R), long = new Float32Array(n + over), d = new Float32Array(n);
  let x = 0, y = 0, z = 0; const a = 1 - Math.exp((-TAU * 430) / R), b = 1 - Math.exp((-TAU * 120) / R); for (let i = 0; i < long.length; i++) { x += a * (white() - x); y += a * (x - y); z += b * (y - z); long[i] = y - z; }
  // The gusts turn a whole number of times in the loop, so that the seam is not heard in them either.
  for (let i = 0; i < n; i++) { const u = i / over, v = u < 1 ? long[i] * Math.sqrt(u) + long[n + i] * Math.sqrt(1 - u) : long[i], t = (i / n) * TAU; d[i] = v * (0.72 + 0.17 * Math.sin(2 * t + 0.6) + 0.11 * Math.sin(5 * t + 2.1)); }
  let loud = 0; for (const v of d) loud += v * v; const k = 0.2 / Math.sqrt(loud / n); for (let i = 0; i < n; i++) d[i] *= k;
  for (let q = 0; q < 16; q++) { const s = Math.floor(rnd() * n), f = 96 + 70 * rnd(), l = 0.1 + 0.16 * rnd(), tau = 0.05 + 0.05 * rnd(); let at = 0; for (let i = 0; i < tau * 7 * R; i++) { const t = i / R; at += (TAU * f * (1 + 0.9 * Math.min(1, t / 0.12))) / R; d[(s + i) % n] += Math.sin(at) * Math.exp(-t / tau) * l * Math.min(1, t / 0.012); } }
  let top = 0; for (const v of d) top = Math.max(top, Math.abs(v)); return d.map((v) => (v * 0.9) / top);
}
/** A man in armour thrown on the floor, the second beat of a wrestling move. Three matters: the game plays the one `audio.ts` names, the two others are heard on /wrestling.html. Kept out of the list of casts, whose order decides what is random in each. */
const FLOORS = {
  /** The slab itself: a dull mass, then the ground under it answers once. */
  slab: () => { const d = blank(1.3); thump(d, 0, 124, 34, 0.05, 0.26, 2); thump(d, 0, 235, 88, 0.03, 0.1, 1); grit(d, 0, 70, 900, 0.05, 1.5); grit(d, 0, 400, 2600, 0.008, 0.9); thump(d, 0.13, 70, 38, 0.08, 0.2, 0.9); for (let i = 0; i < 7; i++) grit(d, 0.05 + i * 0.035 + rnd() * 0.02, 260, 1700, 0.01, 0.4 * 0.8 ** i); return push(d, 2.4); },
  /** The armour lands plate after plate: back, shoulders, then what is loose. */
  plates: () => { const d = blank(1.3); thump(d, 0, 132, 42, 0.045, 0.2, 1.6); grit(d, 0, 90, 1300, 0.03, 1.2); [[0, 141, 0.34, 1], [0.045, 196, 0.22, 0.75], [0.1, 167, 0.18, 0.6], [0.19, 254, 0.1, 0.35], [0.27, 221, 0.09, 0.22]].forEach(([at, f, long, k]) => { ring(d, at, steel(f, long), k); grit(d, at, 300, 2400, 0.007, k); }); return push(d, 2); },
  /** The floor of a ring: boards over a hollow, on steel beams. It booms, and gives a little. */
  boards: () => { const d = blank(1.5); drum(d, 0, 58, 1.5); thump(d, 0, 176, 74, 0.03, 0.13, 1.2); grit(d, 0, 180, 1900, 0.014, 1.3); ring(d, 0.004, [[127, 0.5, 0.16], [203, 0.4, 0.1], [311, 0.25, 0.06]], 1); drum(d, 0.15, 52, 0.55); grit(d, 0.15, 150, 1200, 0.012, 0.5); ring(d, 0.02, steel(92, 0.4), 0.35); return push(d, 2.1); },
};
export type Floor = keyof typeof FLOORS;
export function floored(kind: Floor, rate = 48000): Wave { R = rate; seed = 3571 * (kind.length + 1); return pour(FLOORS[kind]()); }
/** What is random in a cast comes from its place in the list. The bell was cast on another branch, in the place `move` has here: it keeps the draw Marco heard. */
const PLACE: Partial<Record<Cast, number>> = { door: CAST_NAMES.indexOf('move') };
export function cast(name: Cast, take = 0, rate = 48000): Wave { R = rate; seed = 7919 * ((PLACE[name] ?? CAST_NAMES.indexOf(name)) + 1) + take * 104729 + 1; return pour(CASTS[name](take)); }
/** A stand that stamps together, eight seconds that close on themselves: four steps, then the bunker gives them back and it is quiet again. Many boots, never quite at once, so that it is a soft weight and not a hammer. Bunker 09 only. */
export function stomp(rate = 48000): Wave {
  R = rate; seed = 90901; const n = 8 * R, dry = new Float32Array(n), d = new Float32Array(n);
  for (const [at, k] of [[0.6, 0.9], [1.4, 0.8], [2.2, 0.9], [3, 1]]) for (let b = 0; b < 26; b++) { const s = Math.floor((at + (rnd() + rnd() - 1) * 0.05) * R), f = 54 + 34 * rnd(), l = k * (0.3 + 0.7 * rnd()); let w = 0, x = 0, y = 0; for (let i = 0; i < 0.5 * R; i++) { const t = i / R; w += (TAU * f * (1 + 0.7 * Math.exp(-t / 0.03))) / R; x += 0.06 * (white() - x); y += 0.06 * (x - y); dry[(s + i) % n] += l * Math.min(1, t / 0.012) * (Math.sin(w) * Math.exp(-t / 0.09) + y * 3 * Math.exp(-t / 0.05)); } }
  // The walls: each echo later, softer and duller. It turns with the loop, so the seam is not heard.
  let from = dry; for (let i = 0; i < n; i++) d[i] = dry[i]; for (const [late, k] of [[0.19, 0.42], [0.31, 0.4], [0.47, 0.42]]) { const o = Math.floor(late * R), next = new Float32Array(n), a = 1 - Math.exp((-TAU * 420) / R); let y = 0; for (let i = -o; i < n; i++) { y += a * (from[(i - o + 2 * n) % n] - y); if (i >= 0) d[i] += next[i] = y * k; } from = next; }
  let top = 0; for (const v of d) top = Math.max(top, Math.abs(v)); return d.map((v) => (v * 0.9) / top);
}
/** A pendulum that never stops, eight seconds that close on themselves, twice there and back: heavy steel drags through the air each time it passes its lowest point, every two seconds. `steps`: between two passes, every four seconds, a stand in step knocks twice and is quiet. The Pendulum Hall only. */
export function pendulum(rate = 48000, steps = true): Wave {
  R = rate; seed = 40427; const n = 8 * R, d = new Float32Array(n), a = 1 - Math.exp((-TAU * 300) / R), b = 1 - Math.exp((-TAU * 85) / R);
  // One way it is a little lower than the other: one hears it come back.
  for (const [at, hz] of [[1, 74], [3, 66], [5, 74], [7, 66]]) { let x = 0, y = 0, z = 0, w = 0; const long = Math.floor(1.7 * R), s = Math.floor((at - 0.85) * R); for (let i = 0; i < long; i++) { const u = (i / R - 0.85) / 0.27, k = Math.exp(-u * u) * Math.sin((i / long) * Math.PI); x += a * (white() - x); y += a * (x - y); z += b * (y - z); w += (TAU * hz * (1 + 0.05 * Math.exp(-u * u))) / R; d[(s + i + n) % n] += k * ((y - z) * 2.6 + 0.3 * Math.sin(w) + 0.1 * Math.sin(w * 2.76)); } }
  if (steps) for (const at of [1.92, 2.34, 5.92, 6.34]) for (let m = 0; m < 14; m++) { const s = Math.floor((at + (rnd() + rnd() - 1) * 0.018) * R), f = 92 + 46 * rnd(), l = 0.035 + 0.05 * rnd(); let w = 0, y = 0; for (let i = 0; i < 0.2 * R; i++) { const t = i / R; w += (TAU * f * (1 + 0.8 * Math.exp(-t / 0.012))) / R; y += 0.09 * (white() - y); d[(s + i) % n] += l * Math.min(1, t / 0.003) * (Math.sin(w) * Math.exp(-t / 0.032) + y * 1.6 * Math.exp(-t / 0.014)); } }
  let top = 0; for (const v of d) top = Math.max(top, Math.abs(v)); return d.map((v) => (v * 0.9) / top);
}
/** Sodium lamps that were never changed, six seconds that close on themselves: the buzz of the mains and what rides on it, and one tube that gives up and comes back. The Scrapyard Bowl only. */
export function buzz(rate = 48000): Wave {
  R = rate; seed = 71993; const n = 6 * R, d = new Float32Array(n);
  // Each lamp has its own strength, and each drifts a whole number of times in the loop: the seam is not heard.
  for (const [turns, k, drift] of [[1, 1, 0], [2, 0.7, 0.5]]) for (const [f, l] of [[120, 0.5], [240, 0.34], [360, 0.24], [480, 0.13], [600, 0.1], [840, 0.05], [1080, 0.03]]) { const w = (TAU * (f + drift)) / R, at = rnd() * TAU, s = rnd() * TAU; for (let i = 0; i < n; i++) d[i] += Math.sin(i * w + at) * l * k * (0.8 + 0.2 * Math.sin((i / n) * TAU * turns + s)); }
  // The bad tube: it drops, tries again twice, and holds.
  for (const at of [1.7, 1.86, 2.1, 4.6]) { const s = Math.floor(at * R), m = Math.floor((0.05 + 0.05 * rnd()) * R); for (let i = 0; i < m; i++) d[s + i] *= 1 - 0.62 * Math.sin((i / m) * Math.PI) ** 0.6; let y = 0; for (let i = 0; i < 0.03 * R; i++) { y += 0.16 * (white() - y); d[s + m + i] += y * Math.exp(-i / (0.006 * R)) * Math.min(1, i / (0.001 * R)) * 0.8; } }
  let top = 0; for (const v of d) top = Math.max(top, Math.abs(v)); return d.map((v) => (v * 0.9) / top);
}
/** How a room answers: how long it goes on, how bright it starts, how far apart its walls are. The first is brick; then raw concrete, wet plate, a steel box, ice, firebrick, wet glass, polished alloy, sand that swallows half of it, and a bowl of sheet metal; at the end, tall plate at even distances. */
export const ROOMS: Record<string, [tail: number, bright: number, apart: number]> = { BOILERMEN: [0.42, 3600, 0.013], ANVIL: [0.8, 2500, 0.021], IRONPORT: [0.5, 6200, 0.016], VESPERA: [0.24, 5200, 0.007], VALKYRION: [0.66, 6800, 0.018], TARRAGONA: [0.46, 2100, 0.011], SHINKURO: [0.34, 7400, 0.009], AETHERIS: [0.58, 8200, 0.024], CINDERFALL: [0.38, 2900, 0.014], DUSTHAVEN: [0.7, 4600, 0.019], OAKHAVEN: [0.92, 1900, 0.008], MANIACS: [0.74, 3300, 0.017], RHEINWERK: [0.62, 4000, 0.02] };
/** The hall: a few hard walls, then a tail that loses its top end first, as stone does. */
export function hall(rate: number, of = 'BOILERMEN'): [Wave, Wave] {
  const [tail, bright, apart] = ROOMS[of]; R = rate; seed = 4242; return [0, 1].map(() => { const d = blank(Math.max(2.4, tail * 4.6)); for (let n = 0; n < 9; n++) { const i = Math.floor((0.011 + n * apart + rnd() * 0.012) * R); d[i] += (rnd() > 0.5 ? 1 : -1) * 0.75 * 0.82 ** n; } let x = 0, y = 0; for (let i = 0; i < d.length; i++) { const t = i / R, a = 1 - Math.exp((-TAU * (350 + bright * Math.exp(-t / 0.35))) / R); x += a * (white() - x); y += a * (x - y); d[i] += y * Math.exp(-t / tail) * 0.55 * Math.min(1, t / 0.03); } return d; }) as [Wave, Wave];
}
