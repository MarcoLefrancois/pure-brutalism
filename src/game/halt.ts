import type { Match } from '../core/match';
import { best, rows, type Line, type Tally } from '../core/tally';
import { CLUBS } from '../core/squads';
import { PLAYABLE } from '../core/invited';
import { PLAYS, figure, mottoOf } from './versus';
import { badge } from './crest';
import { Stick, actionOf, moves, type Action, type Setting } from './menu';
import { isWoman } from '../core/women';

const $ = (id: string) => document.getElementById(id)!;
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };
type Page = 'root' | 'settings' | 'controls' | 'restart' | 'quit' | 'final' | 'drills' | 'yellow' | 'purple';
type Item = { name: string; act?: () => void; setting?: Setting; /** The way out of this page: at the foot of the screen, as everywhere. */ back?: boolean; /** On the page of the result: where B goes on to. */ next?: boolean; /** A line under the name. */ says?: string; /** What is already done there, at the end of the line. */ state?: string; done?: boolean };
/** `season`: leaving goes back to the table. `watching`: nobody plays, so there is no bench to call, unless it is `led`: my own match of the season, with my bench. */
export interface Scene { match: Match; tally: Tally; season: boolean; watching: boolean; led: boolean; /** Two clubs in yellow and purple, and the answer once they have been named. */ blind?: { answer?: { title: string; note: string } }; /** A word under the result. */ note?: string; /** The number of a newer version of the game. */ update?: string; /** No score here, only drills. */ training?: { drills: { name: string; done: boolean }[]; at: number } }
interface Told { /** The list of CONTROLS, as it stands. */ controls(): Setting[]; /** CONTROLS opens. */ keys(): void; /** Is this the key that pauses? */ pauses(code: string): boolean; tick(): void; press(): void; resume(): void; bench(): void; restart(): void; /** Another match to watch, with two clubs out of the hat. */ random(): void; /** As it stands now. */ scene(): Scene; /** Which clubs the yellow and the purple side were, for the person: a blind test asks before it tells. */ call(said: [number, number]): void; leave(): void; onward(): void; title(): void; /** Loads the newer version. */ update(): void; drill(index: number): void }

/** The match stops here: the pause and, after the last whistle, the result. One list on the left, the match in numbers on the right. */
export class Halt {
  on = false; private page: Page = 'root'; private at = 0; private since = 0; private items: Item[] = []; private buttons: HTMLElement[] = []; private s!: Scene; private yellow = -1; private readonly stick = new Stick();
  constructor(private readonly settings: Setting[], private readonly told: Told) {}
  get final(): boolean { return this.on && (this.page === 'final' || (!!this.s.blind && this.over)); }
  private get over(): boolean { return this.s.match.phase === 'over'; }

  pause(s: Scene): void { this.show(s, 'root'); }
  /** Asks first, straight from the match. */
  restart(s: Scene): void { this.show(s, 'restart'); }
  finish(s: Scene): void { this.show(s, s.blind && !s.blind.answer ? 'yellow' : 'final'); }
  private show(s: Scene, page: Page): void { this.s = s; this.on = true; this.since = performance.now(); this.stick.arm(); $('halt').hidden = false; this.board(); this.go(page); }
  close(): void { this.on = false; $('halt').hidden = true; }

  /** Named: the page of the result, with the answer. */
  private name(purple: number): void { this.told.call([this.yellow, purple]); this.s = this.told.scene(); this.go('final'); }

