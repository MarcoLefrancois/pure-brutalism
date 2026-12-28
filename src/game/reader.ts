/** Whatever is longer than its panel can be read without a mouse: arrows where no button is left that way, right stick, Page Up and Page Down. */
interface Panel { scrollTop: number; readonly scrollHeight: number; readonly clientHeight: number; readonly clientWidth: number }
/** A pixel or two is rounding, not something to read. */
const SPARE = 4;
/** Of the panels that do not fit, the one with the most room on the screen is the one being read. */
export const longest = <T extends Panel>(l: readonly T[]): T | undefined => l.filter((p) => p.clientHeight > 0 && p.scrollHeight > p.clientHeight + SPARE).sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0];
/** How far the right stick is pushed, from -1 to 1. A thumb resting on it reads nothing. */
export const pushed = (y = 0): number => (Math.abs(y) < 0.25 ? 0 : y);

/** The panel to read on this screen, if there is one. */
export function panelOf(root: HTMLElement): HTMLElement | undefined {
  return longest([root, ...root.querySelectorAll<HTMLElement>('*')].filter((e) => e.scrollHeight > e.clientHeight + SPARE && /auto|scroll/.test(getComputedStyle(e).overflowY) && e.checkVisibility({ visibilityProperty: true })));
}
/** Less than a page at a time: the last lines read stay in sight. */
export function turn(root: HTMLElement, way: 'up' | 'down', part = 0.4): void { const p = panelOf(root); if (p) p.scrollTop += (way === 'up' ? -1 : 1) * Math.max(80, p.clientHeight * part); }
/** The right stick held for that long: a page and a half a second, pushed all the way. */
export function glide(root: HTMLElement, y: number, ms: number): void { const p = panelOf(root); if (p) p.scrollTop += pushed(y) * p.clientHeight * 1.5 * (Math.min(ms, 100) / 1000); }
