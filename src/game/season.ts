import { CLUBS, DAYS, FOUNDED, RETURN, bout, champion, foeOf, isFinal, mine, ours, over, propose, side, states, table, today, yearOf, type Club, type Honour, type Result, type Season, type State } from '../core/season';
import { PRICE, buy, crew, everybody, isOpen, market, offer, sell } from '../core/purse';
import { chemistry } from '../core/bond';
import { HYPE, airOf, hypeOf } from '../core/air';
import { choose, leaving, waiting, type Relief } from '../core/relief';
import { give, heirs, twin, unclaimed, type Gear } from '../core/gear';
import { awaited, endOf, returns, scarsOf } from '../core/scars';
import { answer, asking, lived, type Tale } from '../core/tales';
import { TROPHIES, crowned, medalsOf, runners } from '../core/awards';
import { ageOf, deeds } from '../core/years';
import { drill, full, harvest, place, ready, standing, stop } from '../core/growth';
import { sold, banned, called, docked, reply, type Case, PRINTED, hunter, hush, numb, silences, stage } from '../core/underworld';
import { LINE, TONES } from '../core/story';
import { STRONG, fitted, type Member } from '../core/squads';
import { PLAYABLE } from '../core/invited';
import { defaultTactics } from '../core/tactics';
import type { Career, Shown } from './card';
import { decide, duelDay, foretell, heralded, livedBig, pending, resting, sagaOf, snubbed, tally, unread } from '../core/sagas';
import { queried, relived, rule, type Sequel } from '../core/sequels';
import { relive } from './sequels';
import { NAME, begins, ends, recall, sagaPage, soFar, turns } from './sagas';
import { asked, begin, goalOf, take, type Risk } from '../core/goals';
import { prizeOf, sofar, wish, type SmallBadge, later, type Later } from './roster';
import { emblem, painting, poster } from './poster';
import { face, pictured, starOf } from './versus';
import { memory } from './stories';
import { wordPage, type Word } from './word';
import { summonsPage } from './summons';
import { asking as aiming, evening as closing, marksOf, questPage, replaced, rivals, staysPage, succeedPage } from './offseason';
import { news, signingPage } from './signing';
import { passingPage, pieceOf, veteranOf } from './ceremony';
import { keyed } from './parts';
import { HOUSES, type Club as House } from './houses';
import { evening, ranked, tell } from './evening';
import { result, type Hero } from './result';
import { scoutPage, spent } from './scout';
import { endingPage, summed } from './ending';
import { crowning, galaPage } from './gala';
import { winterPage, wintered } from './winter';
import { receiptsPage, takings } from './receipts';
import { road, standing as state } from './calendar';
import { LEVELS } from '../core/skill';
import { HARD, asidePage, filePage, honoursPage, atStake, recordOf, losing, pickPage, slide } from './records';
import type { Aside } from './shelf';
import { ABOUT, NO, cheapest, goods, leavers, lots, sellable, spared, wares } from './choices';
import { firstOf, lockerRoom } from './locker-room';
import { fitNine, shortPlanLabel, tacticsRoom } from './tactics-room';
import { GO, messagesOf, messagesPage, type To } from './messages';
import { buying, marketRoom } from './market';
import { parting, sellRoom } from './sell';
import { paying, type Offer, type Question } from './ask';
import { clash, seats, ways, type Corner } from './clash';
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
const RANKS = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
const money = (n: number) => n.toLocaleString('en-US'), many = (n: number, one: string, more: string) => `${n} ${n === 1 ? one : more}`;
/** The numbers that are not what they were. */
const FULL = 'There is no room in this browser for both careers. Nothing has changed.';
type View = 'lost' | 'choose' | 'table' | 'calendar' | 'honours' | 'winter' | 'gala' | 'relief' | 'steel' | 'story' | 'case' | 'day' | 'marks' | 'after' | 'bill' | 'locker' | 'tactics' | 'terminal' | 'signed' | 'file' | 'aside' | 'goal' | 'scout' | 'messages' | 'saga';
export interface Asks { /** Before what cannot be taken back. */ ask(q: Question | Offer): void; tick(): void; press(): void; /** The cards of these men, open on one of them. */ cards(list: Shown[], at: number, against?: Member): void; changed(): void; play(): void; /** The single match I am dressed for. */ kick(): void; simulate(): void; /** My match with my bench and nobody on the stick, or the final I am not in, from the stand. */ watch(): void; /** On with what was asked for before the news. */ onward(): void; /** The level of SETTINGS. */ level(): number; /** A new season, with this club, at this level. */ fresh(club: Club, level: number): void; /** The year after, with the same men. */ again(): void; honours(): Honour[]; /** Is there a season put aside that can be read? */ older(): boolean; /** All of them, the last one first. */ aside(): Aside[]; /** Back to this one. False when there is no room for both, or it is no longer there. */ resume(which: string): boolean; /** The browser refused to keep what was just played. */ unkept(): boolean; /** The season in a file, by the name of it. */ save(): string; /** Another season, from a file. False when no window can open; `no` says why nothing was taken. */ open(no: (why: 'bad' | 'full') => void): boolean; /** The locker room of a single match, as it was before I touched it. */ anew(): Season; /** Back to the two clubs, ready for that match. */ dressed(): void; leave(): void }

/** The count of MARKET, on any button of the bar: amber when something waits, red when a man is hurt. */
function badge(b: HTMLElement, n: number, says: string, cls = ''): void { const e = el('em', String(n), cls); e.setAttribute('aria-hidden', 'true'); b.setAttribute('aria-label', `${b.textContent}, ${says}`); b.title = says; b.append(e); }

/** What the scout says of a boy, from the least to the most. He is not always right. */

/** What a club did with its money today, a man of mine included. */

