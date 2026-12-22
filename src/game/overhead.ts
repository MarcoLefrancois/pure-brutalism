import type { Input } from '../core/match';

/**
 * Classic View: straight down on a pitch that stands up, one goal at the top, one at the bottom, and it scrolls that way.
 * rows: metres seen from top to bottom. fov: narrow, so that nothing leans at the edges. lean: degrees off the vertical.
 * lead: metres shown ahead of the team on the ball. end: how far the picture follows, so that a goal clears the scoreboard.
 * phone: width shown against the height, on a phone held upright.
 */
export const OVERHEAD = { rows: 24, fov: 20, lean: 10, lead: 2.5, end: 25, phone: 1.05 };

/** On that screen up is the far goal (+x) and right is the near wall (+y): the stick follows the picture. */
export const turned = (i: Input): Input => ({ ...i, x: -i.y || 0, y: i.x });
