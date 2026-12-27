/* The game with no network, for whoever put it on the home screen (src/offline/home.ts is the page's side). The build writes FILES above this
   line, every file of the game with its print and its weight (vite.config.ts), so each version has a worker of its own.
   Files are kept under their print: a new version only fetches what changed, and the one being played keeps its own files until the next is whole. */
const CACHE = 'pure-brutalism', ROOT = new URL('./', self.location.href).href, KEPT = `${ROOT}kept`;
const key = (p) => `${ROOT}${p}?v=${FILES[p][0]}`, print = async (b) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].slice(0, 8).map((n) => n.toString(16).padStart(2, '0')).join('');
/** Enough to open the title. The rest is kept as it is seen, or all at once with SAVE OFFLINE. */
const core = () => Object.keys(FILES).filter((p) => /^(assets|fonts)\//.test(p) || !p.includes('/'));
/** Every file one machine asks for: the smaller paintings on a phone, the full ones elsewhere. Never both. */
const whole = (light) => Object.keys(FILES).filter((p) => (light ? !FILES[p.replace(/(?<!\.s)\.webp$/, '.s.webp')] || p.endsWith('.s.webp') || !p.endsWith('.webp') : !p.endsWith('.s.webp')));
/** Kept only if it is the file of this very version: not a page of the hotel's Wi-Fi, not the next version's. */
async function store(cache, p, r) { if (!r.ok) return false; const b = await r.arrayBuffer(); if ((await print(b)) !== FILES[p][0]) return false; await cache.put(key(p), new Response(b, { headers: { 'Content-Type': r.headers.get('Content-Type') ?? '' } })); return true; }
async function bring(p) { const cache = await caches.open(CACHE); try { return !!(await cache.match(key(p))) || (await store(cache, p, await fetch(ROOT + p, { cache: 'no-cache' }))); } catch { return false; } }
async function kept() { const r = await (await caches.open(CACHE)).match(KEPT); return r && (await r.text()); }

async function install() {
  // Whoever saved the whole game gets the whole of the next one. One file short, and the version already here goes on.
  const was = await kept(), left = was ? whole(was === 'light') : core(); let missed = 0;
  await Promise.all(Array.from({ length: 6 }, async () => { for (let p = left.pop(); p; p = left.pop()) if (!(await bring(p))) missed++; }));
  if (missed) throw new Error(`${missed} files missing`);
}
async function clean() { const cache = await caches.open(CACHE), mine = new Set([KEPT, ...Object.keys(FILES).map(key)]); for (const r of await cache.keys()) if (!mine.has(r.url)) await cache.delete(r); await self.clients.claim(); }
async function answer(p, e) {
  const cache = await caches.open(CACHE), hit = await cache.match(key(p)); if (hit) return hit;
  const r = await fetch(e.request); if (r.ok) e.waitUntil(store(cache, p, r.clone()).catch(() => {})); return r;
}
async function reply(q) {
  if (q.do === 'left') { const cache = await caches.open(CACHE), have = new Set((await cache.keys()).map((r) => r.url)), all = whole(q.light); return { all: all.reduce((n, p) => n + FILES[p][1], 0), left: all.filter((p) => !have.has(key(p))).map((p) => [p, FILES[p][1]]), kept: !!(await kept()) }; }
  if (q.do === 'bring') return FILES[q.file] ? bring(q.file) : false;
  if (q.do === 'keep') { await (await caches.open(CACHE)).put(KEPT, new Response(q.light ? 'light' : 'full')); return true; }
  if (q.do === 'go') { await self.skipWaiting(); return true; }
}

self.addEventListener('install', (e) => e.waitUntil(install()));
self.addEventListener('activate', (e) => e.waitUntil(clean()));
self.addEventListener('message', (e) => e.waitUntil(reply(e.data).then((v) => e.ports[0]?.postMessage(v), () => e.ports[0]?.postMessage(false))));
self.addEventListener('fetch', (e) => {
  // What is not in the list goes its own way: the changelog that tells of a newer version, the page of the clips.
  const at = e.request.url.split(/[?#]/)[0]; if (e.request.method !== 'GET' || !at.startsWith(ROOT)) return;
  const p = decodeURIComponent(at.slice(ROOT.length)) || 'index.html'; if (Object.hasOwn(FILES, p)) e.respondWith(answer(p, e));
});
