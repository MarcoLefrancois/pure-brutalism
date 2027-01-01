import { TROPHIES, type Legend } from '../core/awards';
import { fairGoal } from '../core/goals';
import { fairEnd } from '../core/sagas';
import { ALL, FOUNDED, honour, over, revive, type Honour, type Season } from '../core/season';

/** The season has its own shelf, and those this version cannot read have another one next to it. */
export const LEDGER = 'pure-brutalism-season', ASIDE = 'pure-brutalism-season-aside', ROOM = 5, HONOURS = 'pure-brutalism-honours', YEARS = 200;
/** What a season file says it is. */
const GAME = 'PURE BRUTALISM';
type Store = Pick<Storage, 'getItem' | 'setItem'>;

/** A season put aside: as it is written, which tells it from the others, and as it opens. */
export interface Aside { text: string; season: Season }

/** A season on the shelf is opened, or left exactly where it is. Nothing is written over one that cannot be read before it has a copy. */
export class Shelf {
  constructor(private readonly store: () => Store) {}
  /** The season as this page last read or wrote it. Another window that goes on with the same career leaves something else on the shelf. */
  private seen?: string;
  private text(): string | null { try { return this.store().getItem(LEDGER); } catch { return null; } }
  private get old(): string[] { try { const l: unknown = JSON.parse(this.store().getItem(ASIDE) ?? '[]'); return Array.isArray(l) ? l.filter((t) => typeof t === 'string') : []; } catch { return []; } }
  private set old(l: string[]) { this.store().setItem(ASIDE, JSON.stringify(l.slice(-ROOM))); }
  /** The season kept here. 'lost': there is one, and this version cannot read it. */
  read(): Season | 'lost' | undefined { const t = this.text(); if (!t) return undefined; const s = revive(t); if (s) this.seen = t; return s ?? 'lost'; }
  /** Another window has written here since: what this page holds would erase it. */
  get moved(): boolean { const t = this.text(); return this.seen !== undefined && !!t && t !== this.seen; }
  /** What that window left, if this version can read it. Looking at it does not take it. */
  newer(): Season | undefined { const t = this.moved ? this.text() : null; return t ? revive(t) : undefined; }
  /** False when the browser refuses: no room left, or nothing may be kept here. False too when another window went on with it: nothing of its is written over unasked. */
  keep(s: Season): boolean { const t = JSON.stringify(s); if (this.moved && this.text() !== t) return false; try { this.store().setItem(LEDGER, t); this.seen = t; return true; } catch { return false; } }
  /** Two windows, two seasons: one is chosen, the other is put aside. Undefined: no room for both, or the other cannot be read, and nothing has moved. */
  settle(now: Season, mine: boolean): Season | undefined {
    const there = this.text(), other = there ? revive(there) : undefined; if (!there || (!mine && !other)) return undefined;
    const was = this.old, left = mine ? there : JSON.stringify(now);
    try { this.old = [...was.filter((o) => o !== left), left]; if (mine) this.store().setItem(LEDGER, JSON.stringify(now)); } catch { try { this.old = was; } catch { /* it was there a moment ago */ } return undefined; }
    this.seen = mine ? JSON.stringify(now) : there; return mine ? now : other;
  }
  /** Every season finished in this browser, whatever the club, the oldest first. A line that does not hold is left out. */
  honours(): Honour[] { try { return this.sound(JSON.parse(this.store().getItem(HONOURS) ?? '[]')); } catch { return []; } }
  private sound(l: unknown): Honour[] {
    const int = (v: unknown, a: number, z: number) => Number.isInteger(v) && (v as number) >= a && (v as number) <= z, club = (v: unknown) => int(v, 0, ALL.length - 1);
    const legend = (g: Legend) => !!g && typeof g.name === 'string' && typeof g.role === 'string' && club(g.club) && int(g.year, FOUNDED, FOUNDED + 9999) && [g.matches, g.goals, g.blows].every((v) => int(v, 0, 99999)) && Array.isArray(g.medals) && g.medals.every((m) => !!m && int(m.trophy, 0, TROPHIES.length - 1) && int(m.year, FOUNDED, FOUNDED + 9999));
    return Array.isArray(l) ? (l as Honour[]).filter((h) => h && int(h.seed, -(2 ** 31), 2 ** 31) && int(h.year, FOUNDED, FOUNDED + 9999) && club(h.club) && club(h.champion) && int(h.place, 1, ALL.length) && (h.scorer === undefined || (typeof h.scorer.name === 'string' && club(h.scorer.club) && int(h.scorer.goals, 1, 9999))) && (h.sphere === undefined || (!!h.sphere && typeof h.sphere.name === 'string' && club(h.sphere.club))) && (h.hall === undefined || (Array.isArray(h.hall) && h.hall.every(legend))) && (h.aim === undefined || (fairGoal(h.aim) && typeof h.aim.met === 'boolean')) && (h.saga === undefined || fairEnd(h.saga))) : [];
  }
  /** Seasons this career has won, for one written before they were kept: the honours that follow its first season, year after year, with the same club. */
  cups(s: Season): number[] {
    const l = this.honours(), first = l.findIndex((h) => h.seed === (s.root ?? s.seed) && h.year === FOUNDED && h.club === (s.club ?? 0)), out: number[] = []; if (first < 0) return out;
    let y = 0; for (const h of l.slice(first)) if (y < (s.year ?? 0) && h.club === (s.club ?? 0) && h.year === FOUNDED + y) { if (h.champion === h.club) out.push(y); y++; } return out;
  }
  /** A season that is over goes down in the honours, once. What I said to an old man that evening may still change who goes into the Hall of Fame. */
  engrave(s: Season): boolean { if (!over(s)) return true; const h = honour(s), l = this.honours(); const at = l.findIndex((o) => o.seed === h.seed && o.year === h.year); if (at >= 0) l[at] = h; else l.push(h); try { this.store().setItem(HONOURS, JSON.stringify(l.slice(-YEARS))); return true; } catch { return false; } }
  /** Before a new season: one that cannot be read is put aside. */
  clear(): void { const t = this.text(); if (!t || revive(t)) return; try { this.old = [...this.old.filter((o) => o !== t), t]; } catch { /* no room, and the person asked for a new season */ } this.seen = t; }
  /** Would anything be lost with it? Not with a first season before its first match. A later one brings its men, its credits and its cups to its first morning. */
  private lived(s: Season): boolean { return !!(s.day || s.mine || s.year); }
  /** The season and the honours, as one text to keep outside the browser. */
  pack(s: Season): string { return JSON.stringify({ game: GAME, season: s, honours: this.honours() }); }
  /** The season of such a text takes the place of this one, which is put aside. All of it is written, or nothing is.
   * 'bad': this version cannot read it. 'full': there is no room for both, and the season here would be lost. */
  take(text: string, now?: Season): Season | 'bad' | 'full' {
    let s: Season | undefined, more: Honour[] = [];
    try { const f = JSON.parse(text) as { game?: unknown; season?: unknown; honours?: unknown } | null; if (f?.game === GAME && f.season) { s = revive(JSON.stringify(f.season)); more = this.sound(f.honours); } } catch { /* not a text of ours */ }
    if (!s) return 'bad';
    const coming = JSON.stringify(s), here = this.text(), left = now ? (this.lived(now) ? JSON.stringify(now) : undefined) : here ?? undefined, gone = !!left && JSON.stringify(revive(left)) !== coming, was: [string, string][] = [];
    const put = (key: string, v: string) => { const old = this.store().getItem(key) ?? (key === LEDGER ? '' : '[]'); this.store().setItem(key, v); was.unshift([key, old]); };
    try {
      const apart = [...(now && here && this.moved ? [here] : []), ...(gone ? [left!] : [])].filter((t) => t !== coming); if (apart.length) put(ASIDE, JSON.stringify([...this.old.filter((o) => !apart.includes(o)), ...apart].slice(-ROOM)));
      const l = this.honours(), fresh = more.filter((h) => !l.some((o) => o.seed === h.seed && o.year === h.year)); if (fresh.length) put(HONOURS, JSON.stringify([...l, ...fresh].slice(-YEARS)));
      put(LEDGER, coming); this.seen = coming; return s;
    } catch { for (const [key, v] of was) try { this.store().setItem(key, v); } catch { /* it was there a moment ago */ } return gone ? 'full' : s; }
  }
  /** The last season put aside that this version can read. */
  older(): Season | undefined { for (const t of this.old.reverse()) { const s = revive(t); if (s) return s; } return undefined; }
  /** All of those it can read, the last one put aside first. */
  aside(): Aside[] { return this.old.reverse().flatMap((text) => { const season = revive(text); return season ? [{ text, season }] : []; }); }
  /** Back to one of them, the last one unless told which. The season it replaces is put aside, unless there is nothing in it to lose. Undefined: no room for both, or that one is no longer there, and nothing has moved. */
  swap(now: Season, which?: string): Season | undefined {
    const l = this.old, at = l.map((t) => (which === undefined || t === which) && !!revive(t)).lastIndexOf(true); if (at < 0) return undefined;
    const s = revive(l[at])!, rest = l.filter((_, i) => i !== at); if (this.lived(now)) rest.push(JSON.stringify(now));
    const was = this.text(); if (was && this.moved) rest.splice(-1, 0, was);
    try { this.store().setItem(LEDGER, l[at]); this.old = rest; this.seen = l[at]; return s; } catch { if (was !== null) try { this.store().setItem(LEDGER, was); } catch { /* it was there a moment ago */ } return undefined; }
  }
}
