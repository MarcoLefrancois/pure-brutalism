import text from '../../CHANGELOG.md?raw';
import { head } from './commands';
import { inRow } from './compass';
import { Stick, actionOf, type Action } from './menu';
import { el } from './parts';
import past from './past.md?raw';
import { pictured } from './pictures';

export interface Version { id: string; date: string; name: string; changes: string[]; /** What pictures.ts makes its picture from. */ picture?: string; /** A summary: the first of the versions it tells, up to `id`. */ since?: string }
const HEAD = /^## (\d+\.\d+\.\d+) · (\d{4}-\d\d-\d\d) · (.+)$/, SPAN = /^## (\d+\.\d+\.\d+)–(\d+\.\d+\.\d+) · (.+)$/, PICTURE = /^<!-- picture: (.+) -->$/;

/** The versions of the changelog, the newest first. What stands above the first heading is for whoever writes it. */
export function versions(md: string = text): Version[] {
  const out: Version[] = [];
  for (const line of md.split(/\r?\n/)) {
    const h = HEAD.exec(line), s = SPAN.exec(line); if (s) out.push({ id: s[2], since: s[1], date: '', name: s[3], changes: [] }); else if (h) out.push({ id: h[1], date: h[2], name: h[3], changes: [] });
    const v = out[out.length - 1]; if (!v || h || s) continue; const p = PICTURE.exec(line); if (p) v.picture = p[1]; else if (line.startsWith('- ')) v.changes.push(line.slice(2));
  }
  return out;
}

/** The last version looked at in this browser. */
export const SEEN = 'pure-brutalism-news';
/** Kept since the first match played: whoever has none of it is here for the first time. */
const PLAYED = 'pure-brutalism';
type Store = Pick<Storage, 'getItem' | 'setItem'>;

/** How many versions came out since the last look. Somebody who never played has missed nothing; somebody who played before this page existed has missed the newest. */
export function missed(all: Version[], store: () => Store): number {
  try { const s = store(), seen = s.getItem(SEEN); if (seen === null && s.getItem(PLAYED) === null) { look(all, store); return 0; } const at = all.findIndex((v) => v.id === seen); return at < 0 ? Math.min(1, all.length) : at; } catch { return 0; }
}
export function look(all: Version[], store: () => Store): void { try { if (all.length) store().setItem(SEEN, all[0].id); } catch { /* private window */ } }

const rank = (v: Version) => v.id.split('.').reduce((n, p) => n * 1000 + Number(p), 0);
/** The newest version of `there`, if it came out after everything known `here`. An older or unreadable list says nothing. */
export const newer = (here: Version[], there: Version[]): Version | undefined => (there.length && here.length && rank(there[0]) > rank(here[0]) ? there[0] : undefined);
/** Milliseconds between two looks at the site. */
const PAUSE = 60_000;

/** What the page tells: the last versions one by one, then the summaries of past.md. */
export function told(all: Version[], sums: Version[] = versions(past)): Version[] { const end = all.findIndex((v) => v.id === sums[0]?.id); return end < 0 ? all : [...all.slice(0, end), ...sums]; }
/** How many versions a line of the page stands for. */
export const spanOf = (v: Version, all: Version[]): number => (v.since ? all.findIndex((q) => q.id === v.since) - all.findIndex((q) => q.id === v.id) + 1 : 1);

/** Versions in sight at once. */
export const PER = 8;
/** The versions listed with this one. */
export const shelfOf = (at: number): number => Math.floor(at / PER) * PER;
/** The first version eight older (1) or newer (-1), or none past either end. */
export function beyond(at: number, way: 1 | -1, all: number): number | undefined { const to = shelfOf(at) + way * PER; return to >= 0 && to < all ? to : undefined; }

const $ = (id: string) => document.getElementById(id)!;
const day = (iso: string, whole = false): string => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', timeZone: 'UTC', ...(whole ? { month: 'long', year: 'numeric' } : { month: 'short' }) });
interface Asks { tick(): void; closed(): void }

/** WHAT'S NEW: one page over the title screen, in the frame of CONTROLS. One version or one summary in large, seven others beside it. */
export class News {
  on = false; private readonly known = versions(); private readonly all = told(this.known); private readonly fresh: number; private at = 0; /** Where the cursor is: on the versions, or on a button of the foot. */ private place = 'version'; private from?: HTMLElement; private readonly stick = new Stick(); private asked = -PAUSE;
  /** A version the site has and this page does not: a tab left open keeps the game of the day it was opened. */ out?: Version;
  /** How the newer one is loaded: a page of the site only opens again. */ load = (): void => { location.reload(); };
  constructor(private readonly door: HTMLElement, private readonly store: () => Store, private readonly asks: Asks) {
    this.fresh = missed(this.known, store); if (this.all.length) door.dataset.about = `Version ${this.all[0].id}.`;
    if (this.fresh) { const n = el('i'); n.setAttribute('aria-label', `${this.fresh} new`); door.append(n); }
  }
  /** The changelog is published beside the game: the one on the site tells what this page is missing. No network, no word. */
  async check(): Promise<void> {
    if (this.out || performance.now() - this.asked < PAUSE) return; this.asked = performance.now();
    try { const r = await fetch('./CHANGELOG.md', { cache: 'no-store' }); if (r.ok) this.out = newer(this.known, versions(await r.text())); } catch { /* offline */ }
    if (!this.out) return; const say = `Version ${this.out.id} is out: ${this.out.name}. Press to load it.`;
    this.door.textContent = 'Update'; this.door.classList.add('out'); this.door.dataset.about = say; if (this.door.classList.contains('on')) $('about').textContent = say;
  }
  /** Nothing is lost: settings, season and match log are kept in the browser. False when this page is up to date. */
  reload(): boolean { if (!this.out) return false; this.load(); return true; }

