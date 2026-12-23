import { expect, it } from 'vitest';
import { createMatch } from '../../src/core/match';
import { play } from '../../src/core/session';
import { ANVIL, ARCHETYPE, BOILERMEN, type Member, type Role, type Squad } from '../../src/core/squads';
import matches from './matches.json';

/** Recorded with the engine of The Match, before The Season touched it. If this fails, look for the extra rule or
 * the extra draw of chance: the file itself is never recorded again to make it pass. Four parts, to run side by side. */
/** The Boilermen as they lined up that day: Thackray and Boothroyd have traded roles since. */
const THEN: Record<number, Role> = { 3: 'Disruptor', 4: 'Enforcer' };
/** And every man had the numbers of his trade, nothing of his own. */
const plain = (s: Squad, roles: Record<number, Role> = {}): Squad => { const as = (q: Member): Member => { const role = roles[q.number] ?? q.role; return { ...q, role, attr: { ...ARCHETYPE[role] } }; }; return { ...s, members: s.members.map(as), bench: s.bench?.map(as) }; };
const then = plain(BOILERMEN, THEN), foe = plain(ANVIL);
export const same = (part: number) => it(`plays ordinary matches exactly as before, part ${part} of 4`, { timeout: 60_000 }, () => {
  const rows = matches.filter((_, i) => i % 4 === part - 1); expect(rows).toHaveLength(50);
  for (const row of rows) { const m = createMatch(row[0], [then, foe]); while (m.phase !== 'over') play(m); expect([row[0], ...m.score, ...m.goals, m.tick, m.rng]).toEqual(row); }
});
