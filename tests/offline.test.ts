import { beforeEach, describe, expect, it } from 'vitest';
import code from '../src/offline/worker.js?raw';
import { apple, installed } from '../src/offline/home';

const ROOT = 'https://game.test/pb/';
type Files = Record<string, [string, number]>;
const print = async (text: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))].slice(0, 8).map((n) => n.toString(16).padStart(2, '0')).join('');
/** One browser: what it keeps outlives each worker. */
let shelf: Map<string, string>, site: Record<string, string>, asked: string[], cut: boolean;
const cache = {
  match: async (k: string) => (shelf.has(k) ? new Response(shelf.get(k)) : undefined), put: async (k: string, r: Response) => { shelf.set(k, await r.text()); },
  keys: async () => [...shelf.keys()].map((url) => ({ url })), delete: async (r: { url: string }) => shelf.delete(r.url),
};
async function worker(text: Record<string, string>) {
  const files: Files = {}; for (const [p, t] of Object.entries(text)) files[p] = [await print(t), t.length];
  const on: Record<string, (e: unknown) => void> = {}, me = { location: { href: `${ROOT}sw.js` }, clients: { claim: async () => {} }, skipWaiting: async () => {}, addEventListener: (n: string, f: (e: unknown) => void) => { on[n] = f; } };
  const get = async (r: string | { url: string }) => { const p = (typeof r === 'string' ? r : r.url).slice(ROOT.length) || 'index.html'; asked.push(p); if (cut) throw new Error('no network'); return p in site ? new Response(site[p]) : new Response('', { status: 404 }); };
  new Function('FILES', 'self', 'caches', 'fetch', code)(files, me, { open: async () => cache }, get);
  const run = async (name: string, e: object = {}) => { const l: Promise<unknown>[] = []; on[name]({ waitUntil: (p: Promise<unknown>) => l.push(p), ...e }); await Promise.all(l); };
  return {
    install: () => run('install'), activate: () => run('activate'),
    ask: async (data: object) => { let v: unknown; await run('message', { data, ports: [{ postMessage: (x: unknown) => { v = x; } }] }); return v; },
    /** Undefined: the worker leaves it to the browser. */
    open: async (p: string) => { let r: Promise<Response> | undefined; const l: Promise<unknown>[] = []; on.fetch({ request: { url: ROOT + p, method: 'GET' }, respondWith: (x: Promise<Response>) => { r = x; }, waitUntil: (x: Promise<unknown>) => l.push(x) }); const t = r && (await (await r).text()); await Promise.all(l); return t; },
  };
}
const GAME = { 'index.html': 'page 1', 'assets/a.js': 'code', 'heroes/h.webp': 'hero', 'sculpt/m.webp': 'large', 'sculpt/m.s.webp': 'small', 'sculpt/m.bin': 'body' };

describe('the game with no network', () => {
  beforeEach(() => { shelf = new Map(); site = { ...GAME }; asked = []; cut = false; });
  const saved = async (light: boolean) => { const w = await worker(GAME); await w.install(); const q = (await w.ask({ do: 'left', light })) as { left: [string, number][] }; for (const [file] of q.left) expect(await w.ask({ do: 'bring', file })).toBe(true); await w.ask({ do: 'keep', light }); return w; };

  it('opens with the title only, and keeps what it sees', async () => {
    const w = await worker(GAME); await w.install(); expect(asked.sort()).toEqual(['assets/a.js', 'index.html']);
    expect(await w.open('heroes/h.webp')).toBe('hero'); cut = true; expect(await w.open('heroes/h.webp')).toBe('hero'); expect(await w.open('')).toBe('page 1'); await expect(w.open('sculpt/m.bin')).rejects.toThrow();
  });
  it('keeps one size of each painting: small on a phone, full elsewhere', async () => {
    await saved(true); expect(asked).toContain('sculpt/m.s.webp'); expect(asked).not.toContain('sculpt/m.webp');
    shelf.clear(); asked = []; await saved(false); expect(asked).toContain('sculpt/m.webp'); expect(asked).not.toContain('sculpt/m.s.webp'); expect(asked).toContain('sculpt/m.bin');
  });
  it('keeps the recruits as it keeps the others: one size of each', async () => {
    const files = Object.keys(import.meta.glob('../public/sculpt/bank/*.webp')).map((f) => f.replace('../public/', '')); for (const light of [true, false]) { shelf.clear(); asked = []; const w = await worker(Object.fromEntries(['index.html', ...files].map((f) => [f, f]))); site = Object.fromEntries(['index.html', ...files].map((f) => [f, f])); await w.install(); const q = (await w.ask({ do: 'left', light })) as { left: [string, number][] }; const l = q.left.map(([f]) => f); expect(l).toHaveLength(62); expect(l.every((f) => f.endsWith('.s.webp') === light)).toBe(true); }
  });
  it('refuses a file that is not the one of this version', async () => {
    const w = await worker(GAME); await w.install(); site['heroes/h.webp'] = 'hotel wifi'; expect(await w.ask({ do: 'bring', file: 'heroes/h.webp' })).toBe(false); await w.open('heroes/h.webp'); site['heroes/h.webp'] = 'hero'; expect(await w.open('heroes/h.webp')).toBe('hero');
  });
  it('fetches only what changed, and throws away the rest once the new version plays', async () => {
    await saved(true); const two = { ...GAME, 'index.html': 'page 2' }; site = { ...two }; asked = []; const w = await worker(two); await w.install(); expect(asked).toEqual(['index.html']);
    const n = shelf.size; await w.activate(); expect(shelf.size).toBe(n - 1); cut = true; expect(await w.open('')).toBe('page 2'); expect(await w.open('sculpt/m.s.webp')).toBe('small');
  });
  it('does not give way to a version that is not whole', async () => {
    const old = await saved(true), two = { ...GAME, 'index.html': 'page 2', 'heroes/h.webp': 'hero 2' }; site = { ...two, 'heroes/h.webp': 'hero' }; const w = await worker(two); await expect(w.install()).rejects.toThrow('1 files missing'); expect(await old.open('')).toBe('page 1');
  });
  it('leaves the changelog and the page of the clips to the network', async () => { const w = await worker(GAME); expect(await w.open('CHANGELOG.md')).toBeUndefined(); expect(await w.open('replays/')).toBeUndefined(); });

  it('is for a home screen alone, not for the site nor the apps', () => {
    const https = { protocol: 'https:' }, no = () => false, yes = () => true;
    expect(installed({ standalone: true }, https, no)).toBe(true); expect(installed({}, https, yes)).toBe(true); expect(installed({ standalone: false }, https, no)).toBe(false); expect(installed({}, https, no)).toBe(false); expect(installed({}, { protocol: 'app:' }, yes)).toBe(false);
    expect(apple({ standalone: false })).toBe(true); expect(apple({})).toBe(false);
  });
});
