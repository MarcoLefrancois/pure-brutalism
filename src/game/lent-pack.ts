/**
 * The sounds of Mixkit in one file. Their licence lets a game carry them, not hand them on one by one: the build puts them all in
 * `sounds/lent.bin` and leaves no loose file behind (`vite.config.ts`, `vite.retro.config.ts`). Only the dev server reads `public/lent`.
 */
export const LENT_PACK = 'lent.bin';
type Entry = [name: string, start: number, length: number];

export function packLent(files: readonly (readonly [name: string, bytes: Uint8Array])[]): Uint8Array<ArrayBuffer> {
  let at = 0; const index = files.map(([name, b]): Entry => { const e: Entry = [name, at, b.length]; at += b.length; return e; });
  const head = new TextEncoder().encode(JSON.stringify(index)), out = new Uint8Array(4 + head.length + at);
  new DataView(out.buffer).setUint32(0, head.length, true); out.set(head, 4); files.forEach(([, b], i) => out.set(b, 4 + head.length + index[i][1]));
  return out;
}
/** Each sound by its name, as the bytes of its own file. */
export function openLent(data: ArrayBuffer): Map<string, ArrayBuffer> {
  const n = new DataView(data).getUint32(0, true), index = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, n))) as Entry[];
  return new Map(index.map(([name, start, length]) => [name, data.slice(4 + n + start, 4 + n + start + length)]));
}