  /** On the newest version, always. */
  open(): void {
    this.on = true; look(this.known, this.store); this.door.querySelector('i')?.remove(); this.from = document.activeElement instanceof HTMLElement ? document.activeElement : undefined; this.stick.arm(); $('title').inert = true;
    this.at = 0; this.place = 'version'; $('news').hidden = false; this.draw();
  }
  close(): void { if (!this.on) return; this.on = false; $('news').hidden = true; $('title').inert = false; this.asks.tick(); this.from?.focus({ preventScroll: true }); this.asks.closed(); }

  private get names(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#news .nw-list button')]; }
  private get foot(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#news .ct-foot button')]; }
  private button(key: string, text: string, press: () => void): HTMLElement { const b = el('button', text, key); b.dataset.key = key; b.onclick = press; b.onfocus = () => { if (this.place !== key) { this.place = key; this.mark(); } }; return b; }
  private draw(): void {
    const top = head("What's new", 'news-title'), left = el('div', '', 'ct-hand hw-left nw-left'), side = el('div', '', 'ct-side nw-side'), foot = el('footer', '', 'ct-foot');
    top.append(el('small', '', 'hw-count')); left.setAttribute('aria-live', 'polite'); side.append(el('div', '', 'nw-list'));
    foot.append(this.button('back', 'Back', () => this.close()), this.button('newer', 'Newer', () => this.turn(-1)), this.button('older', 'Older', () => this.turn(1)));
    $('news').replaceChildren(top, left, side, foot); this.fill(); this.tell(); this.mark();
  }
  /** Eight versions. They stay while each is read: the cursor and a screen reader keep their place. */
  private fill(): void {
    const first = shelfOf(this.at), l = this.all.slice(first, first + PER);
    document.querySelector('#news .nw-list')!.replaceChildren(...l.map((v, i) => { const b = el('button'); b.append(el('b', v.name), ...this.unread(first + i), el('small', v.since ? this.span(v) : `${v.id} · ${day(v.date)}`)); b.onclick = b.onfocus = () => { if (this.place !== 'version' || first + i !== this.at) this.show(first + i); }; return b; }));
    document.querySelector('#news .hw-count')!.textContent = `${first + 1}–${first + l.length} / ${this.all.length}`;
    for (const [key, way] of [['newer', -1], ['older', 1]] as const) this.foot.find((b) => b.dataset.key === key)!.setAttribute('aria-disabled', String(beyond(this.at, way, this.all.length) === undefined));
  }
  private span(v: Version): string { return `${spanOf(v, this.known)} versions`; }
  private unread(at: number): HTMLElement[] { return this.known.findIndex((v) => v.id === this.all[at].id) < this.fresh ? [el('em', 'New')] : []; }
  private tell(): void {
    const v = this.all[this.at], view = pictured(v.picture ?? 'things name'), pic = el('div', '', 'hw-pic'), tag = el('strong'), say = el('div', '', 'ct-say nw-say'), title = el('header'), list = el('ul');
    pic.dataset.club = String(view.club ?? 0); tag.append(el('span', v.since ? `${v.since} – ${v.id}` : v.id), el('small', v.since ? this.span(v) : day(v.date, true))); pic.append(...view.draw(), tag); title.append(el('h3', v.name), ...this.unread(this.at)); list.append(...v.changes.map((c) => el('li', c))); say.append(title, list);
    document.querySelector('#news .hw-left')!.replaceChildren(pic, say); const first = shelfOf(this.at); this.names.forEach((b, i) => { if (first + i === this.at) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  }
  private mark(): void {
    const b = this.foot.find((q) => q.dataset.key === this.place) ?? this.names[this.at - shelfOf(this.at)];
    for (const q of [...this.names, ...this.foot]) q.classList.toggle('on', q === b); if (document.activeElement !== b) b.focus({ preventScroll: true });
  }
  /** `hold`: the cursor goes with the version. NEWER and OLDER keep it, to be pressed again. */
  private show(at: number, hold = true): void { const other = shelfOf(at) !== shelfOf(this.at); this.at = at; if (hold) this.place = 'version'; if (other) this.fill(); this.tell(); this.mark(); this.asks.tick(); }
  private turn(way: 1 | -1, hold = false): void { const to = beyond(this.at, way, this.all.length); if (to !== undefined) this.show(to, hold); }
  private stand(key: string): void { this.place = key; this.mark(); this.asks.tick(); }

  act(a: Action): void {
    const foot = this.foot, i = foot.findIndex((b) => b.dataset.key === this.place), first = shelfOf(this.at);
    if (a === 'back') this.close();
    else if (i >= 0) { // In the foot: along it, then back to the versions.
      const to = foot[i + (a === 'left' ? -1 : 1)]; if (a === 'ok') foot[i].click(); else if (a === 'up' || a === 'down') this.stand('version'); else if (to) this.stand(to.dataset.key!);
    } else if (a === 'ok') { if (this.all[this.at + 1]) this.show(this.at + 1); }
    else {
      const l = this.names, to = inRow(l[this.at - first].getBoundingClientRect(), l.map((b, k) => (first + k === this.at ? new DOMRect() : b.getBoundingClientRect())), a);
      if (to >= 0) this.show(first + to); else if (a === 'left') this.turn(-1, true); else if (a === 'right') this.turn(1, true); else this.stand(a === 'down' ? 'older' : 'back');
    }
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  /** Once per image. */
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
