/** The name of the game, cut out of a concrete wall. Each letter is drawn on a 4 x 5 grid. */
const GLYPH: Record<string, string> = {
  P: '####|#..#|####|#...|#...', U: '#..#|#..#|#..#|#..#|####', R: '####|#..#|###.|#..#|#..#', E: '####|#...|###.|#...|####',
  B: '####|#..#|###.|#..#|####', T: '###|.#.|.#.|.#.|.#.', A: '####|#..#|####|#..#|#..#', L: '#...|#...|#...|#...|####', I: '#|#|#|#|#', S: '####|#...|####|...#|####', M: '#####|#.#.#|#.#.#|#.#.#|#.#.#',
};
/** Letters that need a cut corner to be read: outer contour first, then the holes. */
const HOLE: [number, number][] = [[1.1, 2.75], [2.9, 2.75], [2.9, 4], [1.1, 4]];
const CUT: Record<string, [number, number][][]> = {
  P: [[[0, 0], [1.1, 0], [1.1, 1.7], [3.3, 1.7], [4, 2.4], [4, 4.3], [3.3, 5], [0, 5]], HOLE],
  R: [[[0, 0], [1.1, 0], [1.1, 1.7], [1.55, 1.7], [2.7, 0], [4, 0], [2.95, 1.75], [4, 2.5], [4, 4.3], [3.3, 5], [0, 5]], HOLE],
  B: [[[0, 0], [3.4, 0], [4, 0.6], [4, 2.05], [3.5, 2.55], [4, 3.05], [4, 4.4], [3.4, 5], [0, 5]], [[1.1, 0.95], [2.9, 0.95], [2.9, 2.05], [1.1, 2.05]], [[1.1, 3.05], [2.9, 3.05], [2.9, 4.05], [1.1, 4.05]]],
};
/** One word as an SVG path, and its width. */
function word(text: string, top: number, sx: number, sy: number): [string, number] {
  let x = 0, d = '';
  for (const ch of text) {
    const rows = GLYPH[ch].split('|'), at = x;
    // The holes turn the other way round, so that they stay empty.
    if (CUT[ch]) CUT[ch].forEach((l, n) => { d += `M${(n ? [...l].reverse() : l).map(([a, b]) => `${((at + a) * sx).toFixed(2)} ${(top + (5 - b) * sy).toFixed(2)}`).join('L')}Z`; });
    // One block per run, a hair taller than its row: no seam between two rows.
    else rows.forEach((row, j) => { for (const run of row.matchAll(/#+/g)) { const l = ((at + run.index) * sx).toFixed(2), r = ((at + run.index + run[0].length) * sx).toFixed(2), y = top + j * sy; d += `M${l} ${y.toFixed(2)}V${(y + sy + (j < 4 ? 0.2 : 0)).toFixed(2)}H${r}V${y.toFixed(2)}Z`; } });
    x += rows[0].length + 0.42;
  }
  return [d, (x - 0.42) * sx];
}
/** PURE over BRUTALISM, cut to the same width: a hole with furnace light at the bottom of it. */
export function carving(): string {
  const [low, width] = word('BRUTALISM', 6.75, 1, 1.12), [top] = word('PURE', 0, width / word('PURE', 0, 1, 1)[1], 1.25);
  return `<svg viewBox="0 0 ${width.toFixed(2)} 12.38" preserveAspectRatio="none" aria-hidden="true"><defs>
    <linearGradient id="fire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0a0a"/><stop offset=".55" stop-color="#1b0f07"/><stop offset="1" stop-color="#a8500a"/></linearGradient>
    <filter id="depth" x="-5%" y="-5%" width="110%" height="110%"><feOffset in="SourceAlpha" dx=".22" dy=".3" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feFlood flood-color="#4b4641"/><feComposite in2="e" operator="in" result="w"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="w"/></feMerge></filter>
  </defs><path fill="url(#fire)" filter="url(#depth)" d="${top}${low}"/></svg>`;
}
