import { CLUBS, DAYS, FOUNDED, QUOTA, RETURN, allowed, bout, calendar, champion, epilogue, foeOf, isFinal, leaders, locals, mine, needed, ours, over, propose, side, states, table, streak, today, yearOf, type Club, type Honour, type Result, type Season, type State } from '../core/season';
import { PRICE, RESALE, WINDOW, bill, buy, crew, isOpen, known, market, offer, paid, payroll, refusal, wage, type Buy, type Deal, type Line, type Refusal } from '../core/purse';
import { chemistry, chemistryAfter } from '../core/bond';
import { HYPE, airOf, hypeOf } from '../core/air';
import { boyOf, choose, hint, leaving, waiting, type Relief } from '../core/relief';
import { LEGACY, give, heirs, perks, twin, unclaimed, type Gear } from '../core/gear';
import { awaited, endOf, returns, scarsOf } from '../core/scars';
import { answer, asking, lived, type Tale } from '../core/tales';
import { HALL, TROPHIES, VOTE, awards, crowned, legends, medalsOf, rate, runners, type Legend, type Runner, type Vote } from '../core/awards';
import { ageOf, deeds, greenAge, stageOf, type Stage } from '../core/years';
import { drill, form, full, harvest, nightOf, place, ready, standing, stop } from '../core/growth';
import { LAW, STAGES, sold, banned, believed, called, docked, fine, heel, reply, type Case, BOUNTY, LEAK, PAPERS, PRINTED, PROTO, SCRUTINY, STIM, barred, clean, hire, hunter, hush, inject, leak, numb, overclock, quiet, safe, settled, silences, smuggle, stage, type No } from '../core/underworld';
import { LINE, TONES } from '../core/story';
import { PLAYABLE } from '../core/invited';
import { FREE, IMPLANTS, SECOND, STRONG, WANTED, fitted, local, total, type Attributes, type Member } from '../core/squads';
import { pace } from './simulate';
import type { Shown } from './card';
import { ROWS, fuel, large, portrait, sheet, small, toll, type Grown, type SmallBadge, later, worn, type Later } from './roster';
import { LINES, PLAYS, STRENGTHS, face, figure, mottoOf, restOf, starOf } from './versus';
import { PLOT, charge, ending, memory, page } from './stories';
import { HOUSES, type Club as House } from './houses';
import { evening } from './evening';
import { below, nearest, type Box } from './compass';
import { Stick, actionOf, type Action } from './menu';

const $ = (id: string) => document.getElementById(id)!;
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const named = (c: Club, n: number) => known(c).find((p) => p.number === n)?.name ?? `Number ${n}`;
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
const money = (n: number) => n.toLocaleString('en-US'), many = (n: number, one: string, more: string) => `${n} ${n === 1 ? one : more}`;
const PAID: Record<Line[0], (n: number) => string> = { door: () => 'Gate', goal: (n) => many(n, 'goal', 'goals'), hurt: (n) => many(n, 'man carried off', 'men carried off'), late: () => 'Decided in the last 30 seconds', win: () => 'Win', promise: () => 'Promise kept', rivalry: () => 'Rivalry Night', heel: () => 'They came to see you lose', coins: (n) => `${many(n, 'coin', 'coins')} picked up`, wages: (n) => `Wages, ${n} men` };
const NO: Record<Refusal, string> = { money: 'Not enough credits', done: '', needless: 'Not hurt', keeper: 'The keeper stays', gone: 'Not available', hero: 'The crowd would riot', quota: 'Too few local men', over: 'His career is over', late: 'No time before this match', watched: 'The league took his', first: 'First implant first', season: 'Next season', green: 'Not enough experience' };
const NEVER: Record<No, string> = { banned: 'Suspended', keeper: 'Nobody touches a keeper', nobody: 'You have no man for that', local: 'He is from here', fresh: 'Nothing wrong with him', money: 'Not enough credits', bare: 'No first implant', done: 'Once for each man', today: 'One deal before each match', over: 'His career is over' };
/** The implants that have a picture in `public/relics`. */
const PAINTED = new Set(['Kinetic Pauldrons']);
const points = (l: Partial<Attributes>) => Object.entries(l).map(([k, v]) => `${k}\u00a0${v > 0 ? '+' : '−'}${Math.abs(v)}`).join(', ');
/** The numbers that are not what they were. */
const moves = (p: Member, was: Member): [string, number, number][] => (Object.keys(p.attr) as (keyof Attributes)[]).filter((k) => p.attr[k] !== was.attr[k]).map((k) => [k, was.attr[k], p.attr[k]]);
type View = 'lost' | 'choose' | 'table' | 'calendar' | 'honours' | 'winter' | 'gala' | 'relief' | 'steel' | 'story' | 'case' | 'team' | 'day' | 'marks' | 'bill' | 'locker' | 'terminal' | 'signed' | 'file';
export interface Asks { tick(): void; press(): void; /** The cards of these men, open on one of them. */ cards(list: Shown[], at: number, against?: Member): void; changed(): void; play(): void; simulate(): void; /** The final I am not in, from the stand. */ watch(): void; /** On with what was asked for before the news. */ onward(): void; /** A new season, with this club. */ fresh(club: Club): void; /** The year after, with the same men. */ again(): void; honours(): Honour[]; /** Is there a season put aside that can be read? */ older(): boolean; resume(): void; /** The browser refused to keep what was just played. */ unkept(): boolean; /** The season in a file, by the name of it. */ save(): string; /** Another season, from a file. False when no window can open; `no` says why nothing was taken. */ open(no: (why: 'bad' | 'full') => void): boolean; /** The locker room of a single match, as it was before I touched it. */ anew(): Season; /** Back to the two clubs, ready for that match. */ dressed(): void; leave(): void }

/** What the scout says of a boy, from the least to the most. He is not always right. */
const SCOUT = ['A pair of hands, no more.', 'He will hold his place.', 'There is a player in there.', 'They already talk about him.'];