/** Everything between two matches of a season: the table, the nine, and what the day left behind. */
export class Table {
  private s!: Season; private view: View = 'table'; private since = 0; private picked = -1; /** The last man the arrows went over, by number. */ private seen = 0; /** On the market: the man from outside I am looking at, by number. */ private wanted = 0; /** The market, and not my men. */ private stall = false; /** The market was opened from the page of the day: BACK goes there. */ private direct = false; /** On the market: my own men, and not theirs. */ private selling = false; private busy = false; private readonly stick = new Stick(); /** The man chosen is trading places: the next one pressed takes his, or gives him his own. */ private swapping = false; /** The one he would trade places with, by number: the one the staff chose until I press another. */ private with = 0; /** Where HONOURS was opened from, or where the locker room leads back to. */ private came: View = 'table'; /** Draws the man looked at again. */ private regard = (): void => {};
  /** CHOOSE YOUR CLUB: the one looked at, and what BACK goes back to. */ private chosen: Club = 0; /** And the level. */ private hard = 0; private before?: View; /** The season that has just ended, while its winter is shown. */ private past?: Season; /** The boy I am about to take, by number. */ private taken = 0; /** Of the two implants a man leaves, the second is on the pedestal. */ private second = false;
  /** The button each of these pages was opened by: the cursor is there again on the way back. */ private doors: Partial<Record<View, string>> = {}; /** WATCH was pressed: the same, when the match is left before its end. */ private watched = false; /** The evening already told: it does not play again on the way back from YOUR MEN. */ private shown = '';
  /** Where the page of the file was opened from, and what it has to say. */ private from: View = 'table'; private heard = '';
  /** Which card of that page says it. */ private of: 'save' | 'open' = 'open';
  /** SEASON: the page open, of the two. */ private leaf: 'table' | 'dates' = 'table'; /** GAME PLAN: plays on the floor the choice of this key. */ private tried?: (key: string) => void; /** SCOUT: the man of theirs I look at, by number, and what puts him in large. */ private spied = 0; private spy?: (n: number) => number; /** The morning whose messages I have opened. */ private opened = ''; /** MESSAGES: the one in large, and what puts another there. */ private read = ''; private turnTo?: (key: string) => void; /** The page a message sent me to: one step back from it is that message. */ private sent?: To; /** Whom the message in large is about, by number: LOCKER opens on him. */ private whom?: number;
  constructor(private readonly on: Asks) {}
  /** On the page of the file: the only place a season from a file may come in. */
  get filing(): boolean { return this.view === 'file' && !this.busy; }
  private get me(): Club { return ours(this.s); }
  /** The locker room before a single match against this club: the nine, the implants, the plan. No market, no table, no wages, no tomorrow. */
  private single?: Club;
  dress(s: Season, foe: Club): void { this.show(s, 'locker', foe); }
  private home(from?: View): void { if (this.single !== undefined) { this.on.dressed(); return; } this.sent = undefined; this.view = 'table'; this.draw(from && this.door(from)); }
  /** A button that opens a page, and gets the cursor back when that page is left. */
  private opens(view: View, text: string, go: () => void, cls?: string): HTMLElement { const b = this.button(text, () => { this.doors[view] = view; go(); }, cls); b.dataset.key = view; return b; }
  /** What to light on the way back from there: nothing when the page came by itself. */
  private door(view: View): string | undefined { const k = this.doors[view]; delete this.doors[view]; return k; }
  show(s: Season, view: View = 'table', single?: Club): void { this.single = single; if (single === undefined && view === 'table' && !s.aims && !s.day && !s.mine) { begin(s); this.on.changed(); } if (single === undefined && view === 'table' && foretell(s)) this.on.changed(); this.stall = false; this.came = 'table'; this.s = s; this.view = view === 'table' || view === 'winter' ? this.due(view) : view; this.taken = 0; this.read = ''; this.sent = undefined; this.did = undefined; this.doors = {}; this.busy = false; this.leave(); this.since = performance.now(); this.stick.arm(); this.draw(this.watched ? 'match' : undefined); this.watched = false; $('season').scrollTop = 0; }
  /** Nothing is under way that another window's news would break. */
  get idle(): boolean { return !this.busy && !['choose', 'lost', 'winter', 'file'].includes(this.view); }
  /** The same career, as another window left it: the page stays when it still has a sense. */
  follow(s: Season): void { const at = this.view, stay = (at === 'locker' || at === 'tactics') && !over(s) && this.due(at) === at; this.show(s, stay ? at : 'table'); }
  /** The career is kept again: the page stops saying it is not. */
  kept(): void { if (!this.busy) this.draw(); }
  /** What still waits for my word goes first: who takes the place, then who takes the implant. */
  private due(view: View): View { return waiting(this.s) ? 'relief' : unclaimed(this.s) ? 'steel' : view; }
  /** What the winter did to my men, before the first day of the new season. */
  winter(was: Season): void { this.past = was; this.show(this.s, 'winter'); }
  /** There is a season on the shelf and this version cannot read it. Nothing is touched until a new one is asked for. */
  lost(): void { this.single = undefined; this.view = 'lost'; this.busy = false; this.leave(); this.since = performance.now(); this.stick.arm(); this.draw(); $('season').scrollTop = 0; }
  /** Which club, before a new season. Nothing is written until START. */
  choose(before?: View): void { this.single = undefined; if (before === 'table' || before === 'calendar') this.chosen = this.me; this.hard = (before === 'table' || before === 'calendar' ? this.s.level : undefined) ?? this.on.level(); this.before = before; this.view = 'choose'; this.busy = false; this.leave(); this.since = performance.now(); this.stick.arm(); this.draw(`c${this.chosen}`); $('season').scrollTop = 0; }
  private leave(): void { this.picked = -1; this.seen = 0; this.wanted = this.with = 0; this.swapping = false; }
  /** The other matches are being played: nothing to press. */
  wait(): void { this.busy = true; $('season').dataset.busy = 'true'; $('season-acts').replaceChildren(el('p', 'PLAYING…', 'busy')); }

  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#season button:not([disabled], .slide)')]; }
  private button(text: string, go: () => void, cls = 'btn-secondary'): HTMLElement { const b = el('button', text, cls); b.onclick = () => { if (this.busy || performance.now() - this.since < 300) return; this.on.press(); go(); }; return b; }
  /** The way out, first at the bottom of a screen and always the same: one step back, as Escape and B do. */
  private back(): HTMLElement { const b = el('button', 'BACK', 'btn-secondary back'); b.onclick = () => { if (performance.now() - this.since >= 300) this.act('back'); }; b.dataset.key = 'back'; return b; }
  /** A button that asks first, in the pop-up. It keeps its own words, and its place in the bar. */
  private asks(key: string, text: string, q: () => Question, cls = 'btn-secondary'): HTMLElement { const b = this.button(text, () => this.on.ask(q()), cls); b.dataset.key = key; return b; }
  /** The pages that want a word for good. They take the place of another one, so their button comes up under the finger that pressed the last: coming or leaving, the second press of a double one is not for them. */
  private drawn: View = 'table'; private static readonly FINAL: readonly View[] = ['saga', 'goal', 'story', 'case'];
  private draw(focus?: string): void {
    // The league does not wait, not even for my men.
    if ((this.view === 'table' || this.view === 'locker') && called(this.s)) { this.view = 'case'; this.word = undefined; }
    // The story of the season begins, then the club says what it is after, with the story in mind.
    if (this.view === 'table' && !waiting(this.s) && !unclaimed(this.s) && !this.s.day && !heralded(this.s)) this.view = 'saga';
    // Nothing is played before the club knows what it is after.
    if (this.view === 'table' && !waiting(this.s) && !unclaimed(this.s) && asked(this.s)) { this.view = 'goal'; this.risk = 1; }
    // A question about one of my men comes before the table, and before the trophies: he may not be leaving after all.
    if ((this.view === 'table' || this.view === 'gala') && (asking(this.s) ?? queried(this.s))) { this.then = this.view; this.view = 'story'; this.word = undefined; }
    // The big story: the morning it turns, before anything is played, and how it ended, after the day that ended it.
    if ((this.view === 'table' || this.view === 'bill' || this.view === 'gala') && (pending(this.s) || unread(this.s))) { this.then = this.view; this.view = 'saga'; this.word = undefined; }
    if (Table.FINAL.includes(this.view) || Table.FINAL.includes(this.drawn)) this.since = performance.now(); this.drawn = this.view;
    const box = $('season'); box.dataset.page = this.trade ? 'market' : ''; box.dataset.view = this.trade ? 'market' : this.view === 'case' ? 'summons' : this.view === 'story' ? 'word' : this.view === 'goal' ? 'quest' : this.view === 'relief' ? 'succeed' : this.view === 'after' ? 'stays' : this.view === 'table' ? (over(this.s) ? 'ending' : 'clash') : this.view; box.dataset.busy = 'false'; $('season-body').replaceChildren(); $('season-acts').replaceChildren();
    if (this.view === 'lost') this.gone(); else if (this.view === 'choose') this.clubs(); else if (this.view === 'file') this.file(); else if (this.view === 'aside') this.shelved(); else if (this.view === 'table') this.table(); else if (this.view === 'calendar') this.calendar(); else if (this.view === 'honours') this.honours(); else if (this.view === 'scout') this.scouting(); else if (this.view === 'messages') this.mail(); else if (this.view === 'winter') this.winters(); else if (this.view === 'gala') this.gala(); else if (this.view === 'relief') this.relief(waiting(this.s)!); else if (this.view === 'steel') this.steel(unclaimed(this.s)!); else if (this.view === 'story') this.story((asking(this.s) ?? queried(this.s))!); else if (this.view === 'case') this.league(called(this.s)!); else if (this.view === 'goal') this.goals(); else if (this.view === 'saga') this.saga(); else if (this.view === 'locker' && this.stall) this.market(); else if (this.view === 'locker') this.room(); else if (this.view === 'tactics') this.tacticsView(); else if (this.view === 'terminal') this.terminal(); else if (this.view === 'signed') this.signed(); else if (this.view === 'bill') this.paid(); else if (this.view === 'after') this.aftermath(); else this.day();
    if ((this.view === 'table' || this.view === 'calendar' || this.view === 'day') && this.on.unkept()) { const p = el('p', 'Your browser is not keeping this career. Close the page and it is gone. ', 'unkept'); p.append(this.filed('SAVE IT TO A FILE')); $('season-body').prepend(p); }
    const l = this.items; l.forEach((b) => this.wire(b));
    const drawn = (b?: HTMLElement | null) => (b?.getClientRects().length ? b : undefined), to = (focus === undefined ? undefined : l.find((b) => b.dataset.key === focus && drawn(b)) ?? (this.view === 'terminal' ? undefined : l.find((b) => b.dataset.key === focus))) ?? (this.view === 'terminal' ? l.find((b) => drawn(b) && b.dataset.key === this.kind) : undefined) ?? /* What waits is settled one after the other. */ (this.view === 'locker' ? (focus === 'todo' ? l.find((b) => b.matches('.lk-job')) : undefined) ?? l.find((b) => b.matches('.mk-pick[aria-pressed="true"]')) ?? l.find((b) => b.matches('.lk-tile[aria-pressed="true"]')) : undefined) ?? (this.view === 'scout' ? l.find((b) => b.dataset.key === `f${this.spied}`) : undefined) ?? (this.view === 'tactics' ? l.find((b) => b.matches('.pl-opt[aria-pressed="true"]')) : undefined) ?? (this.view === 'messages' ? l.find((b) => b.dataset.key === this.read) : undefined) ?? $(this.view === 'file' ? 'season' : 'season-acts').querySelector<HTMLElement>('.btn-primary:not([disabled])') ?? $('season-acts').querySelector<HTMLElement>('button:not([disabled])') ?? l[0]; if (to) this.mark(to, false);
  }
  /** The market: the door of LOCKER behind which men are bought and sold. */
  private get trade(): boolean { return this.view === 'locker' && this.stall; }
  private wire(b: HTMLElement): void { b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.mark(b, false); }; b.onfocus = () => this.mark(b, false); }
  private mark(b: HTMLElement, sound = true): void {
    if (b.classList.contains('on')) return; this.items.forEach((o) => o.classList.toggle('on', o === b)); if (document.activeElement !== b) b.focus({ preventScroll: true });
    if (this.view === 'choose' && b.dataset.key?.startsWith('c')) { this.chosen = Number(b.dataset.key.slice(1)) as Club; this.regard(); if (sound) { b.scrollIntoView({ block: 'nearest' }); this.on.tick(); } return; }
    if (this.view === 'scout' && b.dataset.key?.startsWith('f')) this.spied = this.spy!(Number(b.dataset.key.slice(1)));
    if (this.view === 'tactics' && b.dataset.key) this.tried?.(b.dataset.key);
    // Not under a mouse that only passes: it crosses other messages on its way to the button of this one.
    if (this.view === 'messages' && sound && b.dataset.key) this.turnTo?.(b.dataset.key);
    const n = Number(b.dataset.key); if (sound && n) this.seen = n;
    if (sound) { b.scrollIntoView({ block: 'nearest' }); this.on.tick(); }
  }
  /** `pills` are lit beside the title; strings become cyan pills, elements keep their own styling. */
  private title(text: string, line: string, ...pills: (string | HTMLElement)[]): void { const h = $('season-title'); h.textContent = text; for (const p of pills) h.append(' ', typeof p === 'string' ? el('span', p, 'pill') : p); const l = $('season-line'); l.removeAttribute('role'); l.textContent = line; }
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
    const s = this.from === 'lost' || (this.from === 'choose' && this.before !== 'calendar' && this.before !== 'table') ? undefined : this.s, say = (of: 'save' | 'open', t: string) => { this.of = of; this.heard = t; this.draw(of); }, lost = this.on.unkept();
    this.title('CAREER FILE', lost ? 'This browser keeps nothing. Save a file, or the career is gone when you close the page.' : s ? 'Kept in this browser. A file takes it to another device.' : 'A career you saved can go on from here.'); if (lost) this.end(el('span', 'NOT KEPT HERE', 'pill alarm'));
    const save = this.button('SAVE TO A FILE', () => say('save', `Sent to your downloads: ${this.on.save()}`), 'btn-primary go'), open = this.button('OPEN A FILE', () => { if (!this.on.open((why) => { if (this.filing) say('open', why === 'bad' ? 'This version cannot read a career in that file. Nothing has changed.' : FULL); })) say('open', 'Your browser only opens a file for a finger, a mouse or a key. Press OPEN A FILE with one of them.'); }, s ? 'btn-secondary' : 'btn-primary'); save.dataset.key = 'save'; open.dataset.key = 'open';
    $('season-body').append(filePage(s, save, open, s ? this.record() : '', this.heard ? { of: this.of, text: this.heard, done: this.of === 'save' } : undefined));
    $('season-acts').append(this.button('BACK', () => this.unfile(), 'btn-secondary back'));
  }
  /** The six clubs. All of them are free to take, and a career that has been lived is not ended without a question. */
  private clubs(): void {
    const gone = (this.before === 'calendar' || this.before === 'table') && atStake(this.s) ? this.s : undefined, start = this.button('', () => { const c = this.chosen, go = () => this.on.fresh(c, this.hard); if (!gone) go(); else this.on.ask({ head: over(gone) ? `Leave ${CLUBS[this.me].short}?` : 'End this career?', text: `${losing(gone)} Nothing brings it back without a file. The honours stay.`, stay: 'KEEP PLAYING', go: `START WITH ${CLUBS[c].short}`, lost: true, then: go }); }, 'btn-primary');
    this.title('CHOOSE YOUR CLUB', 'Yours for ten matches, and the final if you earn it.');
    const picks = CLUBS.map((_, i) => { const b = this.button('', () => { this.chosen = i as Club; this.regard(); this.mark(start); }, 'club-pick'); b.dataset.key = `c${i}`; return b; }), grades = LEVELS.map(({ name }, i) => { const b = this.button(name, () => { this.hard = i; page.grade(i); }, 'level-pick'); b.dataset.key = `level${i}`; return b; }), page = pickPage(this.s, picks, grades, gone);
    this.regard = () => { page.look(this.chosen); start.textContent = `START WITH ${CLUBS[this.chosen].short}`; }; $('season-body').append(page.root); this.regard(); page.grade(this.hard);
    $('season-acts').append(this.button('BACK', () => this.undo(), 'btn-secondary back'), this.filed(), start);
  }
  private undo(): void { if (this.before) { this.view = this.before; this.draw(this.door('choose')); } else this.on.leave(); }
  private table(): void {
    const s = this.s; if (over(s)) { this.finale(); return; } const rows = table(s), body = $('season-body'), hot = mine(s) && airOf(s, today(s)[0]).heat > LINE, host = today(s)[0][0], hall = HOUSES[CLUBS[host].short as House].hall;
    const arenaPill = (label: string) => { const p = el('span', label, host === this.me ? 'pill' : 'pill away'); return host === this.me ? p : tint(p, host); };
    if (isFinal(s)) { const [a, b] = today(s)[0]; this.title('THE FINAL', mine(s) ? `${yearOf(s)} season · Championship match.` : `${CLUBS[a].short} v ${CLUBS[b].short}. You finished ${['first', 'second', 'third', 'fourth', 'fifth', 'last'][rows.findIndex((r) => r.club === this.me)]}.`, arenaPill(`ARENA — ${hall}`)); }
    else this.title(`DAY ${s.day + 1} OF ${DAYS}`, `${yearOf(s)} season · ${s.day >= RETURN ? 'Return match' : 'First meeting'}.`, arenaPill(`${host === this.me ? 'HOME' : 'AWAY'} ARENA — ${hall}`));
    if (hot) $('season-line').prepend(el('b', 'RIVALRY NIGHT · ', 'hot'));
    const acts = $('season-acts'), back = this.button('BACK', () => this.on.leave(), 'btn-secondary back');
    if (mine(s)) {
      const st = states(s, this.me), foe = foeOf(s), nine = s.nine ?? propose(s, this.me), all = crew(s, this.me), out = all.filter((p) => st[p.number] === 'light' || st[p.number] === 'grave'), done = all.filter((p) => st[p.number] === 'over'), risen = nine.map((n) => all.find((p) => p.number === n)!.name!).filter((n) => awaited(s, this.me, n));
      const king = crowned(s);
      const prey = s.under?.bounty && side(s, foeOf(s)).members.some((p) => p.name === s.under!.bounty) ? hunter(nine.map((n) => all.find((p) => p.number === n)!).filter((p) => st[p.number] === 'fit')) : undefined;
      const hurt = out.filter((p) => !nine.includes(p.number)), worn = all.filter((p) => nine.includes(p.number) && (st[p.number] === 'light' || st[p.number] === 'forced') && !banned(s, this.me, p.name) && !resting(s, this.me, p.name));
      const due = [...(s.under?.fresh ? ['the terminal'] : []), ...(worn.length ? ['playing hurt'] : []), ...(isOpen(s) ? ['transfers open'] : [])], unread = this.opened === this.morning ? 0 : messagesOf(s).length;
      const names = (l: Member[]) => l.map((p) => p.name!), lastMen = s.day === 0 || isFinal(s) ? all.filter((p) => leaving(s, p) && !done.includes(p)) : [];
      const report: [string, string[]][] = [['OUT', names(hurt)], ['PLAYS HURT', names(worn)], ['SUSPENDED', names(all.filter((p) => banned(s, this.me, p.name)))], ['PROTECTED', names(all.filter((p) => resting(s, this.me, p.name)))], ['ON STIMS', names(all.filter((p) => numb(s, this.me, p.name)))], ['RETIRING', names([...done, ...lastMen])], ['SCAR', risen]];
      const paidOut = spent(s), hunts = king && bout(s, 0).grudge?.on !== undefined && nine.some((n) => all.find((p) => p.number === n)?.name === king.name), g = airOf(s, today(s)[0]), away = g.home !== this.me;
      const me = this.stand(this.me, nine, report.filter(([, l]) => l.length).map(([k, l]) => [k, l.join(', ')])), them = this.stand(foe, propose(s, foe), [...(hunts ? [['HUNTING', king!.name] as [string, string]] : []), ...(prey ? [['BOUNTY ON', s.under!.bounty!] as [string, string]] : []), ...(paidOut ? [['SPENT', `${money(paidOut)} credits`] as [string, string]] : [])]);
      body.append(clash(me, them, [{ name: away ? 'THEIR CROWD' : 'YOUR CROWD', now: g.hype, on: g.hype >= LINE, club: g.home }, { name: 'HEAT', now: g.heat, on: g.heat > LINE }], isFinal(s)));
      $('season-line').append(...this.eyes()); this.end(this.purse());
      const locker = this.opens('locker', 'LOCKER', () => { this.leave(); this.stall = false; this.view = 'locker'; this.draw(); }), inboxed = this.opens('messages', 'MESSAGES', () => { this.read = ''; this.view = 'messages'; this.draw(); });
      if (due.length) badge(locker, due.length, due.join(', '), worn.length ? 'hurt' : ''); if (unread) badge(inboxed, unread, `${unread} new`);
      acts.append(back, this.book(), this.opens('scout', 'SCOUT', () => { this.spied = 0; this.view = 'scout'; this.draw(); }), inboxed, locker, this.grade(), this.matchDay());
    } else {
      const [a, b] = today(s)[0]; body.append(clash(this.stand(a, propose(s, a)), this.stand(b, propose(s, b)), [], true));
      acts.append(back, this.book(), this.matchDay());
    }
  }
  /** The table of the league, with what I am after this season. */
  private standings(): HTMLElement {
    const s = this.s, rows = table(s);
    const t = el('table'), head = el('tr'); [['', ''], ['Club', 'name'], ['Played', 'more'], ['Won', 'more'], ['Drawn', 'more'], ['Lost', 'more'], ['+/−', ''], ['Points', '']].forEach(([h, c]) => { const th = el('th', { Played: 'P', Won: 'W', Drawn: 'D', Lost: 'L', Points: 'PTS' }[h] ?? h, c); if (h) { th.title = h; th.setAttribute('aria-label', h === '+/−' ? 'Margin' : h); } head.append(th); }); t.append(head);
    rows.forEach((r, i) => {
      if (i === 2) { const cut = el('tr', '', 'cut'), td = el('td'); td.setAttribute('colspan', '8'); td.append(el('span', 'TOP 2 · THE FINAL')); cut.append(td); t.append(cut); }
      const d = r.scored - r.against, tr = tint(el('tr', '', r.club === this.me ? 'mine' : ''), r.club);
      [[String(i + 1), ''], [CLUBS[r.club].short, 'name'], [String(r.played), 'more'], [String(r.won), 'more'], [String(r.drawn), 'more'], [String(r.lost), 'more'], [`${d > 0 ? '+' : d < 0 ? '−' : ''}${Math.abs(d)}`, ''], [r.points < 0 ? `−${-r.points}` : String(r.points), 'pts']].forEach(([v, c]) => tr.append(el('td', v, c)));
      if (mine(s) && r.club === foeOf(s)) { const vs = el('em', 'VS', 'vs'); vs.setAttribute('aria-label', 'Your next opponent'); tr.querySelector('td.name')!.append(' ', vs); }
      t.append(tr);
    });
    const league = this.plate('LEAGUE TABLE', 'league'); league.append(t); if (docked(s)) league.append(el('p', `The Raid: ${docked(s)} points taken from ${CLUBS[this.me].short}.`, 'docked')); league.append(...this.aim('p'), ...this.plot('p'));
    const b = el('div', '', 'board'); b.append(league); return b;
  }
  /** A club of the day: its star in large, even on a day he does not play, where it is in the table, and what is new this morning. */
  private stand(c: Club, nine: number[], news: [string, string][] = []): Corner {
    const s = this.s, p = crew(s, c).find((q) => q.name === starOf(c).name), rows = table(s), at = rows.findIndex((r) => r.club === c), rests = p && !nine.includes(p.number);
    return { club: c, man: emblem(c), name: p?.name, away: rests ? (states(s, c)[p.number] === 'fit' ? 'BENCH' : 'OUT') : undefined, rank: RANKS[at], points: rows[at].points, chemistry: (c === this.me ? chemistry(s, c, nine) : side(s, c).chemistry) ?? 0, synergy: CLUBS[c].synergy!, news };
  }

  /** SEASON opens on the table. Once it is over, the table is on the page already: only the dates are left. */
  private book(): HTMLElement { return this.opens('calendar', 'SEASON', () => this.leaves('table')); }
  private dates(): HTMLElement { return this.opens('calendar', 'CALENDAR', () => this.leaves('dates')); }
  private leaves(leaf: 'table' | 'dates'): void { this.leaf = leaf; this.view = 'calendar'; this.draw(leaf); }
  /** SEASON: the table, or my days, behind me and ahead, with the men the league talks about. */
  private calendar(): void {
    const s = this.s, on = over(s) ? 'dates' : this.leaf, leaf = (k: 'table' | 'dates', text: string) => { const b = this.button(text, () => { if (k !== on) this.leaves(k); }); b.dataset.key = k; b.setAttribute('aria-pressed', String(k === on)); return b; };
    this.title(on === 'table' ? 'TABLE' : 'CALENDAR', state(s)); $('season-body').append(on === 'table' ? this.standings() : road(s));
    $('season-acts').append(this.back(), ...(over(s) ? [] : [leaf('table', 'TABLE'), leaf('dates', 'CALENDAR'), this.annals()]), this.filed(), ...this.older(), ...(over(s) ? [] : [this.opens('choose', 'START OVER', () => this.choose('calendar'), 'btn-danger')]));
  }
  /** The level of the career. Each press gives the next one, from the next match on. */
  private grade(): HTMLElement {
    const s = this.s, now = () => s.level ?? this.on.level(), b = this.button('', () => { s.level = (now() + 1) % LEVELS.length; this.on.changed(); say(); }), say = () => { const { name } = LEVELS[now()]; b.textContent = name; b.title = `Difficulty. ${HARD[now()]}`; b.setAttribute('aria-label', `Difficulty: ${name}`); }; b.dataset.key = 'level'; b.classList.add('grade'); say(); return b;
  }
  /** Won, drawn if any, lost. */
  private record(): string { return recordOf(table(this.s).find((q) => q.club === this.me)!); }
  /** A man of mine has left, and the two boys who want his place. */
  private relief(r: Relief): void {
    const s = this.s, two = rivals(s, r), take = this.button('', () => { choose(s, r, this.taken); this.on.changed(); /* The next man may leave his place on the very same button, for good too. */ this.since = performance.now(); this.taken = 0; this.view = this.due(this.past ? 'winter' : 'table'); this.draw(); }, 'btn-primary go'); if (!two.some((p) => p.number === this.taken)) this.taken = two[0].number;
    const { root, light } = succeedPage(s, r, (p) => { const b = this.button('', () => { this.taken = p.number; look(); this.mark(take); }, 'hr-boy'); b.dataset.key = `b${p.number}`; return b; }), look = () => { light(this.taken); take.textContent = `TAKE ${two.find((p) => p.number === this.taken)!.name!.toUpperCase()}`; };
    this.title(...replaced(s, r)); $('season-body').append(root); look(); $('season-acts').append(el('p', 'The scout is wrong one time in four.', 'hr-note'), take);
  }
  /** The implant he leaves behind, and the men of his trade who may wear it. He leaves two: I say which one stays. */
  private steel(open: Gear): void {
    const s = this.s, two = twin(s, open); if (!two) this.second = false;
    const g = two && this.second ? two : open, old = veteranOf(s, g), last = old.name!, what = pieceOf(s, g).name, l = heirs(s, g), named = (n: number) => l.find((p) => p.number === n)!.name!; if (!l.some((p) => p.number === this.taken)) this.taken = g.number;
    const fits = g.second ? `goes over a first implant, or to ${named(g.number)}.` : `fits ${old.role === 'Enforcer' ? 'an' : 'a'} ${old.role}, and nobody else.`; this.title('PASSING OF THE STEEL', two ? `${last} leaves two implants. One stays with you, the other goes with ${about(last, 'him')}. This one ${fits}` : `${last} leaves ${about(last, 'his')} ${what}. It ${fits}`);
    const pass = this.button('', () => { give(s, g, this.taken); this.on.changed(); /* As for the boys: a second implant may follow. */ this.since = performance.now(); this.taken = 0; this.second = false; this.view = this.due(this.past ? 'winter' : 'table'); this.draw(); }, 'btn-primary go'), show = () => { light(this.taken); pass.textContent = `GIVE IT TO ${named(this.taken).toUpperCase()}`; };
    const { root, light } = passingPage(s, g, this.career(last), (q) => keyed(this.button('', () => { this.second = !!q.second; this.taken = 0; this.draw(q.second ? 'second' : 'first'); }, 'ps-one'), q.second ? 'second' : 'first'), (p) => keyed(this.button('', () => { this.taken = p.number; show(); this.mark(pass); }, 'ps-card'), `h${p.number}`));
    $('season-body').append(root); show(); $('season-acts').append(pass);
  }
  /** Something happened to one of my men, and he wants my word. */
  private then: View = 'table'; private word?: Word;
  private story(t: Tale | Sequel): void {
    const go = this.button('', () => { if (asking(this.s)) answer(this.s, this.word!); else rule(this.s, this.word!); this.word = undefined; this.did = undefined; this.on.changed(); this.view = this.then; this.draw(); }, 'btn-primary go'), show = (k: Word) => { this.word = k; light(k); go.textContent = says[k].head; };
    const { root, says, light } = wordPage(this.s, t, (k) => { const b = this.button('', () => { show(k); this.mark(go); }, 'wd-way'); b.dataset.key = `w${k}`; return b; });
    this.title(says.title, says.line); $('season-body').append(root); show(this.word ?? 'yes'); $('season-acts').append(el('p', 'Your word is final.', 'wd-final'), go);
  }
  /** The big story, one page for its three moments: it begins, it turns, it ends. */
  private saga(): void {
    const s = this.s, g = sagaOf(s)!, f = pending(s) ? turns(s) : g.end ? ends(s) : begins(s), go = this.button('GO ON', () => {
      if (pending(s)) { decide(s, this.word!); this.did = undefined; this.view = this.then; } else if (g.end) { g.seen = true; this.view = this.then; } else { g.told = true; this.view = 'table'; } this.word = undefined; this.on.changed(); this.draw();
    }, 'btn-primary go'), show = (k: Word) => { this.word = k; light(k); go.textContent = f.cards.find((c) => c.word === k)!.head; };
    const { root, light } = sagaPage(s, f, (k) => keyed(this.button('', () => { show(k); this.mark(go); }, 'saga-card'), `w${k}`));
    this.title(f.title, f.line); this.end(el('span', f.pill, f.moment === 1 ? 'pill cup-pill' : 'pill')); $('season-body').append(root); if (f.moment === 1) show(this.word ?? 'yes');
    $('season-acts').append(...(g.end ? [] : [this.button('BACK', this.on.leave, 'btn-secondary back')]), ...(f.moment === 1 ? [el('p', 'Your word is final.', 'saga-final')] : []), go);
  }
  /** The story of the season and where it stands, on the line under the goal. */
  private plot(tag: string): HTMLElement[] { const g = sagaOf(this.s); if (!g) return []; const p = el(tag, '', 'aim plot'); p.dataset.is = g.end === 'won' ? 'reached' : g.end ? 'missed' : ''; p.append(el('em', 'STORY'), ' ', el('b', g.name ?? NAME[g.plot]), ' ', el('span', soFar(g, tally(this.s), g.foe === undefined ? undefined : duelDay(this.s, g.foe)))); return [p]; }
  /** Three goals on the table before the first match, and one of them for the whole season. */
  private risk: Risk = 1;
  private goals(): void {
    const s = this.s, go = this.button('', () => { take(s, this.risk); this.on.changed(); this.view = 'table'; this.draw(); }, 'btn-primary go');
    const { root, light } = questPage(s, (g) => { const b = this.button('', () => { this.risk = g.risk; look(); this.mark(go); }, 'qu-goal'); b.dataset.key = `g${g.risk}`; return b; }), look = () => { light(this.risk); go.textContent = `PLAY FOR ${prizeOf(s.aims!.offers[this.risk]).toUpperCase()}`; };
    this.title(...aiming(s)); $('season-body').append(root); look(); $('season-acts').append(this.button('BACK', this.on.leave, 'btn-secondary back'), go);
  }
  /** What I play for this season and how far I am. Nothing in a season begun without a goal. */
  private aim(tag: string): HTMLElement[] { const g = goalOf(this.s, this.me); if (!g) return []; const p = el(tag, '', 'aim'), how = sofar(this.s, this.me, g); p.dataset.is = how.toLowerCase(); p.append(el('em', 'GOAL'), ' ', el('b', wish(g)), ' ', el('span', how), ' ', el('small', prizeOf(g))); return [p]; }
  /** The league at my door: two answers, or none at all. */
  private league(c: Case): void {
    const go = this.button('GO ON', () => { reply(this.s, this.word ?? 'yes'); this.word = undefined; this.did = undefined; this.on.changed(); this.view = 'table'; this.draw(); }, 'btn-primary go'), show = (k: Word) => { this.word = k; light(k); go.textContent = says[k]!.head; };
    const { root, says, broke, light } = summonsPage(this.s, c, (k) => keyed(this.button('', () => { show(k); this.mark(go); }, 'lw-way') as HTMLButtonElement, `w${k}`));
    this.title(says.title, says.line); this.end(el('span', 'LEAGUE INQUIRY', 'pill alarm')); $('season-body').append(root); if (says.yes) { show(this.word ?? (broke ? 'no' : 'yes')); $('season-acts').append(el('p', 'Your word is final.', 'lw-final')); } $('season-acts').append(go);
  }
  /** My twelve, a year older: who has learned, who has lost his legs. */
  private winters(): void {
    const s = this.s; this.title(wintered(s), 'Rested, healed, a year older.'); $('season-body').append(winterPage(this.past!, s));
    $('season-acts').append(this.button(`START ${yearOf(s)}`, () => { this.past = undefined; this.view = 'table'; this.draw(); }, 'btn-primary go'));
  }
  /** The evening after the final: the best of all, the two behind, and the three other trophies. */
  private gala(): void { this.title('THE CHROME SPHERE', crowning(this.s)); $('season-body').append(galaPage(this.s)); $('season-acts').append(this.button('GO ON', () => { this.view = 'table'; this.draw(); }, 'btn-primary go')); }
  /** Everything a man has done since the career began, this season included. */
  private lifeOf(name = ''): Career | undefined {
    const now = (this.did ??= deeds(this.s))[name] ?? [0, 0, 0], [matches, goals, crane] = (this.s.past?.[name] ?? [0, 0, 0]).map((v, i) => v + now[i]), p = crew(this.s, this.me).find((q) => q.name === name);
    const last = p && !waiting(this.s) && leaving(this.s, p) ? about(name, endOf(this.s, name) ? 'His career is over.' : sold(this.s, name) ? 'Sold, he leaves this winter.' : snubbed(this.s, name) ? 'He leaves us this winter.' : 'His last season.') : '';
    return matches || last ? { last, medals: medalsOf(this.s, name).map((q) => `${TROPHIES[q.trophy].replace('The ', '')} ${FOUNDED + q.year}`), matches, goals, crane } : undefined;
  }
  /** The same in one line, for the evening he hands his steel down. */
  private career(name = ''): string { const c = this.lifeOf(name); return c ? `${[c.last, c.medals.length && `${c.medals.join(', ')}.`].filter(Boolean).map((v) => `${v} `).join('')}${many(c.matches, 'match', 'matches')}, ${many(c.goals, 'goal', 'goals')}, ${c.crane} sent to the crane` : ''; }
  private did?: ReturnType<typeof deeds>;
  private annals(): HTMLElement { return this.opens('honours', 'HONOURS', () => { this.came = this.view; this.view = 'honours'; this.draw(); }); }
  /** Every season finished here, the latest on top, beside the Hall of Fame and trophy marks. */
  private honours(): void {
    const l = this.on.honours().reverse(), cups = l.filter((h) => h.champion === h.club).length, old = l.reduce((n, h) => n + (h.hall?.length ?? 0), 0);
    this.title('HONOURS', l.length ? `${many(l.length, 'season', 'seasons')}, ${cups ? many(cups, 'cup', 'cups') : 'no cup yet'}. ${old ? `${many(old, 'legend', 'legends')} in the hall.` : 'The hall is still empty: these come closest.'}` : 'A season hangs here once its final is over.'); $('season-body').append(honoursPage(l, this.s));
    $('season-acts').append(this.back());
  }
  private older(): HTMLElement[] { return this.on.older() ? [this.opens('aside', 'OLD CAREER', () => { this.view = 'aside'; this.draw('old0'); }, 'btn-secondary')] : []; }
  private unshelve(): void { this.view = 'calendar'; this.draw(this.door('aside')); }
  /** The careers put aside in this browser. Going back to one puts the one being played among them: nothing to ask first. */
  private shelved(): void {
    const l = this.on.aside(), tell = (t: string) => { const e = $('season-line'); e.setAttribute('role', 'status'); e.textContent = t; };
    const go = (i: number) => { if (this.on.resume(l[i].text)) return; if (this.on.aside().some((o) => o.text === l[i].text)) tell(FULL); else { this.draw(); tell('Another window has taken that career. This is what is left here.'); } };
    this.title('OLD CAREER', !l.length ? 'No career is put aside here any more.' : atStake(this.s) ? 'Choose the one to go on with. The career you have now is put aside here.' : 'Choose the one to go on with. The career you have now has not started: it is not kept.');
    $('season-body').append(asidePage(l.map((o) => o.season), l.map((_, i) => { const b = this.button('', () => go(i), 'old-pick'); b.dataset.key = `old${i}`; return b; })));
    $('season-acts').append(this.button('BACK', () => this.unshelve(), 'btn-secondary back'));
  }

  /** The season is over: who has the cup, our season, and the winter ahead. */
  private finale(): void {
    const s = this.s; this.title(`SEASON ${yearOf(s)}`, summed(s)); $('season-body').append(endingPage(s)); const out = this.button('TITLE', this.on.leave, 'btn-secondary back'); out.setAttribute('aria-label', 'Back to the title');
    $('season-acts').append(out, this.dates(), ...(runners(s).length ? [this.opens('gala', 'TROPHIES', () => { this.view = 'gala'; this.draw(); })] : []), this.annals(), this.opens('choose', 'NEW CLUB', () => this.choose('table')), this.button('NEXT SEASON', this.on.again, 'btn-primary go'));
  }
  /** The way onto the floor, from the page of the day and from SCOUT. */
  private matchDay(): HTMLElement { const b = this.button(isFinal(this.s) ? 'THE FINAL' : 'MATCH DAY', () => { const { play, simulate } = this.on, watch = () => { this.watched = true; this.on.watch(); }; this.on.ask(mine(this.s) ? { head: 'How do you take this match?', ways: ways({ play, watch, simulate }) } : { head: 'How do you take the final?', ways: seats({ watch, simulate }) }); }, 'btn-primary go'); b.dataset.key = 'match'; return b; }
  private get morning(): string { return `${this.s.year ?? 0}/${this.s.day}`; }
  /** What waits and what has moved: one message in large, and the button of the page that settles it. A second press on the same message goes there too. */
  private mail(): void {
    const s = this.s, l = messagesOf(s), wait = l.filter((m) => !m.part).length, hop = this.button('', () => this.hop(), 'btn-secondary hop'), look = (key: string): void => { const q = page.look(key); this.read = q.key; hop.dataset.to = q.to ?? ''; hop.textContent = q.to ? GO[q.to] : ''; hop.hidden = !q.to; this.whom = q.key.startsWith('m') ? l[Number(q.key.slice(1))]?.men[0]?.man.number : undefined; };
    const page = messagesPage(s, (text, press, cls) => this.button(text, press, cls), (key) => { if (this.read === key && hop.dataset.to) this.hop(); else look(key); }, l);
    hop.dataset.key = 'hop'; this.opened = this.morning; this.turnTo = (key) => { if (/^[md]\d+$/.test(key)) look(key); };
    this.title('MESSAGES', wait ? `${wait} to do before the match.` : l.length ? 'Nothing to do before the match.' : 'Nothing waits for you.'); look(this.read || page.first); $('season-body').append(page.root); $('season-acts').append(this.back(), hop, this.matchDay());
  }
  private hop(): void {
    const to = document.querySelector<HTMLElement>('#season-acts .hop')!.dataset.to as To; this.leave(); this.sent = to; this.stall = this.direct = false; this.came = 'table';
    if (to === 'terminal') { this.dial(); return; } if (to === 'table') { this.leaves('table'); return; }
    if (to === 'market') this.stall = this.direct = true; if (to === 'scout') this.spied = 0; this.view = to === 'market' ? 'locker' : to; if (to === 'locker' && this.whom !== undefined) this.picked = this.whom; this.draw();
  }
  /** Back to the message that sent me here. False when none did. */
  private unsent(...from: To[]): boolean { if (!this.sent || !from.includes(this.sent)) return false; this.sent = undefined; this.leave(); this.stall = this.direct = false; this.view = 'messages'; this.draw(); return true; }
  /** Who I meet today: their nine on the floor, one of them in large, and what to remember. */
  private scouting(): void {
    const s = this.s, c = foeOf(s), at = table(s).findIndex((r) => r.club === c), paid = spent(s), go = this.matchDay(), page = scoutPage(s, (text, press, cls) => this.button(text, press, cls), () => this.mark(go));
    this.title('SCOUT', `${isFinal(s) ? 'The final' : `Day ${s.day + 1}`}. ${s.results.length ? `${RANKS[at]} in the table. ` : ''}${paid ? `They spent ${money(paid)} credits today.` : ''}`, tint(el('span', CLUBS[c].short, 'whom'), c));
    this.spy = page.look; this.spied = page.look(this.spied || page.first); $('season-body').append(page.root);
    $('season-acts').append(this.back(), this.opens('tactics', 'GAME PLAN', () => { this.view = 'tactics'; this.draw(); }), go);
  }
  /** I passed, they did not. */
  private signed(): void { this.title(...news(this.s)); $('season-body').append(signingPage(this.s)); $('season-acts').append(this.button('GO ON', this.on.onward, 'btn-primary go')); }
  /** What the evening paid. */
  private paid(): void {
    const s = this.s, { r } = takings(s), [a, b] = r.score; this.title(a > b ? 'WON' : a < b ? 'LOST' : 'DRAWN', `${CLUBS[r.clubs[0]].short} ${a}, ${CLUBS[r.clubs[1]].short} ${b}.`, `DAY ${r.day + 1} RECEIPTS`);
    $('season-body').append(receiptsPage(s)); $('season-acts').append(this.button('GO ON', () => { this.view = 'table'; this.draw(); }, 'btn-primary go'));
  }

  /** My twelve: what waits before the match, or everything about the man chosen. */
  private room(): void {
    const s = this.s, me = this.me, single = this.single !== undefined, nine = s.nine ?? propose(s, me), all = crew(s, me), man = all.find((p) => p.number === this.picked) ?? firstOf(s, me, nine, single), starts = nine.includes(man.number), acts = $('season-acts'), sale = goods(s, single); this.picked = man.number;
    const done = (key?: string) => { this.on.changed(); this.since = performance.now(); this.draw(key); };
    const page = lockerRoom({
      s, me, single, foe: this.single ?? foeOf(s), nine, man, swapping: this.swapping, with: this.with, badge: (n) => this.statusBadge(n),
      button: (text, go, cls) => this.button(text, go, cls), ask: (key, q, cls) => this.asks(key, '', () => q, cls),
      // Pressed again, the man in large hands the cursor to what can be done with him: a pad need not cross the others.
      pick: (n) => { const again = this.picked === n; if (again && this.swapping) { this.draw('send'); return; } this.picked = n; const act = again && document.querySelector<HTMLElement>('#season .lk-side .lk-act:not([disabled], [aria-disabled="true"])'); if (act) this.mark(act); else this.draw(String(n)); },
      weigh: (n) => { this.with = n; this.draw('send'); },
      swap: (on) => { this.swapping = on; this.with = 0; /* TRADE POSTS comes up under the finger: the second press of a double one was not for it. */ this.since = performance.now(); this.draw(on ? 'send' : 'swap'); },
      trade: (n, next) => { const on = next.find((v) => !nine.includes(v)) ?? n; s.nine = next; this.leave(); this.picked = on; done(String(on)); },
      place: (k) => { if (!place(s, me, man.number, k)) return; const to = [k, ...STRONG[man.role]].find((v) => !stop(s, me, man.number, v)); done(to ? `up-${to}` : String(man.number)); },
      drill: (n) => { if (drill(s, me, n)) done(n === undefined ? 'todo' : String(n)); },
      heal: (n, back) => { if (buy(s, me, 'heal', n)) done(back || undefined); },
      fit: (deal, n) => { if (buy(s, me, deal, n)) done(String(n)); },
      card: (n) => this.inspect([...nine.map((v) => all.find((p) => p.number === v)!), ...all.filter((p) => !nine.includes(p.number))], n),
    }), trading = page.dataset.swapping === 'true'; if (!trading) this.swapping = false;
    this.title(trading ? (starts ? `Who trades places with ${man.name}?` : `Whose place does ${man.name} take?`) : 'LOCKER', '');
    // The nine the staff would send out, or the room as it was before I touched it.
    const again = this.button(single ? 'START AGAIN' : 'PROPOSED NINE', () => { this.leave(); if (single) { this.s = this.on.anew(); this.draw(); } else { delete s.nine; done(); } }, 'btn-secondary lk-again'); again.dataset.key = 'reset'; this.end(...(!trading && (single || s.nine) ? [again] : []), this.purse());
    $('season-body').append(page);
    const plan = this.button('', () => { this.swapping = false; this.view = 'tactics'; this.draw(); }); plan.dataset.key = 'tactics'; plan.append(el('span', 'GAME PLAN', 'full-lbl'), el('span', 'PLAN', 'short-lbl'), el('small', shortPlanLabel(s.tactics ?? defaultTactics(PLAYABLE[me].style), single, fitNine(s, me, nine))));
    const shop = this.button('MARKET', () => this.turn(true)); shop.dataset.key = 'market'; shop.append(sale.count ? el('em', String(sale.count)) : el('small', sale.word)); (shop as HTMLButtonElement).disabled = !sale.count && !sellable(s);
    // Straight to the match, as from MESSAGES. Not from the evening of my men: the receipts come first, by BACK.
    const on = single ? this.button('KICK OFF', () => this.on.kick(), 'btn-primary go') : this.matchDay(); on.dataset.key = 'match';
    acts.append(this.back(), plan, /* A single match is played with the twelve of the club: nobody comes in. */ ...(single ? [] : [shop])); if (s.under) acts.append(this.underground()); if (this.came !== 'bill') acts.append(on);
  }
  /** Dedicated Game Plan screen: Formation, Base Strategy, Trailing Plan, the session of the week, and what it all does to the nine. */
  private tacticsView(): void {
    const s = this.s, me = this.me, single = this.single !== undefined, usual = defaultTactics(PLAYABLE[me].style), foe = this.single ?? (today(s)[0]?.includes(me) ? foeOf(s) : undefined);
    const page = tacticsRoom({
      s, me, single, foe, nine: s.nine ?? propose(s, me),
      button: (text, go, cls) => this.button(text, go, cls),
      set: (patch) => {
        const cur = s.tactics ?? usual, [k, v] = Object.entries(patch)[0] ?? [];
        // Pressing what is already chosen chooses nothing.
        if ((cur[k as keyof typeof cur] ?? 'rest') !== v) { s.tactics = { ...cur, ...patch }; this.on.changed(); }
      },
    });
    this.title('GAME PLAN', ''); if (page.rival) $('season-line').append(page.rival); this.tried = page.look; $('season-body').append(page.root);
    // In a career the other clubs keep their plans too: only mine goes back.
    const reset = this.button('BACK TO OUR HABITS', () => { if (single) delete s.tactics; else s.tactics = { ...usual }; this.on.changed(); page.fresh(); }); reset.dataset.key = 'reset';
    $('season-acts').append(this.back(), reset, el('p', 'What your club does by itself', 'pl-key'));
  }
  /** Onto the terminal, where the first visit after a message reads it. */
  private dial(): void { const s = this.s; this.leave(); if (s.under!.fresh) { this.greeted = true; delete s.under!.fresh; this.on.changed(); } else this.greeted = false; this.prey = -1; this.view = 'terminal'; this.draw(this.kind); }
  /** The way to those who write without signing. */
  private underground(): HTMLElement {
    const s = this.s, b = this.button('TERMINAL', () => this.dial(), 'btn-secondary crt'); b.dataset.key = 'terminal'; if (s.under!.fresh) b.append(el('small', '1 message')); return b;
  }
  /** The market: one man in, one man out, and what it does. */
  private market(): void {
    const s = this.s, me = this.me, nine = s.nine ?? propose(s, me), list = wares(s), on = list.find((w) => w.man.number === this.wanted) ?? list[0]; if (!on && !sellable(s)) { this.stall = false; $('season').dataset.view = 'locker'; $('season').dataset.page = ''; this.room(); return; }
    if (!on || this.selling) { this.sales(nine, !!on); return; }
    // Whoever I named leaves, as long as he may leave for this one too.
    const l = leavers(s, me, on), out = l.find((v) => v.man.number === this.picked && !v.no) ?? spared(l, on), n = on.man.number, no = out.no ?? (s.purse[me] < on.price ? NO.money : ''); this.wanted = n;
    this.counter(marketRoom({ s, me, foe: foeOf(s), nine, goods: list, on, out, button: (text, go, cls) => this.button(text, go, cls), look: (v) => this.again(v, n, () => { this.wanted = v; }), leave: (v) => this.again(v, out.man.number, () => { this.picked = v; }) }), true, on.man, () => this.inspect(crew(s, me), n, out.man),
      // Paid: the locker room, on the man who has just come in.
      this.asks('buy', '', () => buying(s, me, on, out.man, false, () => { if (!buy(s, me, on.deal, n, out.man.number)) return; this.leave(); this.stall = false; this.picked = n; this.on.changed(); this.since = performance.now(); this.draw(); }), 'btn-primary'), `${on.deal === 'transfer' ? 'Buy' : 'Sign'} ${on.man.name}, ${money(on.price)}`, no);
  }
  /** Chooses. Pressed again, the one already chosen hands the cursor to the button that settles it, as in LOCKER. */
  private again<T extends string | number>(n: T, now: T, choose: () => void): void { const go = document.querySelector<HTMLElement>('#season-acts .go:not([disabled])'); if (n === now && go) { this.mark(go); return; } choose(); this.draw(String(n)); }
  /** What both sides of the market have around them: the two tabs, the purse, the whole card of the one looked at, and the button that settles it. */
  private counter(page: HTMLElement, goods: boolean, man: Member, look: () => void, b: HTMLElement, text: string, no: string): void {
    this.title('MARKET', ''); $('season-title').append(this.tabs(goods)); this.end(this.purse()); $('season-body').append(page);
    b.replaceChildren(text); if (no) { b.append(el('small', no)); (b as HTMLButtonElement).disabled = true; } b.classList.add('go'); $('season-acts').append(this.back(), this.whole(man, look), b);
  }
  private whole(man: Member, look: () => void): HTMLElement { const b = this.button('WHOLE CARD', look); b.dataset.key = 'card'; b.setAttribute('aria-label', `${man.name}, ${about(man.name, 'his')} whole card`); return b; }
  /** Buy or sell. */
  private tabs(goods: boolean): HTMLElement {
    const box = el('span', '', 'mk-tabs'); for (const [text, on] of [['Buy', false], ['Sell', true]] as const) { const b = this.button(text, () => { this.leave(); this.selling = on; this.since = performance.now(); this.draw(); }, 'mk-tab'); b.dataset.key = `tab-${text.toLowerCase()}`; b.setAttribute('aria-pressed', String(this.selling === on)); if (!on && !goods) (b as HTMLButtonElement).disabled = true; box.append(b); } return box;
  }
  /** One of my men, and the club that wants him. */
  private sales(nine: number[], goods: boolean): void {
    this.selling = true; const s = this.s, me = this.me, all = lots(s), on = all.find((l) => l.man.number === this.picked && !l.no) ?? cheapest(all), n = on.man.number, bid = on.bid;
    this.counter(sellRoom({ s, me, nine, lots: all, on, button: (text, go, cls) => this.button(text, go, cls), look: (v) => this.again(v, n, () => { this.picked = v; }) }), goods, on.man, () => this.inspect(crew(s, me), n),
      // Sold: the locker room, on the boy who has just come up.
      this.asks('sell', '', () => parting(s, me, on.man, bid as Exclude<typeof bid, string>, () => { if (!sell(s, n)) return; const boy = s.buys[s.buys.length - 1].number; this.leave(); this.stall = false; this.selling = false; this.picked = boy; this.on.changed(); this.since = performance.now(); this.draw(); }), 'btn-primary'), typeof bid === 'string' ? `Sell ${on.man.name}` : `Sell ${on.man.name}, ${money(bid.price)}`, typeof bid === 'string' ? about(on.man.name, ABOUT[bid]) : '');
  }
  /** Just let in: their message is still on the screen. */
  private greeted = false;
  /** On the terminal: the deal looked at, and the man it is about, by number. */
  private kind: Kind = 'stim'; private prey = -1;
  /** The people who write without signing. */
  private terminal(): void {
    const s = this.s, me = this.me, them = foe(s); if (them === undefined && (this.kind === 'bounty' || this.kind === 'leak')) this.kind = 'stim';
    const pact = PACTS.find((p) => p.kind === this.kind)!, l = marks(s, pact.kind), on = pact.kind === 'leak' ? undefined : l.find((q) => q.man.number === this.prey && !q.no) ?? first(s, pact.kind, l), n = on?.man.number ?? -1, done = held(s, pact.kind, on?.man), key = `deal-${pact.kind}`, no = done ? 'Done' : !on && pact.kind !== 'leak' ? 'Nobody can take it' : closed(s, pact.kind, n), acts = $('season-acts');
    this.title('TERMINAL', ''); this.end(this.purse());
    $('season-body').append(terminalRoom({ s, me, nine: s.nine ?? propose(s, me), pact, on, done, greeted: this.greeted, button: (text, go, cls) => this.button(text, go, cls), choose: (k) => this.again(k, this.kind, () => { this.kind = k; this.prey = -1; this.greeted = false; }), aim: (v) => this.again(v, n, () => { this.prey = v; this.greeted = false; }) }));
    const deal = `${pact.name}${on ? `${pact.kind === 'bounty' ? ' on' : ' for'} ${on.man.name}` : ''}`, b = this.asks(key, '', () => ({ head: `${deal}?`, text: `${outcome(s, pact.kind, on).risk} Nothing is paid back.`, facts: paying(s.purse[me], pact.price), go: `Pay ${money(pact.price)}`, then: () => { if (!strike(s, pact.kind, n)) return; this.prey = n; this.greeted = false; this.on.changed(); this.since = performance.now(); this.draw(n < 0 ? pact.kind : String(n)); } }), 'btn-primary');
    b.replaceChildren(`${deal}, ${money(pact.price)}`); if (no) { b.append(el('small', no)); (b as HTMLButtonElement).disabled = true; } b.classList.add('go'); acts.append(this.back(), ...(on && !pact.theirs ? [this.whole(on.man, () => this.inspect(crew(s, me), n))] : []), b);
  }
  /** What stands between a man of mine and a second implant. */
  private ahead(p: Member): Later | undefined { return this.single !== undefined ? { word: 'Season only' } : later(this.s, this.me, p); }
  /** Out of the locker room: to the table, or to KICK OFF. */
  /** Back to the takings when I came from my men's evening, to the table otherwise. */
  private out(): void { if (this.unsent('locker', 'market')) return; this.leave(); this.stall = this.direct = false; const to = this.came; this.came = 'table'; if (to === 'bill' && this.single === undefined) { this.view = to; this.draw(); } else this.home('locker'); }
  /** Opens the full Player Inspection dialog on the chosen man from any season screen. */
  private inspect(men: Member[], number?: number, against?: Member): void {
    this.did = undefined; const s = this.s, st = states(s, this.me), nine = s.nine ?? propose(s, this.me), WORDS: Record<State, string> = { fit: '', light: 'Light injury', grave: '', forced: 'Plays hurt, nobody left', banned: 'Suspended', kept: 'Protected', over: 'Career over' }, list: Shown[] = men.map((p) => { const m = s.men[this.me][p.number]; return { man: p, club: this.me, season: s, energy: m.energy, later: this.ahead(p), state: st[p.number] === 'grave' ? `Out, ${many(m.miss, 'match', 'matches')}` : WORDS[st[p.number]], ...(nine.includes(p.number) ? { where: 'Starts the next match', group: 'Nine' as const } : { where: 'On the bench', group: 'Bench' as const }) }; });
    if (this.view === 'locker' && this.single === undefined) { const free = offer(s); if (free) list.push({ man: free, club: this.me, season: s, energy: 100, where: `Free agent, ${money(PRICE.sign)} credits`, group: 'Market' }); for (const q of market(s)) { const m = s.men[q.club][q.was]; list.push({ man: fitted(q.man), /* As he comes: the implant is in the price. */ club: q.club, season: s, energy: m.energy, state: m.miss ? `Out, ${many(m.miss, 'match', 'matches')}` : '', where: `For sale, ${money(PRICE.transfer)} credits`, group: 'Market' }); } }
    const at = (n: number) => list.findIndex((q) => q.man.number === n), to = [number ?? -1, this.wanted, this.picked, this.seen].map(at).find((i) => i >= 0) ?? 0;
    const got = harvest(s), learned = (p: Member) => { if (this.single !== undefined || !men.includes(p)) return undefined; const q = standing(s, p, got); return { total: q.total, word: full(s, p) ? about(p.name, 'As good as he can be before he is 24.') : q.free ? `${many(q.free, 'point', 'points')} to place.` : `Next point in ${money(q.next)}.` }; };
    this.on.cards(list.map((q) => ({ ...q, grown: learned(q.man), age: ageOf(s, q.man.name), career: this.lifeOf(q.man.name), scars: scarsOf(s, q.man.name), stories: [...lived(s, q.man.name).map((t) => memory(t, q.man.name!)), ...relived(s, q.man.name).map((t) => relive(t, q.man.name!)), ...livedBig(s, q.man.name).map(recall)] })), to, against ?? list[at(this.picked)]?.man);
  }
  /** To the market, or back from it. Whatever was being settled is dropped. */
  private turn(market: boolean): void { this.leave(); this.direct = false; this.stall = market; this.selling = false; this.since = performance.now(); this.draw(market ? undefined : 'market'); }
  /** Compact status badge kept beside a man's role on roster tiles. */
  private statusBadge(n: number): SmallBadge | undefined {
    const s = this.s, st = states(s, this.me), m = s.men[this.me][n], p = crew(s, this.me).find((q) => q.number === n);
    if (st[n] === 'over') return { text: 'OVER', kind: 'bad' };
    if (st[n] === 'banned') return { text: 'BANNED', kind: 'bad' }; if (st[n] === 'kept') return { text: 'PROTECTED', kind: 'info' };
    if (st[n] === 'grave') return { text: `OUT ${m.miss}`, kind: 'bad' };
    if (st[n] === 'light' || st[n] === 'forced') return { text: 'HURT', kind: 'hurt' };
    if (p && numb(s, this.me, p.name)) return { text: 'STIMS', kind: 'warn' };
    return undefined;
  }
  /** What an injury comes to, scar and all. */
  private after(day: number, name: string, grave: boolean): { miss: number; bad?: string; over?: boolean } {
    const q = this.s.scars?.find((v) => v.name === name && v.day === day && v.year === (this.s.year ?? 0)); return { miss: grave ? 2 : 1, ...(q?.ended ? { over: true } : q && { bad: q.place }) };
  }
  /** The match of the day that is told: mine, or the final I was not in. */
  private get last(): Result { const l = this.s.results.filter((r) => r.day === this.s.day - 1); return l.find((r) => r.clubs.includes(this.me)) ?? l[0]; }
  private day(): void {
    const s = this.s, d = s.day - 1, body = $('season-body'), own = this.last, [a, b] = own.score, at = own.clubs.indexOf(this.me), mineToo = at >= 0, cup = over(s) ? champion(s) : undefined;
    const word = cup !== undefined && (cup === this.me || !mineToo) ? 'CHAMPIONS' : a === b ? 'DRAWN' : (a > b) === (at === 0) ? 'WON' : 'LOST', line = turning(s, own), how = mineToo ? `${own.played ? 'Full time' : 'Simulated'}. ` : '';
    this.title(word, `${how}${line}`, d === DAYS ? 'FINAL REPORT' : `DAY ${d + 1} OF ${DAYS}`);
    const men = mineToo ? own.marks?.[at] : undefined;
    if (men && this.view === 'marks') {
      const got = harvest(s), due = over(s) ? 0 : crew(s, this.me).filter((p) => ready(s, p, got)).length, [x, y] = own.clubs, locker = this.button('LOCKER', () => { this.leave(); /* The money of the day comes after, all the same. */ this.came = 'bill'; this.view = 'locker'; this.draw(); }); locker.append(el('em', String(due), 'due')); locker.setAttribute('aria-label', `LOCKER, ${many(due, 'man has', 'men have')} points to place`);
      $('season-line').textContent = `${CLUBS[x].short} ${a} – ${b} ${CLUBS[y].short}. A mark of 6 is an ordinary evening.`;
      body.append(evening({ s, me: this.me, own, eyed: this.eyed, button: (text, go, cls) => this.button(text, go, cls), look: (n) => { this.eyed = n; this.draw(`m${n}`); } })); $('season-acts').append(this.toDay('THE DAY', 'day'), ...(due ? [locker] : []), this.onward(own)); return;
    }

    // The stage goes to whoever won it: the champions, the winner, or my own men when nobody did.
    const side = (cup !== undefined ? own.clubs.indexOf(cup) : a === b ? Math.max(0, at) : a > b ? 0 : 1) as 0 | 1, code = `${s.root ?? s.seed}/${s.year ?? 0}/${d}`, still = this.shown === code; this.shown = code;
    const hypeNow = hypeOf(s, this.me), risen = mineToo ? returns(s, this.me, own) : [], said = own.said, mute = said?.tone === 'Deflect', calm = mute ? hush(silences(s) - 1) : 0, chips: [string, boolean][] = [], signed = (n: number) => `${n > 0 ? '+' : '−'}${Math.abs(n)}`;
    if (said && !mute) { const [h, heat] = TONES[said.tone][said.kept ? 'kept' : 'broken']; if (h) chips.push([`CROWD HYPE ${signed(h)}`, h > 0]); if (heat) chips.push([`HEAT ${signed(heat)}`, heat < 0]); } if (calm) chips.push([`SCRUTINY −${calm}`, true]);
    body.append(result({
      word, light: a === b && cup === undefined ? undefined : own.clubs[side], glad: word === 'WON' || word === 'CHAMPIONS', day: d === DAYS ? `The final, ${yearOf(s)}` : `Day ${d + 1} of ${DAYS}${mineToo ? ` · ${own.played ? 'Full time' : 'Simulated'}` : ''}`, line,
      score: ([0, 1] as const).map((k) => ({ club: own.clubs[k], goals: own.score[k], who: scorers(s, own, k) || 'No goal' })), hero: this.hero(own, side, mineToo && side !== at),
      hurt: [...own.hurt].sort((x, y) => Number(own.clubs[y.team] === this.me) - Number(own.clubs[x.team] === this.me) || Number(y.grave) - Number(x.grave)).map((h) => { const c = own.clubs[h.team], p = everybody(s, c).find((q) => q.name === h.man.name); return { name: h.man.name, by: h.by.name, side: !mineToo ? 'other' : c === this.me ? 'us' : 'them', club: c, ...(p && pictured(p, c) && { picture: face(h.man.name, c, s) }), ...this.after(own.day, h.man.name, h.grave) }; }),
      press: said && { mast: `ARENA WIRE · ${yearOf(s)}`, line: said.line, stamp: mute ? 'NO COMMENT' : said.kept ? 'PROMISE KEPT' : 'PROMISE BROKEN', kept: mute ? undefined : said.kept, promise: mute ? undefined : said.promise, chips, leak: said.burned ? `LEAK PRINTED · CROWD HYPE −${PRINTED}. ${mute ? 'You said nothing once too often' : 'You lied about the rest, and they found out'}.` : undefined },
      crowd: own.clubs[0] === this.me && !over(s) ? { was: hypeOf(s, this.me, d), now: hypeNow, text: risen.length ? `The crowd rose for ${risen.map((q) => q.name).join(' and ')}, back with a scar: +${HYPE.back * risen.length}.` : undefined } : undefined,
      others: s.results.filter((r) => r.day === d && r !== own).map((r) => ({ clubs: r.clubs, score: r.score })),
    }, still));
    $('season-acts').append(...(men ? [this.toDay('YOUR MEN', 'marks')] : []), this.onward(own));
  }
  /** Who stands in the light: the best mark of that side, or the one the club is known by when nobody was marked. */
  private hero(r: Result, k: 0 | 1, theirs: boolean): Hero {
    const s = this.s, c = r.clubs[k], all = everybody(s, c), [top] = ranked(Object.entries(r.marks?.[k] ?? {}).flatMap(([n, q]) => { const p = all.find((v) => v.number === +n); return p && pictured(p, c) && q.mark !== undefined ? [{ number: +n, name: p.name!, role: p.role, evening: q }] : []; }));
    const p = top ? all.find((v) => v.name === top.name)! : poster(s, c, propose(s, c)), kind = p && isWoman(p.name) ? 'woman' : 'man';
    return { head: top ? `${theirs ? `Their ${kind}` : `${kind[0].toUpperCase()}${kind.slice(1)}`} of the match` : CLUBS[c].club, name: p?.name ?? CLUBS[c].short, mark: top?.evening.mark?.toFixed(1), text: top ? tell(top.evening.did) : '', picture: p ? painting(s, c, p) : el('i', '', 'logo'), club: c };
  }
  /** Whose evening is shown in large in YOUR MEN: the best one, until another is chosen. */
  private eyed?: number;
  private toDay(text: string, view: 'day' | 'marks'): HTMLElement { const b = this.button(text, () => { this.view = view; this.eyed = undefined; this.draw(view === 'marks' ? 'day' : 'marks'); $('season').scrollTop = 0; }); b.dataset.key = view; return b; }
  /** What that evening changes for good: a scar, the end of a career, the end of a story. It has a page of its own, after the result. */
  private aftermath(): void { this.title('WHAT STAYS', closing(this.s)); $('season-body').append(staysPage(this.s, (key, go) => { const b = this.button('', go, 'st-tab'); b.dataset.key = key; return b; })); $('season-acts').append(this.onward(this.last)); }
  private onward(own: Result): HTMLElement { const s = this.s; return this.button('GO ON', () => { this.view = this.view !== 'after' && marksOf(s).length ? 'after' : over(s) && runners(s).length ? 'gala' : own.clubs[0] !== this.me || over(s) ? 'table' : 'bill'; this.draw(); }, 'btn-primary go'); }

  act(a: Action): void {
    if (this.busy) return; const l = this.items.filter((b) => b.getClientRects().length > 0), c = l.find((b) => b.classList.contains('on')); if (!l.length) return;
    if (a === 'ok' && c) { c.click(); return; }
    if (a === 'back') { if (this.view === 'case' && !$('season-body').querySelector('.lw-way')) /* The league has done it already: nothing to choose, so on. */ $('season-acts').querySelector<HTMLElement>('.btn-primary')?.click(); else if (this.view === 'table' || this.view === 'lost' || this.view === 'relief' || this.view === 'steel' || this.view === 'story' || this.view === 'case' || this.view === 'goal' || (this.view === 'saga' && !unread(this.s))) this.on.leave(); else if (this.view === 'gala') { this.on.press(); this.view = 'table'; this.draw(this.door('gala')); } else if (this.view === 'winter') { this.on.press(); this.past = undefined; this.view = 'table'; this.draw(); } else if (this.view === 'choose') { this.on.press(); this.undo(); } else if (this.view === 'file') { this.on.press(); this.unfile(); } else if (this.view === 'aside') { this.on.press(); this.unshelve(); } else if (this.view === 'marks') { this.on.press(); this.view = 'day'; this.draw('marks'); } else if (this.view === 'day' || this.view === 'after' || this.view === 'saga') /* What happened is not skipped: the receipts come next, by whatever button. */ $('season-acts').querySelector<HTMLElement>('.go')?.click(); else if (this.view === 'honours') { this.on.press(); this.view = this.came; this.came = 'table'; this.draw(this.door('honours')); } else { this.on.press(); /* From the market, game plan or the terminal, to the locker room. There, whoever is chosen is let go first. */ if (this.view === 'terminal' && this.unsent('terminal')) return; if (this.view === 'tactics' && !this.doors.tactics && this.unsent('tactics')) return; if (this.view === 'scout' && this.unsent('scout')) return; if (this.view === 'calendar' && this.unsent('table')) return; if (this.view === 'terminal') { this.view = 'locker'; this.draw('terminal'); return; } if (this.view === 'tactics') { this.view = this.door('tactics') ? 'scout' : 'locker'; this.draw('tactics'); return; } if (this.view === 'locker' && this.stall) { if (this.direct) this.out(); else this.turn(false); return; } if (this.view === 'locker' && this.swapping) { this.swapping = false; this.with = 0; this.draw('swap'); return; } if (this.view === 'locker') { this.out(); return; } const from = this.view; this.leave(); this.home(from); } return; }
    // A phone that was turned may have left out the button chosen: the first press only lights one that can be seen.
    if (!c) { this.mark(l.find((b) => b.matches('#season-acts .btn-primary')) ?? l[0]); return; } if (a === 'ok') return;
    if (this.view === 'honours' && slide($('season-body'), a)) return;
    const flat = a === 'left' || a === 'right', bar = $('season-acts'), at = new Map<HTMLElement, Box>(l.map((b) => [b, b.getBoundingClientRect()])), of = (inside: boolean) => l.filter((b) => bar.contains(b) === inside).map((b) => at.get(b)!), by = below(of(false), of(true));
    for (const [b, { left, right, top, bottom }] of at) if (by && bar.contains(b)) at.set(b, { left, right, top: top + by, bottom: bottom + by });
    // Among the clubs, the levels, the men of SCOUT and the goals, left and right stay in their row: from START, left is BACK, not a club.
    const row = (b: HTMLElement) => (b.matches('.club-pick, .post') ? 0 : b.matches('.level-pick') ? 1 : 2), apart = (b: HTMLElement) => (this.view === 'choose' || this.view === 'scout') && row(c) !== row(b);
    const all = l.filter((b) => b !== c && !(flat && (apart(b) || (this.view === 'goal' && bar.contains(b) !== bar.contains(c))))), go = (k: HTMLElement[]) => k[nearest(at.get(c)!, k.map((b) => at.get(b)!), a)];
    // In the bar, left and right stay in the bar as long as there is a button that way: PLAY stands far from the others, and a photo above it was nearer.
    const to = (flat && bar.contains(c) && go(all.filter((b) => bar.contains(b)))) || go(all); if (!to) { if (!flat) turn($('season'), a); return; }
    // From one row to another, the choice is kept: down goes to the level chosen, then to START, never to BACK, and up goes back to the level, then to the club. SCOUT has no levels.
    const next = this.view === 'choose' ? row(c) + (a === 'down' ? 1 : -1) : 2 - row(c), key = next === 1 ? `level${this.hard}` : this.view === 'scout' ? `f${this.spied}` : `c${this.chosen}`;
    this.mark(apart(to) ? l.find((b) => (next === 2 ? b.matches('#season-acts .btn-primary') : b.dataset.key === key)) ?? to : to);
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
