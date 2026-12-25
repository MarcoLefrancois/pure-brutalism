import { Sound } from './audio';
import { TRYING, type Trying } from './kept';
import { HEARD, voicesOf, type Heard } from './soundlist';
import './sounds.css';

/** Listening page: one row per sound, kept, removed, or sent back with a reason. What is kept is heard at once in a game open in the same browser. The answers stay in this browser and copy as text. */
interface Answer { v?: 'keep' | 'redo' | 'cut'; why: string[]; note: string }
const WHY = ['Too loud', 'Too weak', 'Too sharp', 'Too long', 'Not heavy enough', 'Not metallic enough', 'Does not say what is happening'], KEY = 'pure-brutalism-sounds-7';
let answers: Record<string, Answer> = {}; try { answers = JSON.parse(localStorage.getItem(KEY) ?? '{}'); } catch { /* a fresh start */ }
const of = (id: string): Answer => (answers[id] ??= { why: [], note: '' }), sound = new Sound(); sound.doors(false); sound.prepare();
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = ''): HTMLElementTagNameMap[K] => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };

const list = document.body.appendChild(el('main')), head = list.appendChild(el('header'));
head.append(el('h1', '', 'THE SOUNDS'), el('p', '', 'Keep a sound and it is heard in the game at once; the others stay silent. On the keyboard: Space to listen again, K to keep, X to remove, R to redo, arrows to change sound.'));
const rows = new Map<string, HTMLElement>(); let at = 0, timer = 0;
/** The page opens on what the game plays now. A sound judged stays in sight until the view is chosen again. */
type View = 'on' | 'off' | 'all'; const VIEWS: [View, string][] = [['on', 'In the game'], ['off', 'Silent'], ['all', 'All']];
const active = (h: Heard): boolean => { const v = of(h.id).v; return v ? v === 'keep' : h.ok; }, seen = (): Heard[] => HEARD.filter((h) => !rows.get(h.id)!.hidden);
const views = head.appendChild(el('nav', 'views')); views.setAttribute('aria-label', 'Which sounds to show'); for (const [v] of VIEWS) { const b = views.appendChild(el('button')); b.dataset.view = v; b.onclick = () => show(v); }
function show(v: View): void {
  for (const h of HEARD) rows.get(h.id)!.hidden = v !== 'all' && active(h) !== (v === 'on');
  list.querySelectorAll('h2').forEach((t) => { t.hidden = !seen().some((h) => h.group === t.textContent); }); rest.hidden = v === 'on';
  views.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v))); const first = seen()[0]; if (first) select(HEARD.indexOf(first)); scrollTo(0, 0);
}

