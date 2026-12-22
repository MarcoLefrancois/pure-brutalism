import { CLUBS, DAYS, RETURN, allowed, champion, epilogue, foeOf, isFinal, mine, over, propose, states, table, today, type Club, type Result, type Season, type State } from '../core/season';
import { pace } from './simulate';
import { Stick, actionOf, type Action } from './menu';

const $ = (id: string) => document.getElementById(id)!;
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const men = (c: Club) => [...CLUBS[c].members, ...CLUBS[c].bench!], named = (c: Club, n: number) => men(c).find((p) => p.number === n)?.name ?? `Number ${n}`;
const tint = (e: HTMLElement, c: Club) => { e.dataset.club = String(c); return e; };
const clock = (left: number) => `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
/** Who scored, then what turned the match. */
const scorers = (r: Result, side: 0 | 1) => r.scorers.filter((q) => q.team === side).sort((a, b) => b.goals - a.goals).map((q) => `${named(r.clubs[side], q.number)}${q.goals > 1 ? ` ×${q.goals}` : ''}`).join(', ');
function turning(r: Result): string {
  const t = r.turn; if (!t) return 'Nobody ever led.';
  const man = t.by === undefined ? '' : named(r.clubs[t.from], t.by), when = `${clock(t.left)} left in ${['the first half', 'the second half', 'overtime'][t.half - 1]}`;
  const what = t.how === 'goal' ? (man ? `${man} scores` : 'A loose ball goes in') : t.how === 'injury' ? `${man || 'A tackle'} puts a man on the crane` : `${CLUBS[r.clubs[t.from]].short} score off a pylon`;
  return `${what}, ${when}: ${t.team < 0 ? 'all level' : `${CLUBS[r.clubs[t.team as 0 | 1]].short} in front for good`}.`;
}
type View = 'table' | 'team' | 'day';
export interface Asks { tick(): void; press(): void; changed(): void; play(): void; simulate(): void; fresh(): void; leave(): void }

/** Everything between two matches of a season: the table, the nine, and what the day left behind. */
export class Table {
  private s!: Season; private view: View = 'table'; private since = 0; private picked = -1; private sure = false; private busy = false; private readonly stick = new Stick();
  constructor(private readonly on: Asks) {}
  show(s: Season, view: View = 'table'): void { this.s = s; this.view = view; this.busy = false; this.sure = false; this.picked = -1; this.since = performance.now(); this.stick.arm(); this.draw(); $('season').scrollTop = 0; }
  /** The other matches are being played: nothing to press. */
  wait(): void { this.busy = true; $('season').dataset.busy = 'true'; $('season-acts').replaceChildren(el('p', 'PLAYING…', 'busy')); }

  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#season button:not([disabled])')]; }
  private button(text: string, go: () => void, cls = ''): HTMLElement { const b = el('button', text, cls); b.onclick = () => { if (this.busy || performance.now() - this.since < 300) return; this.on.press(); go(); }; return b; }
  private draw(focus?: string): void {
    const box = $('season'); box.dataset.view = this.view; box.dataset.busy = 'false'; $('season-body').replaceChildren(); $('season-acts').replaceChildren();
    if (this.view === 'table') this.table(); else if (this.view === 'team') this.team(); else this.day();
    const l = this.items; l.forEach((b) => { b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.mark(b, false); }; b.onfocus = () => this.mark(b, false); });
    const to = l.find((b) => b.dataset.key === focus) ?? $('season-acts').querySelector<HTMLElement>('button') ?? l[0]; if (to) this.mark(to, false);
  }
  private mark(b: HTMLElement, sound = true): void {
    if (b.classList.contains('on')) return; this.items.forEach((o) => o.classList.toggle('on', o === b)); if (document.activeElement !== b) b.focus({ preventScroll: true });
    if (sound) { b.scrollIntoView({ block: 'nearest' }); this.on.tick(); }
  }
  private title(text: string, line: string): void { $('season-title').textContent = text; $('season-line').textContent = line; }

  private table(): void {
    const s = this.s, rows = table(s), last = over(s), body = $('season-body');
    if (last) { const f = s.results[s.results.length - 1]; this.title(`${CLUBS[champion(s)].short} ARE CHAMPIONS`, `The final: ${CLUBS[f.clubs[0]].short} ${f.score[0]}, ${CLUBS[f.clubs[1]].short} ${f.score[1]}.${f.score[0] === f.score[1] ? ' Nobody scored in overtime: first in the table takes it.' : ''}`); }
    else if (isFinal(s)) { const [a, b] = today(s)[0]; this.title('THE FINAL', mine(s) ? `One match against ${CLUBS[a ? a : b].club}.` : `${CLUBS[a].short} v ${CLUBS[b].short}. You finished ${['first', 'second', 'third', 'last'][rows.findIndex((r) => !r.club)]}.`); }
    else this.title(`DAY ${s.day + 1} OF ${DAYS}`, `${today(s)[0][0] ? 'Away' : 'At home'} against ${CLUBS[foeOf(s)].club}.${s.day >= RETURN ? ' You have met before.' : ''}`);
    const t = el('table'), head = el('tr'); [['', ''], ['Club', 'name'], ['Played', 'more'], ['Won', 'more'], ['Drawn', 'more'], ['Lost', 'more'], ['+/−', ''], ['Points', '']].forEach(([h, c]) => head.append(el('th', h, c))); t.append(head);
    rows.forEach((r, i) => { const d = r.scored - r.against, tr = tint(el('tr', '', r.club ? '' : 'mine'), r.club); [[String(i + 1), ''], [CLUBS[r.club].short, 'name'], [String(r.played), 'more'], [String(r.won), 'more'], [String(r.drawn), 'more'], [String(r.lost), 'more'], [`${d > 0 ? '+' : d < 0 ? '−' : ''}${Math.abs(d)}`, ''], [String(r.points), 'pts']].forEach(([v, c]) => tr.append(el('td', v, c))); t.append(tr); });
    body.append(t);
    if (last) {
      const e = epilogue(s), best = (b: typeof e.scorer, what: string, one: string, more: string) => (b ? tint(el('p', `${what}: ${b.man.name}, ${CLUBS[b.club].short}, ${b.count} ${b.count > 1 ? more : one}.`, 'best'), b.club) : el('p', `${what}: nobody.`, 'best'));
      body.append(el('blockquote', e.line), best(e.scorer, 'Top scorer', 'goal', 'goals'), best(e.broken, 'Most often on the crane', 'time', 'times'));
    }
    if (last) { $('season-acts').append(this.button('NEW SEASON', this.on.fresh, 'main'), this.button('BACK TO THE TITLE', this.on.leave)); return; }
    if (mine(s)) {
      const st = states(s, 0), nine = s.nine ?? propose(s, 0), out = men(0).filter((p) => st[p.number] === 'light' || st[p.number] === 'grave'), rest = CLUBS[0].members.filter((p) => !nine.includes(p.number) && !out.includes(p));
      const lines = [out.length ? `Hurt: ${out.map((p) => `${p.name}${nine.includes(p.number) ? ' (plays)' : ''}`).join(', ')}.` : 'Nobody is hurt.', rest.length ? `Rested: ${rest.map((p) => `${p.name} (${s.men[0][p.number].energy})`).join(', ')}.` : ''].filter(Boolean);
      body.append(el('p', lines.join(' '), 'news'));
      $('season-acts').append(this.button('PLAY', this.on.play, 'main'), this.button('PICK THE NINE', () => { this.view = 'team'; this.draw(); }), this.button('SIMULATE', this.on.simulate));
      body.append(el('p', 'Simulated, nobody goes easy on you, whatever the difficulty.', 'small'));
    } else $('season-acts').append(this.button('SEE THE RESULT', this.on.simulate, 'main'));
    const again = this.button(this.sure ? 'SURE? START OVER' : 'START OVER', () => { if (this.sure) this.on.fresh(); else { this.sure = true; this.draw('again'); } }, 'quiet'); again.dataset.key = 'again';
    $('season-acts').append(again, this.button('BACK', this.on.leave, 'quiet'));
  }

  /** A man of the nine, then the one who takes his place. In either order. */
  private team(): void {
    const s = this.s, st = states(s, 0), nine = s.nine ?? propose(s, 0), others = men(0).filter((p) => !nine.includes(p.number));
    this.title('YOUR NINE', this.picked < 0 ? 'Press a man, then the one who takes his place.' : `${named(0, this.picked)}: who takes his place?`);
    const WORDS: Record<State, string> = { fit: '', light: 'Light injury', grave: 'Out', forced: 'Plays hurt, nobody left' };
    const card = (n: number, on: boolean) => {
      const p = men(0).find((q) => q.number === n)!, m = s.men[0][n], b = el('button'), bar = el('i'), out = st[n] === 'grave', state = st[n] === 'light' ? (on ? 'Plays hurt' : WORDS.light) : out ? `Out, ${m.miss} match${m.miss > 1 ? 'es' : ''}` : WORDS[st[n]];
      bar.style.setProperty('--left', `${m.energy}%`); bar.dataset.state = m.energy < 40 ? 'low' : m.energy < 70 ? 'tired' : 'fresh'; b.append(el('b', `${n} ${p.name}`), el('span', String(m.energy)), el('small', state ? `${p.role}. ${state}` : p.role, state ? 'hurt' : ''), bar);
      b.dataset.key = String(n); b.setAttribute('aria-pressed', String(this.picked === n)); (b as HTMLButtonElement).disabled = out; b.onclick = () => this.pick(n, nine); return b;
    };
    const a = el('div', '', 'nine'), z = el('div', '', 'rest'); a.append(el('h3', 'STARTING'), ...nine.map((n) => card(n, true))); z.append(el('h3', 'BENCH'), ...others.map((p) => card(p.number, false))); $('season-body').append(a, z);
    $('season-acts').append(this.button('DONE', () => { this.view = 'table'; this.draw(); }, 'main'), this.button('PROPOSED NINE', () => { delete s.nine; this.picked = -1; this.on.changed(); this.draw(); }));
  }
  private pick(n: number, nine: number[]): void {
    if (this.busy || performance.now() - this.since < 300) return; this.on.press(); const old = this.picked;
    if (old === n) this.picked = -1;
    else if (old < 0 || nine.includes(old) === nine.includes(n)) this.picked = n;
    else {
      const [off, on] = nine.includes(n) ? [n, old] : [old, n], next = nine.map((q) => (q === off ? on : q)); this.picked = -1;
      if (allowed(this.s, 0, next)) { this.s.nine = next; this.on.changed(); }
    }
    this.draw(String(n));
  }

  private day(): void {
    const s = this.s, d = s.day - 1, l = s.results.filter((r) => r.day === d), body = $('season-body'), own = l.find((r) => r.clubs.includes(0)) ?? l[0], at = own.clubs[0] ? 1 : 0, [a, b] = [own.score[at], own.score[1 - at]];
    this.title(d === DAYS ? 'THE FINAL' : !own.clubs.includes(0) ? 'RESULT' : a > b ? 'WON' : a < b ? 'LOST' : 'DRAWN', `${own.played ? 'Full time' : 'Simulated'}. ${turning(own)}`);
    if (own.said) { const w = el('section', '', 'said'); w.dataset.kept = String(own.said.kept); w.append(el('b', own.said.kept ? 'PROMISE KEPT' : 'PROMISE BROKEN'), el('p', `${own.said.tone}: “${own.said.promise}.”`), el('blockquote', own.said.line)); body.append(w); }
    for (const r of l) {
      const c = el('section', '', r === own ? 'own' : ''), sc = el('div', '', 'score');
      ([0, 1] as const).forEach((k) => { const q = tint(el('div'), r.clubs[k]); q.append(el('b', CLUBS[r.clubs[k]].short), el('strong', String(r.score[k])), el('small', r === own ? scorers(r, k) || 'No goal' : '')); sc.append(q); }); c.append(sc);
      if (r === own) for (const h of r.hurt) c.append(tint(el('p', `${h.man.name} carried off by ${h.by.name}. ${h.grave ? 'Misses two matches' : 'Misses one match, or plays hurt'}.`, 'hurt'), r.clubs[h.team]));
      body.append(c);
    }
    if (pace.last) body.append(el('p', `Last simulated match: ${(pace.last / 1000).toFixed(1)} s.`, 'small'));
    $('season-acts').append(this.button('GO ON', () => { this.view = 'table'; this.draw(); }, 'main'));
  }

  act(a: Action): void {
    if (this.busy) return; const l = this.items, c = l.find((b) => b.classList.contains('on')) ?? l[0]; if (!c) return;
    if (a === 'ok') { c.click(); return; }
    if (a === 'back') { if (this.view === 'table') this.on.leave(); else { this.on.press(); this.view = 'table'; this.draw(); } return; }
    // The nearest button that way, straight ahead first.
    const r = c.getBoundingClientRect(), [dx, dy] = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[a], x = r.left + r.width / 2, y = r.top + r.height / 2;
    const to = l.filter((b) => b !== c).map((b) => { const q = b.getBoundingClientRect(), u = q.left + q.width / 2 - x, v = q.top + q.height / 2 - y; return { b, on: u * dx + v * dy, off: Math.abs(u * dy) + Math.abs(v * dx) }; }).filter((q) => q.on > 4).sort((p, q) => p.on + p.off * 2 - q.on - q.off * 2)[0];
    if (to) this.mark(to.b);
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
