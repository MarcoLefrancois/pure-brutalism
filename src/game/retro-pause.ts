import { cancel, canLeave, closest, order } from '../core/coach';
import { ENERGY, replan, type Match, type Player } from '../core/match';
import { shirtOf } from '../core/squads';
import { defaultTactics, type Tactics } from '../core/tactics';
import { LABELS, type Device } from './bindings';
import type { Keys } from './keys';
import { actionOf, moves, Stick, type Action, type Setting } from './menu';
import { tradeDiff } from './trade';

/** The pause of the flat games: one list at a time, for a remote, a gamepad or a keyboard. The pages of halt.ts and changes.ts, without what they need of the 3D game. */
export type Page = 'root' | 'settings' | 'controls' | 'restart' | 'clubs' | 'bench' | 'on' | 'half' | 'final';
interface Row { name: string; value?: () => string; /** Pressed. */ ok: () => void; /** Left and right. */ turn?: (step: number) => void; /** Amber goes ahead, red loses something. */ tone?: 'go' | 'danger'; /** What is left of him, 0 to 1. */ energy?: number }
export interface Told { match(): Match; settings: Setting[]; keys: Keys; /** What the person holds: CONTROLS opens on it. */ hand(): Device; /** Is it the button of the pause, or of the bench, as chosen in CONTROLS? */ pauses(code: string): boolean; benches(code: string): boolean; tick(): void; press(): void; resume(): void; again(): void; clubs(): void }

const PLAN: { name: string; key: 'formation' | 'strategy' | 'trailing'; of: [string, string][] }[] = [
  { name: 'Formation', key: 'formation', of: [['compact-zone', 'Zone'], ['man-to-man', 'Man'], ['trap-counter', 'Trap']] },
  { name: 'Strategy', key: 'strategy', of: [['balanced', 'Balanced'], ['tempo', 'Tempo'], ['pack-press', 'Press']] },
  { name: 'Trailing', key: 'trailing', of: [['hold-shape', 'Hold'], ['unleash-pack', 'Unleash'], ['direct-play', 'Direct']] },
];
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };
const man = (p: { number: number; back?: number; name?: string; role: string }) => `${shirtOf(p)} ${p.name ?? p.role}`;

export class Pause {
  on = false; page: Page = 'root'; private at = 0; private since = 0; /** Where BENCH was opened from: nothing is the match itself. */ private from?: Page; private off = -1;
  private rows: Row[] = []; private buttons: HTMLElement[] = []; private readonly stick = new Stick(); private readonly box = el('section'); private readonly head = el('h1'); private readonly note = el('p'); private readonly list = el('div', '', 'list');
  constructor(private readonly told: Told) { this.box.id = 'pause'; this.box.hidden = true; this.box.append(this.head, this.note, this.list); document.body.append(this.box); }

  open(page: Page): void { this.on = true; this.from = undefined; this.stick.arm(); this.box.hidden = false; this.go(page); }
  close(): void { this.on = false; this.box.hidden = true; }
  /** Seconds this page has been up. */
  get age(): number { return (performance.now() - this.since) / 1000; }
  /** A thumb still hammering the shot when the half ends must not wave the page away. */
  private get ready(): boolean { return this.age > (this.page === 'half' || this.page === 'final' ? 0.6 : 0.12); }

