import type { Cast } from './foundry';

/** Sounds that take the place of our own at some moments (Marco, 2026-12-26): one in the manner of an old arcade, cast in `foundry.ts`, and the rest from Mixkit. Those are files of `public/lent`, made by `tools/sounds/lent.py` and never committed: their licence lets a game carry them, not hand them on alone. A build packs them in one file (`lent-pack.ts`). Without them the game plays its own sound, as before. */
export interface Lent {
  /** One after the other when there are several. `mix-…` is a file, the rest a cast. */
  from: readonly (`mix-${number}` | Cast)[];
  /** How loud its loudest tenth of a second comes out, in dB, when it is asked for at `at`: the level of the sound it replaces. */
  db: number; at: number;
}
/** By the cast it replaces, or by the name `audio.ts` gives the moment. */
export const LENT: Readonly<Record<string, Lent>> = {
  skid: { from: ['mix-3120'], db: -22, at: 0.42 },
  wall: { from: ['mix-2185'], db: -20, at: 0.58 }, pylon: { from: ['mix-3137'], db: -14.5, at: 0.85 }, crumble: { from: ['mix-2187'], db: -12, at: 1.05 },
  one: { from: ['mix-210'], db: -17, at: 0.7 }, two: { from: ['mix-210'], db: -16, at: 0.8 }, three: { from: ['mix-2060', 'mix-2067'], db: -14, at: 0.95 },
  'claim 0': { from: ['mix-266'], db: -13, at: 0.75 }, 'claim 1': { from: ['mix-2040', 'mix-2837'], db: -13, at: 0.75 }, 'claim 2': { from: ['mix-2041'], db: -13, at: 0.75 },
  bumpers: { from: ['mix-2313'], db: -15, at: 0.66 },
  'kit up': { from: ['mix-253'], db: -22, at: 1 }, 'kit taken': { from: ['gear', 'mix-254'], db: -16, at: 1 }, 'kit lost': { from: ['mix-3175'], db: -16, at: 1 },
  hurt: { from: ['mix-220'], db: -15, at: 1 }, 'hurt vault': { from: ['mix-272'], db: -15, at: 1 },
  // The crane that carries him off.
  lift: { from: ['mix-200'], db: -18, at: 0.34 },
  // The machine that pays, at every second goal of the Maniacs' hall: poured from a bag of coins by `tools/sounds/show.py`.
  jackpot: { from: ['mix-3187'], db: -15, at: 1 },
  gamble: { from: ['mix-2712'], db: -14, at: 1 }, meltdown: { from: ['mix-231'], db: -14, at: 1 }, move: { from: ['mix-237'], db: -29, at: 0.5 },
};
/** The loudest tenth of a second. */
export function loudest(x: Float32Array, rate: number): number {
  const w = Math.min(x.length, Math.floor(rate / 10)); let best = 0; for (let i = 0; i + w <= x.length; i += 500) { let e = 0; for (let k = 0; k < w; k++) e += x[i + k] ** 2; best = Math.max(best, e / w); } return Math.sqrt(best);
}
