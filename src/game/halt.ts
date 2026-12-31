import type { Match } from '../core/match';
import { ENERGY } from '../core/match';
import { canLeave } from '../core/coach';
import { apart, best, moments, rows, type Line, type Tally } from '../core/tally';
import { CLUBS } from '../core/squads';
import { PLAYABLE } from '../core/invited';
import type { Season } from '../core/season';
import { PLAYS, face, figure, mottoOf, pictured, starOf } from './versus';
import { heroOf } from './home';
import { badge } from './crest';
import { nearest } from './compass';
import type { Behind } from './commands';
import { Stick, actionOf, moves, type Action } from './menu';
import { calls } from './trade';
import { isWoman } from '../core/women';

const $ = (id: string) => document.getElementById(id)!;
const el = (tag: string, text = '', cls = '', ...kids: (Node | string)[]) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; e.append(...kids); return e; };
const img = (src: string) => { const i = document.createElement('img'); i.src = src; i.alt = ''; i.draggable = false; return i; };
type Page = 'root' | 'restart' | 'quit' | 'final' | 'yellow' | 'purple';
type Item = { name: string; act: () => void; /** The one lit in amber, and where the cursor starts. */ go?: boolean; /** The way out of this page. */ back?: boolean; /** On the page of the result: where B goes on to. */ next?: boolean; grave?: boolean; /** Not at the foot but in the page, drawn. */ tile?: { cls: string; draw(b: HTMLElement): void } };
/** `season`: leaving goes back to the table. `watching`: nobody plays, so there is no bench to call, unless it is `led`: my own match of the season, with my bench. */
export interface Scene { match: Match; tally: Tally; /** Seconds in a half. */ half: number; season: boolean; watching: boolean; led: boolean; /** Two clubs in yellow and purple, and the answer once they have been named. */ blind?: { answer?: { title: string; note: string } }; /** A word under the result. */ note?: string; /** The number of a newer version of the game. */ update?: string; /** No score here, only drills. */ training?: { drills: { name: string; done: boolean }[]; at: number } }
interface Told { /** The career being played: some faces are its own. */ season(): Season | undefined; /** CONTROLS, a page of its own. */ keys(behind: Behind): void; /** SETTINGS, the same. */ settings(behind: Behind): void; /** Is this the key that pauses? */ pauses(code: string): boolean; tick(): void; press(): void; resume(): void; bench(): void; restart(): void; /** Another match to watch, with two clubs out of the hat. */ random(): void; /** As it stands now. */ scene(): Scene; /** Which clubs the yellow and the purple side were, for the person: a blind test asks before it tells. */ call(said: [number, number]): void; leave(): void; /** Closes the game itself. Nothing where it cannot. */ exit?(): void; onward(): void; title(): void; /** Loads the newer version. */ update(): void; drill(index: number): void }

/** The picture of each drill, in the order of DRILLS. */
export const SCENES = ['passing', 'tackle', 'breakers', 'links', 'drop', 'free'];
/** The four duels told in a pause: what is left says itself on the line of the match. */
export const DUELS = ['Possession', 'Shots on target', 'Hits', 'Balls won'];
/** The place of a side in PLAYABLE, -1 for the two of a blind test. */
const clubOf = (m: Match, team: 0 | 1): number => PLAYABLE.findIndex((c) => c.club === m.squads[team].club);
/** What the tile of the bench says: the changes on their way, else who has nothing left, else who waits there. */
export function benchWord(m: Match): { text: string; low: boolean } {
  const asked = m.swaps[0].length; if (asked) return { text: `${asked} ${asked > 1 ? 'changes' : 'change'} asked`, low: false };
  const worst = calls(m) ? m.players.filter((p) => p.team === 0 && canLeave(m, p)).sort((a, b) => a.energy - b.energy)[0] : undefined;
  return worst && worst.energy < ENERGY.low ? { text: `${worst.name ?? worst.role} is spent`, low: true } : { text: `${m.bench[0].length} ready`, low: false };
}

/** What leaving costs. `stand`: the final is only watched. `exit`: the game can close too, which costs the same. */
export function quitNote(season: boolean, stand: boolean, exit: boolean): string {
  const [to, cost] = season ? ['season', stand ? 'The final is not lost: it waits for you, from the kick-off.' : 'This match does not count: it waits for you, from the kick-off.'] : ['main menu', 'The score is lost.'];
  return exit ? `${cost} QUIT MATCH goes back to the ${to}, QUIT GAME closes the game.` : `You go back to the ${to}. ${cost}`;
}

