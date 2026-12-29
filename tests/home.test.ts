import { describe, expect, it } from 'vitest';
import { NEWEST, PLAYABLE } from '../src/core/invited';
import { DAYS, start } from '../src/core/season';
import page from '../index.html?raw';
import { APPS, heroOf, inApp, nextClub, pickClub, pickTheme, careerOf } from '../src/game/home';

const images = Object.keys(import.meta.glob('../public/heroes/*.webp'));
describe('home screen theme rotation', () => {
  it('picks randomly on first visit, then alternates on every return', () => {
    expect(pickTheme(undefined, () => 0.2)).toBe('poster');
    expect(pickTheme(undefined, () => 0.8)).toBe('steel');
    expect(pickTheme('poster')).toBe('steel');
    expect(pickTheme('steel')).toBe('poster');
  });
});

describe('home screen hero selection', () => {
  it('opens the game on the star of the newest club, season or not', () => {
    expect(pickClub(undefined)).toBe(NEWEST); expect(pickClub(start(42, 4))).toBe(NEWEST);
    expect(heroOf(NEWEST).alt).toBe('Ravok, Cyber Maniacs');
    expect(page).toContain(`src="${heroOf(NEWEST).src}"`); // The page loads him itself: nobody else flashes by before the game is ready.
  });

  it('shows the active season club star on every return', () => {
    const s = start(42, 4);
    expect(pickClub(s, 4)).toBe(4);
    expect(heroOf(4).src).toBe('./heroes/valkyrion.webp');
  });

  it('gives every star his turn, from the newest club back to the first, then starts again', () => {
    const turns = [NEWEST]; while (turns.length < PLAYABLE.length) turns.push(nextClub(turns[turns.length - 1]));
    expect(turns.slice(0, 3).map((c) => PLAYABLE[c].short)).toEqual(['MANIACS', 'OAKHAVEN', 'DUSTHAVEN']);
    expect(new Set(turns).size).toBe(PLAYABLE.length); expect(nextClub(turns[turns.length - 1])).toBe(NEWEST);
    expect(pickClub(undefined, NEWEST)).toBe(nextClub(NEWEST));
  });

  it('maps every club to a hero image', () => {
    const seen = new Set<string>();
    const painted = PLAYABLE.map((_, i) => i);
    for (const c of painted) {
      const h = heroOf(c);
      expect(images).toContain(`../public/${h.src.slice(2)}`);
      seen.add(h.src);
    }
    expect(seen.size).toBe(painted.length);
  });
});

describe('the way to the apps', () => {
  const at = (url: string) => inApp(new URL(url));
  it('is offered on the site and hidden inside the apps', () => {
    expect(at('https://marcolefrancois.github.io/pure-brutalism/')).toBe(false);
    expect(at('http://localhost:5175/')).toBe(false);
    expect(at('app://game/index.html')).toBe(true);
    expect(at('https://appassets.androidplatform.net/assets/game/index.html')).toBe(true);
  });

  it('leads to the latest release, whatever its number', () => { expect(APPS.endsWith('/releases/latest')).toBe(true); });
});

describe('the career on the title menu', () => {
  it('is absent without a career, then says the day, the clubs, the final and the end', () => {
    expect(careerOf(undefined)).toBeUndefined();
    const s = start(7, 0), said = () => careerOf(s)!;
    expect(said()).toEqual({ line: expect.stringMatching(/^Day 1\. Boilermen against [A-Z][a-z]+\.$/), me: 0, foe: expect.any(Number) }); expect(said().foe).not.toBe(0);
    s.day = 8; expect(said().line).toMatch(/^Day 9\. /);
    s.day = DAYS; expect(said().line).toMatch(/^The final\. /); if (said().foe === undefined) expect(said().line).toMatch(/, without you\.$/);
    s.day = DAYS + 1; expect(said()).toEqual({ line: 'Boilermen. The season is over.', me: 0 });
  });
});
