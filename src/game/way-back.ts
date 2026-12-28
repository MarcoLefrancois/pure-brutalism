/**
 * The Back of the browser, a phone's most of all, is the BACK of the game: one step, where it used to leave the page.
 * The browser only tells of it by going back in its own history, so there must be something in there to go back to.
 * A browser also skips whatever a page added by itself: pages are only added right after a press, and several at once,
 * for a thumb that then goes Back again and again without touching anything else.
 */
export const DEEP = 8;
type Past = Pick<History, 'state' | 'pushState' | 'go'>;
const depth = (state: unknown): number => { const n = (state as { deep?: unknown } | null)?.deep; return typeof n === 'number' && n > 0 ? n : 0; };

export class WayBack {
  /** How many of our own pages are behind this one. A reload keeps them. */ private at: number; /** On the way out of them all: what the browser tells meanwhile is no step of the player's. */ private going = false;
  /** `home`: nowhere left to go back to but out of the game. `step`: one step back in the game. */
  constructor(private readonly past: Past, private readonly home: () => boolean, private readonly step: () => void) { this.at = depth(past.state); }
  /** Something was pressed. */
  pressed(): void { if (!this.going && !this.home()) while (this.at < DEEP) this.past.pushState({ deep: ++this.at }, ''); }
  /** Home by whatever way: none of our pages is kept, and Back leaves the game again. */
  look(): void { if (this.going || !this.at || !this.home()) return; this.going = true; this.past.go(-this.at); }
  /** The browser has moved in its history. */
  moved(state: unknown): void {
    const was = this.at; this.at = depth(state); if (this.going) this.going = false; else if (this.at < was && !this.home()) this.step();
    if (!this.at) this.pressed(); this.look();
  }
}