/** The match stops here: the pause, TRAINING and, after the last whistle, the result. The man of the match in large, the match told on one line, and what to do. */
export class Halt {
  on = false; private page: Page = 'root'; private at = 0; private since = 0; private items: Item[] = []; private buttons: HTMLElement[] = []; private s!: Scene; private yellow = -1; private readonly stick = new Stick(); private eye?: ResizeObserver;
  constructor(private readonly told: Told) {}
  get final(): boolean { return this.on && (this.page === 'final' || (!!this.s.blind && this.over)); }
  private get over(): boolean { return this.s.match.phase === 'over'; }

  /** A match begins: the two paintings are fetched now, so that a pause opens with its man. */
  meet(m: Match): void { for (const t of [0, 1] as const) { const c = clubOf(m, t); if (c >= 0) new Image().src = heroOf(c).src; } }
  pause(s: Scene): void { this.show(s, 'root'); }
  /** Asks first, straight from the match. */
  restart(s: Scene): void { this.show(s, 'restart'); }
  finish(s: Scene): void { this.show(s, s.blind && !s.blind.answer ? 'yellow' : 'final'); }
  private show(s: Scene, page: Page): void { this.s = s; this.on = true; this.since = performance.now(); this.stick.arm(); $('halt').hidden = false; this.board(); this.go(page); }
  close(): void { this.on = false; this.eye?.disconnect(); $('halt').hidden = true; }

  /** Named: the page of the result, with the answer. */
  private name(purple: number): void { this.told.call([this.yellow, purple]); this.s = this.told.scene(); this.go('final'); }

  private list(page: Page): Item[] {
    const t = this.told, { season, watching, led, match } = this.s, school = this.s.training, blind = this.s.blind, behind = (): Behind => ({ match, clock: this.clock, named: !blind || !!blind.answer });
    const settings = { name: 'SETTINGS', act: () => t.settings(behind()) }, keys = { name: 'CONTROLS', act: () => t.keys(behind()) }, resume: Item = { name: 'RESUME', go: true, act: t.resume }, stay: Item = { name: 'KEEP PLAYING', back: true, go: true, act: t.resume };
    if (page === 'restart') return [stay, { name: 'RESTART', grave: true, act: t.restart }];
    if (page === 'quit') return [stay, { name: t.exit ? 'QUIT MATCH' : 'QUIT', grave: true, act: t.leave }, ...(t.exit ? [{ name: 'QUIT GAME', grave: true, act: t.exit }] : [])];
    if (page === 'yellow' || page === 'purple') {
      const clubs = CLUBS.flatMap((c, i): Item[] => (page === 'purple' && i === this.yellow ? [] : [{ name: c.short, act: () => { if (page === 'purple') this.name(i); else { this.yellow = i; this.go('purple'); } }, tile: { cls: 'hl-club', draw: (b) => { b.dataset.club = String(i); b.insertAdjacentHTML('afterbegin', figure(i)); b.append(el('i', '', 'hl-crest'), el('b', c.short), el('small', PLAYS[c.short])); } } }]));
      clubs[0].go = true; return [...clubs, page === 'yellow' && this.over ? { name: 'MAIN MENU', back: true, act: t.title } : { name: 'BACK', back: true, act: () => this.back() }];
    }
    if (page === 'final') {
      if (blind) return [{ name: 'MAIN MENU', next: this.over, act: t.title }, ...(this.over ? [] : [{ name: 'WATCH THE REST', next: true, act: t.resume }]), { name: 'ANOTHER BLIND TEST', go: true, act: t.random }];
      if (season) return [{ name: 'CONTINUE', next: true, go: true, act: t.onward }];
      return [{ name: 'MAIN MENU', next: true, act: t.title }, ...(this.s.update ? [{ name: 'GET NEW VERSION', act: t.update }] : []), ...(watching ? [{ name: 'WATCH RANDOM CLUBS', act: t.random }] : []), { name: watching ? 'WATCH ANOTHER' : 'REMATCH', go: true, act: t.restart }];
    }
    if (school) return [
      ...school.drills.map((d, i): Item => ({ name: d.name.toUpperCase(), act: () => t.drill(i), tile: { cls: `hl-drill${d.done ? ' done' : ''}${i === school.at ? ' now' : ''}`, draw: (b) => { b.append(img(`./rules/${SCENES[i]}.webp`), el('strong', i < school.drills.length - 1 ? String(i + 1) : ''), el('b', d.name), el('small', i === school.at ? 'You are here' : this.stands(i))); } } })),
      { name: 'QUIT TRAINING', act: t.leave }, settings, keys, { name: 'START OVER', act: t.restart }, resume];
    const touch = document.body.classList.contains('touch'), picture = (src: string) => (b: HTMLElement) => { b.append(el('span', '', `hl-ico${src.includes('phone') ? ' hl-thumbs' : ''}`, img(src)), el('b', b.dataset.name)); };
    const bench: Item = { name: 'BENCH', act: t.bench, tile: { cls: 'hl-tile hl-bench', draw: (b) => { const w = benchWord(match), c = clubOf(match, 0); b.classList.toggle('low', w.low); b.append(el('span', '', 'hl-res', ...match.bench[0].slice(0, 3).map((p) => (c >= 0 && pictured(p, c) ? img(face(p.name!, c, t.season())) : badge(el('i', '', 'hl-crest'), match.squads[0].short)))), el('b', 'BENCH'), el('small', w.text)); } } };
    const which: Item = { name: 'NAME THE CLUBS', act: () => this.go('yellow'), tile: { cls: 'hl-tile hl-which', draw: (b) => { b.append(el('span', '', 'hl-ico'), el('b', 'NAME THE CLUBS')); b.querySelector('.hl-ico')!.innerHTML = figure(0) + figure(2) + figure(4); } } };
    return [...((watching && !led) || !match.bench[0].length ? [] : [bench]), ...(blind && !blind.answer ? [which] : []),
      { ...settings, tile: { cls: 'hl-tile', draw: picture('./devices/panel.webp') } }, { ...keys, tile: { cls: 'hl-tile', draw: picture(`./devices/${touch ? 'phone' : 'gamepad-offset'}.webp`) } },
      { name: 'QUIT MATCH', act: () => this.go('quit') }, ...(blind ? [] : [{ name: 'RESTART', act: () => this.go('restart') }]), resume];
  }

