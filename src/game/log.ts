import { FAULTS, totals, type Entry, type Fault } from '../core/watch-log';
import { PLAYABLE } from '../core/invited';
import { actionOf, Stick, type Action } from './menu';
import type { Question } from './ask';
import { lineOf, readThrows, THROWS } from './throw-log';
import { brokeAs, PLAYED, ranAs, readPlayed } from './played-log';

const KEY = 'pure-brutalism-watch-log', MOST = 1000;
const $ = (id: string) => document.getElementById(id)!;
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };
const pair = (v: unknown) => Array.isArray(v) && v.length === 2;
const whole = (e: Entry): boolean => !!e && typeof e.seed === 'number' && typeof e.at === 'string' && pair(e.clubs) && pair(e.score) && Array.isArray(e.faults) && !!e.numbers && typeof e.numbers === 'object' && Object.values(e.numbers).every(pair);

/** The matches watched in this browser, oldest first. Whatever cannot be read is left out. */
export function read(): Entry[] { try { const l: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(l) ? l.filter(whole) : []; } catch { return []; } }
/** False when the browser keeps nothing: private window, or no room left. */
export function write(e: Entry): boolean { try { localStorage.setItem(KEY, JSON.stringify([...read(), e].slice(-MOST))); return true; } catch { return false; } }

const clock = (f: Fault) => `${f.half === 3 ? 'overtime' : f.half === 2 ? '2nd half' : '1st half'} ${Math.floor(f.left / 60)}:${String(f.left % 60).padStart(2, '0')}`;
const told = (f: Fault) => `${FAULTS[f.kind] ?? f.kind}${f.who ? `, ${f.who}` : ''}, ${clock(f)}${f.note ? `. ${f.note}` : ''}`;
const cell = (text: string, cls = '') => el('td', text, cls), one = (n: number | undefined) => (n ?? 0).toFixed(1);
const clubOf = (e: HTMLElement, name: string) => { e.dataset.club = String(PLAYABLE.findIndex((c) => c.short === name)); return e; };
export interface Asks { ask(q: Question): void; tick(): void; press(): void; leave(): void }

