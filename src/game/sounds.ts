import { Sound } from './audio';
import { TRYING, type Trying } from './kept';
import { CUES } from './cues';
import { FAMILIES, familyOf, MUSIC } from './families';
import { loudest } from './lent';
import { Music } from './music';
import { AGAIN, HEARD, REPLACED, voicesOf, type Heard } from './soundlist';
import { TRIAL_DIR, TRIALS } from './trials';
import { TUNED } from './tunelist';
import { merge, renew, VERDICTS, type Answer, type Answers } from './verdicts';
import './sounds.css';

/** Listening page: one row per sound, kept, removed, or sent back with a reason. What is kept is heard at once in a game open in the same browser. The answers are saved at each press, here and in a file (`verdicts.ts`), and copy as text. */
const WHY = ['Too loud', 'Too weak', 'Too sharp', 'Too long', 'Not heavy enough', 'Not metallic enough', 'Does not say what is happening'], KEY = 'pure-brutalism-sounds-8';
let answers: Answers = {}; try { answers = JSON.parse(localStorage.getItem(KEY) ?? '{}'); } catch { /* a fresh start */ }
// What another browser said, or this one before it was emptied.
try { const r = await fetch(VERDICTS); if (r.ok) answers = merge(answers, await r.json()); } catch { /* the browser alone, then */ }
const of = (id: string): Answer => (answers[id] ??= { why: [], note: '' }), sound = new Sound(); sound.doors(false); sound.prepare();
/** Sounds on trial play straight to the speakers, each at its own level. */
const out = (b: AudioBuffer, db?: number) => { let k = 1; if (db !== undefined) { const x = b.getChannelData(0); let top = 0; for (const v of x) top = Math.max(top, Math.abs(v)); k = Math.min(0.95 / top, 10 ** (db / 20) / loudest(x, b.sampleRate)); } return () => { const c = sound.ctx!, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = k; s.connect(g).connect(c.destination); s.start(); }; };
/** The files Marco brought, when they are there. A dev server answers any address with the page itself: that one does not decode. */
const files = new Map((await Promise.all(TRIALS.map(async (t): Promise<[string, AudioBuffer][]> => { try { const r = await fetch(`${TRIAL_DIR}${t.file}`); return r.ok ? [[t.id, await sound.ctx!.decodeAudioData(await r.arrayBuffer())]] : []; } catch { return []; } }))).flat());
const tried: Heard[] = TRIALS.flatMap((t) => { const b = files.get(t.id); return b ? [{ id: t.id, group: 'On trial', name: t.name, when: t.like, last: t.last, tip: false, ok: false, play: out(b, t.db) }] : []; });
const ASKED: Readonly<Record<string, number>> = { ...AGAIN, ...Object.fromEntries(tried.map((h) => [h.id, TRIALS.find((t) => t.id === h.id)!.asked])) };
for (const id of Object.keys(answers)) answers[id] = renew(answers[id], ASKED[id] ?? 0);
/** The music goes on until it is stopped, so that a sound can be heard over it. At the level of the game. */
const music = new Music(sound.ctx!, sound.loaded); let turning = '';
const songs: Heard[] = TUNED.map((t) => ({ id: `music-${t.id}`, group: 'Music', name: t.name, when: t.like, last: 0, tip: false, ok: true, play: () => { turning = turning === t.id ? '' : t.id; if (turning) music.mix(t.on); music.play(turning ? t.tune : undefined, 0.5); } }));
/** What waited for a verdict when the page opened: it stays on top until the next time, judged or not. */
const fresh = new Set(Object.keys(ASKED).filter((id) => !answers[id]?.v));
const ORDER = [...FAMILIES.map(([name]) => name), MUSIC], groupOf = (h: Heard): string => familyOf(TRIALS.find((t) => t.id === h.id)?.beside ?? h.id);
/** `?only=show` shows the sounds whose id starts so, and nothing else. */
const ONLY = new URLSearchParams(location.search).get('only') ?? '';
/** By family; in each, what is on trial and what waits first, then what the game plays, then what is silent. */
const rank = (h: Heard): number => ORDER.indexOf(groupOf(h)) * 10 + (fresh.has(h.id) ? 0 : h.ok ? 1 : 2), ROWS: Heard[] = [...tried, ...HEARD, ...songs].filter((h) => h.id.startsWith(ONLY)).map((h, i) => ({ h, k: rank(h) + i / 1000 })).sort((x, y) => x.k - y.k).map(({ h }) => h);
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = ''): HTMLElementTagNameMap[K] => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };

