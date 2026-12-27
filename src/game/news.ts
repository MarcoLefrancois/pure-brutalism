import text from '../../CHANGELOG.md?raw';

export interface Version { id: string; date: string; name: string; changes: string[] }
const HEAD = /^## (\d+\.\d+\.\d+) · (\d{4}-\d\d-\d\d) · (.+)$/;

/** The versions of the changelog, the newest first. What stands above the first heading is for whoever writes it. */
export function versions(md: string = text): Version[] {
  const out: Version[] = [];
  for (const line of md.split(/\r?\n/)) {
    const h = HEAD.exec(line); if (h) out.push({ id: h[1], date: h[2], name: h[3], changes: [] }); else if (out.length && line.startsWith('- ')) out[out.length - 1].changes.push(line.slice(2));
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

const el = (tag: string, words = '') => { const e = document.createElement(tag); e.textContent = words; return e; };
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** WHAT'S NEW: one version at a time, for the arrows cannot scroll. */
export class News {
  private readonly all = versions(); private readonly fresh: number; private at = 0; private asked = -PAUSE;
  /** A version the site has and this page does not: a tab left open keeps the game of the day it was opened. */ out?: Version;
  /** How the newer one is loaded: a page of the site only opens again. */ load = (): void => { location.reload(); };
  constructor(private readonly box: HTMLElement, private readonly door: HTMLElement, private readonly older: HTMLElement, private readonly newer: HTMLElement, private readonly store: () => Store) {
    this.fresh = missed(this.all, store);
    if (this.all.length) {
      door.textContent = `v${this.all[0].id}`;
      door.setAttribute('aria-label', `What's new, version ${this.all[0].id}`);
      door.dataset.about = `Version ${this.all[0].id}. What changed in the game.`;
    }
    if (this.fresh) { const n = el('i'); n.setAttribute('aria-label', `${this.fresh} new`); door.append(n); }
  }
  /** The changelog is published beside the game: the one on the site tells what this page is missing. No network, no word. */
  async check(): Promise<void> {
    if (this.out || performance.now() - this.asked < PAUSE) return; this.asked = performance.now();
    try { const r = await fetch('./CHANGELOG.md', { cache: 'no-store' }); if (r.ok) this.out = newer(this.all, versions(await r.text())); } catch { /* offline */ }
    if (!this.out) return; const say = `Version ${this.out.id} is out: ${this.out.name}. Press to load it.`;
    this.door.textContent = 'UPDATE'; this.door.classList.add('out'); this.door.dataset.about = say; if (this.door.classList.contains('on')) document.getElementById('about')!.textContent = say;
  }
  /** Nothing is lost: settings, season and match log are kept in the browser. False when this page is up to date. */
  reload(): boolean { if (!this.out) return false; this.load(); return true; }
  open(): void { look(this.all, this.store); this.door.querySelector('i')?.remove(); this.at = 0; this.draw(); }
  /** One version back in time, or one forward. False at either end. */
  turn(step: number): boolean { const to = this.at + step; if (!this.all[to]) return false; this.at = to; this.draw(); return true; }
  private draw(): void {
    const v = this.all[this.at]; if (!v) return;
    const head = el('h3', v.name), line = el('p', `Version ${v.id}, ${day(v.date)}`), list = el('ul'); if (this.at < this.fresh) head.append(el('i', 'New')); list.append(...v.changes.map((c) => el('li', c)));
    this.box.replaceChildren(head, line, list);
    this.older.setAttribute('aria-disabled', String(this.at === this.all.length - 1)); this.newer.setAttribute('aria-disabled', String(!this.at));
  }
}
