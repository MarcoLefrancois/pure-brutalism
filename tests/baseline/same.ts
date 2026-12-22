import { expect, it } from 'vitest';
import { createMatch } from '../../src/core/match';
import { play } from '../../src/core/session';
import matches from './matches.json';

/** Recorded with the engine of The Match, before The Season touched it. If this fails, look for the extra rule or
 * the extra draw of chance: the file itself is never recorded again to make it pass. Four parts, to run side by side. */
export const same = (part: number) => it(`plays ordinary matches exactly as before, part ${part} of 4`, { timeout: 60_000 }, () => {
  const rows = matches.filter((_, i) => i % 4 === part - 1); expect(rows).toHaveLength(50);
  for (const row of rows) { const m = createMatch(row[0]); while (m.phase !== 'over') play(m); expect([row[0], ...m.score, ...m.goals, m.tick, m.rng]).toEqual(row); }
});