function play(h: Heard): void {
  select(HEARD.indexOf(h)); sound.unlock(); h.play(sound); const row = rows.get(h.id)!; list.querySelector('.playing')?.classList.remove('playing');
  row.classList.add('playing'); clearTimeout(timer); timer = window.setTimeout(() => row.classList.remove('playing'), h.last * 1000);
}
function select(i: number): void { at = Math.max(0, Math.min(HEARD.length - 1, i)); HEARD.forEach((h, n) => rows.get(h.id)!.classList.toggle('at', n === at)); }
function judge(h: Heard, v: 'keep' | 'redo' | 'cut'): void { const a = of(h.id); a.v = a.v === v ? undefined : v; paint(h); }
function paint(h: Heard): void {
  const a = of(h.id), row = rows.get(h.id)!; row.dataset.v = a.v ?? ''; row.querySelectorAll<HTMLButtonElement>('[data-j]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.j === a.v)));
  row.querySelectorAll<HTMLButtonElement>('[data-why]').forEach((b) => b.setAttribute('aria-pressed', String(a.why.includes(b.dataset.why!)))); row.querySelector<HTMLElement>('.why')!.hidden = a.v !== 'redo';
  localStorage.setItem(KEY, JSON.stringify(answers)); const voices = (f: (v?: string) => boolean) => HEARD.filter((q) => f(of(q.id).v)).flatMap(voicesOf), t: Trying = { keep: voices((v) => v === 'keep'), out: voices((v) => v === 'cut' || v === 'redo') }; localStorage.setItem(TRYING, JSON.stringify(t)); tally();
}
let group = '';
for (const h of HEARD) {
  if (h.group !== group) { group = h.group; list.append(el('h2', '', group)); }
  const row = list.appendChild(el('section', 'row')), go = row.appendChild(el('button', 'play', '▶')), what = row.appendChild(el('div', 'what')), pick = row.appendChild(el('div', 'pick')), why = row.appendChild(el('div', 'why')); rows.set(h.id, row);
  go.setAttribute('aria-label', `Listen: ${h.name}`); go.onclick = () => play(h); what.append(el('b', '', h.name), el('span', '', h.when)); if (!h.ok) what.append(el('i', h.tip ? 'yes' : '', h.tip ? 'Claude would keep it' : 'Claude would remove it'));
  for (const [v, t] of [['keep', 'Keep'], ['cut', 'Remove'], ['redo', 'Redo']] as const) { const b = pick.appendChild(el('button', v, t)); b.dataset.j = v; b.onclick = () => { select(HEARD.indexOf(h)); judge(h, v); }; }
  for (const w of WHY) { const b = why.appendChild(el('button', '', w)); b.dataset.why = w; b.onclick = () => { const a = of(h.id); a.why = a.why.includes(w) ? a.why.filter((q) => q !== w) : [...a.why, w]; paint(h); }; }
  const note = why.appendChild(el('input')); note.placeholder = 'In your words: what should it sound like?'; note.setAttribute('aria-label', `Note: ${h.name}`); note.value = of(h.id).note; note.oninput = () => { of(h.id).note = note.value; localStorage.setItem(KEY, JSON.stringify(answers)); };
}
const foot = document.body.appendChild(el('footer')), count = foot.appendChild(el('span')), rest = foot.appendChild(el('button', 'cut', 'Remove all the rest')), copy = foot.appendChild(el('button', 'copy', 'Copy my verdict'));
const todo = () => HEARD.filter((h) => !h.ok);
function tally(): void { VIEWS.forEach(([v, t], i) => { views.children[i].textContent = `${t} (${HEARD.filter((h) => v === 'all' || active(h) === (v === 'on')).length})`; }); const n = todo().filter((h) => of(h.id).v).length, kept = todo().filter((h) => of(h.id).v === 'keep').length; count.textContent = `${n} of ${todo().length} judged · ${kept} kept`; }
rest.onclick = () => { for (const h of todo()) if (!of(h.id).v) { of(h.id).v = 'cut'; paint(h); } };
const report = () => { const line = (h: Heard) => { const a = of(h.id), d = [...a.why, a.note.trim()].filter(Boolean).join(', '); return `- ${h.name}${d ? `: ${d}` : ''}`; }, by = (v?: string) => HEARD.filter((h) => (of(h.id).v ?? (h.ok ? 'keep' : undefined)) === v); return `My verdict on the sounds\n\nTo redo:\n${by('redo').map(line).join('\n') || '- none'}\n\nTo keep:\n${by('keep').map(line).join('\n') || '- none'}\n\nTo remove:\n${by('cut').map(line).join('\n') || '- none'}\n\nNot judged:\n${by(undefined).map(line).join('\n') || '- none'}`; };
copy.onclick = async () => { try { await navigator.clipboard.writeText(report()); copy.textContent = 'Copied, paste it into the conversation'; } catch { prompt('Copy this text:', report()); } setTimeout(() => { copy.textContent = 'Copy my verdict'; }, 3500); };
HEARD.forEach(paint); show('on');

addEventListener('keydown', (e) => {
  if (e.target instanceof HTMLInputElement || e.ctrlKey || e.metaKey) return; const h = HEARD[at], step = e.code === 'ArrowDown' || e.code === 'ArrowRight' ? 1 : e.code === 'ArrowUp' || e.code === 'ArrowLeft' ? -1 : 0;
  if (step) { e.preventDefault(); const l = seen(), i = l.indexOf(h); play(l[Math.max(0, Math.min(l.length - 1, i + step))]); rows.get(HEARD[at].id)!.scrollIntoView({ block: 'center' }); }
  else if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) play(h); } else if (e.code === 'KeyK') judge(h, 'keep'); else if (e.code === 'KeyX') judge(h, 'cut'); else if (e.code === 'KeyR') judge(h, 'redo');
});

/** Loudness of each sound, rendered without speakers: loudest tenth of a second in dB, what a small speaker keeps of it, and its share above 2.5 kHz. */
async function measure() {
  const out: { id: string; db: number; small: number; sharp: number }[] = [], real = window.setTimeout, R = 44100;
  const level = (x: Float32Array) => { const w = R / 10; let best = 0; for (let i = 0; i + w < x.length; i += 1102) { let e = 0; for (let k = 0; k < w; k++) e += x[i + k] ** 2; best = Math.max(best, e / w); } return Math.round(100 * Math.log10(best + 1e-12)) / 10; };
  for (const h of HEARD) {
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
