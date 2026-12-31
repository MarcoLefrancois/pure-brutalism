import { expect, it } from 'vitest';
import { ARENA, NO_INPUT } from '../src/core/match';
import { CAMERAS, keptCamera, liesDown, nextCamera, screenOf, turned, VIEWS } from '../src/game/overhead';

it('in Classic View the stick follows the picture: up runs at the far goal, right at the near wall', () => {
  expect(turned({ ...NO_INPUT, y: -1 })).toMatchObject({ x: 1, y: 0 });
  expect(turned({ ...NO_INPUT, x: 1 })).toMatchObject({ x: 0, y: 1 });
  expect(turned({ ...NO_INPUT, y: 1, fire: true })).toMatchObject({ x: -1, y: 0, fire: true });
});

it('the key goes through the three cameras and comes back', () => {
  expect(CAMERAS.map(nextCamera)).toEqual(['broadcast', 'side', 'classic']);
});

it('a camera is kept, and an older or broken save reads as it did', () => {
  expect(CAMERAS.map(keptCamera)).toEqual([...CAMERAS]);
  for (const v of [undefined, null, 'nonsense', 2]) expect(keptCamera(v)).toBe('classic');
});

it('the pitch lies down in Side View on a wide screen only', () => {
  expect(liesDown('side', 16 / 9)).toBe(true);
  expect(liesDown('side', 9 / 16)).toBe(false);
  expect(liesDown('classic', 16 / 9) || liesDown('broadcast', 16 / 9)).toBe(false);
});

it('each kind of screen has its own view', () => {
  const none = { touch: false, hand: false, tv: false }, thumbs = { touch: true, hand: true, tv: false }, pad = { ...thumbs, touch: false };
  expect(screenOf(1920, 1080, none)).toBe('desk');
  expect(screenOf(3440, 1440, none)).toBe('desk');
  expect(screenOf(1280, 800, none)).toBe('desk');
  expect(screenOf(915, 412, thumbs)).toBe('flat');
  expect(screenOf(412, 915, thumbs)).toBe('phone');
  expect(screenOf(1024, 768, thumbs)).toBe('desk');
  expect(screenOf(768, 1024, thumbs)).toBe('tablet');
  expect(screenOf(960, 540, { ...none, tv: true })).toBe('tv');
  // Played with a gamepad, a phone is as small.
  expect(screenOf(915, 412, pad)).toBe('flat');
  expect(screenOf(412, 915, pad)).toBe('phone');
  // A small window on a computer is no phone.
  expect(screenOf(915, 412, none)).toBe('desk');
  expect(screenOf(412, 915, none)).toBe('desk');
});

it('the goal at the top clears the scoreboard as much on every screen that shows the whole width', () => {
  // The back of the net, 32.5 m from the centre, stays an eighth of the picture or more under its top edge.
  for (const v of [VIEWS.desk, VIEWS.tv, VIEWS.flat]) expect((v.end + v.rows / 2 - 32.5) / v.rows).toBeGreaterThan(0.125);
});

it('an upright tablet shows almost the whole width, and the goal at the top clear of the board', () => {
  const { rows, across, end } = VIEWS.tablet, wide = rows * across;
  expect(wide).toBeGreaterThan(VIEWS.phone.rows * VIEWS.phone.across);
  // What is cut off on the sides stays small: the picture slides 2 m at most.
  expect(ARENA.halfY + 1.5 - wide / 2).toBeLessThanOrEqual(2);
  // The shape of the picture on real tablets, 4:3 to 10:16, with and without the bars of a browser and the strip of the thumbs, which makes it nearly square.
  for (const aspect of [1.03, 0.95, 0.81, 0.75, 0.7, 0.625]) { const high = wide / aspect; expect((end + high / 2 - 32.5) / high).toBeGreaterThan(0.125); }
});
