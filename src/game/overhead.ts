import type { Input } from '../core/match';

/**
 * Classic View: straight down on a pitch that stands up, one goal at the top, one at the bottom, and it scrolls that way.
 * rows: metres seen from top to bottom. fov: narrow, so that nothing leans at the edges. lean: degrees off the vertical.
 * lead: metres shown ahead of the team on the ball. end: how far the picture follows, so that a goal clears the scoreboard.
 * phone: width shown against the height, on a phone held upright. It already sees almost the whole length: times rows, 25 m across. phoneEnd: its own `end`.
 */
export const OVERHEAD = { rows: 33, fov: 20, lean: 10, lead: 2.5, end: 21, phone: 0.764, phoneEnd: 25 };

/** On that screen up is the far goal (+x) and right is the near wall (+y): the stick follows the picture. */
export const turned = (i: Input): Input => ({ ...i, x: -i.y || 0, y: i.x, ...(i.aim && { aim: { ...i.aim, x: -i.aim.y || 0, y: i.aim.x } }) });

/** The cameras of a match, in the order the key turns them and SETTINGS lists them. */
export const CAMERAS = ['classic', 'broadcast', 'side'] as const;
export type Camera = (typeof CAMERAS)[number];
export const nextCamera = (v: Camera): Camera => CAMERAS[(CAMERAS.indexOf(v) + 1) % CAMERAS.length];
/** A save made before the third camera, or by nobody, reads as it always did. */
export const keptCamera = (v: unknown): Camera => CAMERAS.find((c) => c === v) ?? 'classic';
/** Side View: the pitch lies down, goals left and right. On an upright screen it stands, as the blind test does: it is then Classic View. */
export const liesDown = (v: Camera, aspect: number): boolean => v === 'side' && aspect > 1;
