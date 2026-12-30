import { expect, it } from 'vitest';
import { NO_INPUT } from '../src/core/match';
import { CAMERAS, keptCamera, liesDown, nextCamera, turned } from '../src/game/overhead';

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
