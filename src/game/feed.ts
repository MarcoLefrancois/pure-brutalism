/** What just happened, at the foot of the screen: two lines at most, the urgent ones first. */
export interface Item { key: string; team: 0 | 1; text: string; sort: 'effect' | 'call' | 'news'; /** Share left of an effect. */ left?: number; tint?: string; bad?: boolean }
interface News extends Item { born: number; from: number; lasts: number; sum: number }

export class Feed {
  /** `waits`: held back longer than this, a piece of news is stale and is never told. `rest`: between two calls to the bench. */
  static readonly MAX = 2; static readonly LASTS = 2000; static readonly CALL = 4000; static readonly WAITS = 2500; static readonly REST = 20000;
  private news: News[] = []; private count = 0; private called = false; private rung = -Infinity;
  clear(): void { this.news = []; this.called = false; this.rung = -Infinity; }
  tell(team: 0 | 1, text: string, now: number, bad = false): void { this.add({ team, text, bad, sort: 'news' }, now, Feed.LASTS); }
  /** Coins picked up in a row are one line, and the line starts again. */
  credits(team: 0 | 1, worth: number, now: number): void {
    const last = this.news.find((n) => n.sum > 0 && n.team === team);
    if (!last) { this.add({ team, text: `+${worth} credits`, sort: 'news' }, now, Feed.LASTS, worth); return; }
    last.sum += worth; last.text = `+${last.sum} credits`; if (last.from >= 0) last.from = now; else last.born = now;
  }
  /** Somebody is spent and the bench is not empty: said when it begins, not for as long as it is true. */
  bench(on: boolean, text: string, now: number): void {
    if (on && !this.called && now - this.rung >= Feed.REST) { this.rung = now; this.add({ team: 0, text, sort: 'call' }, now, Feed.CALL); }
    this.called = on; if (!on) this.news = this.news.filter((n) => n.sort !== 'call');
  }
  /** Effects, then the call to the bench, then the news in the order it came. */
  show(effects: Item[], now: number): Item[] {
    this.news = this.news.filter((n) => (n.from >= 0 ? now - n.from < n.lasts : now - n.born < Feed.WAITS));
    const first = [...effects].sort((a, b) => (b.left ?? 0) - (a.left ?? 0)), rest = [...this.news].sort((a, b) => Number(b.sort === 'call') - Number(a.sort === 'call') || a.born - b.born);
    const out = [...first, ...rest].slice(0, Feed.MAX); for (const n of rest) if (n.from < 0 && out.includes(n)) n.from = now;
    return out;
  }
  private add(i: Omit<Item, 'key'>, now: number, lasts: number, sum = 0): void { this.news.push({ ...i, key: `n${this.count++}`, born: now, from: -1, lasts, sum }); }
}

/** The lines on the page. One that stays is not touched, so that it only pops once. */
export class FeedView {
  private readonly on = new Map<string, HTMLElement>();
  constructor(private readonly root: HTMLElement) {}
  draw(items: Item[]): void {
    for (const [key, el] of this.on) if (!items.some((i) => i.key === key)) { el.remove(); this.on.delete(key); }
    for (const i of items) {
      let el = this.on.get(i.key);
      if (!el) { el = document.createElement('span'); el.className = `${i.sort}${i.bad ? ' bad' : ''}`; el.dataset.team = String(i.team); if (i.tint) el.style.setProperty('--tint', i.tint); this.root.append(el); this.on.set(i.key, el); }
      if (el.textContent !== i.text) el.textContent = i.text;
      if (i.left !== undefined) el.style.setProperty('--left', i.left.toFixed(3));
    }
  }
}
