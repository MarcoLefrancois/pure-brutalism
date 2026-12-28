import './retro-front.css';
import type { Squad } from '../core/squads';
import { FLAT, SUITS } from './retro-clubs';

/** What both flat games show before a match: your club, then the other one. Arrows and OK are enough, which is all a television has. */

// A television sends the arrows and OK with a name but no code, and the controls read codes. First of all listeners: this file is imported before the game listens.
for (const type of ['keydown', 'keyup'] as const) addEventListener(type, (e) => { if (e.code || !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter'].includes(e.key)) return; e.stopImmediatePropagation(); e.preventDefault(); dispatchEvent(new KeyboardEvent(type, { code: e.key, key: e.key, repeat: e.repeat })); }, true);

export interface Chosen { pair: readonly [Squad, Squad]; /** Nobody chose: the two clubs play alone. */ alone: boolean }
const WIDE = 6, KEPT = 'retro-clubs', /** Seconds without a button before two clubs play alone. */ IDLE = 40;
const KEYS: Record<string, number | 'ok' | 'back'> = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1, ArrowUp: -WIDE, KeyW: -WIDE, ArrowDown: WIDE, KeyS: WIDE, Enter: 'ok', Space: 'ok', NumpadEnter: 'ok', Escape: 'back', Backspace: 'back' };
/** The square an arrow leads to; it stays where it is at the edges. Down to a row that is too short, it takes the last one. */
export const toward = (at: number, by: number, count: number): number => { const to = by === WIDE && at + by >= count && Math.floor(at / WIDE) < Math.floor((count - 1) / WIDE) ? count - 1 : at + by; return to < 0 || to >= count || (Math.abs(by) === 1 && Math.floor(to / WIDE) !== Math.floor(at / WIDE)) ? at : to; };

const page = document.createElement('div'); page.id = 'choice'; page.hidden = true;
page.innerHTML = `<h1></h1><div class="clubs">${FLAT.map((c) => `<button type="button" tabindex="-1" style="--c:${SUITS[c.short].light}"><img alt="" src="${import.meta.env.BASE_URL}logos/${c.short.toLowerCase()}.webp">${c.short}</button>`).join('')}</div><div class="versus"><p></p><b>VS</b><p></p></div><div class="help"></div>`;
document.body.append(page);
const tiles = [...page.querySelectorAll('button')], [left, right] = page.querySelectorAll('p'), title = page.querySelector('h1')!, help = page.querySelector<HTMLElement>('.help')!;
let last: [number, number] = [0, FLAT.length - 1]; try { const l = JSON.parse(localStorage.getItem(KEPT) ?? '') as [number, number]; if (l.length === 2 && l[0] !== l[1] && l.every((i) => FLAT[i])) last = l; } catch { /* the first time */ }

/** The first of the two choices is on screen: nothing to go back to. */
export const first = (): boolean => !page.hidden && page.dataset.step === 'yours';
/** Shows the clubs until two are chosen. `any`: at each button; `moved` and `taken`: for the sounds. */
export function choose(on: { any: () => void; moved: () => void; taken: () => void }): Promise<Chosen> {
  return new Promise((done) => {
    let mine = -1, at = last[0], idle = 0, before = new Set<string>(); page.hidden = false;
    const words = (i: number) => { const c = FLAT[i]; return `<span style="color:${SUITS[c.short].light}">${c.club}</span><small>${c.synergy ?? ''}</small>`; };
    const show = () => {
      page.dataset.step = mine < 0 ? 'yours' : 'theirs'; title.textContent = mine < 0 ? 'YOUR CLUB' : 'YOUR OPPONENT'; tiles.forEach((t, i) => { t.classList.toggle('on', i === at); t.classList.toggle('mine', i === mine); });
      left.innerHTML = words(mine < 0 ? at : mine); right.innerHTML = mine < 0 || at === mine ? '' : words(at); help.textContent = mine < 0 ? 'ARROWS TO MOVE, OK TO CHOOSE' : at === mine ? 'OK TO CHANGE YOUR CLUB' : 'OK TO START';
    };
    const leave = (pair: [number, number], alone: boolean) => { stop.abort(); clearInterval(pads); page.hidden = true; done({ pair: [FLAT[pair[0]], FLAT[pair[1]]], alone }); };
    const act = (what: number | 'ok' | 'back') => {
      idle = 0; on.any(); if (typeof what === 'number') { const to = toward(at, what, tiles.length); if (to !== at) { at = to; on.moved(); show(); } return; }
      if (what === 'back' || at === mine) { if (mine >= 0) { at = mine; mine = -1; on.moved(); show(); } return; }
      on.taken(); if (mine < 0) { mine = at; at = last[1] === mine ? (mine + 1) % tiles.length : last[1]; show(); return; }
      last = [mine, at]; try { localStorage.setItem(KEPT, JSON.stringify(last)); } catch { /* no room: asked again next time */ } leave(last, false);
    };
    const stop = new AbortController(), o = { signal: stop.signal, capture: true };
    addEventListener('keydown', (e) => { const k = KEYS[e.code]; if (!e.code || k === undefined || e.ctrlKey || e.altKey || e.metaKey) return; e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat || typeof k === 'number') act(k); }, o);
    tiles.forEach((t, i) => t.addEventListener('click', () => { at = i; act('ok'); }, o));
    const pads = setInterval(() => {
      if (!document.hidden && (idle += 0.05) > IDLE) { const a = Math.floor(Math.random() * tiles.length); leave([a, (a + 1 + Math.floor(Math.random() * (tiles.length - 1))) % tiles.length], true); return; }
      const down = new Set<string>(); for (const p of navigator.getGamepads()) if (p) { const b = (i: number) => p.buttons[i]?.pressed, [x = 0, y = 0] = p.axes; if (b(14) || x < -0.6) down.add('ArrowLeft'); if (b(15) || x > 0.6) down.add('ArrowRight'); if (b(12) || y < -0.6) down.add('ArrowUp'); if (b(13) || y > 0.6) down.add('ArrowDown'); if (b(0) || b(9)) down.add('Enter'); if (b(1)) down.add('Escape'); }
      const was = before; before = down; for (const k of down) if (!was.has(k)) { act(KEYS[k]); if (stop.signal.aborted) return; }
    }, 50);
    // What is still held from the match does not choose.
    before = new Set(Object.keys(KEYS)); show();
  });
}
