import { expect, it } from 'vitest';
import { createMatch } from '../../src/core/match';
import { play } from '../../src/core/session';
import { ANVIL, ARCHETYPE, BOILERMEN, type Role, type Squad } from '../../src/core/squads';
import matches from './matches.json';

/** Recorded with the engine of The Match, before The Season touched it. If this fails, look for the extra rule or
 * the extra draw of chance: the file itself is never recorded again to make it pass. Four parts, to run side by side. */
/** The Boilermen as they lined up that day: Thackray and Boothroyd have traded roles since. */
const THEN: Record<number, Role> = { 3: 'Disruptor', 4: 'Enforcer' };
const then: Squad = { ...BOILERMEN, members: BOILERMEN.members.map((q) => { const role = THEN[q.number]; return role ? { ...q, role, attr: { ...ARCHETYPE[role] } } : q; }) };
export const same = (part: number) => it(`plays ordinary matches exactly as before, part ${part} of 4`, { timeout: 60_000 }, () => {
  const rows = matches.filter((_, i) => i % 4 === part - 1); expect(rows).toHaveLength(50);
  for (const row of rows) { const m = createMatch(row[0], [then, ANVIL]); while (m.phase !== 'over') play(m); expect([row[0], ...m.score, ...m.goals, m.tick, m.rng]).toEqual(row); }
});
