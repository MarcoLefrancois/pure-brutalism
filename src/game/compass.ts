/** Where a button stands on the screen. */
export interface Box { left: number; top: number; right: number; bottom: number }
export type Way = 'up' | 'down' | 'left' | 'right';

/** A phone leaves some buttons out: they are still in the page, without a size. */
const drawn = (b: Box): boolean => b.right > b.left && b.bottom > b.top;
/** The nearest box that way, straight ahead first: its place in the list, or -1. */
export function nearest(from: Box, to: readonly Box[], way: Way): number {
  // Measured from edge to edge: between centres, a wide button is far from the one right beside it. Centres only settle a tie.
  const flat = way === 'left' || way === 'right';
  return to.map((q, i) => {
    const on = { up: from.top - q.bottom, down: q.top - from.bottom, left: from.left - q.right, right: q.left - from.right }[way];
    const off = Math.max(0, flat ? Math.max(q.top - from.bottom, from.top - q.bottom) : Math.max(q.left - from.right, from.left - q.right)), tie = Math.abs(flat ? q.top + q.bottom - from.top - from.bottom : q.left + q.right - from.left - from.right) / 2;
    return { i, on: drawn(q) ? on : -Infinity, far: on + off * 2 + tie / 100 };
  }).filter((q) => q.on > -4).sort((p, q) => p.far - q.far)[0]?.i ?? -1;
}

/** The same, but left and right stay in their row, for a page laid out in rows: at the end of one, nothing. */
export function inRow(from: Box, to: readonly Box[], way: Way): number {
  return nearest(from, way === 'up' || way === 'down' ? to : to.map((q) => (Math.min(q.bottom, from.bottom) - Math.max(q.top, from.top) > 0 ? q : { left: 0, top: 0, right: 0, bottom: 0 })), way);
}

/**
 * How far the bar under a page must go down to come after it. A long page runs on behind its bar: taken where they stand,
 * the arrows would jump from one to the other over all that is hidden.
 */
export function below(page: readonly Box[], bar: readonly Box[]): number {
  const p = page.filter(drawn), b = bar.filter(drawn); return p.length && b.length ? Math.max(0, Math.max(...p.map((q) => q.bottom)) - Math.min(...b.map((q) => q.top))) : 0;
}
