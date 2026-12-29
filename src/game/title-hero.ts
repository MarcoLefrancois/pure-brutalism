import { heroOf, nextClub, type Hero } from './home';

/** How long a star holds the title, and how long two of them share the wall, in milliseconds: `.art .man` in style.css, the fade and the delay of `.gone`. */
export const HOLDS = 9000, SHARES = 650;

/** The star of the title screen. While nobody leaves the main menu, the next one takes his place. */
export class TitleHero {
  private club = 0; private timer = 0; private last?: HTMLImageElement; private readonly still = matchMedia('(prefers-reduced-motion: reduce)');
  /** `free`: the main menu is what the player looks at. `worn`: the wall takes the colour of the star. */
  constructor(private readonly img: HTMLImageElement, private readonly free: () => boolean, private readonly worn: (h: Hero) => void) {}

  /** Puts one up at once, and starts the count again. */
  show(club: number): void { this.last?.remove(); this.put(heroOf(club)); this.img.classList.remove('away'); this.wait(club); }

  private put(h: Hero): void {
    this.club = h.club; this.img.src = h.src; this.img.alt = h.alt; this.img.dataset.shape = h.shape; this.img.parentElement!.parentElement!.dataset.club = String(h.club); this.worn(h);
  }
  private wait(next: number): void { clearTimeout(this.timer); this.timer = window.setTimeout(() => void this.turn(nextClub(next)), HOLDS); }

  /** The next picture is ready before the man on screen leaves, and comes up over him while he stays: the wall is never empty. */
  private async turn(club: number): Promise<void> {
    const mine = this.timer, from = this.club, calm = () => this.free() && !document.hidden && !this.still.matches;
    if (!calm()) { this.wait(from); return; }
    const h = heroOf(club), ready = new Image(); ready.src = h.src;
    try { await ready.decode(); } catch { if (mine === this.timer) this.wait(club); return; } // Not kept offline: the one after him.
    if (mine !== this.timer) return; if (!calm()) { this.wait(from); return; }
    const last = this.img.cloneNode() as HTMLImageElement; last.removeAttribute('id'); last.alt = ''; await last.decode().catch(() => undefined); if (mine !== this.timer) return;
    this.last?.remove(); this.last = last; this.img.before(last); this.img.style.transition = 'none'; this.img.classList.add('away');
    this.put(h); await this.img.decode().catch(() => undefined); if (mine !== this.timer) return;
    void this.img.offsetWidth; this.img.style.transition = ''; this.img.classList.remove('away'); last.classList.add('gone'); // Read, or he would come up at once.
    setTimeout(() => last.remove(), SHARES); this.wait(club);
  }
}