const list = document.body.appendChild(el('main')), head = list.appendChild(el('header'));
head.append(el('h1', '', 'THE SOUNDS'), el('p', '', 'Keep a sound and it is heard in the game at once; the others stay silent. A sound on trial, with a button for the one the game plays now, waits: kept, it still has to be put in the game. The music goes on until you stop it, so a sound can be heard over it. On the keyboard: Space to listen again, K to keep, X to remove, R to redo, arrows to change sound.'));
/** What has to happen in the game for it to be heard. */
const cueOf = (h: Heard): string => TUNED.find((t) => `music-${t.id}` === h.id)?.when ?? CUES[TRIALS.find((t) => t.id === h.id)?.beside ?? h.id];
const rows = new Map<string, HTMLElement>(); let at = 0, timer = 0;
/** The page opens on what was made again and waits for a verdict, or else on what the game plays now. A sound judged stays in sight until the view is chosen again. */
type View = 'new' | 'on' | 'off' | 'all' | 'music'; const VIEWS: [View, string][] = [['new', 'To judge'], ['on', 'Sounds in the game'], ['off', 'Silent sounds'], ['all', 'All sounds'], ['music', 'Music']]; let view: View = 'on';
const waits = (h: Heard): boolean => h.id in ASKED && !of(h.id).v, fits = (h: Heard, v: View): boolean => (v === 'new' ? waits(h) : v === 'music' ? h.group === 'Music' : h.group === 'On trial' ? v === 'all' : h.group !== 'Music' && (v === 'all' || active(h) === (v === 'on')));
const active = (h: Heard): boolean => { const v = of(h.id).v; return v ? v === 'keep' : h.ok; }, seen = (): Heard[] => ROWS.filter((h) => !rows.get(h.id)!.hidden);
const views = head.appendChild(el('nav', 'views')); views.setAttribute('aria-label', 'Which sounds to show'); for (const [v] of VIEWS) { const b = views.appendChild(el('button')); b.dataset.view = v; b.onclick = () => show(v); }
/** One family alone, or all of them. */
let family = ''; const kinds = head.appendChild(el('nav', 'views kinds')); kinds.setAttribute('aria-label', 'Which family of sounds'); for (const f of ['', ...ORDER]) { const b = kinds.appendChild(el('button')); b.dataset.family = f; b.onclick = () => { family = f; show(view); }; }
function show(v: View): void {
  const has = (f: string) => ROWS.filter((h) => fits(h, v) && (!f || groupOf(h) === f)).length; if (!has(family)) family = ''; kinds.hidden = v === 'music';
  kinds.querySelectorAll('button').forEach((b) => { const f = b.dataset.family!, n = has(f); b.textContent = `${f || 'All families'} (${n})`; b.hidden = !n; b.setAttribute('aria-pressed', String(f === family)); });
  view = v; for (const h of ROWS) rows.get(h.id)!.hidden = !(fits(h, v) && (!family || groupOf(h) === family));
  list.querySelectorAll('h2').forEach((t) => { t.hidden = !seen().some((h) => groupOf(h) === t.textContent); }); rest.hidden = v !== 'off'; tally();
  views.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v))); const first = seen()[0]; if (first) select(ROWS.indexOf(first)); scrollTo(0, 0);
}