/** What the matches nobody played add up to, and whatever went wrong in them. */
export class Log {
  private at = 0; private readonly stick = new Stick();
  constructor(private readonly on: Asks, private readonly build: string) {}
  show(): void { this.at = 1; this.stick.arm(); this.draw(); $('log-body').scrollTop = 0; }
  private draw(): void {
    const all = read(), aimed = readThrows(), ran = readPlayed(), kept = [all.length && `${all.length} ${all.length === 1 ? 'match' : 'matches'} watched`, ran.length && `${ran.length} played`, aimed.length && `${aimed.length} aimed ${aimed.length === 1 ? 'throw' : 'throws'}`].filter(Boolean).join(', '), done = all.filter((e) => e.over).length, bad = all.filter((e) => e.faults.length).length, builds = new Set(all.map((e) => e.build)).size, { clubs, fixtures } = totals(all);
    $('log-line').textContent = all.length ? `${done} ${done === 1 ? 'match' : 'matches'} watched to the end. ${bad ? `Something went wrong in ${bad}.` : 'Nothing went wrong.'}${builds > 1 ? ` Played on ${builds} versions of the game.` : ''}` : 'Watch a match to the end and it is written here, on this device only.';
    const body: HTMLElement[] = [];
    if (clubs.length) {
      const t = el('table'), head = el('tr'), names: [string, string][] = [['Club', 'name'], ['Played', ''], ['Won', ''], ['Drawn', 'more'], ['Lost', ''], ['Points', ''], ['Against', ''], ['Ball', 'more'], ['On target', 'more'], ['Saves', 'more'], ['Hits', 'more'], ['Men put out', 'more']];
      head.append(...names.map(([n, c]) => el('th', n, c))); t.append(head);
      for (const [name, s] of clubs) { const r = clubOf(el('tr'), name), n = s.numbers; r.append(cell(name, 'name'), cell(String(s.played)), cell(String(s.won), 'pts'), cell(String(s.drawn), 'more'), cell(String(s.lost)), cell(one(s.points)), cell(one(s.against)), cell(`${Math.round(n.Possession ?? 0)}%`, 'more'), cell(one(n['Shots on target']), 'more'), cell(one(n.Saves), 'more'), cell(one(n.Hits), 'more'), cell(one(n['Men put out']), 'more')); t.append(r); }
      const box = el('section', '', 'panel-steel'); box.append(el('h3', 'Clubs'), t, el('p', 'Points, ball and the rest are averages per match.', 'note')); body.push(box);
    }
    if (all.length) {
      const two = el('div', '', 'two'), left = el('section', '', 'panel-steel'), right = el('section', '', 'panel-steel');
      left.append(el('h3', 'Match-ups'), ...fixtures.map((f) => { const d = el('div', '', 'line'), [a, b] = f.clubs, name = el('b'); name.append(clubOf(el('span', a), a), ' v ', clubOf(el('span', b), b)); d.append(name, el('i', `${f.won[0]} won, ${f.drawn ? `${f.drawn} drawn, ` : ''}${f.won[1]} lost. ${one(f.points[0])} to ${one(f.points[1])}`)); return d; }));
      right.append(el('h3', 'Last matches'), ...all.slice(-30).reverse().map((e) => { const d = el('div', '', 'line'), [a, b] = e.clubs, name = el('b'); name.append(clubOf(el('span', a), a), ` ${e.score[0]} – ${e.score[1]} `, clubOf(el('span', b), b)); d.append(name, el('i', `${new Date(e.at).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' })}${e.over ? '' : ', left before the end'}`), ...e.faults.map((f) => el('em', told(f)))); return d; }));
      two.append(left, right); body.push(two);
    }
    if (ran.length) {
      const box = el('section', '', 'panel-steel'); box.append(el('h3', 'Matches you played'), el('p', 'How smoothly each one ran, and what broke in it.', 'note'), ...ran.slice(-30).reverse().map((r) => { const d = el('div', '', 'line'), [a, b] = r.clubs, name = el('b'); name.append(clubOf(el('span', a), a), ` ${r.score[0]} – ${r.score[1]} `, clubOf(el('span', b), b)); d.append(name, el('i', `${new Date(r.at).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' })}${r.over ? '' : ', left before the end'}. ${ranAs(r)}`), ...r.errors.map((e) => el('em', brokeAs(e)))); return d; })); body.push(box);
    }
    if (aimed.length) {
      const box = el('section', '', 'panel-steel'); box.append(el('h3', 'Your aim, right stick'), el('p', '0° is straight at their goal. Near it, the stick picks a place in the goal, so the two angles differ.', 'note'), ...aimed.slice(-30).reverse().map((t) => { const d = el('div', '', 'line'), [what, how] = lineOf(t); d.append(el('b', what), el('i', how)); return d; })); body.push(box);
    }
    $('log-body').replaceChildren(...body);
    const b = (name: string, act: () => void, cls = '') => { const e = el('button', name, cls) as HTMLButtonElement; e.onclick = () => { this.on.press(); act(); }; e.onpointermove = (p) => { if (p.pointerType === 'mouse') this.mark([...$('log-acts').children].indexOf(e)); }; e.onfocus = () => { const i = [...$('log-acts').children].indexOf(e); if (i >= 0 && i !== this.at) this.mark(i); }; return e; };
    $('log-acts').replaceChildren(b('BACK', () => this.on.leave(), 'btn-secondary back'), ...(kept ? [b('EXPORT', () => this.save(all), 'btn-primary'), b('ERASE', () => this.on.ask({ head: 'Erase the match log?', text: `On this device: ${kept}. Erased, they cannot be brought back. EXPORT keeps a copy.`, go: 'Erase', lost: true, then: () => { try { localStorage.removeItem(KEY); localStorage.removeItem(THROWS); localStorage.removeItem(PLAYED); } catch { /* nothing was kept */ } this.at = 0; this.draw(); } }), 'btn-danger')] : []));
    this.mark(Math.min(this.at, $('log-acts').children.length - 1));
  }
  private mark(i: number): void { this.at = i; const l = [...$('log-acts').children] as HTMLElement[]; l.forEach((e, n) => e.classList.toggle('on', n === i)); l[i]?.focus({ preventScroll: true }); }
  /** One file: every match as it was written, the totals, and what the right stick threw. */
  private save(log: Entry[]): void {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ game: 'PURE BRUTALISM', build: this.build, totals: totals(log), matches: log, played: readPlayed(), throws: readThrows() }, null, 1)], { type: 'application/json' })), a = document.createElement('a');
    a.href = url; a.download = `pure-brutalism-watch-log-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  act(a: Action): void {
    const n = $('log-acts').children.length;
    if (a === 'up' || a === 'down') $('log-body').scrollBy({ top: (a === 'up' ? -1 : 1) * Math.max(80, $('log-body').clientHeight * 0.4) });
    else if (a === 'left' || a === 'right') { this.on.tick(); this.mark((this.at + (a === 'left' ? n - 1 : 1)) % n); }
    else if (a === 'ok') ($('log-acts').children[this.at] as HTMLElement).click();
    else { this.on.press(); this.on.leave(); }
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
