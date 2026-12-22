import { simulate, type Bout, type Sheet } from '../core/season';

/** Time the last simulated match took, in milliseconds: read on real phones. */
export const pace = { last: 0 };
/** Where a worker is refused, the match is played here instead: slower to answer, same result. */
export function away(b: Bout): Promise<Sheet> {
  const t = performance.now(), done = (l: Sheet) => { pace.last = Math.round(performance.now() - t); return l; }, here = () => new Promise<Sheet>((go) => setTimeout(() => go(done(simulate(b))), 60));
  let w: Worker; try { w = new Worker(new URL('./simulate.worker.ts', import.meta.url), { type: 'module' }); } catch { return here(); }
  return new Promise<Sheet>((go, no) => { w.onmessage = (e: MessageEvent<Sheet>) => go(done(e.data)); w.onerror = no; w.postMessage(b); }).catch(here).finally(() => w.terminate());
}