/** Everything between two matches of a season: the table, the nine, and what the day left behind. */
export class Table {
  private s!: Season; private view: View = 'table'; private since = 0; private picked = -1; /** The last man the arrows went over, by number. */ private seen = 0; /** In the locker room: the man from outside I am looking at, by number, and what I am about to pay for. */ private wanted = 0; private asked?: Deal; /** The market lies over my men. */ private stall = false; /** The button pressed once, that wants a second press. */ private sure = ''; private busy = false; private readonly stick = new Stick(); /** Where the locker room was opened from. */ private came: View = 'table'; /** Draws the man looked at again, in YOUR NINE. */ private regard = (): void => {};
  /** CHOOSE YOUR CLUB: the one looked at, and what BACK goes back to. */ private chosen: Club = 0; private before?: View; /** The season that has just ended, while its winter is shown. */ private past?: Season; /** The boy I am about to take, by number. */ private taken = 0; /** Of the two implants a man leaves, the second is on the pedestal. */ private second = false;
  /** Where the page of the file was opened from, and what it has to say. */ private from: View = 'table'; private heard = '';
  /** Which card of that page says it. */ private of: 'save' | 'open' = 'open';
  /** NEXT MATCH tells everything, in place of its four blocks. */ private told = false;
  constructor(private readonly on: Asks) {}
  /** On the page of the file: the only place a season from a file may come in. */
  get filing(): boolean { return this.view === 'file' && !this.busy; }
  private get me(): Club { return ours(this.s); }
  /** The locker room before a single match against this club: the nine, the implants, the man without a club. No table, no wages, no tomorrow. */
  private single?: Club;
  dress(s: Season, foe: Club): void { this.show(s, 'team', foe); }
  private home(): void { if (this.single !== undefined) { this.on.dressed(); return; } this.view = 'table'; this.draw(); }
  show(s: Season, view: View = 'table', single?: Club): void { this.single = single; this.stall = false; this.s = s; this.view = view === 'table' || view === 'winter' ? this.due(view) : view; this.taken = 0; this.told = false; this.did = undefined; this.busy = false; this.sure = ''; this.leave(); this.since = performance.now(); this.stick.arm(); this.draw(); $('season').scrollTop = 0; }
  /** What still waits for my word goes first: who takes the place, then who takes the implant. */
  private due(view: View): View { return waiting(this.s) ? 'relief' : unclaimed(this.s) ? 'steel' : view; }
  /** What the winter did to my men, before the first day of the new season. */
  winter(was: Season): void { this.past = was; this.show(this.s, 'winter'); }
  /** There is a season on the shelf and this version cannot read it. Nothing is touched until a new one is asked for. */
  lost(): void { this.single = undefined; this.view = 'lost'; this.busy = false; this.sure = ''; this.leave(); this.since = performance.now(); this.stick.arm(); this.draw(); $('season').scrollTop = 0; }
  /** Which club, before a new season. Nothing is written until START. */
  choose(before?: View): void { this.single = undefined; if (before === 'table' || before === 'calendar') this.chosen = this.me; this.before = before; this.view = 'choose'; this.busy = false; this.sure = ''; this.leave(); this.since = performance.now(); this.stick.arm(); this.draw(`c${this.chosen}`); $('season').scrollTop = 0; }
  private leave(): void { this.picked = -1; this.seen = 0; this.wanted = 0; this.asked = undefined; }
  /** The other matches are being played: nothing to press. */
  wait(): void { this.busy = true; $('season').dataset.busy = 'true'; $('season-acts').replaceChildren(el('p', 'PLAYING…', 'busy')); }

  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#season button:not([disabled])')]; }
  private button(text: string, go: () => void, cls = 'btn-secondary'): HTMLElement { const b = el('button', text, cls); b.onclick = () => { if (this.busy || performance.now() - this.since < 300) return; this.on.press(); go(); }; return b; }
  /** Pressed once it asks, pressed twice it goes. Anything else in between calls it off. */
  private twice(key: string, text: string, go: () => void, cls = 'btn-secondary'): HTMLElement { const b = this.button(this.sure === key ? 'SURE?' : text, () => { if (this.sure === key) { this.sure = ''; go(); } else { this.sure = key; this.since = performance.now(); this.draw(key); } }, cls); if (this.sure === key) b.append(el('span', ` ${text}`)); b.dataset.key = key; return b; }
  private draw(focus?: string): void {
    if (focus !== this.sure) this.sure = '';
    // The league does not wait, not even for my men.
    if ((this.view === 'table' || this.view === 'team' || this.view === 'locker') && called(this.s)) { this.view = 'case'; this.word = undefined; }
    // A question about one of my men comes before the table, and before the trophies: he may not be leaving after all.
    if ((this.view === 'table' || this.view === 'gala') && asking(this.s)) { this.then = this.view; this.view = 'story'; this.word = undefined; }
    if (this.view !== 'table') this.told = false;
    const box = $('season'); box.dataset.view = this.view === 'terminal' ? 'locker' : this.view === 'case' ? 'story' : this.view; box.dataset.dark = String(this.view === 'terminal' || this.view === 'case'); box.dataset.busy = 'false'; $('season-body').replaceChildren(); $('season-acts').replaceChildren();
    if (this.view === 'lost') this.gone(); else if (this.view === 'choose') this.clubs(); else if (this.view === 'file') this.file(); else if (this.view === 'table') this.table(); else if (this.view === 'calendar') this.calendar(); else if (this.view === 'honours') this.honours(); else if (this.view === 'winter') this.winters(); else if (this.view === 'gala') this.gala(); else if (this.view === 'relief') this.relief(waiting(this.s)!); else if (this.view === 'steel') this.steel(unclaimed(this.s)!); else if (this.view === 'story') this.story(asking(this.s)!); else if (this.view === 'case') this.league(called(this.s)!); else if (this.view === 'team') this.team(); else if (this.view === 'locker') this.locker(); else if (this.view === 'terminal') this.terminal(); else if (this.view === 'signed') this.signed(); else if (this.view === 'bill') this.paid(); else this.day();
    if ((this.view === 'table' || this.view === 'calendar' || this.view === 'day') && this.on.unkept()) { const p = el('p', 'Your browser is not keeping this season. Close the page and it is gone. ', 'unkept'); p.append(this.filed('SAVE IT TO A FILE')); $('season-body').prepend(p); }
    const l = this.items; l.forEach((b) => this.wire(b)); if (this.view === 'team' || (this.view === 'locker' && this.picked < 0 && !this.wanted)) focus ??= String(this.seen);
    const to = (focus === undefined ? undefined : l.find((b) => b.dataset.key === focus)) ?? $(this.view === 'file' ? 'season' : 'season-acts').querySelector<HTMLElement>('.btn-primary:not([disabled])') ?? $('season-acts').querySelector<HTMLElement>('button:not([disabled])') ?? l[0]; if (to) this.mark(to, false);
  }
  private wire(b: HTMLElement): void { b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.mark(b, false); }; b.onfocus = () => this.mark(b, false); }
  private mark(b: HTMLElement, sound = true): void {
    if (b.classList.contains('on')) return; this.items.forEach((o) => o.classList.toggle('on', o === b)); if (document.activeElement !== b) b.focus({ preventScroll: true });
    if (this.view === 'choose' && b.dataset.key?.startsWith('c')) { this.chosen = Number(b.dataset.key.slice(1)) as Club; this.regard(); if (sound) { b.scrollIntoView({ block: 'nearest' }); this.on.tick(); } return; }
    const n = Number(b.dataset.key); if (sound && n) { this.seen = n; if (this.view === 'team') this.regard(); }
    if (this.view === 'locker' && this.picked < 0 && !this.wanted && n) { this.seen = n; this.regard(); } if (sound) { b.scrollIntoView({ block: 'nearest' }); this.on.tick(); }
  }
  /** `pills` are lit beside the title; strings become cyan pills, elements keep their own styling. */
  private title(text: string, line: string, ...pills: (string | HTMLElement)[]): void { const h = $('season-title'); h.textContent = text; for (const p of pills) h.append(' ', typeof p === 'string' ? el('span', p, 'pill') : p); $('season-line').textContent = line; }
  /** Domestic quota pill with explicit minimum, shared by Season home and Locker Room. */
  private quotaPill(have: number, min: number, title: string): HTMLElement {
    const q = el('span', 'DOMESTIC QUOTA ', have < min ? 'pill alarm' : 'pill');
    q.append(el('b', String(have)), el('small', ` (MIN ${min})`)); q.title = title; return q;
  }
  /** At the far end of the lintel. */
  private end(...l: HTMLElement[]): void { const e = el('div', '', 'end'); e.append(...l); $('season-line').append(e); }

  /** A steel plate with its name on top. */
  private plate(name: string, cls = ''): HTMLElement { const e = el('section', '', `panel-steel ${cls}`.trim()); e.append(el('h3', name)); return e; }
  /** What is in the purse, at the end of the line under the title. */
  private purse(): HTMLElement { return el('b', `${money(this.s.purse[this.me])} CREDITS`, 'plate'); }

  /** How closely the league looks. Nothing to see before the first deal. */
  private eyes(): HTMLElement[] { const v = this.s.under?.scrutiny; if (!v) return []; const e = el('b', `SCRUTINY ${v}`, 'eyes'); e.dataset.stage = stage(v); return [e]; }

  private gone(): void {
    this.title('YOUR SEASON DID NOT OPEN', 'The game has changed since you last played, and this version cannot read it.');
    const box = this.plate('NOTHING IS LOST', 'alone'); box.append(el('p', 'Nothing has been erased. Start a new season and the old one is put aside in this browser. If a later version can read it, OLD SEASON will bring it back.', 'news')); $('season-body').append(box);
    $('season-acts').append(this.button('BACK', this.on.leave), this.filed(), this.button('NEW SEASON', () => this.choose('lost'), 'btn-primary'));
  }
  private filed(text = 'SEASON FILE'): HTMLElement { return this.button(text, () => { this.from = this.view; this.view = 'file'; this.heard = ''; this.draw(); }); }
  private unfile(): void { this.view = this.from; this.draw(this.from === 'choose' ? `c${this.chosen}` : undefined); }
  /** A season lives in one browser only. In a file, it survives that browser and goes to another. */
  private file(): void {
    const s = this.from === 'lost' || (this.from === 'choose' && this.before !== 'calendar' && this.before !== 'table') ? undefined : this.s, body = $('season-body'), say = (of: 'save' | 'open', t: string) => { this.of = of; this.heard = t; this.draw(of); };
    /** What the card is for, until there is something to report. */
    const word = (of: 'save' | 'open', text: string) => { const here = this.heard && this.of === of, p = el('p', here ? this.heard : text, here ? 'word heard' : 'word'); if (here) p.setAttribute('role', 'status'); return p; };
    const kept = el('span', this.on.unkept() ? 'LOCAL STORAGE • BLOCKED' : 'LOCAL STORAGE • ACTIVE', this.on.unkept() ? 'pill alarm' : 'pill'); this.title('SEASON FILE', this.on.unkept() ? 'This browser keeps nothing. Save a file, or the season is gone when you close the page.' : 'Stored locally in this browser. Export a file to back up or move devices.'); this.end(kept);
    if (s) {
      const c = CLUBS[this.me], card = tint(this.plate('SAVE CURRENT SEASON', 'saving'), this.me), who = el('div', '', 'who'), facts = el('dl'); who.append(el('i', '', 'logo'), el('b', c.club));
      for (const [k, v] of [['Year', String(yearOf(s))], ['Day', over(s) ? 'SEASON OVER' : isFinal(s) ? 'THE FINAL' : `${s.day + 1} OF ${DAYS}`], ['Record', this.record()], ['Funds', `${money(s.purse[this.me])} CREDITS`]]) { const d = el('div'); d.append(el('dt', k), el('dd', v)); facts.append(d); }
      const save = this.button('SAVE TO A FILE', () => say('save', `Sent to your downloads: ${this.on.save()}`), 'btn-primary go'); save.dataset.key = 'save'; card.append(who, facts, word('save', 'Exports roster, credits, calendar and honours to one file.'), save); body.append(card);
    }
    const card = this.plate('OPEN A FILE', 'opening'), open = this.button('OPEN A FILE', () => { if (!this.on.open((why) => { if (this.filing) say('open', why === 'bad' ? 'This version cannot read a season in that file. Nothing has changed.' : 'There is no room in this browser for both seasons. Nothing has changed.'); })) say('open', 'Your browser only opens a file for a finger, a mouse or a key. Press OPEN A FILE with one of them.'); }, s ? 'btn-secondary' : 'btn-primary'); open.dataset.key = 'open';
    card.append(el('i', '', 'folder'), el('b', 'LOAD PREVIOUS SEASON', 'what'), word('open', s ? 'Replaces the active session. Your current season is automatically kept as OLD SEASON in the Calendar.' : 'Brings back a season you saved, here or on another device.'), open); body.append(card);
    $('season-acts').append(this.button('BACK', () => this.unfile(), 'btn-secondary back'));
  }
  /** The six clubs, each behind its star. All of them are free to take. */
  private clubs(): void {
    this.title('CHOOSE YOUR CLUB', this.before === 'calendar' ? `START ends your season with ${CLUBS[this.me].short}, on day ${this.s.day + 1}. It is not kept.` : this.before === 'table' ? `You leave ${CLUBS[this.me].short}: men, implants and credits stay behind. The honours are kept.` : 'Yours for ten matches, and the final if you earn it.');
    const row = el('div', '', 'clubs'), about = el('section', '', 'panel-steel club-about'), start = this.button('', () => this.on.fresh(this.chosen), 'btn-primary'), l = CLUBS.map((c, i) => {
      const b = tint(this.button('', () => { this.chosen = i as Club; this.regard(); this.mark(start); }, 'club-card'), i as Club), f = el('span', '', 'face'); f.style.backgroundImage = `url("${face(starOf(i).name!)}")`; const steel = ['plate', 'tube top', 'tube', 'tube', 'logo'].map((n) => el('i', '', n)); steel[0].append(el('b')); steel.forEach((e) => e.setAttribute('aria-hidden', 'true')); b.append(...steel, f, el('b', c.short, 'name'), el('small', restOf(i)), el('em', starOf(i).name!)); b.dataset.key = `c${i}`; return b; });
    this.regard = () => { const c = CLUBS[this.chosen], p = starOf(this.chosen); l.forEach((b, i) => b.setAttribute('aria-pressed', String(i === this.chosen))); tint(about, this.chosen); start.textContent = `START WITH ${c.short}`;
      const a = el('div'), z = el('div'); a.append(el('h3', c.synergy), el('p', STRENGTHS[c.synergy!]), el('p', PLAYS[c.short])); const motto = el('p', mottoOf(this.chosen), 'motto'); motto.insertAdjacentHTML('beforeend', figure(this.chosen)); z.append(el('h3', `${p.name}, ${p.role}`), el('p', LINES[p.name!])); about.replaceChildren(motto, a, z); };
    row.append(...l); $('season-body').append(row, about); this.regard();
    $('season-acts').append(this.button('BACK', () => this.undo()), this.filed(), start);
  }
  private undo(): void { if (this.before) { this.view = this.before; this.draw(); } else this.on.leave(); }
  private table(): void {
    const s = this.s, rows = table(s), last = over(s), body = $('season-body'), hot = mine(s) && airOf(s, today(s)[0]).heat > LINE, host = last ? this.me : today(s)[0][0], hall = last ? '' : HOUSES[CLUBS[host].short as House].hall;
    const arenaPill = (label: string) => { const p = el('span', label, host === this.me ? 'pill' : 'pill away'); return host === this.me ? p : tint(p, host); };
    if (last) { const f = s.results[s.results.length - 1]; this.title(`${CLUBS[champion(s)].short} ARE CHAMPIONS`, `The final: ${CLUBS[f.clubs[0]].short} ${f.score[0]}, ${CLUBS[f.clubs[1]].short} ${f.score[1]}.${f.score[0] === f.score[1] ? ' Nobody scored in overtime: first in the table takes it.' : ''}`); }
    else if (isFinal(s)) { const [a, b] = today(s)[0]; this.title('THE FINAL', mine(s) ? `${yearOf(s)} season · Championship match.` : `${CLUBS[a].short} v ${CLUBS[b].short}. You finished ${['first', 'second', 'third', 'fourth', 'fifth', 'last'][rows.findIndex((r) => r.club === this.me)]}.`, arenaPill(`ARENA — ${hall}`)); }
    else this.title(`DAY ${s.day + 1} OF ${DAYS}`, `${yearOf(s)} season · ${s.day >= RETURN ? 'Return match' : 'First meeting'}.`, arenaPill(`${host === this.me ? 'HOME' : 'AWAY'} ARENA — ${hall}`));
    if (hot) $('season-line').prepend(el('b', 'RIVALRY NIGHT · ', 'hot'));
    const t = el('table'), head = el('tr'); [['', ''], ['Club', 'name'], ['Played', 'more'], ['Won', 'more'], ['Drawn', 'more'], ['Lost', 'more'], ['+/−', ''], ['Points', '']].forEach(([h, c]) => { const th = el('th', { Played: 'P', Won: 'W', Drawn: 'D', Lost: 'L', Points: 'PTS' }[h] ?? h, c); if (h) { th.title = h; th.setAttribute('aria-label', h === '+/−' ? 'Margin' : h); } head.append(th); }); t.append(head);
    rows.forEach((r, i) => {
      if (i === 2) { const cut = el('tr', '', 'cut'), td = el('td'); td.setAttribute('colspan', '8'); td.append(el('span', 'TOP 2 · THE FINAL')); cut.append(td); t.append(cut); }
      const d = r.scored - r.against, tr = tint(el('tr', '', r.club === this.me ? 'mine' : ''), r.club);
      [[String(i + 1), ''], [CLUBS[r.club].short, 'name'], [String(r.played), 'more'], [String(r.won), 'more'], [String(r.drawn), 'more'], [String(r.lost), 'more'], [`${d > 0 ? '+' : d < 0 ? '−' : ''}${Math.abs(d)}`, ''], [r.points < 0 ? `−${-r.points}` : String(r.points), 'pts']].forEach(([v, c]) => tr.append(el('td', v, c)));
      if (mine(s) && r.club === foeOf(s)) { const vs = el('em', 'VS', 'vs'); vs.setAttribute('aria-label', 'Your next opponent'); tr.querySelector('td.name')!.append(' ', vs); }
      t.append(tr);
    });
    const league = this.plate('LEAGUE TABLE', 'league'); league.append(t); if (docked(s)) league.append(el('p', `The Raid: ${docked(s)} points taken from ${CLUBS[this.me].short}.`, 'docked')); body.append(league);
    if (last) {
      const e = epilogue(s), best = (b: typeof e.scorer, what: string, one: string, more: string) => (b ? tint(el('p', `${what}: ${b.man.name}, ${CLUBS[b.club].short}, ${b.count} ${b.count > 1 ? more : one}.`, 'best'), b.club) : el('p', `${what}: nobody.`, 'best'));
      const end = this.plate('THE SEASON', 'today'); body.append(end); end.append(el('blockquote', e.line), best(e.scorer, 'Top scorer', 'goal', 'goals'), ...awards(s).filter((m) => !m.trophy).map((m) => tint(el('p', `The Chrome Sphere: ${m.name}, ${CLUBS[m.club].short}.`, 'best'), m.club)), best(e.broken, 'Most often on the crane', 'time', 'times'));
      const on = this.plate(`NEXT, ${yearOf(s) + 1}`, 'today'), geared = crew(s, this.me).filter((p) => !leaving(s, p)).flatMap(worn).length, old = crew(s, this.me).filter((p) => leaving(s, p)).map((p) => p.name); on.append(el('p', `${old.length ? `${old.join(' and ')} ${old.length > 1 ? 'leave' : 'leaves'}. The others` : 'Your twelve'} stay with you, a year older, with ${geared ? many(geared, 'implant', 'implants') : 'no implant yet'} and ${money(s.purse[this.me])} credits.${crew(s, this.me).some((p) => p.implant && leaving(s, p)) ? ' The implant of a man who leaves goes to one of them.' : ''} Everybody comes back rested and healed.${payroll(s, this.me, 1) > payroll(s, this.me) ? ` They ask for more, too: ${money(payroll(s, this.me, 1))} a match instead of ${money(payroll(s, this.me))}.` : ''}`, 'news'), el('p', 'The table, the Crowd Hype and the quarrels start again. The free agents the others signed leave them.', 'small')); end.after(on);
    }
    if (last) { $('season-acts').append(this.button('BACK TO THE TITLE', this.on.leave, 'btn-secondary back'), this.dates(), ...(runners(s).length ? [this.button('TROPHIES', () => { this.view = 'gala'; this.draw(); })] : []), this.annals(), this.button('NEW CLUB', () => this.choose('table')), this.button('NEXT SEASON', this.on.again, 'btn-primary go')); return; }
    const back = this.button('BACK', this.on.leave, 'btn-secondary back');
    if (mine(s)) {
      const st = states(s, this.me), nine = s.nine ?? propose(s, this.me), all = crew(s, this.me), out = all.filter((p) => st[p.number] === 'light' || st[p.number] === 'grave'), done = all.filter((p) => st[p.number] === 'over'), rest = all.slice(0, 9).filter((p) => !nine.includes(p.number) && !out.includes(p) && !done.includes(p) && st[p.number] !== 'banned'), risen = nine.map((n) => all.find((p) => p.number === n)!.name!).filter((n) => awaited(s, this.me, n));
      const lines = [believed(s) ? `The league believed you. Scrutiny ${LAW.calm}.` : '', all.filter((p) => banned(s, this.me, p.name)).map((p) => `${p.name} is suspended${st[p.number] === 'forced' ? ', and plays: there is nobody left' : ''}.`).join(' '), heel(s, s.day) ? `Everybody’s enemy until the winter: a Rivalry Night brings ${LAW.night} more.` : '', out.length ? `Hurt: ${out.map((p) => `${p.name}${nine.includes(p.number) ? ' (plays, at twice the risk of a scar)' : ''}`).join(', ')}.` : done.length || all.some((p) => numb(s, this.me, p.name) || banned(s, this.me, p.name)) ? '' : 'Nobody is hurt.', all.filter((p) => numb(s, this.me, p.name)).map((p) => `${p.name} is on Stims${nine.includes(p.number) ? '' : ', and on the bench'}.`).join(' '), done.map((p) => `${p.name}'s career is over: a boy takes his place this winter.`).join(' '), risen.length ? `${risen.join(' and ')} ${risen.length > 1 ? 'come' : 'comes'} back with a scar. The crowd will remember it.` : '', rest.length ? `Rested: ${rest.map((p) => `${p.name} (${s.men[this.me][p.number].energy})`).join(', ')}.` : '', s.day === 0 || isFinal(s) ? all.filter((p) => leaving(s, p) && !done.includes(p)).map((p) => `${p.name}, ${ageOf(s, p.name)}, plays his last ${isFinal(s) ? 'match' : 'season'}.`).join(' ') : ''].filter(Boolean);
      const king = crowned(s), hunted = king && bout(s, 0).grudge?.on !== undefined ? ` ${king.name} holds the Chrome Sphere: ${nine.some((n) => all.find((p) => p.number === n)?.name === king.name) ? 'they have a man for him' : 'you have a man for him'}.` : ''; const news = el('p', `${lines.join(' ')}${hunted} Team Chemistry: ${chemistry(s, this.me, nine)}. Theirs: ${side(s, foeOf(s)).chemistry}.`, 'news'); news.append(el('span', ` The higher, the stronger ${CLUBS[this.me].synergy}.`, 'why')); const next = this.plate(isFinal(s) ? 'THE FINAL' : 'NEXT MATCH', 'today match'); body.append(next);
      const prey = s.under?.bounty && side(s, foeOf(s)).members.some((p) => p.name === s.under!.bounty) ? hunter(nine.map((n) => all.find((p) => p.number === n)!).filter((p) => st[p.number] === 'fit')) : undefined, tell = this.button(this.told ? 'CLOSE' : 'SCOUT DETAILS', () => { this.told = !this.told; this.draw('details'); }, 'btn-secondary details'); tell.dataset.key = 'details';
      next.firstElementChild!.append(tell);
      const hurt = out.filter((p) => !nine.includes(p.number)), worn = all.filter((p) => nine.includes(p.number) && (st[p.number] === 'light' || st[p.number] === 'forced') && !banned(s, this.me, p.name));
      if (this.told) {
        const allInfo = el('div', '', 'all'); allInfo.append(this.scout(), news, ...(prey ? [el('p', `${prey.name} has been paid to carry off ${s.under!.bounty}.`, 'news dark')] : []), el('p', this.crowd(), 'news'), el('p', 'Simulated, nobody goes easy on you, whatever the difficulty.', 'news')); next.append(allInfo);
      } else {
        const names = (l: Member[]) => l.map((p) => p.name!), lastMen = s.day === 0 || isFinal(s) ? all.filter((p) => leaving(s, p) && !done.includes(p)) : [];
        const report: [string, string[]][] = [['OUT', names(hurt)], ['PLAYS HURT', names(worn)], ['SUSPENDED', names(all.filter((p) => banned(s, this.me, p.name)))], ['ON STIMS', names(all.filter((p) => numb(s, this.me, p.name)))], ['RETIRING', names([...done, ...lastMen])], ['SCAR', risen]];
        const alerts = el('div', '', 'alerts'), theirs = this.bought(prey && s.under!.bounty, king && bout(s, 0).grudge?.on !== undefined && nine.some((n) => all.find((p) => p.number === n)?.name === king.name) ? king.name : undefined), ill = report.filter(([, l]) => l.length), ward = el('section', '', ill.length ? 'alert ward' : 'alert calm'), list = el('ul', '', 'facts');
        ill.forEach(([k, l]) => { const li = el('li'); li.append(el('span', k), el('b', l.join(', '))); list.append(li); }); if (!ill.length) list.append(el('li', 'Everybody is fit to play.')); ward.append(el('h4', ill.length ? 'INJURY REPORT' : 'FULL SQUAD FIT'), list); alerts.append(theirs, ward); next.append(this.duel(nine), this.air(), alerts, this.faces(nine));
      }
      const quota = this.quotaPill(locals(s, this.me), QUOTA.twelve, `Local men among your twelve. The league asks for at least ${QUOTA.twelve}.`); $('season-line').append(...this.eyes()); this.end(this.purse(), quota);
      const locker = this.button('LOCKER ROOM', () => { this.leave(); this.came = 'table'; this.view = 'locker'; this.draw(); }); if (s.under?.fresh) locker.append(el('small', 'Message waiting', 'purse dark')); else if (isOpen(s)) locker.append(el('small', 'Transfers open', 'purse'));
      const pick = this.button('PICK THE NINE', () => { this.view = 'team'; this.draw(); }); if (worn.length) pick.append(el('small', `${worn.length} playing hurt`, 'hurt'));
      $('season-acts').append(back, this.dates(), this.twice('simulate', 'SIMULATE', this.on.simulate), locker, pick, this.button('PLAY', this.on.play, 'btn-primary go'));
    } else $('season-acts').append(back, this.dates(), this.button('SEE THE RESULT', this.on.simulate), this.button('WATCH THE FINAL', this.on.watch, 'btn-primary go'));
  }

  private dates(): HTMLElement { return this.button('CALENDAR', () => { this.view = 'calendar'; this.draw(); }); }
  /** My days, behind me and ahead, and the men the league talks about. */
  private calendar(): void {
    const s = this.s, l = calendar(s), done = l.filter((d) => d.score).length, won = l.filter((d) => d.score && d.score[0] > d.score[1]).length, lost = l.filter((d) => d.score && d.score[0] < d.score[1]).length, days = this.plate('TEN DAYS', 'days'), men = el('section', '', 'leaders'), t = el('table'), head = el('tr');
    this.title('CALENDAR', done ? `${won} won, ${lost} lost${done - won - lost ? `, ${done - won - lost} drawn` : ''}. ${done < DAYS ? `${many(DAYS - done, 'match', 'matches')} to go, then the final.` : over(s) ? 'The season is over.' : 'Only the final is left.'}` : 'Ten matches, each club twice. The first two of the table meet in the final.', this.record(), done < DAYS ? `${many(DAYS - done, 'MATCH', 'MATCHES')} TO GO` : over(s) ? 'SEASON OVER' : 'THE FINAL TO GO');
    this.end(el('b', over(s) ? `${CLUBS[champion(s)].short} ARE CHAMPIONS` : 'THE FINAL — TOP 2 QUALIFY', 'plate'));
    ['Day', 'Opponent', 'Venue', 'Status', 'Score'].forEach((h, i) => head.append(el('th', h, i === 1 ? 'name' : ''))); t.append(head); days.append(t);
    const row = (cls: string, day: string, who: string, venue: string, is: string, score?: [number, number]) => { const r = el('tr', '', cls), how = el('td'), pill = el('em', is, 'status'); pill.dataset.is = is.toLowerCase(); how.append(pill); r.append(el('td', day), el('td', who, 'name'), el('td', venue, 'venue'), how, el('td', score ? `${score[0]}–${score[1]}` : '––')); t.append(r); return r; };
    const ended = (d: number) => (d > 0 ? 'WIN' : d < 0 ? 'LOSS' : 'DRAW');
    for (const d of l) { const now = !d.score && d.day === s.day; tint(row(d.score ? '' : now ? 'next' : 'later', String(d.day + 1), CLUBS[d.foe].short, d.home ? 'Home' : 'Away', d.score ? ended(d.score[0] - d.score[1]) : now ? 'NEXT' : 'UPCOMING', d.score), d.foe); }
    // The leader of the table opens his doors for the final.
    const f = s.results.find((r) => r.day === DAYS), pair = f?.clubs ?? (isFinal(s) ? today(s)[0] : undefined), host = pair && table(s)[0].club;
    row(`final${pair ? ' drawn' : ''}${isFinal(s) ? ' next' : ''}`, 'F', pair ? `${CLUBS[pair[0]].short} v ${CLUBS[pair[1]].short}` : 'THE FINAL', !pair?.includes(this.me) ? 'Leader’s' : host === this.me ? 'Home' : 'Away', f?.clubs.includes(this.me) ? ended(champion(s) === this.me ? 1 : -1) : isFinal(s) ? 'NEXT' : 'FINAL', f?.score);
    /** A name, his club and his count, over a bar as long as his share of the first of the list. */
    const top = leaders(s), list = (name: string, cls: string, b: typeof top.scorers, none: string) => { const box = this.plate(name, cls); men.append(box); for (const [i, q] of b.slice(0, 5).entries()) { const r = tint(el('div', '', `${q.club === this.me ? 'mine' : ''}${i > 2 ? ' low' : ''}`.trim()), q.club); r.style.setProperty('--now', String(q.count / b[0].count)); r.append(el('b', q.man.name), el('small', CLUBS[q.club].short), el('strong', String(q.count))); box.append(r); } if (!b.length) box.append(el('p', none)); };
    list('TOP SCORERS', 'scorers', top.scorers, 'No goal yet.'); list('MOST OFTEN ON THE CRANE', 'crane', top.broken, 'Nobody yet.'); men.append(this.snapshot()); $('season-body').append(days, men);
    $('season-acts').append(...(over(s) ? [] : [this.button('START OVER', () => this.choose('calendar'), 'btn-danger')]), ...this.older(), this.filed(), ...(over(s) ? [] : [this.annals()]), this.button('DONE', () => { this.view = 'table'; this.draw(); }, 'btn-primary'));
  }
  /** Won, drawn if any, lost. */
  private record(): string { const r = table(this.s).find((q) => q.club === this.me)!; return `${r.won}W – ${r.drawn ? `${r.drawn}D – ` : ''}${r.lost}L`; }
  /** My season in four facts. */
  private snapshot(): HTMLElement {
    const s = this.s, rows = table(s), at = rows.findIndex((r) => r.club === this.me), r = rows[at], box = this.plate('SEASON SNAPSHOT', 'snapshot'), p = el('p'), fact = (k: string, v: string) => { const e = el('span', `${k}: `); e.append(el('b', v)); p.append(e, ' '); };
    fact('STREAK', streak(s) || '––'); fact('GF / GA', `${r.scored} / ${r.against}`); fact('CURRENT RANK', ['1ST', '2ND', '3RD', '4TH', '5TH', '6TH'][at]);
    if (!over(s)) fact('NEXT', isFinal(s) ? `THE FINAL${mine(s) ? ` VS ${CLUBS[foeOf(s)].short}` : ''}` : `DAY ${s.day + 1} VS ${CLUBS[foeOf(s)].short} (${today(s)[0][0] === this.me ? 'HOME' : 'AWAY'})`); box.append(p); return box;
  }
  /** A man of mine was too old. What he did, and the two boys who want his place. */
  private relief(r: Relief): void {
    const s = this.s, old = known(this.me).find((p) => p.name === r.out)!, did = this.career(r.out).replace('Career: ', ''), two = [r.number, r.other].sort((a, b) => a - b).map((n) => boyOf(this.me, n)!), body = $('season-body');
    const end = endOf(s, r.out); this.title(end ? `${r.out.toUpperCase()} WILL NOT PLAY AGAIN` : `${r.out.toUpperCase()} HANGS UP HIS HELMET`, `${old.role}, ${ageOf(s, r.out)! - 1} years old. ${did ? `With you: ${did}.` : 'He never set foot on the floor for you.'}`);
    this.end(el('span', 'PICK HIS REPLACEMENT', 'pill cup-pill'));
    if (!two.some((p) => p.number === this.taken)) this.taken = two[0].number;
    const bye = this.plate('GOODBYE', 'farewell'); bye.append(portrait(old, this.me), el('p', `${end ? `${end.by}, ${CLUBS[end.foe].short}, day ${end.day + 1}: he never came back from it. ` : ''}${r.out} leaves with his armour${['', '. His implant stays with you', '. He wore two implants, and one of them stays with you'][s.gear?.filter((g) => g.open && g.from[g.from.length - 1].name === r.out).length ?? 0]}. One of these two takes his place. Neither has played with your men, and both have everything to learn.`, 'news')); body.append(bye);
    const take = this.button('', () => { choose(s, r, this.taken); this.on.changed(); this.taken = 0; this.view = this.due(this.past ? 'winter' : 'table'); this.draw(); }, 'btn-primary go'), l = two.map((p) => {
      const b = this.button('', () => { this.taken = p.number; look(); this.mark(take); }, 'boy panel-steel'), head = el('div', '', 'choice-head'), says = el('span', '', 'says');
      head.append(el('b', `${p.number} ${p.name!.toUpperCase()}`), el('i', 'SELECTED', 'picked-tag'));
      says.append(head, el('small', `${p.role}, ${greenAge(p.name!)}, ${p.from}`), el('em', `“${SCOUT[hint(s, r, p.number)]}”`)); b.append(portrait(p, this.me), says); b.dataset.key = `b${p.number}`; return b;
    });
    const look = () => { l.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === `b${this.taken}`))); take.textContent = `TAKE ${two.find((p) => p.number === this.taken)!.name!.toUpperCase()}`; };
    const pair = el('section', '', 'pair'); pair.append(...l, el('p', 'The scout has seen each of them once. He is wrong one time in four.', 'small')); body.append(pair); look(); $('season-acts').append(take);
  }
  /** The implant he leaves behind, and the men of his trade who may wear it. He leaves two: I say which one stays. */
  private steel(open: Gear): void {
    const s = this.s, two = twin(s, open); if (!two) this.second = false;
    const g = two && this.second ? two : open, names = g.from.map((w) => w.name), last = names[names.length - 1], old = known(this.me).find((p) => p.name === last)!, l = heirs(s, g), kind = (q: Gear) => (q.second ? SECOND : IMPLANTS)[old.role], what = kind(g).name, worn = this.plate('PASSING OF THE STEEL', 'farewell'), body = $('season-body');
    const fits = g.second ? `goes over a first implant, or to ${crew(s, this.me).find((p) => p.number === g.number)!.name}.` : `fits ${old.role === 'Enforcer' ? 'an' : 'a'} ${old.role}, and nobody else.`; if (two) this.title(`${last.toUpperCase()} LEAVES TWO IMPLANTS`, `One stays with you, the other goes with him. This one ${fits}`);
    else this.title(`${last.toUpperCase()} LEAVES HIS ${what.toUpperCase()}`, `Who wears it now? It ${fits}`); if (!l.some((p) => p.number === this.taken)) this.taken = g.number;
    // The piece on its pedestal, the man who leaves it on the left, what it does on the right.
    const stand = el('figure', '', 'relic'), art = el('img') as HTMLImageElement, spec = el('div', '', two ? 'spec two' : 'spec'), bye = el('div', '', 'says'), did = this.career(last).replace('Career: ', '');
    // Only a painted piece lies there. The others have their name on a plate, on the bare pedestal.
    const painted = PAINTED.has(what); art.src = `./relics/${painted ? what.toLowerCase().replace(/ /g, '-') : 'pedestal'}.webp`; art.alt = ''; stand.append(art, ...(painted ? [] : [el('b', what.toUpperCase())]), el('figcaption', `EX-${last.toUpperCase()} · ${yearOf(s) - 1}`));
    bye.append(el('b', last.toUpperCase()), el('small', `${old.role}, number ${old.number}`), el('span', 'CAREER OVER', 'over')); worn.append(portrait(old, this.me), bye); if (did) worn.append(el('p', did, 'news'));
    const tells = (q: Gear, small: string) => { const { name, gain, loss } = kind(q), by = q.from.map((w) => w.name); return [el('small', small), el('b', name.toUpperCase()), el('strong', `${points(gain)}, ${points(loss)}`), el('em', `${points(perks(by, old.role, q.from.filter((w) => w.cup).map((w) => w.name)))} left in the steel by ${by.join(', ')}`)]; };
    const piece = (q: Gear) => { const which = q.second ? 'SECOND IMPLANT' : 'FIRST IMPLANT', key = q.second ? 'second' : 'first';
      const b = this.button('', () => { this.second = !!q.second; this.taken = 0; this.draw(key); }, 'piece'); b.append(...tells(q, which), el('i', 'STAYS', 'picked-tag')); b.dataset.key = key; b.setAttribute('aria-pressed', String(q === g)); return b; };
    spec.append(...(two ? [piece(open), piece(two)] : tells(g, `LEGACY GEAR, WORN BY ${names.join(', THEN ').toUpperCase()}`)), el('span', `A man who is still learning learns ${Math.round((LEGACY.learn - 1) * 100)}% faster in it.`));
    body.append(stand, worn, spec);
    const pass = this.button('', () => { give(s, g, this.taken); this.on.changed(); this.taken = 0; this.second = false; this.view = this.due(this.past ? 'winter' : 'table'); this.draw(); }, 'btn-primary'), cards = l.map((p) => {
      const b = this.button('', () => { this.taken = p.number; look(); this.mark(pass); }, 'boy panel-steel'), says = el('span', '', 'says'), age = ageOf(s, p.name); says.append(el('b', `${p.number} ${p.name!.toUpperCase()}`), el('small', `${p.role}, ${age}${leaving(s, p) ? ', his last season' : ''}`), el('em', g.second && p.number === g.number ? 'New here. Wears it alone this season.' : g.second ? `Goes over his ${p.implant}.` : p.number === g.number ? 'New here, but they all know the steel.' : p.implant ? 'His own implant is scrapped.' : 'Has no implant.')); b.append(portrait(p, this.me), says); b.dataset.key = `h${p.number}`; return b; });
    const look = () => { cards.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === `h${this.taken}`))); pass.textContent = `GIVE IT TO ${l.find((p) => p.number === this.taken)!.name!.toUpperCase()}`; };
    const row = el('section', '', 'pair heirs'); row.style.setProperty('--n', String(l.length)); row.append(...cards); body.append(row); look(); $('season-acts').append(pass);
  }
  /** Something happened to one of my men, and he wants my word. */
  private then: View = 'table'; private word?: 'yes' | 'no';
  private story(t: Tale): void {
    const s = this.s, p = crew(s, this.me).find((q) => q.name === t.name)!, age = ageOf(s, t.name)!, says = page(t, { role: p.role, age, old: age >= 30, steel: worn(p).length > 0, final: isFinal(s) }), body = $('season-body'), who = this.plate(PLOT[t.plot], 'farewell teller'), ways = ['yes', 'no'] as const; this.word ??= 'yes';
    this.title(says.title, says.line);
    this.end(el('span', 'DECISION REQUIRED', 'pill cup-pill'));
    const id = el('div', '', 'teller-id'); id.append(el('b', p.name!.toUpperCase()), el('span', `#${p.number} · ${p.role.toUpperCase()} · AGE ${age}`));
    who.append(portrait(p, this.me), id, el('p', says.text, 'news')); body.append(who);
    const go = this.button('', () => { answer(s, this.word!); this.word = undefined; this.did = undefined; this.on.changed(); this.view = this.then; this.draw(); }, 'btn-primary'), l = ways.map((k) => {
      const w = says[k], b = this.button('', () => { this.word = k; look(); this.mark(go); }, `boy choice panel-steel opt-${k}`), head = el('div', '', 'choice-head'), text = el('span', '', 'says');
      head.append(el('b', w.head), el('i', 'SELECTED', 'picked-tag'));
      text.append(head, el('span', w.text, 'effect'), el('em', w.cost, 'cost'));
      b.append(text); b.dataset.key = `w${k}`; return b;
    });
    const look = () => { l.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === `w${this.word}`))); go.textContent = says[this.word!].head; };
    const pair = el('section', '', 'pair'); pair.append(...l, el('p', 'Your word is final.', 'small')); body.append(pair); look(); $('season-acts').append(go);
  }
  /** The league at my door: two answers, or none at all. */
  private league(c: Case): void {
    const s = this.s, cost = fine(s), have = s.purse[this.me], says = charge(c, { cost, have, points: table(s).find((r) => r.club === this.me)!.points }), p = crew(s, this.me).find((q) => q.name === c.name), body = $('season-body'), who = this.plate(says.head, `farewell teller${p ? '' : ' faceless'}${says.yes ? '' : ' alone'}`), broke = c.kind === 'subpoena' && have < cost;
    this.title(says.title, says.line);
    this.end(el('span', 'LEAGUE INQUIRY', 'pill alarm'));
    if (p) {
      const id = el('div', '', 'teller-id'); id.append(el('b', p.name!.toUpperCase()), el('span', `#${p.number} · ${p.role.toUpperCase()}`));
      who.append(portrait(p, this.me), id);
    }
    who.append(el('p', says.text, 'news')); body.append(who); this.word ??= broke ? 'no' : 'yes';
    const go = this.button('GO ON', () => { reply(s, this.word!); this.word = undefined; this.did = undefined; this.on.changed(); this.view = 'table'; this.draw(); }, 'btn-primary'); $('season-acts').append(go); if (!says.yes || !says.no) return;
    const l = (['yes', 'no'] as const).map((k) => {
      const w = says[k]!, b = this.button('', () => { this.word = k; look(); this.mark(go); }, `boy choice panel-steel opt-${k}`), head = el('div', '', 'choice-head'), text = el('span', '', 'says');
      head.append(el('b', w.head), el('i', 'SELECTED', 'picked-tag'));
      text.append(head, el('span', w.text, 'effect'), el('em', w.cost, 'cost'));
      b.append(text); b.dataset.key = `w${k}`; (b as HTMLButtonElement).disabled = k === 'yes' && broke; return b;
    });
    const look = () => { l.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === `w${this.word}`))); go.textContent = says[this.word!]!.head; };
    const pair = el('section', '', 'pair'); pair.append(...l, el('p', 'Your word is final.', 'small')); body.append(pair); look();
  }
  /** My twelve, a year older: who has learned, who has lost his legs. */
  private winters(): void {
    const s = this.s, was = this.past!, got = harvest(s), before = new Map(crew(was, this.me).map((p) => [p.name, p])), GROUP: Record<Stage, string> = { learning: 'STILL LEARNING', prime: 'AT THEIR BEST', slowing: 'SLOWING DOWN' }, gone = (s.relief ?? []).filter((r) => r.year === s.year && r.club !== this.me).map((r) => `${r.out} (${CLUBS[r.club].short})`);
    this.title(`WINTER ${yearOf(was)}`, `Everybody is a year older.${gone.length ? ` Gone from the other clubs: ${gone.join(', ')}.` : ''}`, 'OFF-SEASON REPORT');
    const all = crew(s, this.me).map((p) => ({ p, age: ageOf(s, p.name)!, moved: moves(p, before.get(p.name) ?? p) }));
    const up = all.filter((q) => q.moved.some(([, a, b]) => b > a)).length, down = all.filter((q) => q.moved.some(([, a, b]) => b < a)).length;
    const pills: HTMLElement[] = [];
    if (up) { const p = el('span', 'IMPROVED ', 'pill'); p.append(el('b', String(up))); pills.push(p); }
    if (down) { const p = el('span', 'SLOWED ', 'pill alarm'); p.append(el('b', String(down))); pills.push(p); }
    if (pills.length) this.end(...pills);
    for (const g of ['learning', 'prime', 'slowing'] as Stage[]) {
      const l = all.filter((q) => stageOf(q.age - 1) === g).sort((a, b) => a.age - b.age); if (!l.length) continue; const box = this.plate(GROUP[g], `winter ${g}`); $('season-body').append(box);
      for (const { p, age, moved } of l) { const r = el('div'), what = el('span', moved.length || g !== 'learning' ? '' : s.relief?.some((r) => r.club === this.me && r.year === s.year && boyOf(r.club, r.number)?.name === p.name) ? 'His first season.' : 'He learns while he plays.'), left = ready(s, p, got); if (!moved.length && g === 'prime') what.textContent = 'Nothing changes.'; if (!moved.length && g === 'slowing') what.textContent = 'Nothing lost this time.'; if (g === 'slowing' && crowned(s)?.name === p.name) what.append(el('em', 'The Chrome Sphere keeps him young.')); for (const [k, a, b] of moved) { const q = el('i', `${k} ${a} `, b > a ? 'more' : 'less'); q.append(el('b', `→ ${b}`)); what.append(q); } if (left) what.append(el('em', `${many(left, 'point', 'points')} to place.`)); r.append(portrait(p, this.me), el('b', p.name), el('small', `${p.role}, ${age}`), what); box.append(r); }
    }
    $('season-acts').append(this.button(`START ${yearOf(s)}`, () => { this.past = undefined; this.view = 'table'; this.draw(); }, 'btn-primary go'));
  }
  /** The evening after the final: the best man of all, the two behind him, and the three other trophies. */
  private gala(): void {
    const s = this.s, year = yearOf(s), l = runners(s), won = awards(s), top = l.slice(0, 3), hall = legends(s), body = $('season-body'), who = (q: { name: string; club: Club }) => known(q.club).find((p) => p.name === q.name)!, first = top[0];
    this.title('THE CHROME SPHERE', `${first.name}, ${CLUBS[first.club].short}, is the best man of ${year}.`, `${year} AWARDS`);
    this.end(tint(el('span', `${CLUBS[first.club].short} · ${Math.round(first.total)} PTS`, 'pill away'), first.club));
    const PARTS: Record<keyof Vote, string> = { stats: 'Goals and blows', team: 'His club', big: 'Big moments', steady: 'Always there' }, did = (q: Runner) => [`${q.role}, ${q.age}`, q.goals ? many(q.goals, 'goal', 'goals') : '', q.blows ? `${q.blows} sent to the crane` : '', q.role === 'Goalkeeper' ? `${rate(s, q).toFixed(1)} let in each match` : ''].filter(Boolean).join(' · ');
    const plinth = tint(this.plate(String(year), 'sphere'), first.club), ball = el('div', '', 'chrome'), says = el('div', '', 'says'), votes = el('div', '', 'votes'); ball.append(el('b', first.name.toUpperCase()), el('small', String(year)));
    for (const k of Object.keys(PARTS) as (keyof Vote)[]) { const i = el('i', '', 'gauge-bar'); i.style.setProperty('--now', `${(first.vote[k] / VOTE[k]) * 100}%`); votes.append(el('span', PARTS[k]), i, el('strong', String(Math.round(first.vote[k])))); }
    says.append(el('b', first.name.toUpperCase()), el('small', did(first)), votes); plinth.append(portrait(who(first), first.club), ball, says);
    const line = (head: string, q: { name: string; club: Club }, what: string) => { const r = tint(el('div'), q.club), t = el('span'); t.append(el('em', head), el('b', q.name), el('small', what)); r.append(portrait(who(q), q.club), t); return r; };
    const next = this.plate('BEHIND HIM', 'medals'); next.append(...top.slice(1).map((q) => line(`${Math.round(q.total)} against ${Math.round(first.total)}`, q, `${CLUBS[q.club].short}. ${did(q)}`)));
    const rest = this.plate('THE OTHER TROPHIES', 'medals'); rest.append(...won.filter((m) => m.trophy).map((m) => { const q = l.find((v) => v.name === m.name && v.club === m.club)!; return line(TROPHIES[m.trophy], m, `${CLUBS[m.club].short}. ${m.trophy === 1 ? `${many(q.blows, 'man', 'men')} sent to the crane` : m.trophy === 2 ? `${rate(s, q).toFixed(1)} goals let in each match` : `The best under 24. ${did(q)}`}`); }));
    const side = el('section', '', 'side'); side.append(next, rest); if (hall.length) { const h = this.plate('INTO THE HALL OF FAME', 'medals'); h.append(...hall.map((g) => line(g.role, g, this.life(g)))); side.append(h); } body.append(plinth, side);
    $('season-acts').append(this.button('GO ON', () => { this.view = 'table'; this.draw(); }, 'btn-primary go'));
  }
  /** A whole career in a line. */
  private life(g: Legend): string { return `${CLUBS[g.club].short}. ${many(g.matches, 'match', 'matches')}, ${many(g.goals, 'goal', 'goals')}, ${g.blows} sent to the crane.${g.medals.length ? ` ${g.medals.map((m) => `${TROPHIES[m.trophy].replace('The ', '')} ${m.year}`).join(', ')}.` : ''}${g.stood ? ' Stayed for one last cup, and won it.' : ''}`; }
  /** Everything a man has done since the career began, this season included. */
  private career(name = ''): string { const now = (this.did ??= deeds(this.s))[name] ?? [0, 0, 0], [m, g, b] = (this.s.past?.[name] ?? [0, 0, 0]).map((v, i) => v + now[i]); const p = crew(this.s, this.me).find((q) => q.name === name), last = p && !waiting(this.s) && leaving(this.s, p) ? (endOf(this.s, name) ? 'His career is over. ' : sold(this.s, name) ? 'Sold, he leaves this winter. ' : 'His last season. ') : ''; const won = medalsOf(this.s, name).map((q) => `${TROPHIES[q.trophy].replace('The ', '')} ${FOUNDED + q.year}`).join(', '); return m || last ? `${last}${won ? `${won}. ` : ''}Career: ${many(m, 'match', 'matches')}, ${many(g, 'goal', 'goals')}, ${b} sent to the crane` : ''; }
  private did?: ReturnType<typeof deeds>;
  private annals(): HTMLElement { return this.button('HONOURS', () => { this.came = this.view; this.view = 'honours'; this.draw(); }); }
  /** Every season finished here, the latest on top, beside the Hall of Fame and trophy marks. */
  private honours(): void {
    const l = this.on.honours().reverse(), cups = l.filter((h) => h.champion === h.club).length, old = l.flatMap((h) => h.hall ?? []);
    const statPill = (label: string, value: number, cls = 'pill') => { const p = el('span', `${label} `, cls); p.append(el('b', String(value))); return p; };
    this.title('HONOURS', l.length ? `${many(l.length, 'season', 'seasons')} in the ledger · ${cups ? many(cups, 'cup', 'cups') : 'no cup yet'}.` : 'A season is engraved here once its final is over.');
    this.end(statPill('SEASONS', l.length), statPill('CUPS', cups, cups ? 'pill cup-pill' : 'pill'), statPill('LEGENDS', old.length));

    const box = this.plate('SEASON BY SEASON', 'honours');
    if (l.length) {
      const wrap = el('div', '', 'scroll'), t = el('table'), head = el('tr');
      [['YEAR', 'yr'], ['YOUR CLUB', 'name'], ['FINISH', 'place'], ['CHAMPION', 'champ'], ['SCORER & SPHERE', 'note more']].forEach(([text, cls]) => head.append(el('th', text, cls)));
      t.append(head);
      for (const h of l) {
        const won = h.champion === h.club, tr = el('tr', '', won ? 'cup' : '');
        const mineTd = tint(el('td', CLUBS[h.club].short, 'name'), h.club);
        const champTd = tint(el('td', '', 'champ'), h.champion);
        champTd.append(won ? el('em', 'CHAMPIONS', 'cup-tag') : el('span', CLUBS[h.champion].short, 'name-tag'));
        const noteTd = el('td', '', 'note more');
        if (h.scorer) {
          noteTd.append(el('span', `${h.scorer.name} · ${many(h.scorer.goals, 'goal', 'goals')}`));
          if (h.sphere) noteTd.append(el('small', `Sphere: ${h.sphere.name}`));
        } else noteTd.append(el('span', 'No goals'));
        tr.append(el('td', String(h.year), 'yr'), mineTd, el('td', ['1ST', '2ND', '3RD', '4TH', '5TH', '6TH'][h.place - 1] ?? String(h.place), 'place'), champTd, noteTd);
        t.append(tr);
      }
      wrap.append(t); box.append(wrap);
    } else {
      const empty = el('div', '', 'empty-ledger');
      if (this.s) {
        const crest = tint(el('i', '', 'logo'), this.me);
        empty.append(crest, el('strong', `SEASON ${yearOf(this.s)} IN PROGRESS`), el('span', `${CLUBS[this.me].club} · ${over(this.s) ? 'Final complete' : isFinal(this.s) ? 'The Final' : `Day ${this.s.day + 1} of ${DAYS}`}`, 'sub'));
      } else empty.append(el('strong', 'NO SEASON COMPLETED YET'));
      empty.append(el('p', 'Finish the final to engrave the first line of the ledger: champion, table finish, top scorer and Chrome Sphere.', 'hint'));
      box.append(empty);
    }

    const fame = this.plate('HALL OF FAME', 'fame');
    if (old.length) {
      const list = el('div', '', 'legends');
      for (const g of old) {
        const card = tint(el('article', '', 'legend'), g.club), p = known(g.club).find((q) => q.name === g.name);
        const info = el('div', '', 'legend-info'), head = el('div', '', 'legend-head');
        head.append(el('b', g.name), el('span', `${CLUBS[g.club].short} · ${g.role} · UNTIL ${g.year}`, 'who'));
        const stats = el('div', '', 'legend-stats');
        stats.append(el('span', `${g.matches} M`), el('span', `${g.goals} G`), el('span', `${g.blows} CRANE`));
        info.append(head, stats);
        if (g.medals.length || g.stood) {
          const medals = el('div', '', 'legend-medals');
          for (const m of g.medals) medals.append(el('em', `${TROPHIES[m.trophy].replace('The ', '')} ${m.year}`, m.trophy === 0 ? 'sphere-tag' : ''));
          if (g.stood) medals.append(el('em', 'LAST-STAND CUP', 'sphere-tag'));
          info.append(medals);
        }
        card.append(p ? portrait(p, g.club) : el('span', '', 'face'), info);
        list.append(card);
      }
      fame.append(list);
    } else {
      const empty = el('div', '', 'empty-fame');
      empty.append(el('strong', 'NO LEGENDS INDUCTED YET'), el('p', 'Any player from any club enters when he retires, provided he earned one of the four marks below.', 'hint'));
      fame.append(empty);
    }

    const marks = this.plate('TROPHIES & ENTRY MARKS', 'marks'), grid = el('div', '', 'trophy-grid');
    const trophyInfo: [string, string, boolean][] = [
      [TROPHIES[0], 'Best player of the season · instant entry', true],
      [TROPHIES[1], 'Most opponents sent to the crane', false],
      [TROPHIES[2], 'Lowest goals conceded per match (GK)', false],
      [TROPHIES[3], 'Best player under 24 years old', false],
    ];
    for (const [name, desc, prime] of trophyInfo) {
      const item = el('div', '', prime ? 'trophy prime' : 'trophy');
      item.append(el('b', name.replace('The ', '').toUpperCase()), el('small', desc));
      grid.append(item);
    }
    const bar = el('div', '', 'entry-bar');
    bar.append(el('span', 'HALL ENTRY', 'entry-label'));
    for (const door of ['1 CHROME SPHERE', `${HALL.others} OTHER TROPHIES`, `${HALL.goals}+ GOALS`, `${HALL.blows}+ CRANE`]) bar.append(el('em', door));
    marks.append(grid, bar);

    const sideCol = el('div', '', 'fame-col');
    sideCol.append(fame, marks);
    $('season-body').append(box, sideCol);
    $('season-acts').append(this.button('DONE', () => { this.view = this.came; this.came = 'table'; this.draw(); }, 'btn-primary'));
  }
  private older(): HTMLElement[] { return this.on.older() ? [this.button('OLD SEASON', this.on.resume, 'btn-secondary')] : []; }

  /** The nine who start, face by face, each over what he has left. Clicking a face opens his Player Card. */
  private faces(nine: number[]): HTMLElement {
    const s = this.s, st = states(s, this.me), all = crew(s, this.me), box = el('div', '', 'faces'), head = el('h4', 'STARTING NINE');
    head.append(el('small', 'CLICK FOR CARD')); box.append(head);
    const ordered = [...nine.map((n) => all.find((q) => q.number === n)!), ...all.filter((q) => !nine.includes(q.number))];
    for (const n of nine) {
      const p = all.find((q) => q.number === n)!, b = el('button', '', 'face-btn'), i = el('i', '', 'gauge-bar'), left = s.men[this.me][n].energy;
      b.setAttribute('type', 'button'); b.setAttribute('aria-label', `${p.name}, ${p.role}, energy ${left}`);
      b.onclick = () => { if (this.busy || performance.now() - this.since < 300) return; this.on.press(); this.inspect(ordered, p.number); };
      i.style.setProperty('--now', `${left}%`); i.dataset.state = fuel(left); b.classList.toggle('hurt', st[n] !== 'fit'); b.append(portrait(p, this.me), i, el('small', p.name)); box.append(b);
    }
    return box;
  }
  /** Mine against theirs: the paintings, the chemistry of the two nines and what each club is known for. */
  private duel(nine: number[]): HTMLElement {
    const s = this.s, foe = foeOf(s), box = el('section', '', 'duel'), corner = (c: Club) => { const d = tint(el('div'), c); d.append(el('i', '', 'logo'), el('b', CLUBS[c].short)); return d; }, p = el('p'), chem = el('span', 'TEAM CHEM '), plays = el('span', `${CLUBS[this.me].synergy!.toUpperCase()} vs ${CLUBS[foe].synergy!.toUpperCase()}`);
    chem.append(el('b', String(chemistry(s, this.me, nine))), ' vs ', el('b', String(side(s, foe).chemistry))); p.append(chem, ' ', plays); box.append(corner(this.me), el('em', 'VS'), corner(foe), p); return box;
  }
  /** Two gauges: the crowd that will be there, and what lies between the two clubs. Away hype wears the host's colour. */
  private air(): HTMLElement {
    const s = this.s, g = airOf(s, today(s)[0]), box = el('section', '', 'air'), away = g.home !== this.me;
    const bar = (name: string, v: number, over: string, cls: string, host?: Club) => { const d = el('div', '', cls), i = el('i', '', 'gauge-bar mark'); if (host !== undefined) tint(d, host); i.style.setProperty('--now', `${v}%`); d.append(el('b', name), el('strong', String(v)), i, el('small', over), el('u', String(LINE))); return d; };
    box.append(bar(away ? 'THEIR CROWD HYPE' : 'CROWD HYPE', g.hype, away ? 'Carries their nine' : 'Carries your nine', `${away ? 'away ' : ''}${g.hype >= LINE ? 'on' : ''}`.trim(), away ? g.home : undefined), bar('HEAT', g.heat, 'Rivalry Night', g.heat > LINE ? 'heat on' : 'heat')); return box;
  }
  /** The two gauges in words. */
  private crowd(): string {
    const s = this.s, g = airOf(s, today(s)[0]), them = CLUBS[g.home].short, full = g.hype >= LINE;
    return `${g.home !== this.me ? `Crowd Hype of ${them}: ${g.hype}. ${full ? 'Their crowd carries them.' : 'Too quiet to carry them.'} Yours: ${hypeOf(s, this.me)}.` : `Crowd Hype: ${g.hype}. ${full ? 'The crowd carries your nine.' : `From ${LINE}, it carries your nine.`}`} Heat: ${g.heat}. ${g.heat > LINE ? 'Men break more easily.' : `Above ${LINE}, a Rivalry Night.`}`;
  }
  /** What the scout has to say, in a few words. `prey`: whom I paid to have carried off; `king`: whom they are after. */
  private bought(prey?: string, king?: string): HTMLElement {
    const s = this.s, c = foeOf(s), all = crew(s, c), now = s.buys.filter((b) => b.club === c && b.day === s.day), spent = now.reduce((n, b) => n + PRICE[b.deal], 0), geared = all.flatMap(worn).length, box = el('section', '', 'alert theirs'), list = el('ul', '', 'facts');
    const l = [...(geared ? [many(geared, 'implant', 'implants')] : []), ...s.buys.filter((b) => b.club === c && b.deal === 'sign').map((b) => `${named(c, b.number)} signed`), ...now.filter((b) => b.deal === 'heal' && all.some((q) => q.number === b.number)).map((b) => `${named(c, b.number)} ${s.men[c][b.number].miss ? 'out' : 'healed'}`), ...(king ? [`Hunting ${king}`] : []), ...(prey ? [`Bounty on ${prey}`] : [])];
    for (const v of l.length ? l : ['No implant, no new signing']) list.append(el('li', v)); box.append(el('h4', spent ? `${CLUBS[c].short} SPENT ${money(spent)}` : `${CLUBS[c].short} SPENT NOTHING`), list); return box;
  }
  /** What the club of the day has bought: seen here before anybody walks out. */
  private scout(): HTMLElement {
    const s = this.s, c = foeOf(s), all = crew(s, c), now = s.buys.filter((b) => b.club === c && b.day === s.day), spent = now.reduce((n, b) => n + PRICE[b.deal], 0), here = (n: number) => all.some((p) => p.number === n), box = tint(el('section', '', 'scout'), c);
    const l = [...s.buys.filter((b) => b.club === c && b.deal === 'sign').map((b) => `${named(c, b.number)} in, ${named(c, b.out!)} out.`), ...s.buys.filter((b) => b.deal === 'transfer' && b.number === 20 + c).map(() => `${WANTED[c - 1].man.name} sold to you, ${WANTED[c - 1].boy.name} takes over.`), ...all.filter((p) => p.implant).map((p) => `${p.name}: ${p.implant}${p.legacy ? `, from ${p.legacy[p.legacy.length - 1]}` : ''}${p.second ? `, then ${p.second}` : ''}.`), ...now.filter((b) => b.deal === 'heal' && here(b.number)).map((b) => `${named(c, b.number)} healed${s.men[c][b.number].miss ? ', still out' : ', plays'}.`)];
    box.append(el('b', spent ? `${CLUBS[c].short} SPENT ${money(spent)}` : `${CLUBS[c].short} SPENT NOTHING TODAY`), el('p', l.join(' ') || 'No implant, no new man.')); return box;
  }
  /** I passed, they did not. */
  private signed(): void {
    const s = this.s, c = foeOf(s), b = [...s.buys].reverse().find((q) => q.club === c && q.deal === 'sign') as Buy, p = FREE.find((q) => q.number === b.number)!;
    this.title(`${CLUBS[c].short} SIGN ${p.name!.toUpperCase()}`, `You passed on him. ${CLUBS[c].club} did not.`, 'TRANSFER WIRE');
    this.end(tint(el('span', CLUBS[c].short, 'pill away'), c));
    const box = tint(this.plate('ON THE WIRE', 'alone wire'), c), man = el('div', '', 'offer'), says = el('div'); man.append(portrait(p, c), says); box.append(man); says.append(el('b', `${p.number} ${p.name!.toUpperCase()}, ${p.role.toUpperCase()}`), el('p', `He takes the place of ${named(c, b.out!)}, and ${propose(s, c).includes(b.number) ? 'starts today against you' : 'waits on their bench today'}.`)); $('season-body').append(box);
    $('season-acts').append(this.button('GO ON', this.on.onward, 'btn-primary go'));
  }
  /** What the crowd paid, line by line. */
  private paid(): void {
    const s = this.s, r = s.results.find((q) => q.day === s.day - 1 && q.clubs[0] === this.me)!, air = airOf(s, r.clubs, r.day, r.said?.tone), l = bill(r, 0, air, heel(s, r.day)), net = paid(l), after = s.purse[this.me], before = after - net;
    const t = el('table', '', 'bill'), row = (a: string, b: number, total = false) => { const q = el('tr', '', total ? 'net' : b < 0 ? 'cost' : 'gain'); q.append(el('td', a), el('td', b < 0 ? `−${money(-b)}` : `+${money(b)}`)); t.append(q); };
    this.title(r.score[0] > r.score[1] ? 'WON' : r.score[0] < r.score[1] ? 'LOST' : 'DRAWN', turning(r), `DAY ${r.day + 1} RECEIPTS`);
    const netPill = el('span', `${net < 0 ? '−' : '+'}${money(Math.abs(net))} CREDITS`, net < 0 ? 'pill alarm' : 'pill cup-pill');
    this.end(netPill);
    l.forEach((q) => row(q[0] === 'door' ? `Gate, ${air.home !== this.me ? `${CLUBS[air.home].short} crowd` : 'your crowd'} at ${air.hype}` : PAID[q[0]](q[1]), q[2]));
    row(r.wages ? 'NET BALANCE' : 'PAID', net, true);
    const a = this.plate(r.wages ? 'THE TAKINGS' : 'WHAT THE CROWD PAID', 'takings'), z = this.plate('YOUR PURSE', 'till');
    a.append(t);
    const flow = el('dl', '', 'purse-flow');
    for (const [k, v, cls] of [['BEFORE MATCH', money(before), ''], ['THIS MATCH', `${net < 0 ? '−' : '+'}${money(Math.abs(net))}`, net < 0 ? 'cost' : 'gain'], ['NEW BALANCE', money(after), 'now']]) {
      const d = el('div', '', cls); d.append(el('dt', k), el('dd', v)); flow.append(d);
    }
    const hero = el('div', '', 'purse-hero'); hero.append(el('span', 'AVAILABLE FUNDS', 'kicker'), el('strong', money(after)), el('em', 'CREDITS'));
    z.append(hero, flow, el('p', 'For the clinic, the implants and the men you want.', 'purse-note'));
    $('season-body').append(a, z);
    $('season-acts').append(this.button('GO ON', () => { this.view = 'table'; this.draw(); }, 'btn-primary go'));
  }

  /** The clinic, the implants and the man without a club. One press shows the bargain, the next one pays. */
  private locker(): void {
    const s = this.s, all = crew(s, this.me), st = states(s, this.me), got = harvest(s), free = offer(s), sale = market(s), move = sale.find((q) => q.man.number === this.wanted), on = move?.man ?? (free?.number === this.wanted ? free : undefined), how: Deal = move ? 'transfer' : 'sign', foe = this.single ?? foeOf(s), have = s.purse[this.me], man = all.find((p) => p.number === this.picked), panel = this.plate('THE DESK', 'deal desk'), body = $('season-body'), acts = $('season-acts');
    this.title('LOCKER ROOM', this.single !== undefined ? this.even() : `Next: ${isFinal(s) ? 'the final' : today(s)[0][0] !== this.me ? 'away' : 'at home'} against ${PLAYABLE[foe].short}. Wages: ${money(payroll(s, this.me))} a match.`);
    const wait = el('b', '', 'plate due'), due = this.single === undefined ? all.reduce((n, p) => n + ready(s, p, got), 0) : 0; wait.append(many(due, 'POINT', 'POINTS'), el('span', ' TO PLACE')); this.end(this.purse(), ...(due ? [wait] : []), ...(this.single === undefined ? [this.quotaPill(locals(s, this.me), QUOTA.twelve, `Local men among your twelve. The league asks for at least ${QUOTA.twelve}.`)] : []));
    /** A man from outside, on a plate like those of my men. */
    const ware = (p: Member, club: Club, m?: { energy: number; miss: number }) => { const b = tint(small({ man: p, club, energy: m?.energy ?? 100, role: m ? `${p.role} · ${PLAYABLE[club].short}` : p.role, badge: m?.miss ? { text: `OUT ${m.miss}`, kind: 'bad' } : undefined, seen: false, picked: false, shut: false }), club); b.onclick = () => this.look(p.number); return b; };
    const marketHead = (label: string, price: number, extra?: string) => {
      const h = el('h4', '', 'market-head');
      h.append(el('span', label), el('em', `${money(price)} CR`, 'price-tag'));
      if (extra) h.append(el('em', extra, 'mini-tag warn'));
      return h;
    };
    const goods = [...(free ? [free] : []), ...sale.map((q) => q.man)], shop: HTMLElement[] = [];
    if (free) {
      const warn = !isFinal(s) && this.single === undefined ? ` Pass, and ${PLAYABLE[foe].short} may sign him.` : '';
      const note = el('div', '', 'market-note');
      note.append(el('b', 'FREE AGENT ON THE WIRE'), el('p', `Fresh, and better than most.${warn}`));
      shop.push(marketHead('FREE AGENT', PRICE.sign), ware(free, this.me), note);
    } else {
      const b = s.buys.find((q) => q.deal === 'sign' && q.day === s.day), last = b && FREE.find((p) => p.number === b.number)!;
      if (b && last) shop.push(el('p', `${last.name} has signed with ${b.club !== this.me ? PLAYABLE[b.club].short : 'you'}. Nobody else today.`, 'gone'));
      else if (s.day < WINDOW[0] && this.single === undefined) shop.push(el('p', `The transfer window opens in ${many(WINDOW[0] - s.day, 'day', 'days')}.`, 'gone'));
    }
    if (isOpen(s)) shop.push(marketHead('TRANSFER WINDOW', PRICE.transfer, s.day === WINDOW[1] ? 'LAST DAY' : undefined), ...(sale.length ? sale.map((q) => ware(fitted(q.man), q.club, s.men[q.club][q.was])) : [el('p', 'You have bought them all.', 'gone')]));
    const word = (n: number) => ({ fit: numb(s, this.me, all.find((p) => p.number === n)!.name) ? 'On Stims' : '', light: 'Light injury', grave: `Out, ${many(s.men[this.me][n].miss, 'match', 'matches')}`, forced: 'Plays hurt', banned: 'Suspended', over: 'Career over' })[st[n]], ask = this.asked, title = panel.firstElementChild!;
    /** What one of mine has learned, and while he is the one chosen, where his points can go. */
    const grown = (p: Member): Grown => {
      const n = p.number, on = this.picked === n, stand = standing(s, p, got), after = (key: string) => { this.on.changed(); this.since = performance.now(); this.draw(key); };
      const put = (k: keyof Attributes) => { if (!on || stop(s, this.me, n, k)) return undefined; const b = this.button('', () => { if (place(s, this.me, n, k)) { const to = [k, ...STRONG[p.role]].find((v) => !stop(s, this.me, n, v)); after(to ? `up-${to}` : String(n)); } }, 'up'); b.dataset.key = `up-${k}`; return b; };
      const all = on && ready(s, p, got) ? this.button('PLACE THEM FOR ME', () => { if (drill(s, this.me, n)) after(String(n)); }, 'btn-secondary') : undefined; if (all) all.dataset.key = 'drill'; return { ...stand, ...form(s, this.me, n), full: full(s, p), placed: s.grown?.[p.name!] ?? {}, put, all };
    };
    /** A man on the desk, mine or not, and what is being settled about him. */
    const show = (p: Member, head = '', note = '', chips?: SmallBadge[]) => {
      const q = sale.find((v) => v.man === p), own = !q && p !== free, m = q ? s.men[q.club][q.was] : own ? s.men[this.me][p.number] : undefined, as = q ? fitted(p) : p, no = own && refusal(s, this.me, 'fit', p.number);
      panel.replaceChildren(title, ...sheet({ man: as, club: q ? q.club : this.me, energy: m?.energy ?? 100, word: own ? word(p.number) : m?.miss ? `Out, ${many(m.miss, 'match', 'matches')}` : '', age: ageOf(s, p.name), against: own ? undefined : man, head, note, chips, bargain: !own, price: own && no !== 'done' ? (no === 'season' ? 'Next season' : `${PRICE.fit} CR`) : undefined, later: own ? this.ahead(p) : undefined, grown: own && this.single === undefined && !head ? grown(p) : undefined }));
    };
    /** First press: what it costs and what is left. Second press: paid. */
    const pay = (deal: Deal, text: string, n: number, out?: number, done = '') => {
      const no = refusal(s, this.me, deal, n, out), b = this.button(no === 'done' ? done : ask === deal ? `SURE? PAY ${PRICE[deal]}` : `${text}, ${PRICE[deal]}`, () => { if (this.asked !== deal) { this.asked = deal; this.since = performance.now(); this.draw(deal); return; } if (buy(s, this.me, deal, n, out)) { this.on.changed(); if (out !== undefined) { this.leave(); this.picked = n; } this.asked = undefined; } this.since = performance.now(); this.draw(String(n)); }, ask === deal ? 'btn-primary sure' : 'btn-primary');
      b.dataset.key = deal; b.append(el('small', no ? (no === 'done' ? (deal === 'heal' ? 'Once for each injury' : deal === 'second' ? 'Both are in' : 'One for each man') : deal === 'second' && no !== 'season' ? later(s, this.me, man!)!.shut! : NO[no]) : `leaves ${money(have - PRICE[deal] + (deal === 'transfer' ? RESALE : 0))}`)); (b as HTMLButtonElement).disabled = !!no; acts.append(b);
    };
    if (on) {
      const there = locals(s, this.me) - (man && local(man, PLAYABLE[this.me]) ? 1 : 0) + (local(on, PLAYABLE[this.me]) ? 1 : 0);
      if (!man) show(on, 'WHO LEAVES?', move ? `He comes with his implant. Whoever leaves is sold for ${RESALE}. ${all[0].star ? 'The keeper stays' : `The keeper and ${all.find((p) => p.star)?.name ?? 'the star'} stay`}.` : `${on.name} takes his place. The keeper stays.`);
      else {
        const chemNow = side(s, this.me, s.nine).chemistry ?? 0, chemNext = there < QUOTA.twelve ? chemNow : chemistryAfter(s, this.me, on.number, man.number, how), dChem = chemNext - chemNow;
        const chips: SmallBadge[] = [];
        if (there >= QUOTA.twelve) chips.push({ text: `CHEM ${chemNow} → ${chemNext} (${dChem > 0 ? '+' : dChem < 0 ? '−' : '±'}${Math.abs(dChem)})`, kind: dChem > 0 ? 'bond' : dChem < 0 ? 'bad' : 'info' });
        chips.push({ text: `LOCAL ${there}/${QUOTA.twelve}`, kind: there < QUOTA.twelve ? 'bad' : 'info' });
        if (this.single === undefined) {
          const wIn = wage(s, move ? fitted(on) : on), wOut = wage(s, man);
          chips.push({ text: `WAGES ${wIn} VS ${wOut}`, kind: wIn > wOut ? 'warn' : wIn < wOut ? 'bond' : 'info' });
        }
        if (move) chips.push({ text: `+${RESALE} RESALE`, kind: 'bond' });
        show(on, `${on.name!.toUpperCase()} IN · ${man.name!.toUpperCase()} OUT`, `${man.name} is ${move ? `sold for ${RESALE}` : this.single !== undefined ? 'out for this match' : 'gone for good'}${worn(man).length ? ` with his ${worn(man).join(' and ')}` : ''}.${ask ? ' Nothing is ever paid back.' : ''}`, chips);
        pay(how, `${move ? 'BUY' : 'SIGN'} ${on.name!.toUpperCase()}`, on.number, man.number);
      }
    } else if (man) {
      // The first one, then the second. A single match knows only the first.
      const m = s.men[this.me][man.number], fit = man.implant && this.single === undefined ? 'second' : 'fit';
      if (ask === 'heal') show(man, 'THE CLINIC', m.miss > 1 ? 'It takes one match off. The next one is still missed.' : 'Back for the next match, as good as new.');
      else if (ask === fit) show(man, ...(this.single !== undefined ? ['FOR THIS MATCH', 'Nothing here touches your season.'] : ['FOR GOOD', 'Once it is in, it stays in.']));
      else show(man, '', m.miss ? (m.healed ? 'The clinic has done what it can.' : 'The clinic takes one match off.') : '');
      if (m.miss) pay('heal', 'HEAL', man.number, undefined, 'HEALED'); pay(fit, fit === 'second' ? 'SECOND IMPLANT' : 'IMPLANT', man.number, undefined, 'FITTED');
    } else {
      // Nobody chosen yet: the desk follows the arrows, over my men or over those for sale.
      this.regard = () => { const p = [...all, ...goods].find((q) => q.number === this.seen); if (!p) return; const m = all.includes(p) && s.men[this.me][p.number]; show(p, '', !m ? 'Press him to take him.' : this.single === undefined && ready(s, p, got) ? 'Press him to place his points.' : m.miss && !m.healed ? 'Press him: the clinic takes one match off.' : p.implant ? (this.ahead(p)?.price ? 'Press him to fit his second implant.' : '') : this.single !== undefined ? 'Press him to fit his implant, for this match.' : refusal(s, this.me, 'fit', p.number) === 'season' ? '' : 'Press him to fit his implant.'); };
      const here = this.stall && goods.length ? goods : all; if (!here.some((p) => p.number === this.seen)) this.seen = (here.find((p) => p.star) ?? here[0]).number; this.regard();
    }
    // Two pages on one plate: my men, and whoever is for sale.
    const box = el('section', '', `panel-steel men twelve${this.stall ? ' stall' : ''}`), tabs = el('div', '', 'tabs'); tabs.setAttribute('role', 'tablist');
    const tab = (text: string, market: boolean) => { const b = el('button', text), here = this.stall === market; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(here)); b.dataset.key = market ? 'market' : 'men'; b.onclick = () => { if (this.busy || performance.now() - this.since < 300) return; this.on.press(); this.turn(market); }; return b; };
    tabs.append(tab('YOUR MEN', false)); if (shop.length) { const b = tab('ON THE MARKET', true); if (goods.length) b.append(el('em', String(goods.length))); tabs.append(b); } box.append(tabs); if (this.stall) box.append(...shop); else box.append(...all.map((p, i) => { const b = small({ man: p, club: this.me, energy: s.men[this.me][p.number].energy, badge: this.statusBadge(p.number), seen: false, picked: this.picked === p.number, shut: false, points: this.single === undefined ? ready(s, p, got) : 0 }); b.onclick = () => { if (this.busy || performance.now() - this.since < 300) return; this.on.press(); this.asked = undefined; this.picked = this.picked === p.number ? -1 : p.number; this.draw(String(p.number)); }; (b as HTMLButtonElement).disabled = !!on && (!i || (!!move && !!p.star)); return b; }));
    body.append(box, panel);
    const leftActs: HTMLElement[] = [this.button(on ? 'CANCEL' : 'DONE', () => { if (on) this.turn(true, on.number); else this.out(); }, on ? 'btn-secondary' : 'btn-secondary back'), this.cards(all)];
    if (s.under) { const b = this.button('TERMINAL', () => { this.leave(); if (s.under!.fresh) { this.greeted = true; delete s.under!.fresh; this.on.changed(); } else this.greeted = false; this.theirs = false; this.prey = -1; this.view = 'terminal'; this.draw(); }, 'btn-secondary crt'); if (s.under.fresh) b.append(el('small', '1 message')); leftActs.push(b); }
    acts.prepend(...leftActs);
  }
  /** Just let in: their message is still on the screen. */
  private greeted = false;
  /** One of their deals. First press: what it does and what it costs. Second press: done. `back`: what is looked at after that. */
  private deal(key: string, text: string, price: number, why: No | undefined, said: string, go: () => boolean, back: string, cls: string): void {
    const s = this.s, b = this.twice(key, `${text}, ${price}`, () => { if (go()) this.on.changed(); this.since = performance.now(); this.draw(back); }, cls); if (this.sure !== key) b.append(el('small', why ? said || NEVER[why] : `leaves ${money(s.purse[this.me] - price)}`)); (b as HTMLButtonElement).disabled = !!why; $('season-acts').append(b);
  }
  /** How closely the league looks, and what makes it look away. */
  private gauge(): HTMLElement {
    const v = this.s.under!.scrutiny, box = this.plate('LEAGUE SCRUTINY', 'outside'), g = el('div', '', 'scrutiny'), bar = el('i', '', 'gauge-bar'); g.dataset.stage = stage(v); bar.style.setProperty('--now', `${v}%`); g.append(el('strong', String(v)), bar);
    box.append(g, el('p', `Falls by ${SCRUTINY.quiet} after a match without a deal or an overclocked man on the floor, and by half over the winter. From ${STAGES.league}, they come the morning after.`)); return box;
  }
  /** The other page of the terminal is on: their nine, not mine. And the one looked at, by number. */
  private theirs = false; private prey = -1;
  /** What can be done to the club I meet next. */
  private dirty(): void {
    const s = this.s, u = s.under!, foe = foeOf(s), nine = side(s, foe).members, man = nine.find((p) => p.number === this.prey), mob = side(s, this.me, s.nine).members, by = hunter(mob), club = CLUBS[foe].short, desk = tint(this.plate('UNSIGNED', 'deal'), foe), o = el('div', '', 'offer'), t = el('div'), aimed = nine.find((p) => p.name === u.bounty);
    this.title('DIRTY OPS', ''); $('season-line').append(this.purse(), `Next: ${club}. One deal before each match.`); if (man) o.append(portrait(man, foe)); o.append(t); desk.append(o); const say = (head: string, text: string) => t.append(el('b', head), el('p', text)), who = by ? `${by.name}, your ${by.role},` : 'Nobody';
    if (this.sure === 'leak') say(`${club} IN THE PAPERS`, `What they say about each other in the showers, printed the morning of the match. Team Chemistry −${LEAK.bond} for them, one match. Scrutiny +${SCRUTINY.leak}.`);
    else if (this.sure === 'bounty' && man) say(`A PRICE ON ${man.name!.toUpperCase()}`, `${who} goes after him all match, ball or no ball. While he does, you play one short. It works a little less than one time in two, and it is paid now. Scrutiny +${SCRUTINY.bounty}.`);
    else if (aimed && (!man || man === aimed)) say(`A PRICE ON ${aimed.name!.toUpperCase()}`, `${who} knows what to do.`);
    else if (u.leak === foe) say(`${club} READ THE PAPERS`, `Their Team Chemistry: ${side(s, foe).chemistry}, for this match.`);
    else if (man) say(man.name!.toUpperCase(), man.role === 'Goalkeeper' ? 'Nobody touches a keeper.' : by ? `${by.name}, your ${by.role}, would do it.` : 'It takes an Enforcer or a Tank among your nine, and not a hurt one.');
    else say('WHO IS IN YOUR WAY?', `Pick one of theirs: for ${BOUNTY.price}, somebody goes after him. Or let the papers do it: for ${LEAK.price}, ${club} walk in angry at each other. Their Team Chemistry: ${side(s, foe).chemistry}.`);
    const box = this.plate(`${club}, STARTING NINE`, 'men nine-only'); box.append(...nine.map((p) => { const b = small({ man: p, club: foe, energy: p.energy!, word: p === aimed ? 'A price on him' : p.hurt ? 'Plays hurt' : '', seen: false, picked: this.prey === p.number, shut: false }); b.onclick = () => { if (this.busy || performance.now() - this.since < 300) return; this.on.press(); this.prey = this.prey === p.number ? -1 : p.number; this.draw(String(p.number)); }; return b; })); $('season-body').append(tint(box, foe), desk, this.gauge());
    const can = man ? !safe(s, man.number) : !quiet(s); $('season-acts').append(this.button('YOUR MEN', () => { this.theirs = false; this.draw(); }, can ? 'btn-secondary' : 'btn-primary'));
    if (man) this.deal('bounty', 'BOUNTY', BOUNTY.price, safe(s, man.number), '', () => hire(s, man.number), String(man.number), 'btn-primary'); else this.deal('leak', 'LEAK', LEAK.price, quiet(s), u.leak === undefined ? '' : 'Already printed', () => leak(s), '', 'btn-primary');
  }
  /** The people who write without signing. The room is the same, the light is not. */
  private terminal(): void {
    if (this.theirs) { this.dirty(); return; }
    const s = this.s, all = crew(s, this.me), st = states(s, this.me), man = all.find((p) => p.number === this.picked), desk = this.plate('UNSIGNED', 'deal'), acts = $('season-acts'), o = el('div', '', 'offer'), t = el('div');
    this.title('TERMINAL', ''); $('season-line').append(this.purse(), 'No names, no receipts. One deal before each match.'); if (man) o.append(portrait(man, this.me)); o.append(t); desk.append(o);
    const say = (head: string, text: string) => t.append(el('b', head), el('p', text)), no = man && barred(s, man.number);
    if (!man) { if (this.greeted) say('WE SAW YOUR LAST MATCH.', 'You did everything by the book, and look where it got you. We open what the league keeps shut. Pick somebody.'); else say('WHO?', `Stims, ${STIM.price}: he plays the next match, hurt or worn out. Overclocking, ${PROTO.price}: his implant does twice what it did, the good and the bad.`); }
    else if (st[man.number] === 'over') say(man.name!.toUpperCase(), 'His career is over. There is nothing we can open.');
    else if (this.sure === 'stim') say(`STIMS FOR ${man.name!.toUpperCase()}`, `All his energy, and no pain, for one match. Nothing will warn him either: if he is carried off, it is a bad one, and one time in ${Math.round(1 / STIM.end)} it is his last match. Scrutiny +${SCRUTINY.stim}.`);
    else if (this.sure === 'papers') say(`${man.name!.toUpperCase()}, BORN HERE`, `A passport that says so, until the winter. The league counts him as a local man: you could let another one go. One set a season. Scrutiny +${SCRUTINY.papers}.`);
    else if (numb(s, this.me, man.name)) say(`${man.name!.toUpperCase()} FEELS NOTHING`, (s.nine ?? propose(s, this.me)).includes(man.number) ? 'He starts the next match.' : 'He is on the bench: pick him if you want him to start.');
    else if (this.sure !== 'clock' && clean(s, man.number) !== 'fresh') say(man.name!.toUpperCase(), `${s.men[this.me][man.number].miss ? `Out for ${many(s.men[this.me][man.number].miss, 'match', 'matches')}. ` : ''}Energy ${s.men[this.me][man.number].energy}. On Stims he plays the next match at ${STIM.energy}.${man.proto ? ' His implant is overclocked.' : man.implant ? ' His implant can be opened.' : ''}`);
    else if (man.proto) say(`${man.name!.toUpperCase()}: OVERCLOCKED`, `${points(total(man).gain)}; ${points(total(man).loss)}. Every match he plays, Scrutiny +${SCRUTINY.match}. Leave him out and nobody looks.`);
    else { const i = total({ role: man.role }); say(man.implant ? `${man.implant.toUpperCase()}, OVERCLOCKED` : `NOTHING FOR ${man.name!.toUpperCase()}`, man.implant ? `On top of what it does: ${points(i.gain)}; ${points(i.loss)}. A bad injury marks him twice as often, and the years cost him a quarter more. Scrutiny +${SCRUTINY.deal} now, +${SCRUTINY.match} every match he plays.` : man.second ? 'The league has his first one, and nobody opens a second.' : 'He is fresh, and he wears no implant. The clinic fits them. We only open them.'); }
    const box = this.plate('YOUR MEN', 'men'); box.append(...all.map((p) => { const b = small({ man: p, club: this.me, energy: s.men[this.me][p.number].energy, word: st[p.number] === 'over' ? 'Career over' : st[p.number] === 'banned' ? 'Suspended' : numb(s, this.me, p.name) ? 'On Stims' : p.papers ? 'False papers' : s.men[this.me][p.number].miss ? `Out, ${many(s.men[this.me][p.number].miss, 'match', 'matches')}` : p.proto ? 'Overclocked' : !p.implant ? 'No implant' : '', seen: false, picked: this.picked === p.number, shut: false }); b.onclick = () => { if (this.busy || performance.now() - this.since < 300) return; this.on.press(); this.picked = this.picked === p.number ? -1 : p.number; this.draw(String(p.number)); }; return b; })); $('season-body').append(box, desk, this.gauge());
    acts.append(this.button('LOG OUT', () => { this.leave(); this.view = 'locker'; this.draw(); }, man && (!no || !clean(s, man.number)) ? 'btn-secondary' : 'btn-primary'));
    if (!man) { acts.append(this.button('DIRTY OPS', () => { this.theirs = true; this.prey = -1; this.draw(); }, 'btn-secondary crt')); return; }
    const open = man.implant && !man.proto, n = String(man.number), abroad = settled(s, man.number); this.deal('stim', 'STIMS', STIM.price, clean(s, man.number), clean(s, man.number) === 'done' ? 'He has had his' : '', () => inject(s, man.number), n, open ? 'btn-secondary' : 'btn-primary');
    if (abroad !== 'local' && abroad !== 'over') this.deal('papers', 'PAPERS', PAPERS.price, abroad, abroad === 'done' ? 'One set a season' : '', () => smuggle(s, man.number), n, 'btn-secondary'); if (open) this.deal('clock', 'OVERCLOCK', PROTO.price, no, '', () => overclock(s, man.number), n, 'btn-primary');
  }
  /** What stands between a man of mine and a second implant. */
  private ahead(p: Member): Later | undefined { return this.single !== undefined ? { word: 'Season only' } : later(this.s, this.me, p); }
  /** Back from the locker room, to the same man when it was opened on him. */
  private out(): void { const n = this.picked; this.leave(); this.stall = false; this.view = this.came; if (this.came === 'team' && n >= 0) this.seen = n; this.draw(); }
  /** Opens the full Player Inspection dialog on the chosen man from any season screen. */
  private inspect(men: Member[], number?: number): void {
    this.did = undefined; const s = this.s, st = states(s, this.me), nine = s.nine ?? propose(s, this.me), WORDS: Record<State, string> = { fit: '', light: 'Light injury', grave: '', forced: 'Plays hurt, nobody left', banned: 'Suspended', over: 'Career over' }, list: Shown[] = men.map((p) => { const m = s.men[this.me][p.number]; return { man: p, club: this.me, energy: m.energy, later: this.ahead(p), state: st[p.number] === 'grave' ? `Out, ${many(m.miss, 'match', 'matches')}` : WORDS[st[p.number]], where: nine.includes(p.number) ? 'Starts the next match' : 'On the bench', post: nine.includes(p.number) ? 'Starter' : 'Bench' }; });
    if (this.view === 'locker') { const free = offer(s); if (free) list.push({ man: free, club: this.me, energy: 100, where: `Free agent, ${money(PRICE.sign)} credits`, post: 'Free agent' }); for (const q of market(s)) { const m = s.men[q.club][q.was]; list.push({ man: fitted(q.man), /* As he comes: the implant is in the price. */ club: q.club, energy: m.energy, state: m.miss ? `Out, ${many(m.miss, 'match', 'matches')}` : '', where: `For sale, ${money(PRICE.transfer)} credits`, post: 'For sale' }); } }
    const at = (n: number) => list.findIndex((q) => q.man.number === n), to = [number ?? -1, this.wanted, this.picked, this.seen].map(at).find((i) => i >= 0) ?? 0;
    const got = harvest(s), learned = (p: Member) => { if (this.single !== undefined || !men.includes(p)) return undefined; const q = standing(s, p, got); return `Experience ${money(q.total)}. ${full(s, p) ? 'As good as he can be before he is 24.' : q.free ? `${many(q.free, 'point', 'points')} to place.` : `Next point in ${money(q.next)}.`}`; };
    this.on.cards(list.map((q) => ({ ...q, grown: learned(q.man), age: ageOf(s, q.man.name), career: this.career(q.man.name), scars: scarsOf(s, q.man.name), stories: lived(s, q.man.name).map((t) => memory(t, q.man.name!)) })), to, list[at(this.picked)]?.man);
  }
  /** Opens on the man pressed, or the last one the arrows went over. A man pressed is the one the others are measured with. */
  private cards(men: Member[]): HTMLElement {
    const b = this.button('CARDS', () => this.inspect(men), 'btn-secondary cards'); b.prepend(el('span', 'PLAYER ')); return b;
  }
  private look(n: number): void { if (this.busy || performance.now() - this.since < 300) return; this.on.press(); this.leave(); this.stall = false; this.wanted = n; this.draw(String(crew(this.s, this.me).find((p, i) => i > 0 && !p.star)!.number)); }
  /** The other page of the plate. Whatever was being settled is dropped. `n`: the man to stop on. */
  private turn(market: boolean, n = 0): void { this.leave(); this.stall = market; this.seen = n; this.since = performance.now(); this.draw(); }
  /** Compact status badge kept beside a man's role on roster tiles. */
  private statusBadge(n: number): SmallBadge | undefined {
    const s = this.s, st = states(s, this.me), m = s.men[this.me][n], p = crew(s, this.me).find((q) => q.number === n);
    if (st[n] === 'over') return { text: 'OVER', kind: 'bad' };
    if (st[n] === 'banned') return { text: 'BANNED', kind: 'bad' };
    if (st[n] === 'grave') return { text: `OUT ${m.miss}`, kind: 'bad' };
    if (st[n] === 'light' || st[n] === 'forced') return { text: 'HURT', kind: 'hurt' };
    if (p && numb(s, this.me, p.name)) return { text: 'STIMS', kind: 'warn' };
    return undefined;
  }
  /** The nine by the place they hold, the bench under them, and beside them everything about the man looked at. */
  private team(): void {
    const s = this.s, st = states(s, this.me), nine = s.nine ?? propose(s, this.me), all = crew(s, this.me), others = all.filter((p) => !nine.includes(p.number)), old = this.picked, now = chemistry(s, this.me, nine), man = (n: number) => all.find((p) => p.number === n)!;
    if (!man(this.seen)) this.seen = old >= 0 ? old : (nine.find((n) => man(n).star) ?? nine[0]);
    const chemPill = el('span', 'TEAM CHEM ', 'pill'); chemPill.append(el('b', String(now)));
    const localPill = this.quotaPill(locals(s, this.me, nine), needed(s, this.me), `Local men among your Starting Nine. The league asks for at least ${needed(s, this.me)}.`);
    localPill.firstChild!.textContent = 'STARTING LOCAL ';
    this.title('YOUR NINE', this.single !== undefined ? this.even() : 'Pick a man to inspect, press twice or SWAP TO BENCH to trade places.', chemPill, localPill);
    const line = $('season-line');
    if (old >= 0) line.replaceChildren(el('b', nine.includes(old) ? `Who replaces ${man(old).name}?` : `Whose place does ${man(old).name} take?`, 'ask'));
    this.end(this.purse());
    const word = (n: number) => { const m = s.men[this.me][n], on = nine.includes(n); return { fit: numb(s, this.me, man(n).name) ? 'On Stims' : '', light: on ? 'Plays hurt' : 'Light injury', grave: `Out, ${many(m.miss, 'match', 'matches')}`, forced: 'Plays hurt', banned: 'Suspended', over: 'Career over' }[st[n]]; };
    const swapInfo = (n: number): { ok: boolean; badge?: SmallBadge; detail?: { text: string; kind: 'bond' | 'bad' | 'info' } } => {
      const on = nine.includes(n), next = old >= 0 && old !== n && nine.includes(old) !== on ? this.swapped(nine, old, n) : undefined;
      if (!next) return { ok: false };
      const ok = allowed(s, this.me, next);
      if (st[n] === 'grave' || st[n] === 'banned' || st[n] === 'over') return { ok: false };
      if (!ok) {
        const quota = locals(s, this.me, next) < needed(s, this.me);
        return { ok: false, badge: { text: quota ? 'QUOTA' : 'NO SWAP', kind: 'bad' }, detail: { text: quota ? 'TOO FEW LOCAL MEN' : 'CANNOT SWAP', kind: 'bad' } };
      }
      const after = chemistry(s, this.me, next), d = after - now, sign = d > 0 ? '+' : d < 0 ? '−' : '±';
      const kind: 'bond' | 'bad' | 'info' = d > 0 ? 'bond' : d < 0 ? 'bad' : 'info';
      return { ok: true, badge: { text: `CHEM ${sign}${Math.abs(d)}`, kind }, detail: { text: `CHEM ${now} → ${after} (${sign}${Math.abs(d)})`, kind } };
    };
    const card = (n: number) => {
      const sw = swapInfo(n), badge = sw.badge ?? this.statusBadge(n);
      const b = small({ man: man(n), club: this.me, energy: s.men[this.me][n].energy, badge, seen: this.seen === n, picked: old === n, shut: old >= 0 && old !== n && !sw.ok });
      b.onclick = () => { if (this.busy || performance.now() - this.since < 300) return; this.on.press(); this.pick(n, nine); }; return b;
    };
    const a = this.plate('STARTING NINE', 'nine'), z = this.plate('BENCH / SUBS', 'rest'), detail = el('section', '', 'panel-steel desk team-desk'), acts = $('season-acts');
    ROWS.forEach((r, i) => a.append(el('h4', r), ...nine.slice(i * 3, i * 3 + 3).map(card))); z.append(...others.map((p) => card(p.number))); $('season-body').append(a, z, detail);
    const swap = this.button('', () => { if (this.picked >= 0) { this.picked = -1; this.draw('swap'); } else this.arm(this.seen, nine); }, 'btn-secondary'); swap.dataset.key = 'swap';
    /** The arrows go over a man: only what is about him is drawn again. */
    this.regard = () => {
      const p = man(this.seen), n = p.number, on = nine.includes(n), sw = swapInfo(n), next = this.ahead(p), equip = (price: number) => { const b = this.button(`EQUIP ${price}`, () => this.clinic(n), 'equip'); this.wire(b); b.dataset.key = 'equip'; return b; }; document.querySelectorAll<HTMLElement>('#season .player-card-mini').forEach((b) => b.classList.toggle('seen', b.dataset.key === String(n)));
      detail.replaceChildren(...large({ man: p, club: this.me, energy: s.men[this.me][n].energy, word: word(n) === 'Plays hurt' ? 'Plays hurt' : word(n), scars: scarsOf(s, p.name), where: `${on ? 'Starting' : 'Bench'}${sold(s, p.name) ? ' · Sold' : ''}`, age: ageOf(s, p.name), last: leaving(s, p) && !endOf(s, p.name) && !sold(s, p.name), against: this.picked >= 0 ? man(this.picked) : undefined, swapNote: sw.detail, fit: () => (refusal(s, this.me, 'fit', n) === 'season' ? 'Next season' : equip(PRICE.fit)), later: next?.price ? { ...next, price: equip(PRICE.second) } : next }));
      swap.textContent = this.picked >= 0 ? 'CANCEL SWAP' : on ? 'SWAP TO BENCH' : 'SEND IN'; (swap as HTMLButtonElement).disabled = this.picked < 0 && (st[n] === 'grave' || st[n] === 'banned' || st[n] === 'over');
    }; this.regard();
    acts.append(swap, this.button('CYBER-CLINIC', () => this.clinic(this.seen), 'btn-secondary'), this.single !== undefined ? this.button('RESET', () => { this.leave(); this.s = this.on.anew(); this.draw(); }, 'btn-secondary') : this.button('PROPOSED NINE', () => { delete s.nine; this.picked = -1; this.on.changed(); this.draw(); }, 'btn-secondary'), this.cards([...nine.map(man), ...others]), this.button('DONE', () => { this.leave(); this.home(); }, 'btn-primary'));
  }
  private even(): string { return `For this match only. What you spend, ${PLAYABLE[this.single!].short} spend too.`; }
  private swapped(nine: number[], a: number, b: number): number[] { const [off, on] = nine.includes(a) ? [a, b] : [b, a]; return nine.map((q) => (q === off ? on : q)); }
  /** The locker room, open on this man. DONE comes back here. */
  private clinic(n: number): void { this.leave(); this.stall = false; this.picked = n; this.came = 'team'; this.view = 'locker'; this.draw(String(n)); }
  /** He is the one to change. On to whoever does it best: same trade first, then the freshest. */
  private arm(n: number, nine: number[]): void {
    const s = this.s, all = crew(s, this.me), st = states(s, this.me), role = all.find((p) => p.number === n)!.role; if (st[n] === 'grave' || st[n] === 'banned' || st[n] === 'over') return; this.picked = n;
    const to = all.filter((p) => nine.includes(p.number) !== nine.includes(n) && allowed(s, this.me, this.swapped(nine, n, p.number))).sort((p, q) => Number(q.role === role) - Number(p.role === role) || (s.men[this.me][q.number].energy - s.men[this.me][p.number].energy) * (nine.includes(n) ? 1 : -1))[0];
    if (to) this.seen = to.number; this.draw(String(to?.number ?? n));
  }
  /** One press shows a man, a second one changes him. The arrows have already shown him. */
  private pick(n: number, nine: number[]): void {
    const old = this.picked;
    if (old < 0) { if (this.seen === n) { this.arm(n, nine); return; } this.seen = n; }
    else if (old === n) this.picked = -1;
    else if (nine.includes(old) === nine.includes(n)) this.seen = n;
    else { const next = this.swapped(nine, old, n); this.seen = n; if (allowed(this.s, this.me, next)) { this.picked = -1; this.seen = nine.includes(n) ? old : n; this.s.nine = next; this.on.changed(); } }
    this.draw(String(this.seen));
  }

  /** What an injury comes to, scar and all. */
  private after(day: number, name: string, grave: boolean): string {
    const q = this.s.scars?.find((v) => v.name === name && v.day === day && v.year === (this.s.year ?? 0)); return q?.ended ? 'His career is over.' : `${grave ? 'Misses two matches' : 'Misses one match, or plays hurt'}${q ? `, and keeps a bad ${q.place}` : ''}.`;
  }
  private day(): void {
    const s = this.s, d = s.day - 1, l = s.results.filter((r) => r.day === d), body = $('season-body'), own = l.find((r) => r.clubs.includes(this.me)) ?? l[0], [a, b] = own.score;
    const dayTag = d === DAYS ? 'FINAL REPORT' : `DAY ${d + 1} OF ${DAYS}`;
    this.title(d === DAYS ? 'THE FINAL' : !own.clubs.includes(this.me) ? 'RESULT' : a > b ? 'WON' : a < b ? 'LOST' : 'DRAWN', `${own.clubs.includes(this.me) ? `${own.played ? 'Full time' : 'Simulated'}. ` : ''}${turning(own)}`, dayTag);

    const endPills: HTMLElement[] = [];
    if (own.clubs[0] === this.me && !over(s)) {
      const now = hypeOf(s, this.me), d2 = now - hypeOf(s, this.me, d);
      const hp = el('span', 'CROWD HYPE ', now >= LINE ? 'pill cup-pill' : 'pill');
      hp.append(el('b', `${now}`), el('small', ` (${d2 > 0 ? '+' : d2 < 0 ? '−' : '±'}${Math.abs(d2)})`));
      endPills.push(hp);
    }
    if (pace.last) endPills.push(el('span', `SIM ${(pace.last / 1000).toFixed(1)}S`, 'pill sim-pill'));
    if (endPills.length) this.end(...endPills);
    const at = own.clubs.indexOf(this.me), men = at < 0 ? undefined : own.marks?.[at]; if (men) body.append(this.halves());
    if (men && this.view === 'marks') { const got = harvest(s), due = over(s) ? 0 : crew(s, this.me).filter((p) => ready(s, p, got)).length; body.append(evening(Object.entries(men).map(([n, q]) => { const p = known(this.me).find((v) => v.number === +n)!; return { number: +n, name: p.name!, role: p.role, evening: q }; }), Object.values(men).some((q) => q.extra) ? nightOf(s, own, at as 0 | 1) : undefined, due)); $('season-acts').append(...(due ? [this.button('LOCKER ROOM', () => { this.leave(); /* The money of the day comes after, all the same. */ this.came = 'bill'; this.view = 'locker'; this.draw(); })] : []), this.onward(own)); return; }

    const topRow = el('div', '', own.said ? 'day-top two' : 'day-top');
    const ownCard = this.plate(d === DAYS ? 'THE FINAL' : 'YOUR MATCH', 'own'), sc = el('div', '', 'score');
    ([0, 1] as const).forEach((k) => {
      const win = own.score[k] > own.score[1 - k], q = tint(el('div', '', win ? 'win' : ''), own.clubs[k]);
      q.append(el('b', CLUBS[own.clubs[k]].short), el('strong', String(own.score[k])), el('small', scorers(own, k) || 'No goal'));
      sc.append(q);
    });
    ownCard.append(sc);
    if (own.hurt.length) {
      const list = el('ul', '', 'day-hurt');
      for (const h of own.hurt) {
        const li = tint(el('li', '', h.grave ? 'grave' : 'light'), own.clubs[h.team]);
        li.append(el('strong', h.man.name), el('span', ` carried off by ${h.by.name}`), el('em', this.after(own.day, h.man.name, h.grave)));
        list.append(li);
      }
      ownCard.append(list);
    }
    topRow.append(ownCard);

    if (own.said) {
      const w = this.plate('THE PRESS', 'said'), mute = own.said.tone === 'Deflect', calm = mute ? hush(silences(s) - 1) : 0;
      w.dataset.kept = mute ? '' : String(own.said.kept);
      w.dataset.tone = own.said.tone;
      const inner = el('div', '', 'said-body');
      const head = el('div', '', 'said-head');
      head.append(el('b', mute ? 'NO COMMENT' : own.said.kept ? 'PROMISE KEPT' : 'PROMISE BROKEN', 'verdict'), el('em', own.said.tone.toUpperCase(), 'tone-tag'));
      const wire = el('div', '', 'wire-card'), mast = el('div', '', 'wire-mast');
      mast.append(el('span', `ARENA WIRE · ${yearOf(s)}`), el('span', d === DAYS ? 'FINAL EDITION' : `DAY ${d + 1} DISPATCH`));
      wire.append(mast, el('blockquote', own.said.line));
      const foot = el('div', '', 'said-foot');
      if (!mute) {
        const prom = el('div', '', 'said-promise');
        prom.append(el('small', 'PRE-MATCH PROMISE'), el('p', `“${own.said.promise}.”`));
        foot.append(prom);
      }
      const chips: HTMLElement[] = [];
      if (!mute) {
        const [dh, dt] = TONES[own.said.tone][own.said.kept ? 'kept' : 'broken'];
        if (dh) chips.push(el('span', `CROWD HYPE ${dh > 0 ? `+${dh}` : `−${Math.abs(dh)}`}`, dh > 0 ? 'chip up' : 'chip bad'));
        if (dt) chips.push(el('span', `HEAT ${dt > 0 ? `+${dt}` : `−${Math.abs(dt)}`}`, dt > 0 ? 'chip hot' : 'chip cool'));
      }
      if (calm) chips.push(el('span', `SCRUTINY −${calm}`, 'chip cool'));
      if (chips.length) {
        const row = el('div', '', 'said-impact');
        row.append(...chips);
        if (calm) row.append(el('small', 'The league had nothing to read.'));
        foot.append(row);
      }
      if (own.said.burned) {
        const burn = el('div', '', 'burned-bar');
        burn.append(el('b', `LEAK PRINTED · CROWD HYPE −${PRINTED}`), el('p', `${mute ? 'You said nothing once too often, so they printed what they have' : 'You lied about the rest, and they found out'}.`));
        foot.append(burn);
      }
      inner.append(head, wire);
      if (foot.childElementCount) inner.append(foot);
      w.append(inner); topRow.append(w);
    }
    body.append(topRow);

    const events: HTMLElement[] = [];
    const risen = own.clubs.includes(this.me) ? returns(s, this.me, own) : [];
    if (risen.length) {
      const b2 = el('div', '', 'hype-banner');
      b2.append(el('b', `CROWD HYPE +${HYPE.back * risen.length}`), el('span', `The crowd rose for ${risen.map((q) => q.name).join(' and ')}, back with a scar.`));
      events.push(b2);
    }
    for (const q of (s.scars ?? []).filter((v) => v.club === this.me && v.day === d && v.year === (s.year ?? 0))) {
      const p = known(this.me).find((v) => v.name === q.name)!, w = this.plate(q.ended ? 'A CAREER ENDS' : 'MARKED FOR GOOD', `wound${q.ended ? ' ended' : ''}`), t = el('div'), carries = this.career(q.name).replace(/^.*Career: /, '');
      t.append(el('b', q.name.toUpperCase()), el('p', q.ended ? `${q.by} did it${q.stims ? ', and the Stims hid it' : ''}. ${q.name} will not play again. With you: ${carries}. He sits with the others until the winter, then a boy takes his place${['', ' and his implant goes to a team-mate', ' and one of his two implants goes to a team-mate'][worn(crew(s, this.me).find((v) => v.name === q.name) ?? p).length]}.` : `${q.by} did it. A bad ${q.place}, and it stays: ${toll(q)}. The crowd rises for a man who comes back: Hype +${HYPE.back} after his next match.`)); w.append(portrait(p, this.me), t); events.push(w);
    }
    for (const t of (s.tales ?? []).filter((v) => v.end && v.closed === d && v.year === (s.year ?? 0) - (v.plot === 'stand' ? 1 : 0))) {
      const about = t.plot === 'heir' && t.said === 'yes' ? t.other! : t.name, p = known(this.me).find((v) => v.name === about)!, says = ending(t), w = this.plate(says.title, `wound told ${t.end}`), text = el('div'); text.append(el('b', about.toUpperCase()), el('p', says.text)); w.append(portrait(p, this.me), text); events.push(w);
    }
    if (events.length) { const ev = el('div', '', 'day-events'); ev.append(...events); body.append(ev); }

    const others = l.filter((r) => r !== own);
    if (others.length) {
      const wrap = el('section', '', 'around'), grid = el('div', '', 'other-grid');
      wrap.append(el('h4', 'AROUND THE LEAGUE'));
      for (const r of others) {
        const c = el('section', '', 'panel-steel other'), s2 = el('div', '', 'score');
        ([0, 1] as const).forEach((k) => { const win = r.score[k] > r.score[1 - k], q = tint(el('div', '', win ? 'win' : ''), r.clubs[k]); q.append(el('b', CLUBS[r.clubs[k]].short), el('strong', String(r.score[k]))); s2.append(q); });
        c.append(s2); grid.append(c);
      }
      wrap.append(grid); body.append(wrap);
    }
    $('season-acts').append(this.onward(own));
  }
  private onward(own: Result): HTMLElement { const s = this.s; return this.button('GO ON', () => { this.view = over(s) && runners(s).length ? 'gala' : own.clubs[0] !== this.me || over(s) ? 'table' : 'bill'; this.draw(); }, 'btn-primary go'); }
  /** The day on one side, what each of my men did on the other. Not for a match I was not in, nor for one from before the marks. */
  private halves(): HTMLElement {
    const bar = el('div', '', 'tabs'); bar.setAttribute('role', 'tablist');
    for (const [view, text] of [['day', 'THE DAY'], ['marks', 'YOUR MEN']] as const) { const b = this.button(text, () => { this.view = view; this.since = performance.now(); this.draw(view); $('season').scrollTop = 0; }, ''); b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(this.view === view)); b.dataset.key = view; bar.append(b); }
    return bar;
  }

  act(a: Action): void {
    if (this.busy) return; const l = this.items.filter((b) => b.getClientRects().length > 0), c = l.find((b) => b.classList.contains('on')); if (!l.length) return;
    if (a === 'ok' && c) { c.click(); return; }
    if (a === 'back') { if (this.sure) { const k = this.sure; this.on.press(); this.sure = ''; this.draw(k); } else if (this.told) { this.on.press(); this.told = false; this.draw('details'); } else if (this.view === 'table' || this.view === 'lost' || this.view === 'relief' || this.view === 'steel' || this.view === 'story' || this.view === 'case') this.on.leave(); else if (this.view === 'gala') { this.on.press(); this.view = 'table'; this.draw(); } else if (this.view === 'winter') { this.on.press(); this.past = undefined; this.view = 'table'; this.draw(); } else if (this.view === 'choose') { this.on.press(); this.undo(); } else if (this.view === 'file') { this.on.press(); this.unfile(); } else if (this.view === 'marks') { this.on.press(); this.view = 'day'; this.draw('day'); } else if (this.view === 'honours') { this.on.press(); this.view = this.came; this.came = 'table'; this.draw(); } else { this.on.press(); if (this.view === 'locker' && !this.asked && (this.wanted || this.stall)) { this.turn(!!this.wanted, this.wanted); return; } if (this.view === 'locker' && this.came === 'team' && !this.asked) { this.out(); return; } if (this.view === 'locker' && (this.asked || this.picked >= 0)) { const k = String(this.picked); if (this.asked) this.asked = undefined; else this.leave(); this.draw(k); return; } if (this.view === 'team' && this.picked >= 0) { this.seen = this.picked; this.picked = -1; this.draw(); return; } if (this.view === 'locker') { this.out(); return; } this.leave(); this.home(); } return; }
    // A phone that was turned may have left out the button chosen: the first press only lights one that can be seen.
    if (!c) { this.mark(l.find((b) => b.matches('#season-acts .btn-primary')) ?? l[0]); return; } if (a === 'ok') return;
    const flat = a === 'left' || a === 'right', bar = $('season-acts'), at = new Map<HTMLElement, Box>(l.map((b) => [b, b.getBoundingClientRect()])), of = (inside: boolean) => l.filter((b) => bar.contains(b) === inside).map((b) => at.get(b)!), by = below(of(false), of(true));
    for (const [b, { left, right, top, bottom }] of at) if (by && bar.contains(b)) at.set(b, { left, right, top: top + by, bottom: bottom + by });
    // Among the clubs, left and right stay in their row: from START, left is BACK, not a club.
    const club = (b: HTMLElement) => b.classList.contains('club-card'), apart = (b: HTMLElement) => this.view === 'choose' && club(c) !== club(b);
    const all = l.filter((b) => b !== c && !(flat && apart(b))), to = all[nearest(at.get(c)!, all.map((b) => at.get(b)!), a)]; if (!to) return;
    // From the clubs to the buttons under them, the choice is kept: down goes to START, never to BACK, and up goes back to the club chosen.
    this.mark(apart(to) ? l.find((b) => (club(c) ? b.matches('#season-acts .btn-primary') : b.dataset.key === `c${this.chosen}`)) ?? to : to);
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
