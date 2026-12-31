import { describe, expect, it } from 'vitest';
import { NEWEST, PLAYABLE, RHEINWERK } from '../src/core/invited';
import { DAYS, start } from '../src/core/season';
import page from '../index.html?raw';
import { APPS, NAMES, NEXT_LOOK, THEMES, heroOf, inApp, nextClub, nextTheme, pickClub, themeOf, careerOf } from '../src/game/home';

const images = Object.keys(import.meta.glob('../public/heroes/*.webp'));
describe('home screen theme rotation', () => {
  it('gives every look its turn, then starts again', () => {
    const turns = [THEMES[0]]; while (turns.length < THEMES.length) turns.push(nextTheme(turns[turns.length - 1]));
    expect(turns).toEqual(['poster', 'crack', 'steel', 'ball', 'slab']); expect(nextTheme('slab')).toBe('poster');
  });

  it('starts from the look the page has put up, or from the first one', () => {
    expect(themeOf('ball')).toBe('ball'); expect(themeOf(undefined)).toBe('poster'); expect(themeOf('neon')).toBe('poster');
    expect(page).toContain(`getItem('${NEXT_LOOK}')`);
    const known = page.match(/\^\(([a-z|]+)\)\$/g)!.map((r) => r.slice(2, -2).split('|')); expect(known[0].sort()).toEqual([...THEMES].sort());
    expect(known[1]).toEqual(THEMES.filter((t) => NAMES[t] === `./names/${t}.webp`));
  });

  it('has a name for every look', () => {
    const names = Object.keys(import.meta.glob(['../public/name.webp', '../public/names/*.webp'])).map((f) => f.replace('../public/', './'));
    expect([...new Set(Object.values(NAMES))].sort()).toEqual(names.sort());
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
    /* Rheinwerk is on trial: its star has not been painted yet, and never comes to the title. */ const painted = PLAYABLE.filter((c) => c !== RHEINWERK); const turns = [NEWEST]; while (turns.length < painted.length) turns.push(nextClub(turns[turns.length - 1]));
    expect(turns.slice(0, 3).map((c) => PLAYABLE[c].short)).toEqual(['MANIACS', 'OAKHAVEN', 'DUSTHAVEN']);
    expect(new Set(turns).size).toBe(painted.length); expect(turns).not.toContain(PLAYABLE.indexOf(RHEINWERK)); expect(nextClub(turns[turns.length - 1])).toBe(NEWEST);
    expect(pickClub(undefined, NEWEST)).toBe(nextClub(NEWEST));
  });

  it('maps every club to a hero image', () => {
    const seen = new Set<string>();
    const painted = PLAYABLE.map((_, i) => i).filter((c) => PLAYABLE[c] !== RHEINWERK);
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
