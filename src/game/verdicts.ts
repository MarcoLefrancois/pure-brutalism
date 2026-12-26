/** What Marco answers on the listening page, and how nothing of it is lost: kept in the browser at each press, and in a file of the working copy by the server that shows the page. */
export interface Answer { v?: 'keep' | 'redo' | 'cut'; why: string[]; note: string; /** When it was last touched, in ms. */ t?: number; /** The version of the sound it speaks of. */ of?: number; /** What was said of the versions before. */ past?: Omit<Answer, 'past'>[] }
export type Answers = Record<string, Answer>;
/** Where the page and the server meet. The file is never committed. */
export const VERDICTS = '/__verdicts', FILE = '.verdicts/sounds.json';
/** Two browsers, or a browser and the file: for each sound, the last word. */
export function merge(a: Answers, b: Answers): Answers { const out = { ...a }; for (const [id, q] of Object.entries(b)) if (!out[id] || (q.t ?? 0) > (out[id].t ?? 0)) out[id] = q; return out; }
/** A sound made again is judged again: what was said of the version before is put away, not lost. */
export function renew(a: Answer, version: number): Answer {
  // The first answers did not say which version they spoke of: it was the first one made again.
  if ((a.of ?? 1) >= version) return a; const { past = [], ...said } = a;
  return { why: [], note: '', t: a.t, of: version, past: said.v || said.note ? [...past, said] : past };
}
/** Is this what the page sends? The server writes nothing else. */
export const honest = (x: unknown): x is Answers => !!x && typeof x === 'object' && !Array.isArray(x) && Object.values(x).every((a: Answer | null) => !!a && typeof a === 'object' && Array.isArray(a.why) && typeof a.note === 'string');
