import { blast, buzz, cast, CAST_NAMES, hall, hum, pendulum, rain, ROOMS, stomp, TAKES, type Cast } from './foundry';
import { ONCE } from './samples';

/**
 * The sounds of `foundry.ts` made ahead, in one file. A television needs a minute and a half to make them, and a sound asked for before that
 * stopped the picture while it was made: five seconds for the roar of the first goal. The build of the flat versions writes the file
 * (`vite.retro.config.ts`); without it the worker makes everything, as in the full game.
 */
export const MADE = 'made.bin', RATE = 48000;
type Entry = [key: string, start: number, length: number, scale: number];

/** `used`: the casts the game can ask for. What `samples.ts` has as a file is left out. */
export function pack(used: (name: Cast) => boolean = () => true): Uint8Array {
  const list: [string, Float32Array][] = [];
  for (const n of CAST_NAMES) if (used(n) && !(n in ONCE)) for (let k = 0; k < (TAKES[n] ?? 1); k++) list.push([n + k, cast(n, k, RATE)]);
  for (const r of Object.keys(ROOMS)) for (const w of hall(RATE, r)) list.push([`hall ${r}`, w]);
  for (const [k, make] of Object.entries({ rain, hum, blast, buzz, stomp, pendulum })) list.push([k, make(RATE)]);
  let at = 0; const index: Entry[] = list.map(([key, w]) => { let top = 0; for (const v of w) { if (!Number.isFinite(v)) throw new Error(`${key} is not a sound`); top = Math.max(top, Math.abs(v)); } const e: Entry = [key, at, w.length, top || 1]; at += w.length; return e; });
  let head = JSON.stringify(index); while (head.length % 2) head += ' ';
  const out = new Uint8Array(4 + head.length + at * 2), view = new DataView(out.buffer); view.setUint32(0, head.length, true); out.set(new TextEncoder().encode(head), 4);
  list.forEach(([, w], i) => { const [, start, , top] = index[i], from = 4 + head.length + start * 2; w.forEach((v, k) => view.setInt16(from + k * 2, Math.round((v / top) * 32767), true)); });
  return out;
}

/** Reads the file; each sound turns into numbers only when it is asked for. */
export class Pack {
  private readonly at = new Map<string, Entry[]>(); private readonly from: number;
  constructor(private readonly data: ArrayBuffer) {
    const n = new DataView(data).getUint32(0, true); this.from = 4 + n;
    for (const e of JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, n))) as Entry[]) this.at.set(e[0], [...(this.at.get(e[0]) ?? []), e]);
  }
  get names(): string[] { return [...this.at.keys()]; }
  take(key: string): Float32Array[] | undefined {
    return this.at.get(key)?.map(([, start, length, top]) => { const x = new Int16Array(this.data, this.from + start * 2, length), k = top / 32767, d = new Float32Array(length); for (let i = 0; i < length; i++) d[i] = x[i] * k; return d; });
  }
}
