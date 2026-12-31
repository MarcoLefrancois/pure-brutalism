import type { Input } from '../core/match';

/**
 * Classic View: straight down on a pitch that stands up, one goal at the top, one at the bottom, and it scrolls that way.
 * rows: metres seen from top to bottom. fov: narrow, so that nothing leans at the edges. lean: degrees off the vertical.
 * lead: metres shown ahead of the team on the ball. How much of the pitch each screen shows is in `VIEWS`; `rows` here is that of a computer.
 */
export const OVERHEAD = { rows: 33, fov: 20, lean: 10, lead: 2.5 };

/**
 * What Classic View shows on each kind of screen: the smaller the men are to the eye, the closer the picture. The kinds are those of formats.ts, and a television.
 * rows: metres from top to bottom. across: the least width shown, against `rows`.
 * end: how far from the centre the picture follows. More rows, sooner stopped: the goal at the top must clear the scoreboard.
 */
export const VIEWS = {
  /** A computer, a tablet lying down, a Steam Deck. */ desk: { rows: OVERHEAD.rows, across: 1.5, end: 21 },
  /** Seen from the couch. */ tv: { rows: OVERHEAD.rows, across: 1.5, end: 21 },
  /** A phone lying down. */ flat: { rows: 30, across: 1.5, end: 22 },
  /** A phone held upright sees almost the whole length: what counts is the width, 25 m. */ phone: { rows: 33, across: 0.764, end: 25 },
  /** A tablet held upright is over twice as wide in the hands: 33 m across, almost the whole width, and the picture slides 2 m at most to either wall. */ tablet: { rows: 33, across: 1, end: 21 },
};
export type Screen = keyof typeof VIEWS;
/** `touch`: the buttons are on the screen. `hand`: a phone or a tablet, even played with a gamepad. The limits are those of formats.ts. A narrow window on a computer stays a computer. */
export const screenOf = (width: number, height: number, on: { touch: boolean; hand: boolean; tv: boolean }): Screen =>
  on.tv ? 'tv' : !on.touch && !on.hand ? 'desk' : height > width ? (width > 700 ? 'tablet' : 'phone') : on.hand && height <= 480 ? 'flat' : 'desk';

/** Whether the men are small enough for a lighter body: on a phone, the camera all the way up. `above` runs from 0 to 1, and any close shot brings it down. */
export const speck = (screen: Screen, above: number): boolean => (screen === 'phone' || screen === 'flat') && above > 0.97;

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