  private lines(): Row[] {
    const t = this.told, m = t.match(), to = (page: Page, from?: string) => ({ ok: () => { t.press(); this.go(page, from); } }), back: Row = { name: 'BACK', ok: () => this.back() }, resume = { tone: 'go' as const, ok: () => { t.press(); t.resume(); } };
    const set = (s: Setting): Row => ({ name: s.name, value: () => s.value(), ok: () => { if (s.ok) s.ok(); else { s.change(1); t.tick(); this.paint(); } }, turn: (step) => { s.change(step); t.tick(); this.paint(); } });
    switch (this.page) {
      case 'root': return [{ name: 'RESUME', ...resume }, ...(m.bench[0].length ? [{ name: 'BENCH', ok: () => { t.press(); this.from = 'root'; this.go('bench'); } }] : []), { name: 'CONTROLS', ok: () => { t.press(); t.keys.open(t.hand()); this.go('controls'); } }, { name: 'SETTINGS', ...to('settings') }, { name: 'RESTART MATCH', ...to('restart') }, { name: 'CHANGE CLUBS', ...to('clubs') }];
      case 'settings': return [...t.settings.map(set), back];
      // One camera here: its button would do nothing.
      case 'controls': return [...t.keys.rows().filter((s) => s.name !== LABELS.camera).map(set), back];
      case 'restart': return [{ name: 'KEEP PLAYING', ...resume }, { name: 'RESTART', tone: 'danger', ok: () => { t.press(); t.again(); } }];
      case 'clubs': return [{ name: 'KEEP PLAYING', ...resume }, { name: 'CHANGE CLUBS', tone: 'danger', ok: () => { t.press(); t.clubs(); } }];
      case 'final': return [{ name: 'REMATCH', tone: 'go', ok: () => { t.press(); t.again(); } }, { name: 'CHANGE CLUBS', ok: () => { t.press(); t.clubs(); } }];
      case 'on': { const p = m.players[this.off], best = closest(m, p); return [...[...m.bench[0]].sort((a, b) => +(b === best) - +(a === best)).map((q): Row => {
        const taken = m.swaps[0].find((s) => s.on === q.number), d = tradeDiff(p, q);
        return { name: man(q), value: () => `${q.role} · ${taken ? `on for ${man(m.players[taken.out])}` : d.map((x) => `${x.value > 0 ? '+' : '−'}${Math.abs(x.value)} ${x.key}`).join('  ') || 'same profile'}`, ok: () => { if (order(m, 0, { out: p.id, on: q.number })) { t.press(); this.go(this.bench, man(p)); } else t.tick(); } };
      }), back]; }
      default: { // The bench, during the match or at half time.
        const half = this.page === 'half', done: Row = { name: half ? 'SECOND HALF' : this.from ? 'BACK' : 'PLAY ON', tone: 'go', ok: () => (half ? resume.ok() : this.back()) }, now: Tactics = m.squads[0].tactics ?? defaultTactics(m.squads[0].style);
        const men = m.bench[0].length ? m.players.filter((p) => p.team === 0 && canLeave(m, p)) : [];
        const plan = half ? PLAN.map(({ name, key, of }): Row => { const i = Math.max(0, of.findIndex(([v]) => v === now[key])), turn = (step: number) => { replan(m, 0, { ...now, [key]: of[(i + step + of.length) % of.length][0] } as Tactics); t.tick(); this.go('half', name); }; return { name, value: () => of[i][1], ok: () => turn(1), turn }; }) : [];
        return [done, ...men.map((p): Row => { const s = m.swaps[0].find((q) => q.out === p.id), on = m.bench[0].find((q) => q.number === s?.on); return { name: man(p), energy: p.energy / ENERGY.full, value: () => (on ? `→ ${man(on)}` : `${p.role}${p.hurt ? ' · hurt' : ''}`), ok: () => { t.press(); if (s) { cancel(m, 0, p.id); this.go(this.page, man(p)); } else { this.off = p.id; this.go('on'); } } }; }), ...plan];
      }
    }
  }
  /** The page the list of reserves goes back to. */
  private bench: Page = 'bench';
  private words(): [string, string] {
    const m = this.told.match(), [a, b] = m.score, score = `${m.squads[0].short} ${a} – ${b} ${m.squads[1].short}`, sub = `A reserve enters at ${ENERGY.full} and stays on.`;
    return ({
      root: ['PAUSED', score], settings: ['SETTINGS', 'Left and right to change.'], controls: ['CONTROLS', 'Choose a line, then press the button you want.'],
      restart: ['RESTART?', 'This match starts again from the kick-off. The score is lost.'], clubs: ['CHANGE CLUBS?', 'This match is over if you leave it.'],
      bench: ['WHO GOES OFF?', `Changes happen at the next stoppage. ${sub}`], half: ['HALF TIME', `${score}. +${ENERGY.rest} rest for those who stay. ${sub}`],
      on: ['WHO COMES ON?', this.off >= 0 ? `For ${man(m.players[this.off] as Player)}` : ''], final: [a === b ? 'DRAW' : `${m.squads[a > b ? 0 : 1].short} WIN`, score],
    } satisfies Record<Page, [string, string]>)[this.page];
  }
  /** `on`: the name of the line to stand on. */
  private go(page: Page, on?: string): void {
    if (page !== this.page || !this.buttons.length) this.since = performance.now(); if (page === 'bench' || page === 'half') this.bench = page;
    this.page = page; this.box.dataset.page = page; this.rows = this.lines(); this.at = Math.max(0, this.rows.findIndex((q) => q.name === on)); const [head, note] = this.words(); this.head.textContent = head; this.note.textContent = note;
    this.buttons = this.rows.map((q, i) => { const b = el('button'); b.tabIndex = -1; if (q.tone) b.dataset.tone = q.tone; b.append(el('b', q.name)); if (q.value) b.append(el('span', q.value())); if (q.energy !== undefined) { const e = el('i'); e.style.setProperty('--left', q.energy.toFixed(2)); e.dataset.state = q.energy * ENERGY.full < ENERGY.low ? 'low' : q.energy * ENERGY.full < ENERGY.tires ? 'tired' : ''; b.append(e); } b.onclick = () => { if (this.ready) { this.at = i; q.ok(); } }; return b; });
    this.list.replaceChildren(...this.buttons); this.mark();
  }
  private mark(): void { this.buttons.forEach((b, i) => b.classList.toggle('on', i === this.at)); this.buttons[this.at]?.scrollIntoView({ block: 'nearest' }); }
  /** A value changed, or a button was taken: the same line stays chosen. */
  paint(): void { if (this.on) { const at = this.at; this.go(this.page); this.at = Math.min(at, this.rows.length - 1); this.mark(); } }
  back(): void {
    if (!this.ready) return; const t = this.told;
    if (this.page === 'final') { t.press(); t.clubs(); } else if (this.page === 'on') { t.tick(); this.go(this.bench, man(t.match().players[this.off])); }
    else if (this.page === 'root' || this.page === 'half' || (this.page === 'bench' && !this.from)) { t.press(); t.resume(); }
    else { t.tick(); this.go('root', { bench: 'BENCH', settings: 'SETTINGS', controls: 'CONTROLS', restart: 'RESTART MATCH', clubs: 'CHANGE CLUBS' }[this.page]); }
  }
  act(a: Action): void {
    const n = this.rows.length, q = this.rows[this.at];
    if (a === 'up' || a === 'down') { this.at = (this.at + (a === 'up' ? n - 1 : 1)) % n; this.told.tick(); this.mark(); }
    else if (a === 'back') this.back(); else if (a === 'ok') { if (this.ready) q.ok(); } else q.turn?.(a === 'left' ? -1 : 1);
  }
  /** The button of the pause, pressed again. */
  again(): void { if (this.page !== 'final' && this.ready) { this.told.press(); this.told.resume(); } }
  key(e: KeyboardEvent): void { if ((this.told.pauses(e.code) || (this.told.benches(e.code) && this.page === 'bench')) && !moves(e.code)) { if (!e.repeat) this.again(); return; } const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