function play(h: Heard): void {
  select(ROWS.indexOf(h)); sound.unlock(); sound.borrow = true; h.play(sound); const row = rows.get(h.id)!; list.querySelector('.playing')?.classList.remove('playing');
  if (h.group === 'Music') { songs.forEach((q, i) => { const b = rows.get(q.id)!.querySelector('.play')!, on = turning === TUNED[i].id; b.textContent = on ? '■' : '▶'; b.setAttribute('aria-label', `${on ? 'Stop' : 'Listen'}: ${q.name}`); b.classList.toggle('on', on); }); return; }
  row.classList.add('playing'); clearTimeout(timer); timer = window.setTimeout(() => row.classList.remove('playing'), h.last * 1000);
}
function select(i: number): void { at = Math.max(0, Math.min(ROWS.length - 1, i)); ROWS.forEach((h, n) => rows.get(h.id)!.classList.toggle('at', n === at)); }
function judge(h: Heard, v: 'keep' | 'redo' | 'cut'): void { const a = of(h.id); a.v = a.v === v ? undefined : v; paint(h); save(h); }
function paint(h: Heard): void {
  const a = of(h.id), row = rows.get(h.id)!; row.dataset.v = a.v ?? ''; row.querySelectorAll<HTMLButtonElement>('[data-j]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.j === a.v)));
  row.querySelectorAll<HTMLButtonElement>('[data-why]').forEach((b) => b.setAttribute('aria-pressed', String(a.why.includes(b.dataset.why!)))); row.querySelector<HTMLElement>('.why')!.hidden = a.v !== 'redo';
  const voices = (f: (v?: string) => boolean) => HEARD.filter((q) => f(of(q.id).v)).flatMap(voicesOf), t: Trying = { keep: voices((v) => v === 'keep'), out: voices((v) => v === 'cut' || v === 'redo') }; localStorage.setItem(TRYING, JSON.stringify(t)); tally();
}
/** At each press: the browser first, which cannot fail to answer, then the file. One sending at a time, and always the last word. */
let sending = false, again = false;
async function send(): Promise<void> {
  if (sending) { again = true; return; } sending = true; let ok = false; do { again = false; try { ok = (await fetch(VERDICTS, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(answers), keepalive: true })).ok; } catch { ok = false; } } while (again); sending = false;
  saved.textContent = `${ok ? 'Saved' : 'Saved in this browser only'} · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`; saved.classList.toggle('half', !ok); saved.classList.remove('fresh'); void saved.offsetWidth; saved.classList.add('fresh');
}
function save(h: Heard): void { const a = of(h.id); a.t = Date.now(); a.of = ASKED[h.id] ?? 0; localStorage.setItem(KEY, JSON.stringify(answers)); void send(); }
let group = '';
for (const h of ROWS) {
  if (groupOf(h) !== group) { group = groupOf(h); list.append(el('h2', '', group)); }
  const row = list.appendChild(el('section', 'row')), go = row.appendChild(el('button', 'play', '▶')), what = row.appendChild(el('div', 'what')), pick = row.appendChild(el('div', 'pick')), why = row.appendChild(el('div', 'why')); rows.set(h.id, row);
  go.setAttribute('aria-label', `Listen: ${h.name}`); go.onclick = () => play(h); const cue = el('span', 'cue'); cue.append(el('em', '', 'When'), cueOf(h)); const like = el('span'); like.append(el('em', '', 'Sound'), h.when); what.append(el('b', '', h.name), cue, like); const game = HEARD.find((q) => q.id === TRIALS.find((t) => t.id === h.id)?.beside); const other = (t: string, borrow: boolean, q: Heard) => { const b = what.appendChild(el('button', 'beside', `▶ ${t}`)); b.onclick = () => { select(ROWS.indexOf(h)); sound.unlock(); sound.borrow = borrow; q.play(sound); }; }; if (game) other(`In the game now: ${game.name}`, true, game); if (REPLACED.includes(h.id)) other('The one before', false, h);
  if (!h.ok && !game) what.append(el('i', h.tip ? 'yes' : '', h.tip ? 'Claude would keep it' : 'Claude would remove it'));
  for (const [v, t] of [['keep', 'Keep'], ['cut', 'Remove'], ['redo', 'Redo']] as const) { const b = pick.appendChild(el('button', v, t)); b.dataset.j = v; b.onclick = () => { select(ROWS.indexOf(h)); judge(h, v); }; }
  for (const w of WHY) { const b = why.appendChild(el('button', '', w)); b.dataset.why = w; b.onclick = () => { const a = of(h.id); a.why = a.why.includes(w) ? a.why.filter((q) => q !== w) : [...a.why, w]; paint(h); save(h); }; }
  const note = why.appendChild(el('input')); note.placeholder = 'In your words: what should it sound like?'; note.setAttribute('aria-label', `Note: ${h.name}`); note.value = of(h.id).note; note.oninput = () => { of(h.id).note = note.value; save(h); };
}
const foot = document.body.appendChild(el('footer')), count = foot.appendChild(el('span')), saved = foot.appendChild(el('span', 'saved', 'Each choice is saved at once')), rest = foot.appendChild(el('button', 'cut', 'Remove all the rest')), copy = foot.appendChild(el('button', 'copy', 'Copy my verdict'));
const todo = () => ROWS.filter((h) => !h.ok && h.group !== 'On trial');
function tally(): void { VIEWS.forEach(([v, t], i) => { views.children[i].textContent = `${t} (${ROWS.filter((h) => fits(h, v)).length})`; });
  const pool = view === 'off' ? todo() : ROWS.filter((h) => (view === 'music' ? h.group === 'Music' : fresh.has(h.id))), n = pool.filter((h) => of(h.id).v).length; count.textContent = !pool.length ? 'Nothing new to judge' : `${n} of ${pool.length} ${view === 'off' ? 'silent sounds' : view === 'music' ? 'pieces of music' : 'new versions'} judged`;
}
rest.onclick = () => { for (const h of todo()) if (!of(h.id).v) { of(h.id).v = 'cut'; paint(h); save(h); } };
const report = () => { const line = (h: Heard) => { const a = of(h.id), d = [...a.why, a.note.trim()].filter(Boolean).join(', '); return `- ${h.name}${d ? `: ${d}` : ''}`; }, by = (v?: string) => ROWS.filter((h) => (of(h.id).v ?? (h.ok && !waits(h) ? 'keep' : undefined)) === v); return `My verdict on the sounds\n\nTo redo:\n${by('redo').map(line).join('\n') || '- none'}\n\nTo keep:\n${by('keep').map(line).join('\n') || '- none'}\n\nTo remove:\n${by('cut').map(line).join('\n') || '- none'}\n\nNot judged:\n${by(undefined).map(line).join('\n') || '- none'}`; };
copy.onclick = async () => { try { await navigator.clipboard.writeText(report()); copy.textContent = 'Copied, paste it into the conversation'; } catch { prompt('Copy this text:', report()); } setTimeout(() => { copy.textContent = 'Copy my verdict'; }, 3500); };
saved.setAttribute('role', 'status'); ROWS.forEach(paint);
/** The server reloads the page when the sounds change: it says so, and otherwise puts the person back where they were. */
const SEEN = 'pure-brutalism-sounds-seen', PLACE = 'pure-brutalism-sounds-place'; let had: Record<string, number> = {}, was: { view: View; y: number } | undefined;
try { had = JSON.parse(localStorage.getItem(SEEN) ?? '{}'); was = JSON.parse(sessionStorage.getItem(PLACE) ?? 'null') ?? undefined; } catch { /* a first visit */ }
const arrived = ROWS.filter((h) => waits(h) && ASKED[h.id] > (had[h.id] ?? 0));
if (arrived.length || !was) show(ROWS.some(waits) ? 'new' : 'on'); else { show(was.view); scrollTo(0, was.y); }
if (arrived.length) {
  const told = el('aside', 'told'); list.prepend(told); told.setAttribute('role', 'status'); told.append(el('b', '', `Updated: ${arrived.length} new version${arrived.length > 1 ? 's' : ''} to judge`), el('span', '', arrived.map((h) => h.name).join(', ')));
  const close = told.appendChild(el('button', '', 'Got it')); close.onclick = () => { localStorage.setItem(SEEN, JSON.stringify(ASKED)); told.remove(); show('new'); };
}
// What this browser knew and the file did not.
if (Object.values(answers).some((a) => a.v)) void send();
addEventListener('pagehide', () => sessionStorage.setItem(PLACE, JSON.stringify({ view, y: scrollY })));

