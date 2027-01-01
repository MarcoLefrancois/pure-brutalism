import { describe, expect, it } from 'vitest';
import page from '../index.html?raw';
import board from '../src/game/board.css?raw';

describe('what the page declares', () => {
  it('names its icon, so that no browser goes looking for a favicon.ico that is not there', () => {
    const icon = page.match(/<link rel="icon" type="image\/png" sizes="192x192" href="\.\/([^"]+)">/)?.[1];
    expect(Object.keys(import.meta.glob('../public/icons/*.png'))).toContain(`../public/${icon}`);
  });
});

describe('the panel of the man I play', () => {
  it('lets a thumb through: it stands over the zone of the left stick', () => {
    expect(board).toMatch(/^#me \{[^}]*pointer-events: none;/m);
  });
});