  private go(page: Page, from?: string): void {
    this.page = page; const t = this.told, { season, watching, led, match } = this.s, school = this.s.training, blind = this.s.blind, [a, b] = match.score, root = $('halt'); this.items = this.list(page);
    root.dataset.page = school && page === 'root' ? 'drills' : page; root.dataset.clock = this.clock;
    $('halt-title').textContent = { root: school ? 'TRAINING' : 'PAUSED', restart: 'RESTART?', quit: 'QUIT?', yellow: 'WHO IS YELLOW?', purple: 'WHO IS PURPLE?', final: blind?.answer ? blind.answer.title : a === b ? 'DRAW' : watching && !led ? `${match.squads[a > b ? 0 : 1].short} WIN` : a > b ? 'VICTORY' : 'DEFEAT' }[page];
    const won = page === 'final' && !blind && a !== b ? PLAYABLE.findIndex((c) => c.short === match.squads[a > b ? 0 : 1].short) : -1, count = school?.drills.slice(0, -1) ?? [];
    $('halt-note').textContent = page === 'restart' ? 'This match starts again from the kick-off. The score is lost.' : page === 'quit' ? quitNote(season, watching && !led, !!t.exit) : page === 'final' ? [`${this.clock}.`, blind?.answer?.note, won >= 0 && mottoOf(won), this.s.note, this.s.update && `Version ${this.s.update} of the game is out${season ? ': it waits for you on the main menu' : ''}.`].filter(Boolean).join(' ') : page === 'root' ? (school ? `Paused. ${count.filter((d) => d.done).length} of ${count.length} drills done.` : this.clock) : '';
    this.buttons = this.items.map((i, n) => {
      const b = document.createElement('button'); b.dataset.name = i.name;
      if (i.tile) { b.className = i.tile.cls; i.tile.draw(b); if (b.classList.contains('now')) b.setAttribute('aria-current', 'true'); } else { b.className = i.grave ? 'btn-danger' : i.back ? 'btn-secondary back' : i.go ? 'btn-primary go' : 'btn-secondary'; b.append(el('b', i.name)); }
      b.onclick = () => { if (!this.ready) return; this.at = n; t.press(); i.act(); }; b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.move(n); }; return b;
    }); const inside = this.buttons.filter((_, n) => this.items[n].tile), asks = page === 'yellow' || page === 'purple';
    $('halt-foot').replaceChildren(...this.buttons.filter((_, n) => !this.items[n].tile));
    this.eye?.disconnect(); $('halt-body').replaceChildren(...(asks ? [el('div', '', 'hl-clubs', ...inside)] : school ? [el('div', '', 'hl-drills', ...inside)] : this.story(inside)));
    const start = from === undefined ? -1 : this.items.findIndex((i) => i.name === from); this.at = start >= 0 ? start : this.items.findIndex((i) => i.go); this.mark(); this.fit();
  }
  /** A thumb still hammering the shot at the whistle must not wave the result away. */
  private get ready(): boolean { return performance.now() - this.since > (this.final ? 500 : 120); }
  private mark(): void { const l = this.buttons; l.forEach((b, i) => b.classList.toggle('on', i === this.at)); l[this.at].focus({ preventScroll: true }); l[this.at].scrollIntoView({ block: 'nearest' }); }
  private move(n: number): void { if (n === this.at) return; this.at = n; this.told.tick(); this.mark(); }

  /** The moment of the match, in words. */
  private get clock(): string { const m = this.s.match, sec = Math.max(0, Math.ceil(m.clock / 60)); return m.phase === 'over' ? (m.half === 3 ? 'After overtime' : 'Full time') : m.phase === 'half' ? 'Half time' : `${m.half === 3 ? 'Overtime' : m.half === 2 ? '2nd half' : '1st half'}, ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')} left`; }
  /** Another page was over this one: the button that closed it must be let go. */
  hold(): void { this.stick.arm(); }
  private board(): void {
    const m = this.s.match, side = (t: 0 | 1) => badge(el('span', '', `hl-side ${t ? 'b' : 'a'}`, el('i', '', 'hl-crest'), el('b', m.squads[t].short)), m.squads[t].short);
    const school = this.s.training; $('halt-score').className = school ? 'hl-balls' : 'hl-score';
    $('halt-score').replaceChildren(...(school ? school.drills.slice(0, -1).map((d) => el('i', '', d.done ? 'on' : '')) : [side(0), el('strong', String(m.score[0])), el('u', '\u2013'), el('strong', String(m.score[1])), side(1)]));
  }

  /** The match so far: its best man, its line, its duels, then what can be opened. */
  private story(tiles: HTMLElement[]): HTMLElement[] {
    const { match: m, tally: t } = this.s, info = el('div', '', 'hl-info', this.line(), this.duels(), ...(tiles.length ? [el('div', '', 'hl-tiles', ...tiles)] : [])), man = this.man(best(t, m.score)); info.dataset.tiles = String(tiles.length);
    return man ? [man, info] : [info];
  }
  /** Nobody has done anything yet: my star stands there, if he is on the sheet. In a blind test nobody is shown, only told. */
  private man(l: Line | undefined): HTMLElement | undefined {
    const { match: m } = this.s, team = l?.team ?? 0, c = clubOf(m, team), star = c >= 0 ? starOf(c) : undefined, name = l ? l.name ?? `Number ${l.number}` : star?.name; if (!name || (!l && ![...m.players, ...m.bench[0]].some((p) => p.name === name && !('team' in p && p.team)))) return undefined;
    const did = l ? ([[l.goals, 'goal'], [l.saves, 'save'], [l.broke, 'man put out', 'men put out'], [l.won, 'ball won', 'balls won'], [l.hits, 'hit']] as [number, string, string?][]).filter(([n]) => n).slice(0, 3).map(([n, one, many]) => `${n} ${n > 1 ? many ?? `${one}s` : one}`).join(', ') : '';
    const d = badge(el('div', '', `hl-man ${team ? 'b' : 'a'}`), m.squads[team].short), big = !!star && star.name === name, seen = c >= 0 && pictured({ name } as never, c);
    if (c < 0) d.classList.add('bare'); else { const p = big ? img(heroOf(c).src) : seen ? img(face(name, c, this.told.season())) : el('i', '', 'hl-crest'); p.classList.add('hl-pic'); d.dataset.cut = String(big); d.append(big || !seen ? p : el('span', '', 'hl-frame', p)); }
    d.append(el('div', '', 'hl-name', el('small', !l ? 'Your star' : this.page === 'final' && this.over ? (isWoman(l.name) ? 'Woman of the match' : 'Man of the match') : 'Best so far'), el('b', name), ...(did ? [el('span', did)] : []))); return d;
  }
  private line(): HTMLElement {
    const { match: m, tally: t, half } = this.s, halves = m.half === 3 ? 3 : 2, l = moments(t, halves, half), line = el('div', '', 'hl-line'), now = this.over ? 1 : Math.max(0, Math.min(1, (m.half - m.clock / 60 / half) / halves));
    line.style.setProperty('--now', String(now)); line.style.setProperty('--halves', String(halves)); line.setAttribute('role', 'img');
    line.setAttribute('aria-label', l.length ? l.map((q) => `${q.name} ${q.kind === 'goal' ? 'scores' : 'is carried off'}, ${m.squads[q.team].short}`).join('. ') : 'No goal yet');
    for (let i = 0; i < halves; i++) { const h = el('span', ['1st half', '2nd half', 'Overtime'][i], 'hl-half'); h.style.setProperty('--x', String(i / halves)); line.append(h); }
    for (const q of l) { const e = el('div', '', `hl-ev ${q.team ? 'b' : 'a'} ${q.kind}`, el('i'), el('small', q.name)); e.dataset.at = String(q.at); line.append(e); }
    if (!l.length) line.append(el('p', 'No goal yet'));
    return line;
  }
  /** Each mark near its minute, none over another, and as many names as the line holds: the last ones first, they are the news. */
  private fit(): void {
    const line = $('halt-body').querySelector<HTMLElement>('.hl-line'); if (!line) return;
    const place = (): void => {
      const w = line.clientWidth; if (!w) return;
      for (const side of ['a', 'b']) {
        const l = [...line.querySelectorAll<HTMLElement>(`.hl-ev.${side}`)]; if (!l.length) continue; const size = (l[0].firstElementChild as HTMLElement).offsetWidth, at = apart(l.map((e) => Number(e.dataset.at)), (size + 6) / w); let free = w;
        for (let i = l.length - 1; i >= 0; i--) { const e = l[i], name = e.lastElementChild as HTMLElement; e.style.left = `${at[i] * 100}%`; const n = name.offsetWidth, x = Math.max(0, Math.min(w - n, at[i] * w - n / 2)), fits = x + n <= free; name.style.translate = `${x + n / 2 - at[i] * w}px`; e.classList.toggle('mute', !fits); if (fits) free = x - 8; }
      }
    };
    place(); this.eye = new ResizeObserver(place); this.eye.observe(line);
  }
  private duels(): HTMLElement {
    const all = rows(this.s.tally), box = el('div', '', 'hl-duels');
    for (const name of DUELS) { const r = all.find((q) => q.name === name)!, [a, b] = r.of, sum = a + b, show = (n: number) => (r.percent ? `${n}%` : String(n)), d = el('div', '', `hl-duel ${!sum ? 'none' : a > b ? 'more-a' : b > a ? 'more-b' : ''}`, el('b', show(a)), el('span', r.name), el('b', show(b)), el('i')); d.style.setProperty('--k', String(sum ? a / sum : 0.5)); box.append(d); }
    return box;
  }
  /** How a drill stands. The last one is free play: nothing to reach. */
  private stands(i: number): string { const all = this.s.training!.drills; return i === all.length - 1 ? 'No goal to reach' : all[i].done ? 'Done' : 'To do'; }

  back(): void {
    if (!this.ready) return;
    // B is also the sprint: a little longer than for A before it turns the page of a result.
    if (this.page === 'final') { if (performance.now() - this.since > 1200) this.buttons[this.items.findIndex((i) => i.next)]?.click(); return; }
    if (this.page === 'purple') { this.told.tick(); this.go('yellow', CLUBS[this.yellow].short); return; }
    // The match is over: nobody has to name the clubs to get out. As on a result, B waits a little.
    if (this.page === 'yellow') { if (!this.over) { this.told.tick(); this.go('root', 'NAME THE CLUBS'); } else if (performance.now() - this.since > 1200) this.buttons[this.items.findIndex((i) => i.back)]?.click(); return; }
    // The button at the foot says KEEP PLAYING: B does what it says.
    if (this.page === 'restart' || this.page === 'quit') { this.buttons[0].click(); return; }
    this.told.press(); this.told.resume();
  }
  act(a: Action): void {
    if (a === 'back') { this.back(); return; } if (a === 'ok') { this.buttons[this.at].click(); return; }
    // As on the bench: left and right stay in the page or in the bar; down to the bar is the way on.
    const l = this.buttons, c = l[this.at], bar = (b: HTMLElement) => !!b.closest('.foot'), flat = a === 'left' || a === 'right', all = l.filter((b) => b !== c && !(flat && bar(b) !== bar(c))), to = all[nearest(c.getBoundingClientRect(), all.map((b) => b.getBoundingClientRect()), a)]; if (!to) return;
    const go = this.items.findIndex((i) => i.go && !i.tile); this.move(bar(to) && !bar(c) && go >= 0 ? go : l.indexOf(to));
  }
  key(e: KeyboardEvent): void {
    if (this.told.pauses(e.code) && !moves(e.code)) { if (!e.repeat && !this.final && this.ready) { this.told.press(); this.told.resume(); } return; }
    if (e.repeat && e.code === 'Escape') return; const a = actionOf(e); if (a) this.act(a);
  }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
