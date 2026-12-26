import type { Layout } from '../core/match';

/** The one arena with a floor of its own, a trial of 2026-12-26: a tight centre, for the club that closes space. */
const OWN: Record<string, Layout> = { ANVIL: 'tight' };
/** Where the pylons stand tonight. `home`: who receives. `other`: a season, a drill or a blind test, which all keep the usual floor. */
export const layoutOf = (home: string, other = false): Layout => (other ? 'usual' : OWN[home] ?? 'usual');
/** Said under the name of the arena before the match. Nothing on the usual floor. */
export const NOTICE: Record<Layout, string> = { usual: '', tight: 'THE PYLONS STAND CLOSE HERE' };
