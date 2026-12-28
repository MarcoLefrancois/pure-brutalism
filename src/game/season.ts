import { AID, aided, CLUBS, DAYS, FOUNDED, QUOTA, RETURN, bout, calendar, champion, epilogue, foeOf, isFinal, leaders, locals, mine, ours, over, propose, side, states, table, streak, today, yearOf, type Club, type Honour, type Result, type Season, type State } from '../core/season';
import { numbered, PRICE, bill, buy, crew, everybody, isOpen, known, market, offer, paid, payroll, sell, type Buy, type Entry, type Line, type Sale } from '../core/purse';
import { chemistry } from '../core/bond';
import { HYPE, airOf, hypeOf } from '../core/air';
import { boyOf, choose, hint, leaving, waiting, type Relief } from '../core/relief';
import { LEGACY, give, heirs, perks, twin, unclaimed, type Gear } from '../core/gear';
import { awaited, endOf, returns, scarsOf } from '../core/scars';
import { answer, asking, lived, type Tale } from '../core/tales';
import { HALL, TROPHIES, VOTE, awards, crowned, legends, medalsOf, rate, runners, type Legend, type Runner, type Vote } from '../core/awards';
import { ageOf, deeds, greenAge, stageOf, type Stage } from '../core/years';
import { drill, full, harvest, nightOf, place, ready, standing, stop } from '../core/growth';
import { LAW, sold, banned, believed, called, docked, fine, heel, reply, type Case, PRINTED, hunter, hush, numb, silences, stage } from '../core/underworld';
import { LINE, TONES } from '../core/story';
import { shirtOf, FREE, IMPLANTS, SECOND, STRONG, WANTED, fitted, type Attributes, type Member } from '../core/squads';
import { PLAYABLE } from '../core/invited';
import { defaultTactics } from '../core/tactics';
import { pace } from './simulate';
import type { Shown } from './card';
import { decide, ended, foretell, heralded, livedBig, pending, resting, sagaOf, tally, unread } from '../core/sagas';
import { NAME, begins, ends, engraved, recall, soFar, turns } from './sagas';
import { SAD, asked, begin, goalOf, met, prize, sad, take, type Risk } from '../core/goals';
import { helped, judged, prizeOf, sofar, sonOf, wish, standIn, fuel, portrait, toll, type SmallBadge, later, worn, type Later } from './roster';
import { LINES, PLAYS, STRENGTHS, face, figure, mottoOf, pictured, restOf, starOf } from './versus';
import { lookOf } from '../core/faces';
import { PLOT, charge, ending, memory, page, type Page } from './stories';
import { HOUSES, type Club as House } from './houses';
import { evening } from './evening';
import { ABOUT, NO, cheapest, departed, goods, leavers, legendOf, lots, moves, sellable, spared, wares } from './choices';
import { lockerRoom } from './locker-room';
import { fitNine, shortPlanLabel, tacticsRoom } from './tactics-room';
import { buying, marketRoom } from './market';
import { parting, sellRoom } from './sell';
import { paying, type Question } from './ask';
import { PACTS, closed, first, foe, held, marks, outcome, strike, type Kind } from './deals';
import { terminalRoom } from './terminal';
import { below, nearest, type Box } from './compass';
import { Stick, actionOf, type Action } from './menu';
import { turn } from './reader';
import { about, isWoman } from '../core/women';

