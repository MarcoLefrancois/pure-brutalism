import { describe, expect, it } from 'vitest';
import { CINDERFALL, NEWEST, PLAYABLE } from '../src/core/invited';
import { DAYS, start } from '../src/core/season';
import { APPS, heroOf, inApp, pickClub, pickTheme, seasonTag } from '../src/game/home';

const images = Object.keys(import.meta.glob('../public/{title.webp,heroes/*.webp}'));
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
    expect(heroOf(NEWEST).alt).toBe('Ren Takahashi, Aetheris Razors');
  });

  it('shows the active season club star on every return', () => {
    const s = start(42, 4);
    expect(pickClub(s, 4, () => 0)).toBe(4);
    expect(heroOf(4).src).toBe('./heroes/valkyrion.webp');
    expect(heroOf(4).shape).toBe('tall');
  });

  it('picks among every club when no season is running and avoids repeating the previous star', () => {
    for (let prev = 0; prev < PLAYABLE.length; prev++) {
      for (const r of [0, 0.2, 0.5, 0.99]) {
        const next = pickClub(undefined, prev, () => r);
        expect(next).not.toBe(prev);
        expect(next).toBeGreaterThanOrEqual(0);
        expect(next).toBeLessThan(PLAYABLE.length);
      }
    }
  });

  it('maps every club to a hero image', () => {
    const seen = new Set<string>();
    // Cinderfall is on trial: its star has not been painted yet, and never comes to the title.
    const painted = PLAYABLE.map((_, i) => i).filter((c) => PLAYABLE[c] !== CINDERFALL); for (let i = 0; i < 50; i++) expect(painted).toContain(pickClub(undefined, 0, () => i / 50));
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

describe('season tag on the title menu', () => {
  it('is absent without a season and tracks day, final and completion', () => {
    expect(seasonTag(undefined)).toBeUndefined();
    const s = start(7, 0);
    expect(seasonTag(s)).toBe('DAY 1 · BOILERMEN');
    s.day = 8;
    expect(seasonTag(s)).toBe('DAY 9 · BOILERMEN');
    s.day = DAYS;
    expect(seasonTag(s)).toBe('FINAL · BOILERMEN');
    s.day = DAYS + 1;
    expect(seasonTag(s)).toBe('COMPLETE · BOILERMEN');
  });
});