  private go(page: Page, at = 0): void {
    this.page = page; this.at = at; const t = this.told, { season, watching, led, match } = this.s, back = (from: number) => () => this.go('root', from), [a, b] = match.score;
    const school = this.s.training, blind = this.s.blind, settings: Item[] = [{ name: 'SETTINGS', act: () => this.go('settings') }, { name: 'CONTROLS', act: () => { t.keys(); this.go('controls'); } }];
    const root: Item[] = school ? [{ name: 'RESUME', act: t.resume }, { name: 'DRILLS', act: () => this.go('drills', school.at) }, { name: 'START OVER', act: t.restart }, ...settings, { name: 'QUIT TRAINING', act: t.leave }] : [
      { name: 'RESUME', act: t.resume }, ...((watching && !led) || !match.bench[0].length ? [] : [{ name: 'BENCH', act: t.bench }]),
      ...(blind && !blind.answer ? [{ name: 'NAME THE CLUBS', act: () => this.go('yellow') }] : []),
      ...settings, ...(blind ? [] : [{ name: 'RESTART MATCH', act: () => this.go('restart') }]), { name: 'QUIT MATCH', act: () => this.go('quit') },
    ], place = (name: string) => root.findIndex((i) => i.name === name);
    this.items = page === 'root' ? root
      : page === 'settings' ? [...this.settings.map((setting) => ({ name: setting.name, setting })), { name: 'BACK', back: true, act: back(place('SETTINGS')) }]
      : page === 'drills' ? [...school!.drills.map((d, i) => ({ name: d.name.toUpperCase(), state: this.stands(i), done: d.done, act: () => t.drill(i) })), { name: 'BACK', back: true, act: back(place('DRILLS')) }]
      : page === 'controls' ? [...t.controls().map((setting) => ({ name: setting.name, setting })), { name: 'BACK', back: true, act: back(place('CONTROLS')) }]
      : page === 'restart' ? [{ name: 'KEEP PLAYING', back: true, act: t.resume }, { name: 'RESTART', act: t.restart }]
      : page === 'quit' ? [{ name: 'KEEP PLAYING', back: true, act: t.resume }, { name: 'QUIT', act: t.leave }]
      : page === 'yellow' || page === 'purple' ? [...CLUBS.map((c, i) => ({ name: c.short, says: PLAYS[c.short], i })).filter(({ i }) => page === 'yellow' || i !== this.yellow).map(({ i, ...c }) => ({ ...c, act: () => { if (page === 'purple') this.name(i); else { this.yellow = i; this.go('purple'); } } })), page === 'yellow' && this.over ? { name: 'MAIN MENU', back: true, act: t.title } : { name: 'BACK', back: true, act: () => this.back() }]
      : blind ? [{ name: 'ANOTHER BLIND TEST', act: t.random }, ...(this.over ? [] : [{ name: 'WATCH THE REST', next: true, act: t.resume }]), { name: 'MAIN MENU', next: this.over, act: t.title }]
      : season ? [{ name: 'CONTINUE', next: true, act: t.onward }] : [{ name: watching ? 'WATCH ANOTHER' : 'REMATCH', act: t.restart }, ...(watching ? [{ name: 'WATCH RANDOM CLUBS', act: t.random }] : []), { name: 'MAIN MENU', next: true, act: t.title }, ...(this.s.update ? [{ name: 'GET NEW VERSION', act: t.update }] : [])];
    $('halt').dataset.page = page;
    $('halt-title').textContent = { root: 'PAUSED', drills: 'DRILLS', settings: 'SETTINGS', controls: 'CONTROLS', restart: 'RESTART?', quit: 'QUIT?', yellow: 'WHO IS YELLOW?', purple: 'WHO IS PURPLE?', final: blind?.answer ? blind.answer.title : a === b ? 'DRAW' : watching && !led ? `${match.squads[a > b ? 0 : 1].short} WIN` : a > b ? 'VICTORY' : 'DEFEAT' }[page];
    const won = page === 'final' && !blind && a !== b ? PLAYABLE.findIndex((c) => c.short === match.squads[a > b ? 0 : 1].short) : -1;
    $('halt-note').textContent = page === 'restart' ? 'This match starts again from the kick-off. The score is lost.' : page === 'quit' ? (season && watching && !led ? 'You go back to the season. The final is not lost: it waits for you, from the kick-off.' : season ? 'You go back to the season. This match does not count: it waits for you, from the kick-off.' : 'You go back to the main menu. The score is lost.') : page === 'final' ? [blind?.answer?.note, won >= 0 && mottoOf(won), this.s.note, this.s.update && `Version ${this.s.update} of the game is out${season ? ': it waits for you on the main menu' : ''}.`].filter(Boolean).join(' ') : '';
    this.buttons = this.items.map((i, n) => {
      const b = document.createElement('button'), go = !n && ['root', 'final'].includes(page); b.className = go ? 'btn-primary' : n && (page === 'restart' || page === 'quit') ? 'btn-danger' : i.back ? 'btn-secondary back' : 'btn-secondary'; b.append(el('b', i.name)); if (i.says) { b.append(el('small', i.says)); b.insertAdjacentHTML('beforeend', figure(CLUBS.findIndex((c) => c.short === i.name))); } if (i.setting) b.append(el('span', i.setting.value())); if (i.state) b.append(el('span', i.state, i.done ? 'state done' : 'state'));
      b.onclick = () => { if (!this.ready) return; this.at = n; if (i.setting?.ok) i.setting.ok(); else if (i.setting) this.change(1); else { t.press(); i.act!(); } }; b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.move(n); }; return b;
    });
    $('halt-list').replaceChildren(...this.buttons.filter((_, n) => !this.items[n].back)); const foot = this.buttons.filter((_, n) => this.items[n].back); $('halt-foot').replaceChildren(...foot); $('halt-foot').hidden = !foot.length;
    this.mark(); $('halt-body').replaceChildren(...(page === 'controls' ? this.keys() : page === 'drills' ? [] : school ? [this.drills()] : this.numbers()));
  }
  /** A thumb still hammering the shot at the whistle must not wave the result away. */
  private get ready(): boolean { return performance.now() - this.since > (this.final ? 500 : 120); }
  private mark(): void { const l = this.buttons; l.forEach((b, i) => b.classList.toggle('on', i === this.at)); l[this.at].focus({ preventScroll: true }); l[this.at].scrollIntoView({ block: 'nearest' }); }
  private move(n: number): void { if (n === this.at) return; this.at = n; this.told.tick(); this.mark(); }
  /** The list of CONTROLS changed under the hand: the same line stays chosen. */
  paint(): void { if (this.on && this.page === 'controls') this.go('controls', Math.min(this.at, this.told.controls().length)); }
  private change(step: number): void { const s = this.items[this.at].setting!; s.change(step); this.buttons[this.at].querySelector('span')!.textContent = s.value(); this.told.tick(); }

  private board(): void {
    const m = this.s.match, sec = Math.max(0, Math.ceil(m.clock / 60)), side = (t: 0 | 1) => { const d = el('div', '', t ? 'b' : 'a'); d.append(el('span', m.squads[t].short), el('strong', String(m.score[t]))); return badge(d, m.squads[t].short); };
    $('halt-score').replaceChildren(side(0), el('i', m.phase === 'over' ? (m.half === 3 ? 'After overtime' : 'Full time') : m.phase === 'half' ? 'Half time' : `${m.half === 3 ? 'Overtime' : m.half === 2 ? '2nd half' : '1st half'} ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`), side(1));
  }
  private numbers(): HTMLElement[] {
    const { match: m, tally: t } = this.s, out: HTMLElement[] = [], who = (l: { name?: string; number?: number }) => l.name ?? (l.number ? `Number ${l.number}` : 'Own goal');
    const did = (l: Line) => ([[l.goals, 'goal'], [l.saves, 'save'], [l.broke, 'man put out', 'men put out'], [l.won, 'ball won', 'balls won'], [l.hits, 'hit']] as [number, string, string?][]).filter(([n]) => n).slice(0, 3).map(([n, one, many]) => `${n} ${n > 1 ? many ?? `${one}s` : one}`).join(', ');
    const top = this.page === 'final' && this.over ? best(t, m.score) : undefined;
    if (top) { const d = el('div', '', `best panel-steel ${top.team ? 'b' : 'a'}`); d.append(el('span', isWoman(top.name) ? 'Woman of the match' : 'Man of the match'), el('b', who(top)), el('span', did(top))); out.push(d); }
    const table = el('div', '', 'rows panel-steel');
    for (const r of rows(t)) {
      const [a, b] = r.of, all = a + b, d = el('div', '', !all ? 'none' : a > b ? 'more-a' : b > a ? 'more-b' : ''), bar = el('i'), show = (n: number) => (r.percent ? `${n}%` : String(n));
      bar.style.setProperty('--a', String(all ? a / all : 0.5)); d.append(el('b', show(a)), el('span', r.name), el('b', show(b)), bar); table.append(d);
    }
    out.push(table);
    if (t.goals.length) {
      const l = el('div', '', 'goals');
      for (const team of [0, 1] as const) { const c = el('div'); for (const g of t.goals.filter((q) => q.team === team)) c.append(el('p', `${who(g)}, ${g.half === 3 ? 'overtime' : `${g.half === 2 ? '2nd' : '1st'} half ${Math.floor(g.left / 60)}:${String(g.left % 60).padStart(2, '0')}`}`)); l.append(c); }
      out.push(l);
    }
    return out;
  }
  /** How a drill stands. The last one is free play: nothing to reach. */
  private stands(i: number): string { const all = this.s.training!.drills; return i === all.length - 1 ? 'No goal to reach' : all[i].done ? 'Done' : 'To do'; }
  private drills(): HTMLElement { const l = el('div', '', 'drills'), all = this.s.training!.drills; all.forEach((d, i) => { const e = el('div', '', d.done ? 'done' : ''); e.append(el('b', d.name), el('span', this.stands(i))); l.append(e); }); return l; }
  private keys(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#title [data-page="controls"] table')].map((t) => t.cloneNode(true) as HTMLElement); }

  back(): void {
    if (!this.ready) return;
    // B is also the sprint: a little longer than for A before it turns the page of a result.
    if (this.page === 'final') { if (performance.now() - this.since > 1200) this.buttons[this.items.findIndex((i) => i.next)]?.click(); return; }
    if (this.page === 'purple') { this.told.tick(); this.go('yellow', this.yellow); return; }
    // The match is over: nobody has to name the clubs to get out. As on a result, B waits a little.
    if (this.page === 'yellow') { if (!this.over) { this.told.tick(); this.go('root', 1); } else if (performance.now() - this.since > 1200) this.buttons[this.items.findIndex((i) => i.back)]?.click(); return; }
    // The button at the foot says KEEP PLAYING: B does what it says.
    if (this.page === 'restart' || this.page === 'quit') { this.buttons[0].click(); return; }
    if (this.page === 'root') { this.told.press(); this.told.resume(); return; }
    this.told.tick(); const name = { drills: 'DRILLS', settings: 'SETTINGS', controls: 'CONTROLS' }[this.page]; this.go('root'); this.at = Math.max(0, this.items.findIndex((i) => i.name === name)); this.mark();
  }
  act(a: Action): void {
    const n = this.items.length;
    if (a === 'up' || a === 'down') this.move((this.at + (a === 'up' ? n - 1 : 1)) % n);
    else if (a === 'back') this.back(); else if (a === 'ok') this.buttons[this.at].click(); else if (this.items[this.at].setting) this.change(a === 'left' ? -1 : 1);
  }
  key(e: KeyboardEvent): void {
    if (this.told.pauses(e.code) && !moves(e.code)) { if (!e.repeat && !this.final && this.ready) { this.told.press(); this.told.resume(); } return; }
    if (e.repeat && e.code === 'Escape') return; const a = actionOf(e); if (a) this.act(a);
  }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