const $ = (id: string) => document.getElementById(id)!;
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
/** By the number he wore that day. */
const named = (s: Season, c: Club, n: number) => everybody(s, c).find((p) => p.number === n)?.name ?? `Number ${n}`;
const tint = (e: HTMLElement, c: Club) => { e.dataset.club = String(c); return e; };
const clock = (left: number) => `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
/** Who scored, then what turned the match. */
const scorers = (s: Season, r: Result, side: 0 | 1) => r.scorers.filter((q) => q.team === side).sort((a, b) => b.goals - a.goals).map((q) => `${named(s, r.clubs[side], q.number)}${q.goals > 1 ? ` ×${q.goals}` : ''}`).join(', ');
function turning(s: Season, r: Result): string {
  const t = r.turn; if (!t) return 'Nobody ever led.';
  const man = t.by === undefined ? '' : named(s, r.clubs[t.from], t.by), when = `${clock(t.left)} left in ${['the first half', 'the second half', 'overtime'][t.half - 1]}`;
  const what = t.how === 'goal' ? (man ? `${man} scores` : 'A loose ball goes in') : t.how === 'injury' ? `${man || 'A tackle'} puts a man on the crane` : `${CLUBS[r.clubs[t.from]].short} score off a pylon`;
  return `${what}, ${when}: ${t.team < 0 ? 'all level' : `${CLUBS[r.clubs[t.team as 0 | 1]].short} in front for good`}.`;
}
const money = (n: number) => n.toLocaleString('en-US'), many = (n: number, one: string, more: string) => `${n} ${n === 1 ? one : more}`;
const PAID: Record<Line[0], (n: number) => string> = { door: () => 'Gate', goal: (n) => many(n, 'goal', 'goals'), hurt: (n) => many(n, 'man carried off', 'men carried off'), late: () => 'Decided in the last 30 seconds', win: () => 'Win', promise: () => 'Promise kept', rivalry: () => 'Rivalry Night', heel: () => 'They came to see you lose', coins: (n) => `${many(n, 'coin', 'coins')} picked up`, wages: (n) => `Wages, ${n} men` };
/** The implants that have a picture in `public/relics`. */
const PAINTED = new Set(['Kinetic Pauldrons']);
const points = (l: Partial<Attributes>) => Object.entries(l).map(([k, v]) => `${k}\u00a0${v > 0 ? '+' : '−'}${Math.abs(v)}`).join(', ');
/** The numbers that are not what they were. */
const FULL = 'There is no room in this browser for both careers. Nothing has changed.';
type View = 'lost' | 'choose' | 'table' | 'calendar' | 'honours' | 'winter' | 'gala' | 'relief' | 'steel' | 'story' | 'case' | 'day' | 'marks' | 'bill' | 'locker' | 'tactics' | 'terminal' | 'signed' | 'file' | 'goal' | 'saga';
export interface Asks { /** Before what cannot be taken back. */ ask(q: Question): void; tick(): void; press(): void; /** The cards of these men, open on one of them. */ cards(list: Shown[], at: number, against?: Member): void; changed(): void; play(): void; simulate(): void; /** My match with my bench and nobody on the stick, or the final I am not in, from the stand. */ watch(): void; /** On with what was asked for before the news. */ onward(): void; /** A new season, with this club. */ fresh(club: Club): void; /** The year after, with the same men. */ again(): void; honours(): Honour[]; /** Is there a season put aside that can be read? */ older(): boolean; /** Back to it. False when there is no room for both. */ resume(): boolean; /** The browser refused to keep what was just played. */ unkept(): boolean; /** The season in a file, by the name of it. */ save(): string; /** Another season, from a file. False when no window can open; `no` says why nothing was taken. */ open(no: (why: 'bad' | 'full') => void): boolean; /** The locker room of a single match, as it was before I touched it. */ anew(): Season; /** Back to the two clubs, ready for that match. */ dressed(): void; leave(): void }

/** One message. `day`: when, from 0; none when it is about this morning. `fresh`: since the last match. */
interface Notice { head: string; text: string; cls: 'ward' | 'calm' | ''; /** How a match ended, in the words of the calendar. */ is?: 'WIN' | 'LOSS' | 'DRAW'; day?: number; fresh?: boolean }
function inbox(l: Notice[]): HTMLElement {
  const box = el('div', '', 'all inbox'), list = (name: string, q: Notice[], none: string) => { box.append(el('h4', name)); if (!q.length) box.append(el('p', none, 'news')); for (const n of q) { const card = el('section', '', `alert ${n.cls}`.trim()), head = el('h4'); if (n.is) { const pill = el('em', n.is, 'status'); pill.dataset.is = n.is.toLowerCase(); head.append(pill); } head.append(el('b', n.head)); if (n.day !== undefined) head.append(el('small', `DAY ${n.day + 1}`)); card.append(head, el('p', n.text)); box.append(card); } };
  list('THIS MORNING', l.filter((q) => q.day === undefined), 'Nothing waits for you.'); list('SEASON HIGHLIGHTS', l.filter((q) => q.day !== undefined), 'The first match is still to come.'); return box;
}
/** The count of MARKET, on any button of the bar: amber when something waits, red when a man is hurt. */
function badge(b: HTMLElement, n: number, says: string, cls = ''): void { const e = el('em', String(n), cls); e.setAttribute('aria-hidden', 'true'); b.setAttribute('aria-label', `${b.textContent}, ${says}`); b.title = says; b.append(e); }
/** Who stands for a club on the plate of the day: its star while he plays, else the best of its nine, those with a portrait of their own first. */
const poster = (s: Season, c: Club, nine: number[]): Member | undefined => { const l = crew(s, c).filter((p) => nine.includes(p.number) && pictured(p, c)), star = starOf(c).name, worth = (p: Member) => Object.values(p.attr).reduce((n, v) => n + v, 0); return l.find((p) => p.name === star) ?? l.sort((a, b) => Number(!!lookOf(s, a.name)) - Number(!!lookOf(s, b.name)) || worth(b) - worth(a))[0]; };

/** What the scout says of a boy, from the least to the most. He is not always right. */
const SCOUT = ['A pair of hands, no more.', 'He will hold his place.', 'There is a player in there.', 'They already talk about him.'];

/** What a club did with its money today, a man of mine included. */
const spentBy = (s: Season, c: Club): Entry[] => s.buys.filter((b) => b.day === s.day && (b.deal === 'sale' ? b.to === c : b.club === c)), costs = (b: Entry): number => (b.deal === 'sale' ? b.paid : PRICE[b.deal]);
const soldTo = (s: Season, c: Club): Sale[] => s.buys.filter((b): b is Sale => b.deal === 'sale' && b.to === c && b.day >= 0);

/** Everything between two matches of a season: the table, the nine, and what the day left behind. */
export class Table {
  private s!: Season; private view: View = 'table'; private since = 0; private picked = -1; /** The last man the arrows went over, by number. */ private seen = 0; /** On the market: the man from outside I am looking at, by number. */ private wanted = 0; /** The market, and not my men. */ private stall = false; /** On the market: my own men, and not theirs. */ private selling = false; private busy = false; private readonly stick = new Stick(); /** The man chosen is trading places: the next one pressed takes his, or gives him his own. */ private swapping = false; /** Where HONOURS was opened from, or where the locker room leads back to. */ private came: View = 'table'; /** Draws the man looked at again. */ private regard = (): void => {};
  /** CHOOSE YOUR CLUB: the one looked at, and what BACK goes back to. */ private chosen: Club = 0; private before?: View; /** The season that has just ended, while its winter is shown. */ private past?: Season; /** The boy I am about to take, by number. */ private taken = 0; /** Of the two implants a man leaves, the second is on the pedestal. */ private second = false;
  /** The button each of these pages was opened by: the cursor is there again on the way back. */ private doors: Partial<Record<View, string>> = {}; /** WATCH was pressed: the same, when the match is left before its end. */ private watched = false;
  /** Where the page of the file was opened from, and what it has to say. */ private from: View = 'table'; private heard = '';
  /** Which card of that page says it. */ private of: 'save' | 'open' = 'open';
  /** What takes the place of the four blocks of NEXT MATCH: all the scout knows, or my messages. */ private told: '' | 'scout' | 'messages' = ''; /** The morning whose messages I have opened. */ private opened = '';
  constructor(private readonly on: Asks) {}
  /** On the page of the file: the only place a season from a file may come in. */
  get filing(): boolean { return this.view === 'file' && !this.busy; }
  private get me(): Club { return ours(this.s); }
  /** The locker room before a single match against this club: the nine, the implants, the man without a club. No table, no wages, no tomorrow. */
  private single?: Club;
  dress(s: Season, foe: Club): void { this.show(s, 'locker', foe); }
  private home(from?: View): void { if (this.single !== undefined) { this.on.dressed(); return; } this.view = 'table'; this.draw(from && this.door(from)); }
  /** A button that opens a page, and gets the cursor back when that page is left. */
  private opens(view: View, text: string, go: () => void, cls?: string): HTMLElement { const b = this.button(text, () => { this.doors[view] = view; go(); }, cls); b.dataset.key = view; return b; }
  /** What to light on the way back from there: nothing when the page came by itself. */
  private door(view: View): string | undefined { const k = this.doors[view]; delete this.doors[view]; return k; }
  show(s: Season, view: View = 'table', single?: Club): void { this.single = single; if (single === undefined && view === 'table' && !s.aims && !s.day && !s.mine) { begin(s); this.on.changed(); } if (single === undefined && view === 'table' && foretell(s)) this.on.changed(); this.stall = false; this.came = 'table'; this.s = s; this.view = view === 'table' || view === 'winter' ? this.due(view) : view; this.taken = 0; this.told = ''; this.did = undefined; this.doors = {}; this.busy = false; this.leave(); this.since = performance.now(); this.stick.arm(); this.draw(this.watched ? 'watch' : undefined); this.watched = false; $('season').scrollTop = 0; }
  /** What still waits for my word goes first: who takes the place, then who takes the implant. */
  private due(view: View): View { return waiting(this.s) ? 'relief' : unclaimed(this.s) ? 'steel' : view; }
  /** What the winter did to my men, before the first day of the new season. */
  winter(was: Season): void { this.past = was; this.show(this.s, 'winter'); }
  /** There is a season on the shelf and this version cannot read it. Nothing is touched until a new one is asked for. */
  lost(): void { this.single = undefined; this.view = 'lost'; this.busy = false; this.leave(); this.since = performance.now(); this.stick.arm(); this.draw(); $('season').scrollTop = 0; }
  /** Which club, before a new season. Nothing is written until START. */
  choose(before?: View): void { this.single = undefined; if (before === 'table' || before === 'calendar') this.chosen = this.me; this.before = before; this.view = 'choose'; this.busy = false; this.leave(); this.since = performance.now(); this.stick.arm(); this.draw(`c${this.chosen}`); $('season').scrollTop = 0; }
  private leave(): void { this.picked = -1; this.seen = 0; this.wanted = 0; this.swapping = false; }
  /** The other matches are being played: nothing to press. */
  wait(): void { this.busy = true; $('season').dataset.busy = 'true'; $('season-acts').replaceChildren(el('p', 'PLAYING…', 'busy')); }

  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#season button:not([disabled], .slide)')]; }
  private button(text: string, go: () => void, cls = 'btn-secondary'): HTMLElement { const b = el('button', text, cls); b.onclick = () => { if (this.busy || performance.now() - this.since < 300) return; this.on.press(); go(); }; return b; }
  /** The way out, first at the bottom of a screen and always the same: one step back, as Escape and B do. */
  private back(): HTMLElement { const b = el('button', 'BACK', 'btn-secondary back'); b.onclick = () => { if (performance.now() - this.since >= 300) this.act('back'); }; b.dataset.key = 'back'; return b; }
  /** A button that asks first, in the pop-up. It keeps its own words, and its place in the bar. */
  private asks(key: string, text: string, q: () => Question, cls = 'btn-secondary'): HTMLElement { const b = this.button(text, () => this.on.ask(q()), cls); b.dataset.key = key; return b; }
  private draw(focus?: string): void {
    // The league does not wait, not even for my men.
    if ((this.view === 'table' || this.view === 'locker') && called(this.s)) { this.view = 'case'; this.word = undefined; }
    // The story of the season begins, then the club says what it is after, with the story in mind.
    if (this.view === 'table' && !waiting(this.s) && !unclaimed(this.s) && !this.s.day && !heralded(this.s)) this.view = 'saga';
    // Nothing is played before the club knows what it is after.
    if (this.view === 'table' && !waiting(this.s) && !unclaimed(this.s) && asked(this.s)) { this.view = 'goal'; this.risk = 1; }
    // A question about one of my men comes before the table, and before the trophies: he may not be leaving after all.
    if ((this.view === 'table' || this.view === 'gala') && asking(this.s)) { this.then = this.view; this.view = 'story'; this.word = undefined; }
    // The big story: the morning it turns, before anything is played, and how it ended, after the day that ended it.
    if ((this.view === 'table' || this.view === 'bill' || this.view === 'gala') && (pending(this.s) || unread(this.s))) { this.then = this.view; this.view = 'saga'; this.word = undefined; }
    if (this.view !== 'table') this.told = '';
    const box = $('season'); box.dataset.page = this.view === 'terminal' ? 'terminal' : this.view === 'tactics' ? 'tactics' : this.view === 'saga' ? 'saga' : this.rooming && this.stall ? 'market' : ''; const slid = document.querySelector('#season .strip .row')?.scrollLeft ?? 0; box.dataset.view = this.rooming ? 'room' : this.view === 'case' || this.view === 'goal' || this.view === 'saga' ? 'story' : this.view; box.dataset.dark = String(this.view === 'terminal' || this.view === 'case'); box.dataset.busy = 'false'; $('season-body').replaceChildren(); $('season-acts').replaceChildren();
    if (this.view === 'lost') this.gone(); else if (this.view === 'choose') this.clubs(); else if (this.view === 'file') this.file(); else if (this.view === 'table') this.table(); else if (this.view === 'calendar') this.calendar(); else if (this.view === 'honours') this.honours(); else if (this.view === 'winter') this.winters(); else if (this.view === 'gala') this.gala(); else if (this.view === 'relief') this.relief(waiting(this.s)!); else if (this.view === 'steel') this.steel(unclaimed(this.s)!); else if (this.view === 'story') this.story(asking(this.s)!); else if (this.view === 'case') this.league(called(this.s)!); else if (this.view === 'goal') this.goals(); else if (this.view === 'saga') this.saga(); else if (this.view === 'locker' && this.stall) this.market(); else if (this.view === 'locker') this.room(); else if (this.view === 'tactics') this.tacticsView(); else if (this.view === 'terminal') this.terminal(); else if (this.view === 'signed') this.signed(); else if (this.view === 'bill') this.paid(); else this.day();
    if ((this.view === 'table' || this.view === 'calendar' || this.view === 'day') && this.on.unkept()) { const p = el('p', 'Your browser is not keeping this career. Close the page and it is gone. ', 'unkept'); p.append(this.filed('SAVE IT TO A FILE')); $('season-body').prepend(p); }
    const l = this.items; l.forEach((b) => this.wire(b)); const row = document.querySelector('#season .strip .row'); if (row) row.scrollLeft = slid;
    const drawn = (b?: HTMLElement | null) => (b?.getClientRects().length ? b : undefined), to = (focus === undefined ? undefined : l.find((b) => b.dataset.key === focus && (!this.rooming || drawn(b)))) ?? /* On a phone, the man chosen covers the card that was pressed. */ (this.rooming ? l.filter((b) => drawn(b)).find((b) => (this.view === 'terminal' ? b.dataset.key === this.kind : this.view === 'tactics' ? b.matches('.t-card') : this.stall || this.picked < 0 ? b.matches('.mate') : b.dataset.key === 'swap')) : undefined) ?? $(this.view === 'file' ? 'season' : 'season-acts').querySelector<HTMLElement>('.btn-primary:not([disabled])') ?? $('season-acts').querySelector<HTMLElement>('button:not([disabled])') ?? l[0]; if (to) this.mark(to, false);
  }
  /** My twelve, the market, game plan or the terminal: the screens that share one layout. */
  private get rooming(): boolean { return this.view === 'locker' || this.view === 'tactics' || this.view === 'terminal'; }
  private wire(b: HTMLElement): void { b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.mark(b, false); }; b.onfocus = () => this.mark(b, false); }
  private mark(b: HTMLElement, sound = true): void {
    if (b.classList.contains('on')) return; this.items.forEach((o) => o.classList.toggle('on', o === b)); if (document.activeElement !== b) b.focus({ preventScroll: true });
    if (this.view === 'choose' && b.dataset.key?.startsWith('c')) { this.chosen = Number(b.dataset.key.slice(1)) as Club; this.regard(); if (sound) { b.scrollIntoView({ block: 'nearest' }); this.on.tick(); } return; }
    const n = Number(b.dataset.key); if (sound && n) this.seen = n;
    if (sound) { b.scrollIntoView({ block: 'nearest' }); this.on.tick(); }
  }
  /** `pills` are lit beside the title; strings become cyan pills, elements keep their own styling. */
  private title(text: string, line: string, ...pills: (string | HTMLElement)[]): void { const h = $('season-title'); h.textContent = text; for (const p of pills) h.append(' ', typeof p === 'string' ? el('span', p, 'pill') : p); const l = $('season-line'); l.removeAttribute('role'); l.textContent = line; }
  /** Local men against the least the league takes, on the table and in the locker room. */
  private quotaPill(have: number, min: number, title: string, name = 'DOMESTIC QUOTA'): HTMLElement {
    const q = el('span', `${name} `, have < min ? 'pill alarm' : 'pill');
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
    this.title('YOUR CAREER DID NOT OPEN', 'The game has changed since you last played, and this version cannot read it.');
    const box = this.plate('NOTHING IS LOST', 'alone'); box.append(el('p', 'Nothing has been erased. Start a new career and the old one is put aside in this browser. If a later version can read it, OLD CAREER will bring it back.', 'news')); $('season-body').append(box);
    $('season-acts').append(this.button('BACK', this.on.leave, 'btn-secondary back'), this.filed(), this.button('NEW CAREER', () => this.choose('lost'), 'btn-primary'));
  }
  private filed(text = 'CAREER FILE'): HTMLElement { return this.opens('file', text, () => { this.from = this.view; this.view = 'file'; this.heard = ''; this.draw(); }); }
  private unfile(): void { this.view = this.from; this.draw(this.door('file')); }
  /** A season lives in one browser only. In a file, it survives that browser and goes to another. */
  private file(): void {
    const s = this.from === 'lost' || (this.from === 'choose' && this.before !== 'calendar' && this.before !== 'table') ? undefined : this.s, body = $('season-body'), say = (of: 'save' | 'open', t: string) => { this.of = of; this.heard = t; this.draw(of); };
    /** What the card is for, until there is something to report. */
    const word = (of: 'save' | 'open', text: string) => { const here = this.heard && this.of === of, p = el('p', here ? this.heard : text, here ? 'word heard' : 'word'); if (here) p.setAttribute('role', 'status'); return p; };
    const kept = el('span', this.on.unkept() ? 'LOCAL STORAGE • BLOCKED' : 'LOCAL STORAGE • ACTIVE', this.on.unkept() ? 'pill alarm' : 'pill'); this.title('CAREER FILE', this.on.unkept() ? 'This browser keeps nothing. Save a file, or the career is gone when you close the page.' : 'Stored locally in this browser. Export a file to back up or move devices.'); this.end(kept);
    if (s) {
      const c = CLUBS[this.me], card = tint(this.plate('SAVE CURRENT CAREER', 'saving'), this.me), who = el('div', '', 'who'), facts = el('dl'); who.append(el('i', '', 'logo'), el('b', c.club));
      for (const [k, v] of [['Year', String(yearOf(s))], ['Day', over(s) ? 'SEASON OVER' : isFinal(s) ? 'THE FINAL' : `${s.day + 1} OF ${DAYS}`], ['Record', this.record()], ['Funds', `${money(s.purse[this.me])} CREDITS`]]) { const d = el('div'); d.append(el('dt', k), el('dd', v)); facts.append(d); }
      const save = this.button('SAVE TO A FILE', () => say('save', `Sent to your downloads: ${this.on.save()}`), 'btn-primary go'); save.dataset.key = 'save'; card.append(who, facts, word('save', 'Exports roster, credits, calendar and honours to one file.'), save); body.append(card);
    }
    const card = this.plate('OPEN A FILE', 'opening'), open = this.button('OPEN A FILE', () => { if (!this.on.open((why) => { if (this.filing) say('open', why === 'bad' ? 'This version cannot read a career in that file. Nothing has changed.' : FULL); })) say('open', 'Your browser only opens a file for a finger, a mouse or a key. Press OPEN A FILE with one of them.'); }, s ? 'btn-secondary' : 'btn-primary'); open.dataset.key = 'open';
    card.append(el('i', '', 'folder'), el('b', 'LOAD PREVIOUS CAREER', 'what'), word('open', s ? 'Replaces the active session. Your current career is automatically kept as OLD CAREER in the Calendar.' : 'Brings back a career you saved, here or on another device.'), open); body.append(card);
    $('season-acts').append(this.button('BACK', () => this.unfile(), 'btn-secondary back'));
  }
  /** The six clubs, each behind its star. All of them are free to take. */
  private clubs(): void {
    this.title('CHOOSE YOUR CLUB', this.before === 'calendar' ? `START ends your career with ${CLUBS[this.me].short}, on day ${this.s.day + 1}. It is not kept.` : this.before === 'table' ? `You leave ${CLUBS[this.me].short}: men, implants and credits stay behind. The honours are kept.` : 'Yours for ten matches, and the final if you earn it.');
    const row = el('div', '', 'clubs'), about = el('section', '', 'panel-steel club-about'), start = this.button('', () => this.on.fresh(this.chosen), 'btn-primary'), l = CLUBS.map((c, i) => {
      const b = tint(this.button('', () => { this.chosen = i as Club; this.regard(); this.mark(start); }, 'club-card'), i as Club), f = el('span', '', 'face'); f.style.backgroundImage = `url("${face(starOf(i).name!, i, undefined)}")`; const steel = ['plate', 'tube top', 'tube', 'tube', 'logo'].map((n) => el('i', '', n)); steel[0].append(el('b')); steel.forEach((e) => e.setAttribute('aria-hidden', 'true')); b.append(...steel, f, el('b', c.short, 'name'), el('small', restOf(i)), el('em', starOf(i).name!)); b.dataset.key = `c${i}`; return b; });
    this.regard = () => { const c = CLUBS[this.chosen], p = starOf(this.chosen); l.forEach((b, i) => b.setAttribute('aria-pressed', String(i === this.chosen))); tint(about, this.chosen); start.textContent = `START WITH ${c.short}`;
      const a = el('div'), z = el('div'); a.append(el('h3', c.synergy), el('p', STRENGTHS[c.synergy!]), el('p', PLAYS[c.short])); const motto = el('p', mottoOf(this.chosen), 'motto'); motto.insertAdjacentHTML('beforeend', figure(this.chosen)); z.append(el('h3', `${p.name}, ${p.role}`), el('p', LINES[p.name!])); about.replaceChildren(motto, a, z); };
    row.append(...l); $('season-body').append(row, about); this.regard();
    $('season-acts').append(this.button('BACK', () => this.undo(), 'btn-secondary back'), this.filed(), start);
  }
  private undo(): void { if (this.before) { this.view = this.before; this.draw(this.door('choose')); } else this.on.leave(); }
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
    const league = this.plate('LEAGUE TABLE', 'league'); league.append(t); if (docked(s)) league.append(el('p', `The Raid: ${docked(s)} points taken from ${CLUBS[this.me].short}.`, 'docked')); league.append(...this.aim('p'), ...this.plot('p')); body.append(league);
    if (last) { this.finale(); return; }
    const back = this.button('BACK', this.on.leave, 'btn-secondary back');
    if (mine(s)) {
      const st = states(s, this.me), nine = s.nine ?? propose(s, this.me), all = crew(s, this.me), out = all.filter((p) => st[p.number] === 'light' || st[p.number] === 'grave'), done = all.filter((p) => st[p.number] === 'over'), rest = all.slice(0, 9).filter((p) => !nine.includes(p.number) && !out.includes(p) && !done.includes(p) && st[p.number] !== 'banned' && !resting(s, this.me, p.name)), risen = nine.map((n) => all.find((p) => p.number === n)!.name!).filter((n) => awaited(s, this.me, n));
      const lines = [believed(s) ? `The league believed you. Scrutiny ${LAW.calm}.` : '', all.filter((p) => banned(s, this.me, p.name)).map((p) => `${p.name} is suspended${st[p.number] === 'forced' ? ', and plays: there is nobody left' : ''}.`).join(' '), all.filter((p) => resting(s, this.me, p.name)).map((p) => `${p.name} stays out of the lights, as you promised${st[p.number] === 'forced' ? ', and yet plays: there is nobody left' : ''}.`).join(' '), heel(s, s.day) ? `Everybody’s enemy until the winter: a Rivalry Night brings ${LAW.night} more.` : '', out.length ? `Hurt: ${out.map((p) => `${p.name}${nine.includes(p.number) ? ' (plays, at twice the risk of a scar)' : ''}`).join(', ')}.` : done.length || all.some((p) => numb(s, this.me, p.name) || banned(s, this.me, p.name)) ? '' : 'Nobody is hurt.', all.filter((p) => numb(s, this.me, p.name)).map((p) => `${p.name} is on Stims${nine.includes(p.number) ? '' : ', and on the bench'}.`).join(' '), done.map((p) => `${p.name}'s career is over: a recruit takes ${about(p.name, 'his')} place this winter.`).join(' '), risen.length ? `${risen.join(' and ')} ${risen.length > 1 ? 'come' : 'comes'} back with a scar. The crowd will remember it.` : '', rest.length ? `Rested: ${rest.map((p) => `${p.name} (${s.men[this.me][p.number].energy})`).join(', ')}.` : '', s.day === 0 || isFinal(s) ? all.filter((p) => leaving(s, p) && !done.includes(p)).map((p) => `${p.name}, ${ageOf(s, p.name)}, plays ${about(p.name, 'his')} last ${isFinal(s) ? 'match' : 'season'}.`).join(' ') : ''].filter(Boolean);
      const king = crowned(s), hunted = king && bout(s, 0).grudge?.on !== undefined ? ` ${king.name} holds the Chrome Sphere: ${nine.some((n) => all.find((p) => p.number === n)?.name === king.name) ? 'they have' : 'you have'} a man for ${about(king.name, 'him')}.` : ''; const news = el('p', `${lines.join(' ')}${hunted} Team Chemistry: ${chemistry(s, this.me, nine)}. Theirs: ${side(s, foeOf(s)).chemistry}.`, 'news'); news.append(el('span', ` The higher, the stronger ${CLUBS[this.me].synergy}.`, 'why')); const next = this.plate(this.told === 'messages' ? 'MESSAGES' : isFinal(s) ? 'THE FINAL' : 'NEXT MATCH', 'today match'); body.append(next);
      const prey = s.under?.bounty && side(s, foeOf(s)).members.some((p) => p.name === s.under!.bounty) ? hunter(nine.map((n) => all.find((p) => p.number === n)!).filter((p) => st[p.number] === 'fit')) : undefined, tell = this.button(this.told ? 'CLOSE' : 'SCOUT DETAILS', () => { this.told = this.told ? '' : 'scout'; this.draw('details'); }, 'btn-secondary details'); tell.dataset.key = 'details';
      next.firstElementChild!.append(tell);
      const hurt = out.filter((p) => !nine.includes(p.number)), worn = all.filter((p) => nine.includes(p.number) && (st[p.number] === 'light' || st[p.number] === 'forced') && !banned(s, this.me, p.name));
      let reports: HTMLElement[] = []; const due: Notice[] = [...(s.under?.fresh ? [{ head: 'THE TERMINAL', text: 'A message is waiting for you.', cls: 'ward' as const }] : []), ...(worn.length ? [{ head: 'PLAYING HURT', text: `${worn.map((p) => p.name).join(', ')}. Twice the risk of a scar.`, cls: 'ward' as const }] : []), ...(isOpen(s) ? [{ head: 'TRANSFERS OPEN', text: 'You can buy and sell before this match.', cls: '' as const }] : [])];
      const post = this.messages(due, risen), morning = `${s.year ?? 0}/${s.day}`, unread = this.opened === morning ? 0 : post.filter((q) => q.fresh).length;
      if (this.told === 'messages') next.append(inbox(post)); else if (this.told) {
        const allInfo = el('div', '', 'all'); allInfo.append(this.scout(), news, ...(prey ? [el('p', `${prey.name} has been paid to carry off ${s.under!.bounty}.`, 'news dark')] : []), el('p', this.crowd(), 'news'), el('p', 'Simulated or watched, nobody goes easy on you, whatever the difficulty.', 'news')); next.append(allInfo);
      } else {
        const names = (l: Member[]) => l.map((p) => p.name!), lastMen = s.day === 0 || isFinal(s) ? all.filter((p) => leaving(s, p) && !done.includes(p)) : [];
        const report: [string, string[]][] = [['OUT', names(hurt)], ['PLAYS HURT', names(worn)], ['SUSPENDED', names(all.filter((p) => banned(s, this.me, p.name)))], ['ON STIMS', names(all.filter((p) => numb(s, this.me, p.name)))], ['RETIRING', names([...done, ...lastMen])], ['SCAR', risen]];
        const alerts = el('div', '', 'alerts'), theirs = this.bought(prey && s.under!.bounty, king && bout(s, 0).grudge?.on !== undefined && nine.some((n) => all.find((p) => p.number === n)?.name === king.name) ? king.name : undefined), ill = report.filter(([, l]) => l.length), ward = el('section', '', ill.length ? 'alert ward' : 'alert calm'), list = el('ul', '', 'facts');
        ill.forEach(([k, l]) => { const li = el('li'); li.append(el('span', k), el('b', l.join(', '))); list.append(li); }); if (!ill.length) list.append(el('li', 'Everybody is fit to play.')); ward.append(el('h4', ill.length ? 'INJURY REPORT' : 'FULL SQUAD FIT'), list); alerts.append(theirs, ward); next.append(this.duel(nine), this.air(), alerts, this.faces(nine)); reports = [ward, theirs];
      }
      body.append(this.rival(this.me, nine, reports[0]), this.rival(foeOf(s), propose(s, foeOf(s)), reports[1]));
      const quota = this.quotaPill(locals(s, this.me), QUOTA.twelve, `Local men among your twelve. The league asks for at least ${QUOTA.twelve}.`); $('season-line').append(...this.eyes()); this.end(this.purse(), quota);
      const locker = this.opens('locker', 'LOCKER ROOM', () => { this.leave(); this.stall = false; this.view = 'locker'; this.draw(); }), inboxed = this.button('MESSAGES', () => { this.told = this.told === 'messages' ? '' : 'messages'; this.opened = morning; this.draw('messages'); }); inboxed.dataset.key = 'messages'; inboxed.setAttribute('aria-expanded', String(this.told === 'messages'));
      const view = this.button('WATCH', () => { this.watched = true; this.on.watch(); }); view.dataset.key = 'watch';
      if (due.length) badge(locker, due.length, due.map((q) => q.head.toLowerCase()).join(', '), worn.length ? 'hurt' : ''); if (unread) badge(inboxed, unread, `${unread} new`);
      $('season-acts').append(back, this.dates(), this.asks('simulate', 'SIMULATE', () => ({ head: isFinal(s) ? 'Simulate the final?' : `Simulate day ${s.day + 1}?`, text: `Your nine meet ${CLUBS[foeOf(s)].short} without you. The result counts.`, go: 'Simulate', then: this.on.simulate })), view, inboxed, locker, this.button('PLAY', this.on.play, 'btn-primary go'));
    } else { body.append(...today(s)[0].map((c, i) => this.rival(c, propose(s, c), undefined, !i))); $('season-acts').append(back, this.dates(), this.button('SEE THE RESULT', this.on.simulate), this.button('WATCH THE FINAL', this.on.watch, 'btn-primary go')); }
  }

  private dates(): HTMLElement { return this.opens('calendar', 'CALENDAR', () => { this.view = 'calendar'; this.draw(); }); }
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
    $('season-acts').append(this.back(), ...(over(s) ? [] : [this.opens('choose', 'START OVER', () => this.choose('calendar'), 'btn-danger')]), ...this.older(), this.filed(), ...(over(s) ? [] : [this.annals()]));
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
    const s = this.s, old = numbered(s, this.me, known(this.me).find((p) => p.name === r.out)!), did = this.career(r.out).replace('Career: ', ''), two = [r.number, r.other].sort((a, b) => a - b).map((n) => numbered(s, this.me, boyOf(this.me, n)!)), body = $('season-body');
    const end = endOf(s, r.out); this.title(end ? `${r.out.toUpperCase()} WILL NOT PLAY AGAIN` : `${r.out.toUpperCase()} HANGS UP ${about(r.out, 'HIS')} HELMET`, `${old.role}, ${ageOf(s, r.out)! - 1} years old. ${did ? `With you: ${did}.` : about(r.out, 'He never set foot on the floor for you.')}`);
    this.end(el('span', about(r.out, 'PICK HIS REPLACEMENT'), 'pill cup-pill'));
    if (!two.some((p) => p.number === this.taken)) this.taken = two[0].number;
    const bye = this.plate('GOODBYE', 'farewell'); bye.append(portrait(old, this.me, this.s), el('p', `${end ? `${end.by}, ${CLUBS[end.foe].short}, day ${end.day + 1}: ${about(r.out, 'he')} never came back from it. ` : ''}${r.out} leaves with ${about(r.out, 'his')} armour${['', about(r.out, '. His implant stays with you'), about(r.out, '. He wore two implants, and one of them stays with you')][s.gear?.filter((g) => g.open && g.from[g.from.length - 1].name === r.out).length ?? 0]}. One of these two takes ${about(r.out, 'his')} place. Neither has played with your men, and both have everything to learn.`, 'news')); body.append(bye);
    const take = this.button('', () => { choose(s, r, this.taken); this.on.changed(); this.taken = 0; this.view = this.due(this.past ? 'winter' : 'table'); this.draw(); }, 'btn-primary go'), l = two.map((p) => {
      const b = this.button('', () => { this.taken = p.number; look(); this.mark(take); }, 'boy panel-steel'), head = el('div', '', 'choice-head'), says = el('span', '', 'says');
      head.append(el('b', `${shirtOf(p)} ${p.name!.toUpperCase()}`), el('i', 'SELECTED', 'picked-tag'));
      says.append(head, el('small', [p.role, greenAge(p.name!), p.from, sonOf(p.name)].filter(Boolean).join(', ')), el('em', `“${about(p.name, SCOUT[hint(s, r, p.number)])}”`)); b.append(portrait(p, this.me, this.s), says); b.dataset.key = `b${p.number}`; return b;
    });
    const look = () => { l.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === `b${this.taken}`))); take.textContent = `TAKE ${two.find((p) => p.number === this.taken)!.name!.toUpperCase()}`; };
    const pair = el('section', '', 'pair'); pair.append(...l, el('p', 'The scout has seen each of them once. He is wrong one time in four.', 'small')); body.append(pair); look(); $('season-acts').append(take);
  }
  /** The implant he leaves behind, and the men of his trade who may wear it. He leaves two: I say which one stays. */
  private steel(open: Gear): void {
    const s = this.s, two = twin(s, open); if (!two) this.second = false;
    const g = two && this.second ? two : open, names = g.from.map((w) => w.name), last = names[names.length - 1], old = numbered(s, this.me, known(this.me).find((p) => p.name === last)!), l = heirs(s, g), kind = (q: Gear) => (q.second ? SECOND : IMPLANTS)[old.role], what = kind(g).name, worn = this.plate('PASSING OF THE STEEL', 'farewell'), body = $('season-body');
    const fits = g.second ? `goes over a first implant, or to ${crew(s, this.me).find((p) => p.number === g.number)!.name}.` : `fits ${old.role === 'Enforcer' ? 'an' : 'a'} ${old.role}, and nobody else.`; if (two) this.title(`${last.toUpperCase()} LEAVES TWO IMPLANTS`, `One stays with you, the other goes with ${about(last, 'him')}. This one ${fits}`);
    else this.title(`${last.toUpperCase()} LEAVES ${about(last, 'HIS')} ${what.toUpperCase()}`, `Who wears it now? It ${fits}`); if (!l.some((p) => p.number === this.taken)) this.taken = g.number;
    // The piece on its pedestal, the man who leaves it on the left, what it does on the right.
    const stand = el('figure', '', 'relic'), art = el('img') as HTMLImageElement, spec = el('div', '', two ? 'spec two' : 'spec'), bye = el('div', '', 'says'), did = this.career(last).replace('Career: ', '');
    // Only a painted piece lies there. The others have their name on a plate, on the bare pedestal.
    const painted = PAINTED.has(what); art.src = `./relics/${painted ? what.toLowerCase().replace(/ /g, '-') : 'pedestal'}.webp`; art.alt = ''; stand.append(art, ...(painted ? [] : [el('b', what.toUpperCase())]), el('figcaption', `EX-${last.toUpperCase()} · ${yearOf(s) - 1}`));
    bye.append(el('b', last.toUpperCase()), el('small', `${old.role}, number ${shirtOf(old)}`), el('span', 'CAREER OVER', 'over')); worn.append(portrait(old, this.me, this.s), bye); if (did) worn.append(el('p', did, 'news'));
    const tells = (q: Gear, small: string) => { const { name, gain, loss } = kind(q), by = q.from.map((w) => w.name); return [el('small', small), el('b', name.toUpperCase()), el('strong', `${points(gain)}, ${points(loss)}`), el('em', `${points(perks(by, old.role, q.from.filter((w) => w.cup).map((w) => w.name)))} left in the steel by ${by.join(', ')}`)]; };
    const piece = (q: Gear) => { const which = q.second ? 'SECOND IMPLANT' : 'FIRST IMPLANT', key = q.second ? 'second' : 'first';
      const b = this.button('', () => { this.second = !!q.second; this.taken = 0; this.draw(key); }, 'piece'); b.append(...tells(q, which), el('i', 'STAYS', 'picked-tag')); b.dataset.key = key; b.setAttribute('aria-pressed', String(q === g)); return b; };
    spec.append(...(two ? [piece(open), piece(two)] : tells(g, `LEGACY GEAR, WORN BY ${names.join(', THEN ').toUpperCase()}`)), el('span', `A man who is still learning learns ${Math.round((LEGACY.learn - 1) * 100)}% faster in it.`));
    body.append(stand, worn, spec);
    const pass = this.button('', () => { give(s, g, this.taken); this.on.changed(); this.taken = 0; this.second = false; this.view = this.due(this.past ? 'winter' : 'table'); this.draw(); }, 'btn-primary'), cards = l.map((p) => {
      const b = this.button('', () => { this.taken = p.number; look(); this.mark(pass); }, 'boy panel-steel'), says = el('span', '', 'says'), age = ageOf(s, p.name); says.append(el('b', `${shirtOf(p)} ${p.name!.toUpperCase()}`), el('small', `${p.role}, ${age}${leaving(s, p) ? about(p.name, ', his last season') : ''}`), el('em', g.second && p.number === g.number ? 'New here. Wears it alone this season.' : g.second ? `Goes over ${about(p.name, 'his')} ${p.implant}.` : p.number === g.number ? 'New here, but they all know the steel.' : p.implant ? about(p.name, 'His own implant is scrapped.') : 'Has no implant.')); b.append(portrait(p, this.me, this.s), says); b.dataset.key = `h${p.number}`; return b; });
    const look = () => { cards.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === `h${this.taken}`))); pass.textContent = `GIVE IT TO ${l.find((p) => p.number === this.taken)!.name!.toUpperCase()}`; };
    const row = el('section', '', 'pair heirs'); row.style.setProperty('--n', String(l.length)); row.append(...cards); body.append(row); look(); $('season-acts').append(pass);
  }
  /** Something happened to one of my men, and he wants my word. */
  private then: View = 'table'; private word?: 'yes' | 'no';
  private story(t: Tale): void {
    const s = this.s, p = crew(s, this.me).find((q) => q.name === t.name)!, age = ageOf(s, t.name)!, says = page(t, { role: p.role, age, old: age >= 30, steel: worn(p).length > 0, final: isFinal(s) }); this.question(PLOT[t.plot], says, p, (word) => answer(s, word));
  }
  /** A page with two answers, and the man it is about. */
  private question(name: string, says: Page, p: Member, say: (word: 'yes' | 'no') => void): void {
    const s = this.s, age = ageOf(s, p.name)!, body = $('season-body'), who = this.plate(name, 'farewell teller'), ways = ['yes', 'no'] as const; this.word ??= 'yes';
    this.title(says.title, says.line);
    this.end(el('span', 'DECISION REQUIRED', 'pill cup-pill'));
    const id = el('div', '', 'teller-id'); id.append(el('b', p.name!.toUpperCase()), el('span', `#${shirtOf(p)} · ${p.role.toUpperCase()} · AGE ${age}`));
    who.append(portrait(p, this.me, this.s), id, el('p', says.text, 'news')); body.append(who);
    const go = this.button('', () => { say(this.word!); this.word = undefined; this.did = undefined; this.on.changed(); this.view = this.then; this.draw(); }, 'btn-primary'), l = ways.map((k) => {
      const w = says[k], b = this.button('', () => { this.word = k; look(); this.mark(go); }, `boy choice panel-steel opt-${k}`), head = el('div', '', 'choice-head'), text = el('span', '', 'says');
      head.append(el('b', w.head), el('i', 'SELECTED', 'picked-tag'));
      text.append(head, el('span', w.text, 'effect'), el('em', w.cost, 'cost'));
      b.append(text); b.dataset.key = `w${k}`; return b;
    });
    const look = () => { l.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === `w${this.word}`))); go.textContent = says[this.word!].head; };
    const pair = el('section', '', 'pair'); pair.append(...l, el('p', 'Your word is final.', 'small')); body.append(pair); look(); $('season-acts').append(this.button('BACK', this.on.leave, 'btn-secondary back'), go);
  }
  /** The big story, one page for its three moments: it begins, it turns, it ends. */
  private saga(): void {
    const s = this.s, g = sagaOf(s)!, f = pending(s) ? turns(s) : g.end ? ends(s) : begins(s), p = known(this.me).find((q) => q.name === g.name)!, man = crew(s, this.me).find((q) => q.name === g.name) ?? p, body = $('season-body'), who = this.plate(NAME[g.plot], 'farewell teller'), id = el('div', '', 'teller-id'), how = el('section', '', 'tellhow'), steps = el('ol', '', 'steps'), lead = el('p', f.lead, 'lead'), pair = el('section', '', 'pair');
    this.title(f.title, f.line); this.end(el('span', f.pill, f.moment === 1 ? 'pill cup-pill' : 'pill')); if (f.is) lead.dataset.is = f.is; this.word ??= 'yes';
    id.append(el('b', man.name!.toUpperCase()), el('span', `#${shirtOf(man)} · ${man.role.toUpperCase()} · AGE ${ageOf(s, man.name)}`)); who.append(portrait(man, this.me, s), id, el('p', f.text, 'news'));
    ['It begins', 'It turns', 'It ends'].forEach((t, i) => { const li = el('li', t, i < f.moment ? 'past' : i === f.moment ? 'now' : ''); if (i === f.moment) li.setAttribute('aria-current', 'step'); li.append(el('small', f.steps[i])); steps.append(li); });
    const go = this.button('GO ON', () => {
      if (pending(s)) { decide(s, this.word!); this.did = undefined; this.view = this.then; } else if (g.end) { g.seen = true; this.view = this.then; } else { g.told = true; this.view = 'table'; } this.word = undefined; this.on.changed(); this.draw();
    }, 'btn-primary go'), cards = f.cards.map((c) => {
      const b = c.word ? this.button('', () => { this.word = c.word; look(); this.mark(go); }, `boy choice panel-steel opt-${c.word}`) : el('section', '', `choice fate panel-steel ${c.is}${c.off ? ' off' : ''}`), says = el('span', '', 'says'), head = el('span', '', 'choice-head'), nums = el('span', '', 'nums');
      head.append(el('b', c.head)); if (c.word) { head.append(el('i', 'SELECTED', 'picked-tag')); b.dataset.key = `w${c.word}`; }
      for (const n of c.nums) { const l = el('span', n.name), v = el('b', n.from === undefined ? String(n.to) : `${n.from} › `); if (n.from !== undefined) v.append(el('i', String(n.to))); l.append(v); nums.append(l); }
      says.append(head, el('span', c.text, 'effect'), nums); if (c.cost) says.append(el('em', c.cost, 'cost')); b.append(says); return b;
    });
    const look = () => { if (f.moment !== 1) return; f.cards.forEach((c, i) => { cards[i].setAttribute('aria-pressed', String(c.word === this.word)); if (c.word === this.word) go.textContent = c.head; }); };
    pair.append(...cards); how.append(steps, lead, pair); if (f.moment === 1) how.append(el('p', 'Your word is final.', 'final')); body.append(who, how); look(); $('season-acts').append(...(g.end ? [] : [this.button('BACK', this.on.leave, 'btn-secondary back')]), go);
  }
  /** The story of the season and where it stands, on the line under the goal. */
  private plot(tag: string): HTMLElement[] { const g = sagaOf(this.s); if (!g) return []; const p = el(tag, '', 'aim plot'); p.dataset.is = g.end === 'won' ? 'reached' : g.end ? 'missed' : ''; p.append(el('em', 'STORY'), ' ', el('b', g.name ?? NAME[g.plot]), ' ', el('span', soFar(g, tally(this.s)))); return [p]; }
  /** Three goals on the table before the first match, and one of them for the whole season. */
  private risk: Risk = 1;
  private goals(): void {
    const s = this.s, body = $('season-body'), who = this.plate('THE CLUB', 'farewell teller club-asks'), last = !!s.year, mad = sad(s, this.me), missed = s.aims!.missed[this.me];
    this.title(`WHAT DO YOU PLAY FOR IN ${yearOf(s)}?`, 'One goal for the whole season, paid in the winter.'); this.end(el('span', 'DECISION REQUIRED', 'pill cup-pill'));
    const crest = tint(el('i', '', 'logo'), this.me), id = el('div', '', 'teller-id'); id.append(el('b', CLUBS[this.me].short), el('span', last ? `SEASON ${s.year! + 1}` : 'FIRST SEASON'));
    who.append(crest, id, el('p', `The harder it is, the more it pays. Miss it, and you lose no credits.${mad ? ` But that is ${missed} missed in a row, and the crowd has had enough: Crowd Hype starts at ${SAD.hype}.` : missed ? ` The crowd counts, though: ${missed} missed in a row. At ${SAD.after}, Crowd Hype starts at ${SAD.hype}.` : ''}`, 'news')); body.append(who);
    const go = this.button('', () => { take(s, this.risk); this.on.changed(); this.view = 'table'; this.draw(); }, 'btn-primary go'), l = s.aims!.offers.map((g) => {
      const b = this.button('', () => { this.risk = g.risk; look(); this.mark(go); }, 'boy choice aim panel-steel'), head = el('div', '', 'choice-head'), text = el('span', '', 'says');
      head.append(el('b', ['CAREFUL', 'FAIR', 'BOLD'][g.risk]), el('i', 'SELECTED', 'picked-tag')); text.append(head, el('span', `${wish(g)}.`, 'effect'), el('em', prizeOf(g).toUpperCase(), 'cost pays')); b.append(text); b.dataset.key = `g${g.risk}`; return b;
    });
    const look = () => { l.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === `g${this.risk}`))); go.textContent = `PLAY FOR ${prizeOf(s.aims!.offers[this.risk]).toUpperCase()}`; };
    const three = el('section', '', 'pair three'); three.append(...l, el('p', 'The five others have a goal too, and are paid the same.', 'small')); body.append(three); look(); $('season-acts').append(this.button('BACK', this.on.leave, 'btn-secondary back'), go);
  }
  /** What I play for this season and how far I am. Nothing in a season begun without a goal. */
  private aim(tag: string): HTMLElement[] { const g = goalOf(this.s, this.me); if (!g) return []; const p = el(tag, '', 'aim'), how = sofar(this.s, this.me, g); p.dataset.is = how.toLowerCase(); p.append(el('em', 'GOAL'), ' ', el('b', wish(g)), ' ', el('span', how), ' ', el('small', prizeOf(g))); return [p]; }
  /** The league at my door: two answers, or none at all. */
  private league(c: Case): void {
    const s = this.s, cost = fine(s), have = s.purse[this.me], says = charge(c, { cost, have, points: table(s).find((r) => r.club === this.me)!.points }), p = crew(s, this.me).find((q) => q.name === c.name), body = $('season-body'), who = this.plate(says.head, `farewell teller${p ? '' : ' faceless'}${says.yes ? '' : ' alone'}`), broke = c.kind === 'subpoena' && have < cost;
    this.title(says.title, says.line);
    this.end(el('span', 'LEAGUE INQUIRY', 'pill alarm'));
    if (p) {
      const id = el('div', '', 'teller-id'); id.append(el('b', p.name!.toUpperCase()), el('span', `#${shirtOf(p)} · ${p.role.toUpperCase()}`));
      who.append(portrait(p, this.me, this.s), id);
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
    const s = this.s, was = this.past!, got = harvest(s), before = new Map(crew(was, this.me).map((p) => [p.name, p])), GROUP: Record<Stage, string> = { learning: 'STILL LEARNING', prime: 'AT THEIR BEST', slowing: 'SLOWING DOWN' }, away = departed(was, s), gone = (s.relief ?? []).filter((r) => r.year === s.year && r.club !== this.me && !away.some((q) => q.man.name === r.out)).map((r) => `${r.out} (${CLUBS[r.club].short})`);
    this.title(`WINTER ${yearOf(was)}`, `Everybody is a year older.${gone.length ? ` Gone from the other clubs: ${gone.join(', ')}.` : ''}`, 'OFF-SEASON REPORT');
    const all = crew(s, this.me).map((p) => ({ p, age: ageOf(s, p.name)!, moved: moves(p, before.get(p.name) ?? p) }));
    const up = all.filter((q) => q.moved.some(([, a, b]) => b > a)).length, down = all.filter((q) => q.moved.some(([, a, b]) => b < a)).length;
    const pills: HTMLElement[] = [];
    if (up) { const p = el('span', 'IMPROVED ', 'pill'); p.append(el('b', String(up))); pills.push(p); }
    if (down) { const p = el('span', 'SLOWED ', 'pill alarm'); p.append(el('b', String(down))); pills.push(p); }
    if (pills.length) this.end(...pills);
    const aid = this.plate('HELP FROM THE LEAGUE', 'aid'); aid.append(el('p', helped(was, this.me), 'news')); $('season-body').append(aid);
    const said = judged(was, this.me); if (said.length) { const box = this.plate('SEASON GOALS', 'aid'); box.append(...said.map((t) => el('p', t, 'news'))); $('season-body').append(box); }
    for (const g of ['learning', 'prime', 'slowing'] as Stage[]) {
      const l = all.filter((q) => stageOf(q.age - 1) === g).sort((a, b) => a.age - b.age); if (!l.length) continue; const box = this.plate(GROUP[g], `winter ${g}`); $('season-body').append(box);
      for (const { p, age, moved } of l) { const r = el('div'), what = el('span', moved.length || g !== 'learning' ? '' : s.relief?.some((r) => r.club === this.me && r.year === s.year && boyOf(r.club, r.number)?.name === p.name) ? about(p.name, 'His first season.') : about(p.name, 'He learns while he plays.')), left = ready(s, p, got); if (!moved.length && g === 'prime') what.textContent = 'Nothing changes.'; if (!moved.length && g === 'slowing') what.textContent = 'Nothing lost this time.'; if (g === 'slowing' && crowned(s)?.name === p.name) what.append(el('em', about(p.name, 'The Chrome Sphere keeps him young.'))); for (const [k, a, b] of moved) { const q = el('i', `${k} ${a} `, b > a ? 'more' : 'less'); q.append(el('b', `→ ${b}`)); what.append(q); } if (left) what.append(el('em', `${many(left, 'point', 'points')} to place.`)); r.append(portrait(p, this.me, this.s), el('b', p.name), el('small', `${p.role}, ${age}`), what); box.append(r); }
    }
    if (away.length) { const box = this.plate('SOLD BY YOU', 'winter away'); $('season-body').append(box);
      for (const { man, club, age, moved, done } of away) { const r = tint(el('div'), club), what = el('span', done ? `Hangs up ${about(man.name, 'his')} helmet. ${this.career(man.name).replace(/^.*Career: (.*)$/, '$1.')}`.trim() : moved.length ? '' : 'Nothing changes.'); if (!done && crowned(s)?.name === man.name) what.append(el('em', about(man.name, 'The Chrome Sphere keeps him young.'))); for (const [k, a, b] of moved) { const q = el('i', `${k} ${a} `, b > a ? 'more' : 'less'); q.append(el('b', `→ ${b}`)); what.append(q); } r.append(portrait(man, club, this.s), el('b', man.name), el('small', `${CLUBS[club].short}, ${age}`), what); box.append(r); } }
    $('season-acts').append(this.button(`START ${yearOf(s)}`, () => { this.past = undefined; this.view = 'table'; this.draw(); }, 'btn-primary go'));
  }
  /** The evening after the final: the best man of all, the two behind him, and the three other trophies. */
  private gala(): void {
    const s = this.s, year = yearOf(s), l = runners(s), won = awards(s), top = l.slice(0, 3), hall = legends(s), body = $('season-body'), who = (q: { name: string; club: Club }) => everybody(s, q.club).find((p) => p.name === q.name)!, first = top[0];
    this.title('THE CHROME SPHERE', `${first.name}, ${CLUBS[first.club].short}, is the best ${isWoman(first.name) ? 'woman' : 'man'} of ${year}.`, `${year} AWARDS`);
    this.end(tint(el('span', `${CLUBS[first.club].short} · ${Math.round(first.total)} PTS`, 'pill away'), first.club));
    const PARTS: Record<keyof Vote, string> = { stats: 'Goals and blows', team: about(first.name, 'His club'), big: 'Big moments', steady: 'Always there' }, did = (q: Runner) => [`${q.role}, ${q.age}`, q.goals ? many(q.goals, 'goal', 'goals') : '', q.blows ? `${q.blows} sent to the crane` : '', q.role === 'Goalkeeper' ? `${rate(s, q).toFixed(1)} let in each match` : ''].filter(Boolean).join(' · ');
    const plinth = tint(this.plate(String(year), 'sphere'), first.club), ball = el('div', '', 'chrome'), says = el('div', '', 'says'), votes = el('div', '', 'votes'); ball.append(el('b', first.name.toUpperCase()), el('small', String(year)));
    for (const k of Object.keys(PARTS) as (keyof Vote)[]) { const i = el('i', '', 'gauge-bar'); i.style.setProperty('--now', `${(first.vote[k] / VOTE[k]) * 100}%`); votes.append(el('span', PARTS[k]), i, el('strong', String(Math.round(first.vote[k])))); }
    says.append(el('b', first.name.toUpperCase()), el('small', did(first)), votes); plinth.append(portrait(numbered(s, first.club, who(first)), first.club, this.s), ball, says);
    const next = this.plate(about(first.name, 'BEHIND HIM'), 'medals'); next.append(...top.slice(1).map((q) => this.honoured(`${Math.round(q.total)} against ${Math.round(first.total)}`, q, `${CLUBS[q.club].short}. ${did(q)}`)));
    const rest = this.plate('THE OTHER TROPHIES', 'medals'); rest.append(...won.filter((m) => m.trophy).map((m) => { const q = l.find((v) => v.name === m.name && v.club === m.club)!; return this.honoured(TROPHIES[m.trophy], m, `${CLUBS[m.club].short}. ${m.trophy === 1 ? `${many(q.blows, 'man', 'men')} sent to the crane` : m.trophy === 2 ? `${rate(s, q).toFixed(1)} goals let in each match` : `The best under 24. ${did(q)}`}`); }));
    const side = el('section', '', 'side'); side.append(next, rest); if (hall.length) { const h = this.plate('INTO THE HALL OF FAME', 'medals'); h.append(...hall.map((g) => this.honoured(g.role, g, this.life(g)))); side.append(h); } body.append(plinth, side);
    $('season-acts').append(this.button('GO ON', () => { this.view = 'table'; this.draw(); }, 'btn-primary go'));
  }
  /** A whole career in a line. */
  private life(g: Legend): string { return `${CLUBS[g.club].short}. ${many(g.matches, 'match', 'matches')}, ${many(g.goals, 'goal', 'goals')}, ${g.blows} sent to the crane.${g.medals.length ? ` ${g.medals.map((m) => `${TROPHIES[m.trophy].replace('The ', '')} ${m.year}`).join(', ')}.` : ''}${g.stood ? ' Stayed for one last cup, and won it.' : ''}`; }
  /** Everything a man has done since the career began, this season included. */
  private career(name = ''): string { const now = (this.did ??= deeds(this.s))[name] ?? [0, 0, 0], [m, g, b] = (this.s.past?.[name] ?? [0, 0, 0]).map((v, i) => v + now[i]); const p = crew(this.s, this.me).find((q) => q.name === name), last = p && !waiting(this.s) && leaving(this.s, p) ? about(name, endOf(this.s, name) ? 'His career is over. ' : sold(this.s, name) ? 'Sold, he leaves this winter. ' : 'His last season. ') : ''; const won = medalsOf(this.s, name).map((q) => `${TROPHIES[q.trophy].replace('The ', '')} ${FOUNDED + q.year}`).join(', '); return m || last ? `${last}${won ? `${won}. ` : ''}Career: ${many(m, 'match', 'matches')}, ${many(g, 'goal', 'goals')}, ${b} sent to the crane` : ''; }
  private did?: ReturnType<typeof deeds>;
  private annals(): HTMLElement { return this.opens('honours', 'HONOURS', () => { this.came = this.view; this.view = 'honours'; this.draw(); }); }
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
        const mineTd = tint(el('td', CLUBS[h.club].short, 'name'), h.club); if (h.aim) { const a = el('small', `${h.aim.met ? 'Reached' : 'Missed'}: ${wish(h.aim)}`, 'aimed'); a.dataset.is = h.aim.met ? 'reached' : 'missed'; mineTd.append(a); } if (h.saga) { const a = el('small', engraved(h.saga), 'aimed'); a.dataset.is = h.saga.end === 'won' ? 'reached' : 'missed'; mineTd.append(a); }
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
        const card = tint(el('article', '', 'legend'), g.club), q = legendOf(g), p = q && numbered(this.s, g.club, q);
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
        card.append(p ? portrait(p, g.club, this.s) : el('span', '', 'face'), info);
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
    $('season-acts').append(this.back());
  }
  private older(): HTMLElement[] { return this.on.older() ? [this.button('OLD CAREER', () => { if (!this.on.resume()) { const l = $('season-line'); l.setAttribute('role', 'status'); l.textContent = FULL; } }, 'btn-secondary')] : []; }

  /** The nine who start, face by face, each over what he has left. Clicking a face opens his Player Card. */
  private faces(nine: number[]): HTMLElement {
    const s = this.s, st = states(s, this.me), all = crew(s, this.me), box = el('div', '', 'faces'), head = el('h4', 'STARTING NINE');
    head.append(el('small', 'CLICK FOR CARD')); box.append(head);
    const ordered = [...nine.map((n) => all.find((q) => q.number === n)!), ...all.filter((q) => !nine.includes(q.number))];
    for (const n of nine) {
      const p = all.find((q) => q.number === n)!, b = el('button', '', 'face-btn'), i = el('i', '', 'gauge-bar'), left = s.men[this.me][n].energy;
      b.setAttribute('type', 'button'); b.setAttribute('aria-label', `${p.name}, ${p.role}, energy ${left}`);
      b.onclick = () => { if (this.busy || performance.now() - this.since < 300) return; this.on.press(); this.inspect(ordered, p.number); };
      i.style.setProperty('--now', `${left}%`); i.dataset.state = fuel(left); b.classList.toggle('hurt', st[n] !== 'fit'); b.append(portrait(p, this.me, this.s), i, el('small', p.name)); box.append(b);
    }
    return box;
  }
  /** What this morning asks of me, then what the season has been, the last day first. Read from the season as it is: nothing is kept. */
  private messages(due: Notice[], risen: string[]): Notice[] {
    const s = this.s, year = s.year ?? 0, last = s.day - 1, l: Notice[] = due.map((q) => ({ ...q, fresh: true })); if (risen.length) l.push({ head: 'BACK WITH A SCAR', text: `${risen.join(' and ')}. The crowd will remember it.`, cls: 'ward', fresh: true });
    if (!s.day && sad(s, this.me)) l.push({ head: 'THE PAPERS: EMPTY SEATS', text: `${s.aims!.missed[this.me]} goals missed in a row. The crowd stays home: Crowd Hype starts at ${SAD.hype}.`, cls: 'ward', fresh: true });
    for (let d = last; d >= 0; d--) {
      const r = s.results.find((q) => q.day === d && q.clubs.includes(this.me)), fresh = d === last;
      for (const t of (s.tales ?? []).filter((q) => q.end && q.closed === d && q.year === year)) l.push({ day: d, head: `${ending(t).title}: ${t.name.toUpperCase()}`, text: ending(t).text, cls: t.end === 'won' ? '' : 'calm', fresh });
      { const g = sagaOf(s); if (g?.end && g.closed === d) l.push({ day: d, head: `${NAME[g.plot]}${g.name ? `: ${g.name.toUpperCase()}` : ''}`, text: `${soFar(g)}.`, cls: g.end === 'won' ? '' : 'calm', fresh }); }
      for (const q of (s.scars ?? []).filter((v) => v.year === year && v.day === d && known(this.me).some((p) => p.name === v.name))) l.push({ day: d, head: q.ended ? `${q.name.toUpperCase()} WILL NOT PLAY AGAIN` : `${q.name.toUpperCase()} IS MARKED FOR GOOD`, text: `${q.by}, ${CLUBS[q.foe].short}. A bad ${q.place}.`, cls: 'ward', fresh });
      if (r) { const at = r.clubs[0] === this.me ? 0 : 1, [a, b] = [r.score[at], r.score[1 - at]]; l.push({ day: d, is: a > b ? 'WIN' : a < b ? 'LOSS' : 'DRAW', head: `${a}–${b} ${at ? 'AT' : 'AGAINST'} ${CLUBS[r.clubs[1 - at]].short}`, text: turning(s, r), cls: 'calm', fresh }); }
    }
    return l;
  }
  /** A club behind a man of its own, on the plate of CHOOSE YOUR CLUB (career-home.css). A low screen has no room for it: it keeps `duel` and the alerts, which say the same. */
  private corner(c: Club, o: { left: boolean; man?: Member; facts: [string, string][]; known: string; alert?: HTMLElement; out?: boolean }): HTMLElement {
    const box = tint(el('section', '', `club-card corner ${o.left ? 'home' : 'foe'}${o.out ? ' out' : ''}`), c), steel = ['plate', 'tube top', 'tube', 'tube', 'logo'].map((n) => el('i', '', n)), file = el('div', '', 'file'), facts = el('dl');
    steel[0].append(el('b')); steel.forEach((e) => e.setAttribute('aria-hidden', 'true'));
    for (const [k, v] of o.facts) { const d = el('div'); d.append(el('dt', k), el('dd', v)); facts.append(d); }
    file.append(facts, el('p', o.known, 'known')); if (o.alert) file.append(o.alert.cloneNode(true));
    box.append(...steel, el('b', CLUBS[c].short, 'name'), el('small', restOf(c)), o.man ? portrait(o.man, c, this.s) : el('span', '', 'face bare'), el('em', o.man?.name ?? mottoOf(c)), file); return box;
  }
  /** Where a club stands in the table, for its plate. */
  private standing(c: Club): [string, string][] { const rows = table(this.s), at = rows.findIndex((r) => r.club === c); return [['Rank', ['1st', '2nd', '3rd', '4th', '5th', '6th'][at]], ['Points', String(rows[at].points).replace('-', '−')]]; }
  /** One of the two who play today. */
  private rival(c: Club, nine: number[], alert?: HTMLElement, left = c === this.me): HTMLElement {
    const s = this.s; return this.corner(c, { left, man: poster(s, c, nine), facts: [...this.standing(c), ['Chem', String(c === this.me ? chemistry(s, c, nine) : side(s, c).chemistry)]], known: CLUBS[c].synergy!, alert });
  }
  /** The season is over: the two of the final, the champions first and with their light on, and between them what is left of the year and what the next one brings. */
  private finale(): void {
    const s = this.s, e = epilogue(s), f = s.results[s.results.length - 1], body = $('season-body'), cup = e.champion, at = f.clubs[0] === cup ? 0 : 1, goals = leaders(s).scorers;
    const plate = (i: number, won: boolean) => { const c = f.clubs[i], best = goals.find((g) => g.club === c)?.man.name; return this.corner(c, { left: won, out: !won, man: everybody(s, c).find((p) => p.name === best) ?? poster(s, c, crew(s, c).map((p) => p.number)), facts: [...this.standing(c), ['Final', String(f.score[i])]], known: won ? 'CHAMPIONS' : 'RUNNERS-UP' }); };
    const mine = crew(s, this.me), gone = mine.filter((p) => leaving(s, p)), old = gone.map((p) => p.name!), geared = mine.filter((p) => !leaving(s, p)).flatMap(worn).length, aid = aided(s).includes(this.me), now = payroll(s, this.me), then = payroll(s, this.me, 1);
    const end = this.plate('THE SEASON', 'today match ended'), tell = this.button(this.told ? 'CLOSE' : 'WINTER DETAILS', () => { this.told = this.told ? '' : 'scout'; this.draw('details'); }, 'btn-secondary details'); tell.dataset.key = 'details'; end.firstElementChild!.append(tell);
    if (this.told) {
      const all = el('div', '', 'all'); all.append(el('p', `${old.length ? `${old.join(' and ')} ${old.length > 1 ? 'leave' : 'leaves'}. The others` : 'Your twelve'} stay with you, a year older, with ${geared ? many(geared, 'implant', 'implants') : 'no implant yet'} and ${money(s.purse[this.me])} credits.${aid ? ` The league adds ${money(AID.credits)} for its last two clubs.` : ''}${gone.some((p) => p.implant) ? ' The implant of a man who leaves goes to one of them.' : ''} Everybody comes back rested and healed.${then > now ? ` They ask for more, too: ${money(then)} a match instead of ${money(now)}.` : ''}`, 'news'), el('p', 'The table, the Crowd Hype and the quarrels start again. The free agents the others signed leave them.', 'news')); end.append(all);
    } else {
      const men = el('div', '', 'medals'), best = (head: string, b: typeof e.scorer, one: string, more: string) => (b ? [this.honoured(head, { name: b.man.name, club: b.club }, `${CLUBS[b.club].short}. ${many(b.count, one, more).replace(' ', '\u00a0')}`)] : []);
      men.append(...best('Top scorer', e.scorer, 'goal', 'goals'), ...awards(s).filter((m) => !m.trophy).map((m) => this.honoured(isWoman(m.name) ? 'Best woman' : 'Best man', m, `${CLUBS[m.club].short}. The Chrome Sphere`)), ...best('Most often on the crane', e.broken, 'time', 'times'));
      const next = el('section', '', 'alert'), facts = el('ul', '', 'facts'), g = goalOf(s, this.me), goalLine: [string, string][] = g ? [['GOAL', met(s, this.me, g) ? `Reached, +${money(prize(s, this.me))}` : 'Missed']] : [], g2 = ended(s), plotLine: [string, string][] = g2 ? [['STORY', engraved(g2)]] : [];
      for (const [k, v] of [[old.length ? 'LEAVING' : 'STAYING', old.join(', ') || 'All twelve'], ['PURSE', `${money(s.purse[this.me])} credits${aid ? `, +${money(AID.credits)} aid` : ''}`], ...goalLine, ...plotLine, ['IMPLANTS', geared ? String(geared) : 'None yet'], ['WAGES', `${money(then)} a match${then > now ? `, up from ${money(now)}` : ''}`]]) { const li = el('li'); li.append(el('span', k), el('b', v)); facts.append(li); }
      next.append(el('h4', `NEXT, ${yearOf(s) + 1}`), facts); end.append(el('blockquote', e.line.replace(/(\d)-(\d)/, '$1\u2060-\u2060$2')), men, next); // The score stays on one line.
    }
    body.append(end, plate(at, true), plate(1 - at, false));
    $('season-acts').append(this.button('BACK TO THE TITLE', this.on.leave, 'btn-secondary back'), this.dates(), ...(runners(s).length ? [this.opens('gala', 'TROPHIES', () => { this.view = 'gala'; this.draw(); })] : []), this.annals(), this.opens('choose', 'NEW CLUB', () => this.choose('table')), this.button('NEXT SEASON', this.on.again, 'btn-primary go'));
  }
  /** A man and what he is honoured for: his face, his name, the reason. */
  private honoured(head: string, q: { name: string; club: Club }, what: string): HTMLElement { const s = this.s, r = tint(el('div'), q.club), t = el('span'); t.append(el('em', head), el('b', q.name), el('small', what)); r.append(portrait(numbered(s, q.club, everybody(s, q.club).find((p) => p.name === q.name)!), q.club, s), t); return r; }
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
    const s = this.s, c = foeOf(s), all = crew(s, c), now = spentBy(s, c), spent = now.reduce((n, b) => n + costs(b), 0), geared = all.flatMap(worn).length, box = el('section', '', 'alert theirs'), list = el('ul', '', 'facts');
    const l = [...(geared ? [many(geared, 'implant', 'implants')] : []), ...s.buys.filter((b) => b.club === c && b.deal === 'sign').map((b) => `${named(s, c, b.number)} signed`), ...soldTo(s, c).map((b) => `${named(s, this.me, b.out)} came from you`), ...now.filter((b) => b.deal === 'heal' && all.some((q) => q.number === b.number)).map((b) => `${named(s, c, b.number)} ${s.men[c][b.number].miss ? 'out' : 'healed'}`), ...(king ? [`Hunting ${king}`] : []), ...(prey ? [`Bounty on ${prey}`] : [])];
    for (const v of l.length ? l : ['No implant, no new signing']) list.append(el('li', v)); box.append(el('h4', spent ? `${CLUBS[c].short} SPENT ${money(spent)}` : `${CLUBS[c].short} SPENT NOTHING`), list); return box;
  }
  /** What the club of the day has bought: seen here before anybody walks out. */
  private scout(): HTMLElement {
    const s = this.s, c = foeOf(s), all = crew(s, c), now = spentBy(s, c), spent = now.reduce((n, b) => n + costs(b), 0), here = (n: number) => all.some((p) => p.number === n), box = tint(el('section', '', 'scout'), c);
    const l = [...s.buys.filter((b) => b.club === c && b.deal === 'sign').map((b) => `${named(s, c, b.number)} in, ${named(s, c, b.out!)} out.`), ...soldTo(s, c).map((b) => `${named(s, this.me, b.out)} came from you, ${named(s, c, b.gone)} out.`), ...s.buys.filter((b) => b.deal === 'transfer' && b.number === 20 + c).map(() => `${WANTED[c - 1].man.name} sold to you, ${WANTED[c - 1].boy.name} takes over.`), ...all.filter((p) => p.implant).map((p) => `${p.name}: ${p.implant}${p.legacy ? `, from ${p.legacy[p.legacy.length - 1]}` : ''}${p.second ? `, then ${p.second}` : ''}.`), ...now.filter((b) => b.deal === 'heal' && here(b.number)).map((b) => `${named(s, c, b.number)} healed${s.men[c][b.number].miss ? ', still out' : ', plays'}.`)];
    box.append(el('b', spent ? `${CLUBS[c].short} SPENT ${money(spent)}` : `${CLUBS[c].short} SPENT NOTHING TODAY`), el('p', l.join(' ') || 'No implant, no new man.')); return box;
  }
  /** I passed, they did not. */
  private signed(): void {
    const s = this.s, c = foeOf(s), b = [...s.buys].reverse().find((q) => q.club === c && q.deal === 'sign') as Buy, p = FREE.find((q) => q.number === b.number)!;
    this.title(`${CLUBS[c].short} SIGN ${p.name!.toUpperCase()}`, `You passed on ${about(p.name, 'him')}. ${CLUBS[c].club} did not.`, 'TRANSFER WIRE');
    this.end(tint(el('span', CLUBS[c].short, 'pill away'), c));
    const box = tint(this.plate('ON THE WIRE', 'alone wire'), c), man = el('div', '', 'offer'), says = el('div'); man.append(portrait(p, c, this.s), says); box.append(man); says.append(el('b', `${shirtOf(p)} ${p.name!.toUpperCase()}, ${p.role.toUpperCase()}`), el('p', `${about(p.name, 'He')} takes the place of ${named(s, c, b.out!)}, and ${propose(s, c).includes(b.number) ? 'starts today against you' : 'waits on their bench today'}.`)); $('season-body').append(box);
    $('season-acts').append(this.button('GO ON', this.on.onward, 'btn-primary go'));
  }
  /** What the crowd paid, line by line. */
  private paid(): void {
    const s = this.s, r = s.results.find((q) => q.day === s.day - 1 && q.clubs[0] === this.me)!, air = airOf(s, r.clubs, r.day, r.said?.tone), l = bill(r, 0, air, heel(s, r.day)), net = paid(l), after = s.purse[this.me], before = r.had?.[0] ?? after - net;
    const t = el('table', '', 'bill'), row = (a: string, b: number, total = false) => { const q = el('tr', '', total ? 'net' : b < 0 ? 'cost' : 'gain'); q.append(el('td', a), el('td', b < 0 ? `−${money(-b)}` : `+${money(b)}`)); t.append(q); };
    this.title(r.score[0] > r.score[1] ? 'WON' : r.score[0] < r.score[1] ? 'LOST' : 'DRAWN', turning(s, r), `DAY ${r.day + 1} RECEIPTS`);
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

  /** My twelve: what waits before the match, or everything about the man chosen. */
  private room(): void {
    const s = this.s, me = this.me, single = this.single !== undefined, nine = s.nine ?? propose(s, me), all = crew(s, me), man = all.find((p) => p.number === this.picked), acts = $('season-acts'), sale = goods(s, single);
    const done = (key?: string) => { this.on.changed(); this.since = performance.now(); this.draw(key); }; if (!man) this.swapping = false;
    this.title('LOCKER ROOM', ''); $('season-line').append(this.purse());
    const shown = lockerRoom({
      s, me, single, foe: this.single ?? foeOf(s), nine, man, swapping: this.swapping, badge: (n) => this.statusBadge(n),
      button: (text, go, cls) => this.button(text, go, cls), ask: (key, q, cls) => this.asks(key, '', () => q, cls),
      pick: (n) => { this.swapping = false; this.picked = this.picked === n ? -1 : n; this.draw(String(n)); },
      swap: () => { this.swapping = true; const to = standIn(s, me, nine, man!.number); this.draw(to ? `to-${to}` : undefined); },
      trade: (n, next) => { s.nine = next; this.leave(); done(String(n)); },
      place: (k) => { if (!man || !place(s, me, man.number, k)) return; const to = [k, ...STRONG[man.role]].find((v) => !stop(s, me, man.number, v)); done(to ? `up-${to}` : String(man.number)); },
      drill: (n) => { if (drill(s, me, n)) done(n === undefined ? undefined : String(n)); },
      heal: (n, back) => { if (buy(s, me, 'heal', n)) done(back || undefined); },
      fit: (deal, n) => { if (buy(s, me, deal, n)) done(String(n)); },
      card: (n) => this.inspect([...nine.map((v) => all.find((p) => p.number === v)!), ...all.filter((p) => !nine.includes(p.number))], n),
      again: () => { this.leave(); if (single) { this.s = this.on.anew(); this.draw(); } else { delete s.nine; done(); } },
    });
    $('season-body').append(...shown);
    const plan = this.button('', () => { this.leave(); this.view = 'tactics'; this.draw(); }); plan.dataset.key = 'tactics'; plan.append(el('span', 'GAME PLAN', 'full-lbl'), el('span', 'PLAN', 'short-lbl'), el('small', shortPlanLabel(s.tactics ?? defaultTactics(PLAYABLE[me].style), single, fitNine(s, me, nine))));
    const shop = this.button('MARKET', () => this.turn(true)); shop.dataset.key = 'market'; shop.append(sale.count ? el('em', String(sale.count)) : el('small', sale.word)); (shop as HTMLButtonElement).disabled = !sale.count && (single || !sellable(s));
    acts.append(this.back(), plan, shop); if (s.under) acts.append(this.underground());
  }
  /** Dedicated Game Plan screen: Formation, Base Strategy, Trailing Plan, Weekly Training and Tactical Brief. */
  private tacticsView(): void {
    const s = this.s, me = this.me, single = this.single !== undefined, nine = s.nine ?? propose(s, me), acts = $('season-acts');
    const all = crew(s, me), avgInt = Math.round(nine.reduce((sum, n) => sum + all.find((p) => p.number === n)!.attr.INT, 0) / nine.length);
    const done = (key?: string) => { this.on.changed(); this.since = performance.now(); this.draw(key); };
    this.title('GAME PLAN', '');
    $('season-line').append(el('b', `INT ${avgInt} · CHEM ${chemistry(s, me, nine)}`, 'plate'));
    $('season-body').append(...tacticsRoom({
      s, me, single, nine,
      button: (text, go, cls) => this.button(text, go, cls),
      set: (patch) => {
        const cur = s.tactics ?? defaultTactics(PLAYABLE[me].style), [k, v] = Object.entries(patch)[0] ?? [];
        // Pressing what is already chosen chooses nothing.
        if ((cur[k as keyof typeof cur] ?? 'rest') !== v) s.tactics = { ...cur, ...patch };
        const prefix = k === 'formation' ? 'form' : k === 'strategy' ? 'strat' : k === 'trailing' ? 'trail' : 'train';
        done(k ? `${prefix}-${v}` : undefined);
      },
    }));
    const reset = this.button('RESET DEFAULT', () => { /* In a career the other clubs keep their plans too: only mine goes back. */ if (single) delete s.tactics; else s.tactics = defaultTactics(PLAYABLE[me].style); done(); }, 'btn-secondary'); reset.dataset.key = 'reset';
    acts.append(this.back(), reset);
  }
  /** The way to those who write without signing. */
  private underground(): HTMLElement {
    const s = this.s, b = this.button('TERMINAL', () => { this.leave(); if (s.under!.fresh) { this.greeted = true; delete s.under!.fresh; this.on.changed(); } else this.greeted = false; this.prey = -1; this.view = 'terminal'; this.draw(this.kind); }, 'btn-secondary crt'); b.dataset.key = 'terminal'; if (s.under!.fresh) b.append(el('small', '1 message')); return b;
  }
  /** The market: one man in, one man out, and what it does. */
  private market(): void {
    const s = this.s, me = this.me, single = this.single !== undefined, list = wares(s), on = list.find((w) => w.man.number === this.wanted) ?? list[0], acts = $('season-acts'); if (!on && (single || !sellable(s))) { this.stall = false; this.room(); return; }
    if (!on || (this.selling && !single)) { this.sales(!!on); return; }
    // Whoever I named leaves, as long as he may leave for this one too.
    const l = leavers(s, me, on), out = l.find((v) => v.man.number === this.picked && !v.no) ?? spared(l, on), n = on.man.number, no = out.no ?? (s.purse[me] < on.price ? NO.money : ''); this.wanted = n;
    this.title('MARKET', ''); $('season-line').append(...(single ? [] : [this.tabs(true)]), this.purse());
    $('season-body').append(...marketRoom({ s, me, single, foe: this.single ?? foeOf(s), goods: list, on, out, button: (text, go, cls) => this.button(text, go, cls), look: (v) => { this.wanted = v; this.draw(String(v)); }, leave: (v) => { this.picked = v; this.draw(String(v)); }, card: () => this.inspect(crew(s, me), n, out.man) }));
    // Paid: the locker room, on the man who has just come in.
    const b = this.asks('buy', '', () => buying(s, me, on, out.man, single, () => { if (!buy(s, me, on.deal, n, out.man.number)) return; this.leave(); this.stall = false; this.picked = n; this.on.changed(); this.since = performance.now(); this.draw(); }));
    b.replaceChildren(`${on.deal === 'transfer' ? 'Buy' : 'Sign'} ${on.man.name}, ${money(on.price)}`); if (no) { b.append(el('small', no)); (b as HTMLButtonElement).disabled = true; } b.classList.add('buy'); acts.append(this.back(), b);
  }
  /** Buy or sell. A single match has nobody to sell to. */
  private tabs(goods: boolean): HTMLElement {
    const box = el('span', '', 'tabs'); for (const [text, on] of [['Buy', false], ['Sell', true]] as const) { const b = this.button(text, () => { this.leave(); this.selling = on; this.since = performance.now(); this.draw(); }, 'tab'); b.dataset.key = `tab-${text.toLowerCase()}`; b.setAttribute('aria-pressed', String(this.selling === on)); if (!on && !goods) (b as HTMLButtonElement).disabled = true; box.append(b); } return box;
  }
  /** One of my men, and the club that wants him. */
  private sales(goods: boolean): void {
    this.selling = true; const s = this.s, me = this.me, nine = s.nine ?? propose(s, me), all = lots(s), list = [...nine.map((n) => all.find((l) => l.man.number === n)!), ...all.filter((l) => !nine.includes(l.man.number))], on = list.find((l) => l.man.number === this.picked && !l.no) ?? cheapest(list), n = on.man.number, bid = on.bid, acts = $('season-acts');
    this.title('MARKET', ''); $('season-line').append(this.tabs(goods), this.purse());
    $('season-body').append(...sellRoom({ s, me, lots: list, on, button: (text, go, cls) => this.button(text, go, cls), look: (v) => { this.picked = v; this.draw(String(v)); }, card: () => this.inspect(crew(s, me), n) }));
    // Sold: the locker room, on the boy who has just come up.
    const b = this.asks('sell', '', () => parting(s, me, on.man, bid as Exclude<typeof bid, string>, () => { if (!sell(s, n)) return; const boy = s.buys[s.buys.length - 1].number; this.leave(); this.stall = false; this.selling = false; this.picked = boy; this.on.changed(); this.since = performance.now(); this.draw(); }));
    b.replaceChildren(typeof bid === 'string' ? `Sell ${on.man.name}` : `Sell ${on.man.name} to ${CLUBS[bid.club].short}, ${money(bid.price)}`); if (typeof bid === 'string') { b.append(el('small', about(on.man.name, ABOUT[bid]))); (b as HTMLButtonElement).disabled = true; } b.classList.add('buy'); acts.append(this.back(), b);
  }
  /** Just let in: their message is still on the screen. */
  private greeted = false;
  /** On the terminal: the deal looked at, and the man it is about, by number. */
  private kind: Kind = 'stim'; private prey = -1;
  /** The people who write without signing. The room is the same, the light is not. */
  private terminal(): void {
    const s = this.s, me = this.me, them = foe(s); if (them === undefined && (this.kind === 'bounty' || this.kind === 'leak')) this.kind = 'stim';
    const pact = PACTS.find((p) => p.kind === this.kind)!, l = marks(s, pact.kind), on = pact.kind === 'leak' ? undefined : l.find((q) => q.man.number === this.prey && !q.no) ?? first(s, pact.kind, l), n = on?.man.number ?? -1, done = held(s, pact.kind, on?.man), key = `deal-${pact.kind}`, no = done ? 'Done' : !on && pact.kind !== 'leak' ? 'Nobody can take it' : closed(s, pact.kind, n), acts = $('season-acts');
    this.title('TERMINAL', ''); $('season-line').append(this.purse());
    $('season-body').append(...terminalRoom({ s, pact, on, done, greeted: this.greeted, button: (text, go, cls) => this.button(text, go, cls), choose: (k) => { this.kind = k; this.prey = -1; this.greeted = false; this.draw(k); }, aim: (v) => { this.prey = v; this.greeted = false; this.draw(String(v)); }, card: (v) => this.inspect(crew(s, me), v) }));
    const deal = `${pact.name}${on ? `${pact.kind === 'bounty' ? ' on' : ' for'} ${on.man.name}` : ''}`, b = this.asks(key, '', () => ({ head: `${deal}?`, text: `${outcome(s, pact.kind, on).risk} Nothing is paid back.`, facts: paying(s.purse[me], pact.price), go: `Pay ${money(pact.price)}`, then: () => { if (!strike(s, pact.kind, n)) return; this.prey = n; this.greeted = false; this.on.changed(); this.since = performance.now(); this.draw(n < 0 ? pact.kind : String(n)); } }));
    b.replaceChildren(`${deal}, ${money(pact.price)}`); if (no) { b.append(el('small', no)); (b as HTMLButtonElement).disabled = true; } b.classList.add('buy'); acts.append(this.back(), b);
  }
  /** What stands between a man of mine and a second implant. */
  private ahead(p: Member): Later | undefined { return this.single !== undefined ? { word: 'Season only' } : later(this.s, this.me, p); }
  /** Out of the locker room: to the table, or to KICK OFF. */
  /** Back to the takings when I came from my men's evening, to the table otherwise. */
  private out(): void { this.leave(); this.stall = false; const to = this.came; this.came = 'table'; if (to === 'bill' && this.single === undefined) { this.view = to; this.draw(); } else this.home('locker'); }
  /** Opens the full Player Inspection dialog on the chosen man from any season screen. */
  private inspect(men: Member[], number?: number, against?: Member): void {
    this.did = undefined; const s = this.s, st = states(s, this.me), nine = s.nine ?? propose(s, this.me), WORDS: Record<State, string> = { fit: '', light: 'Light injury', grave: '', forced: 'Plays hurt, nobody left', banned: 'Suspended', kept: 'Protected', over: 'Career over' }, list: Shown[] = men.map((p) => { const m = s.men[this.me][p.number]; return { man: p, club: this.me, season: s, energy: m.energy, later: this.ahead(p), state: st[p.number] === 'grave' ? `Out, ${many(m.miss, 'match', 'matches')}` : WORDS[st[p.number]], where: nine.includes(p.number) ? 'Starts the next match' : 'On the bench', post: nine.includes(p.number) ? 'Starter' : 'Bench' }; });
    if (this.view === 'locker') { const free = offer(s); if (free) list.push({ man: free, club: this.me, season: s, energy: 100, where: `Free agent, ${money(PRICE.sign)} credits`, post: 'Free agent' }); for (const q of market(s)) { const m = s.men[q.club][q.was]; list.push({ man: fitted(q.man), /* As he comes: the implant is in the price. */ club: q.club, season: s, energy: m.energy, state: m.miss ? `Out, ${many(m.miss, 'match', 'matches')}` : '', where: `For sale, ${money(PRICE.transfer)} credits`, post: 'For sale' }); } }
    const at = (n: number) => list.findIndex((q) => q.man.number === n), to = [number ?? -1, this.wanted, this.picked, this.seen].map(at).find((i) => i >= 0) ?? 0;
    const got = harvest(s), learned = (p: Member) => { if (this.single !== undefined || !men.includes(p)) return undefined; const q = standing(s, p, got); return `Experience ${money(q.total)}. ${full(s, p) ? about(p.name, 'As good as he can be before he is 24.') : q.free ? `${many(q.free, 'point', 'points')} to place.` : `Next point in ${money(q.next)}.`}`; };
    this.on.cards(list.map((q) => ({ ...q, grown: learned(q.man), age: ageOf(s, q.man.name), career: this.career(q.man.name), scars: scarsOf(s, q.man.name), stories: [...lived(s, q.man.name).map((t) => memory(t, q.man.name!)), ...livedBig(s, q.man.name).map(recall)] })), to, against ?? list[at(this.picked)]?.man);
  }
  /** To the market, or back from it. Whatever was being settled is dropped. */
  private turn(market: boolean): void { this.leave(); this.stall = market; this.selling = false; this.since = performance.now(); this.draw(market ? undefined : 'market'); }
  /** Compact status badge kept beside a man's role on roster tiles. */
  private statusBadge(n: number): SmallBadge | undefined {
    const s = this.s, st = states(s, this.me), m = s.men[this.me][n], p = crew(s, this.me).find((q) => q.number === n);
    if (st[n] === 'over') return { text: 'OVER', kind: 'bad' };
    if (st[n] === 'banned') return { text: 'BANNED', kind: 'bad' }; if (st[n] === 'kept') return { text: 'PROTECTED', kind: 'bad' };
    if (st[n] === 'grave') return { text: `OUT ${m.miss}`, kind: 'bad' };
    if (st[n] === 'light' || st[n] === 'forced') return { text: 'HURT', kind: 'hurt' };
    if (p && numb(s, this.me, p.name)) return { text: 'STIMS', kind: 'warn' };
    return undefined;
  }
  /** What an injury comes to, scar and all. */
  private after(day: number, name: string, grave: boolean): string {
    const q = this.s.scars?.find((v) => v.name === name && v.day === day && v.year === (this.s.year ?? 0)); return q?.ended ? about(name, 'His career is over.') : `${grave ? 'Misses two matches' : 'Misses one match, or plays hurt'}${q ? `, and keeps a bad ${q.place}` : ''}.`;
  }
  private day(): void {
    const s = this.s, d = s.day - 1, l = s.results.filter((r) => r.day === d), body = $('season-body'), own = l.find((r) => r.clubs.includes(this.me)) ?? l[0], [a, b] = own.score;
    const dayTag = d === DAYS ? 'FINAL REPORT' : `DAY ${d + 1} OF ${DAYS}`;
    this.title(d === DAYS ? 'THE FINAL' : !own.clubs.includes(this.me) ? 'RESULT' : a > b ? 'WON' : a < b ? 'LOST' : 'DRAWN', `${own.clubs.includes(this.me) ? `${own.played ? 'Full time' : 'Simulated'}. ` : ''}${turning(s, own)}`, dayTag);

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
      q.append(el('b', CLUBS[own.clubs[k]].short), el('strong', String(own.score[k])), el('small', scorers(s, own, k) || 'No goal'));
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
      t.append(el('b', q.name.toUpperCase()), el('p', q.ended ? `${q.by} did it${q.stims ? ', and the Stims hid it' : ''}. ${q.name} will not play again. With you: ${carries}. ${about(q.name, 'He sits with the others until the winter, then a recruit takes his place')}${['', about(q.name, ' and his implant goes to a team-mate'), about(q.name, ' and one of his two implants goes to a team-mate')][worn(crew(s, this.me).find((v) => v.name === q.name) ?? p).length]}.` : `${q.by} did it. A bad ${q.place}, and it stays: ${toll(q)}. The crowd rises for a ${isWoman(q.name) ? 'woman' : 'man'} who comes back: Hype +${HYPE.back} after ${about(q.name, 'his')} next match.`)); w.append(portrait(numbered(s, this.me, p), this.me, this.s), t); events.push(w);
    }
    for (const t of (s.tales ?? []).filter((v) => v.end && v.closed === d && v.year === (s.year ?? 0) - (v.plot === 'stand' ? 1 : 0))) {
      const whose = t.plot === 'heir' && t.said === 'yes' ? t.other! : t.name, p = known(this.me).find((v) => v.name === whose)!, says = ending(t), w = this.plate(says.title, `wound told ${t.end}`), text = el('div'); text.append(el('b', whose.toUpperCase()), el('p', says.text)); w.append(portrait(numbered(s, this.me, p), this.me, this.s), text); events.push(w);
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
    if (a === 'back') { if (this.told) { this.on.press(); const k = this.told === 'scout' ? 'details' : 'messages'; this.told = ''; this.draw(k); } else if (this.view === 'table' || this.view === 'lost' || this.view === 'relief' || this.view === 'steel' || this.view === 'story' || this.view === 'case' || this.view === 'goal' || (this.view === 'saga' && !unread(this.s))) this.on.leave(); else if (this.view === 'gala') { this.on.press(); this.view = 'table'; this.draw(this.door('gala')); } else if (this.view === 'winter') { this.on.press(); this.past = undefined; this.view = 'table'; this.draw(); } else if (this.view === 'choose') { this.on.press(); this.undo(); } else if (this.view === 'file') { this.on.press(); this.unfile(); } else if (this.view === 'marks') { this.on.press(); this.view = 'day'; this.draw('day'); } else if (this.view === 'day' || (this.view === 'saga' && unread(this.s))) /* What happened is not skipped: the receipts come next, by whatever button. */ $('season-acts').querySelector<HTMLElement>('.go')?.click(); else if (this.view === 'honours') { this.on.press(); this.view = this.came; this.came = 'table'; this.draw(this.door('honours')); } else { this.on.press(); /* From the market, game plan or the terminal, to the locker room. There, whoever is chosen is let go first. */ if (this.view === 'terminal') { this.view = 'locker'; this.draw('terminal'); return; } if (this.view === 'tactics') { this.view = 'locker'; this.draw('tactics'); return; } if (this.view === 'locker' && this.stall) { this.turn(false); return; } if (this.view === 'locker' && this.swapping) { this.swapping = false; this.draw(String(this.picked)); return; } if (this.view === 'locker' && this.picked >= 0) { const k = String(this.picked); this.leave(); this.draw(k); return; } if (this.view === 'locker') { this.out(); return; } const from = this.view; this.leave(); this.home(from); } return; }
    // A phone that was turned may have left out the button chosen: the first press only lights one that can be seen.
    if (!c) { this.mark(l.find((b) => b.matches('#season-acts .btn-primary')) ?? l[0]); return; } if (a === 'ok') return;
    const flat = a === 'left' || a === 'right', bar = $('season-acts'), at = new Map<HTMLElement, Box>(l.map((b) => [b, b.getBoundingClientRect()])), of = (inside: boolean) => l.filter((b) => bar.contains(b) === inside).map((b) => at.get(b)!), by = below(of(false), of(true));
    for (const [b, { left, right, top, bottom }] of at) if (by && bar.contains(b)) at.set(b, { left, right, top: top + by, bottom: bottom + by });
    // Among the clubs and the goals, left and right stay in their row: from START, left is BACK, not a club.
    const club = (b: HTMLElement) => b.classList.contains('club-card'), apart = (b: HTMLElement) => this.view === 'choose' && club(c) !== club(b);
    const all = l.filter((b) => b !== c && !(flat && (apart(b) || (this.view === 'goal' && bar.contains(b) !== bar.contains(c))))), go = (k: HTMLElement[]) => k[nearest(at.get(c)!, k.map((b) => at.get(b)!), a)];
    // In the bar, left and right stay in the bar as long as there is a button that way: PLAY stands far from the others, and a photo above it was nearer.
    const to = (flat && bar.contains(c) && go(all.filter((b) => bar.contains(b)))) || go(all); if (!to) { if (!flat) turn($('season'), a); return; }
    // From the clubs to the buttons under them, the choice is kept: down goes to START, never to BACK, and up goes back to the club chosen.
    this.mark(apart(to) ? l.find((b) => (club(c) ? b.matches('#season-acts .btn-primary') : b.dataset.key === `c${this.chosen}`)) ?? to : to);
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
