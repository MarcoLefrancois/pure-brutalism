// @ts-expect-error no types for Node
import { fileURLToPath } from 'node:url';
// @ts-expect-error no types for Node
import { Worker } from 'node:worker_threads';
import { build } from 'vite';
import { describe, expect, it } from 'vitest';
import { BOILERMEN, CLUBS, VALKYRION, VESPERA } from '../src/core/squads';

type Round = { won: number[]; n: number };
/** The rounds side by side, one thread each: in a row they had come to last more than a minute. */
async function rounds(count: number): Promise<Round[]> {
  const built = await build({ configFile: false, logLevel: 'error', build: { ssr: fileURLToPath(new URL('./balance-round.ts', import.meta.url)), write: false, rolldownOptions: { output: { format: 'cjs' } } } });
  const { output } = [built].flat()[0] as { output: { code: string }[] };
  return Promise.all(Array.from({ length: count }, (_, s) => new Promise<Round>((done, failed) => { const w = new Worker(output[0].code, { eval: true, workerData: s }); w.once('message', done); w.once('error', failed); w.once('exit', () => failed(new Error(`round ${s} said nothing`))); })));
}

describe('the balance of the clubs', () => {
  it('takes half of Pack Mentality from the Boilermen, and nothing from anybody else', () => { for (const c of CLUBS) expect(c.might, c.short).toBe(c === BOILERMEN ? 0.5 : undefined); });
  it('leaves two men on the carrier to Vespera alone, unless a club trails', () => { for (const c of CLUBS) expect(!!c.style!.press, c.short).toBe(c === VESPERA); expect(VALKYRION.style!.trailing!.press).toBeUndefined(); });
  // A wide net, for 80 matches a club leave a margin of eleven points: it catches a club that breaks, not one that drifts. The fine measure is in intent/club-balance/plan.md.
  it('leaves every club a fair chance', { timeout: 60_000 }, async () => {
    const won = CLUBS.map(() => 0); let n = 0;
    for (const r of await rounds(8)) { r.won.forEach((w, i) => { won[i] += w; }); n += r.n; }
    expect(n).toBe(240);
    for (const [i, w] of won.entries()) { const rate = w / (n / 3); expect(rate, `${CLUBS[i].short} ${rate}`).toBeGreaterThan(0.28); expect(rate, `${CLUBS[i].short} ${rate}`).toBeLessThan(0.75); }
  });
});
