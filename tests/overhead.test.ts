import { expect, it } from 'vitest';
import { NO_INPUT } from '../src/core/match';
import { turned } from '../src/game/overhead';

it('in Classic View the stick follows the picture: up runs at the far goal, right at the near wall', () => {
  expect(turned({ ...NO_INPUT, y: -1 })).toMatchObject({ x: 1, y: 0 });
  expect(turned({ ...NO_INPUT, x: 1 })).toMatchObject({ x: 0, y: 1 });
  expect(turned({ ...NO_INPUT, y: 1, fire: true })).toMatchObject({ x: -1, y: 0, fire: true });
});
