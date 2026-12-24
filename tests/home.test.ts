import { describe, expect, it } from 'vitest';
import { DAYS, start } from '../src/core/season';
import { APPS, heroOf, inApp, pickClub, pickTheme, seasonTag } from '../src/game/home';

describe('home screen theme rotation', () => {
  it('picks randomly on first visit, then alternates on every return', () => {
    expect(pickTheme(undefined, () => 0.2)).toBe('poster');
    expect(pickTheme(undefined, () => 0.8)).toBe('steel');
    expect(pickTheme('poster')).toBe('steel');
    expect(pickTheme('steel')).toBe('poster');
  });
});

describe('home screen hero selection', () => {
  it('always shows the active season club star', () => {
    const s = start(42, 4);
    expect(pickClub(s, 4, () => 0)).toBe(4);
    expect(heroOf(4).src).toBe('./heroes/valkyrion.webp');
    expect(heroOf(4).shape).toBe('tall');
  });

  it('picks among all six clubs when no season is running and avoids repeating the previous star', () => {
    for (let prev = 0; prev < 6; prev++) {
      for (const r of [0, 0.2, 0.5, 0.99]) {
        const next = pickClub(undefined, prev as 0 | 1 | 2 | 3 | 4 | 5, () => r);
        expect(next).not.toBe(prev);
        expect(next).toBeGreaterThanOrEqual(0);
        expect(next).toBeLessThan(6);
      }
    }
  });

  it('maps every club to a hero image', () => {
    const seen = new Set<string>();
    for (let c = 0; c < 6; c++) {
      const h = heroOf(c as 0 | 1 | 2 | 3 | 4 | 5);
      expect(h.src.endsWith('.webp')).toBe(true);
      seen.add(h.src);
    }
    expect(seen.size).toBe(6);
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