addEventListener('keydown', (e) => {
  if (e.target instanceof HTMLInputElement || e.ctrlKey || e.metaKey) return; const h = ROWS[at], step = e.code === 'ArrowDown' || e.code === 'ArrowRight' ? 1 : e.code === 'ArrowUp' || e.code === 'ArrowLeft' ? -1 : 0;
  if (step) { e.preventDefault(); const l = seen(), i = l.indexOf(h); play(l[Math.max(0, Math.min(l.length - 1, i + step))]); rows.get(ROWS[at].id)!.scrollIntoView({ block: 'center' }); }
  else if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) play(h); } else if (e.code === 'KeyK') judge(h, 'keep'); else if (e.code === 'KeyX') judge(h, 'cut'); else if (e.code === 'KeyR') judge(h, 'redo');
});

/** Loudness of each sound, rendered without speakers: loudest tenth of a second in dB, what a small speaker keeps of it, and its share above 2.5 kHz. */
async function measure(only?: readonly string[]) {
  const out: { id: string; db: number; small: number; sharp: number }[] = [], real = window.setTimeout, R = 44100;
  const level = (x: Float32Array) => { const w = R / 10; let best = 0; for (let i = 0; i + w < x.length; i += 1102) { let e = 0; for (let k = 0; k < w; k++) e += x[i + k] ** 2; best = Math.max(best, e / w); } return Math.round(100 * Math.log10(best + 1e-12)) / 10; };
  for (const h of HEARD.filter((q) => only?.includes(q.id) ?? true)) {
    const c = new OfflineAudioContext(1, Math.ceil((h.last + 1) * R), R), s = new Sound(), queue: [number, () => void][] = []; s.prepare(c); await s.loaded;
    Object.assign(window, { setTimeout: (f: () => void, ms: number) => queue.push([ms / 1000, f]) }); try { h.play(s); } finally { Object.assign(window, { setTimeout: real }); }
    for (const [t, f] of queue) if (t > 0) void c.suspend((Math.ceil((t * R) / 128) * 128) / R).then(() => { f(); void c.resume(); }); else f();
    const all = await c.startRendering();
    const above = async (f: number) => { const o = new OfflineAudioContext(1, all.length, R), q = o.createBufferSource(), a = o.createBiquadFilter(), b = o.createBiquadFilter(); q.buffer = all; a.type = b.type = 'highpass'; a.frequency.value = b.frequency.value = f; q.connect(a).connect(b).connect(o.destination); q.start(); return level((await o.startRendering()).getChannelData(0)); };
    const db = level(all.getChannelData(0)); out.push({ id: h.id, db, small: await above(180), sharp: Math.round((await above(2500)) - db) });
  }
  return out;
}
Object.assign(window, { __sounds: { measure, report } });
