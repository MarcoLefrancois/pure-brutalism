import { TROPHIES, type Legend } from '../core/awards';
import { ALL, FOUNDED, honour, over, revive, type Honour, type Season } from '../core/season';

/** The season has its own shelf, and those this version cannot read have another one next to it. */
export const LEDGER = 'pure-brutalism-season', ASIDE = 'pure-brutalism-season-aside', ROOM = 5, HONOURS = 'pure-brutalism-honours', YEARS = 200;
type Store = Pick<Storage, 'getItem' | 'setItem'>;

/** A season on the shelf is opened, or left exactly where it is. Nothing is written over one that cannot be read before it has a copy. */
export class Shelf {
  constructor(private readonly store: () => Store) {}
  private text(): string | null { try { return this.store().getItem(LEDGER); } catch { return null; } }
  private get old(): string[] { try { const l: unknown = JSON.parse(this.store().getItem(ASIDE) ?? '[]'); return Array.isArray(l) ? l.filter((t) => typeof t === 'string') : []; } catch { return []; } }
  private set old(l: string[]) { this.store().setItem(ASIDE, JSON.stringify(l.slice(-ROOM))); }
  /** The season kept here. 'lost': there is one, and this version cannot read it. */
  read(): Season | 'lost' | undefined { const t = this.text(); return t ? revive(t) ?? 'lost' : undefined; }
  keep(s: Season): void { try { this.store().setItem(LEDGER, JSON.stringify(s)); } catch { /* private window */ } }
  /** Every season finished in this browser, whatever the club, the oldest first. A line that does not hold is left out. */
  honours(): Honour[] {
    const int = (v: unknown, a: number, z: number) => Number.isInteger(v) && (v as number) >= a && (v as number) <= z, club = (v: unknown) => int(v, 0, ALL.length - 1);
    const legend = (g: Legend) => !!g && typeof g.name === 'string' && typeof g.role === 'string' && club(g.club) && int(g.year, FOUNDED, FOUNDED + 9999) && [g.matches, g.goals, g.blows].every((v) => int(v, 0, 99999)) && Array.isArray(g.medals) && g.medals.every((m) => !!m && int(m.trophy, 0, TROPHIES.length - 1) && int(m.year, FOUNDED, FOUNDED + 9999));
    try { const l: unknown = JSON.parse(this.store().getItem(HONOURS) ?? '[]'); return Array.isArray(l) ? (l as Honour[]).filter((h) => h && int(h.seed, -(2 ** 31), 2 ** 31) && int(h.year, FOUNDED, FOUNDED + 9999) && club(h.club) && club(h.champion) && int(h.place, 1, ALL.length) && (h.scorer === undefined || (typeof h.scorer.name === 'string' && club(h.scorer.club) && int(h.scorer.goals, 1, 9999))) && (h.sphere === undefined || (!!h.sphere && typeof h.sphere.name === 'string' && club(h.sphere.club))) && (h.hall === undefined || (Array.isArray(h.hall) && h.hall.every(legend)))) : []; } catch { return []; }
  }
  /** Seasons this career has won, for one written before they were kept: the honours that follow its first season, year after year, with the same club. */
  cups(s: Season): number[] {
    const l = this.honours(), first = l.findIndex((h) => h.seed === (s.root ?? s.seed) && h.year === FOUNDED && h.club === (s.club ?? 0)), out: number[] = []; if (first < 0) return out;
    let y = 0; for (const h of l.slice(first)) if (y < (s.year ?? 0) && h.club === (s.club ?? 0) && h.year === FOUNDED + y) { if (h.champion === h.club) out.push(y); y++; } return out;
  }
  /** A season that is over goes down in the honours, once. What I said to an old man that evening may still change who goes into the Hall of Fame. */
  engrave(s: Season): void { if (!over(s)) return; const h = honour(s), l = this.honours(); const at = l.findIndex((o) => o.seed === h.seed && o.year === h.year); if (at >= 0) l[at] = h; else l.push(h); try { this.store().setItem(HONOURS, JSON.stringify(l.slice(-YEARS))); } catch { /* private window */ } }
  /** Before a new season: one that cannot be read is put aside. */
  clear(): void { const t = this.text(); if (t && !revive(t)) try { this.old = [...this.old.filter((o) => o !== t), t]; } catch { /* no room, and the person asked for a new season */ } }
  /** The last season put aside that this version can read. */
  older(): Season | undefined { for (const t of this.old.reverse()) { const s = revive(t); if (s) return s; } return undefined; }
  /** Back to that one. The season it replaces takes its place, unless not one match of it was played. */
  swap(now: Season): Season | undefined {
    const l = this.old, at = l.map((t) => !!revive(t)).lastIndexOf(true); if (at < 0) return undefined;
    const s = revive(l[at])!, rest = l.filter((_, i) => i !== at); if (now.day || now.mine) rest.push(JSON.stringify(now));
    try { this.store().setItem(LEDGER, l[at]); this.old = rest; return s; } catch { return undefined; }
  }
}
