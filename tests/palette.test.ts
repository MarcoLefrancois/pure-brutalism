import { describe, expect, it } from 'vitest';

/** The sheets of the full game. The flat versions and the listening page have a look of their own. */
const raw = import.meta.glob<string>('../src/game/*.css', { query: '?raw', import: 'default', eager: true });
const text = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k.split('/').pop()!, v.replace(/\/\*[^]*?\*\//g, '').replace(/url\([^)]*\)/g, '')]));
const sheets = Object.keys(text).filter((f) => !/^(retro|sounds)/.test(f)), read = (f: string): string => text[f]!;
const named = new Set([...sheets.flatMap((f) => [...read(f).matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]!))]);

/** Lettering drawn with its picture: the number on a shirt, a crest without its painting, the goal across the screen, the name of the rival, a score, the money of the club, the name and the mark of a man on his own face. */
const DRAWN = /\.p-man text$|\.frame span$|\.sphere > \.face\[data-club\]$|\.purse-hero strong$|#banner-big$|#foe h2$|\.own \.score strong$|^#card (h2|\.mark b)$/;

describe('the palette', () => {
  it('is really read', () => { expect(sheets.length).toBeGreaterThan(15); expect(read('palette.css')).toContain('--steel-0'); expect(read('style.css').length).toBeGreaterThan(50_000); });
  it('holds every colour: elsewhere, only pure white and black are written by hand', () => {
    const stray = sheets.filter((f) => f !== 'palette.css').flatMap((f) => [...read(f).matchAll(/:[^;{}]*?(#[0-9a-f]{3,8})\b(?=[^{}]*[;}])/gi)].map((m) => `${f} ${m[1]}`)).filter((x) => !/#(fff|000)[0-9a-f]?$|#(ffffff|000000)([0-9a-f]{2})?$/i.test(x));
    expect(stray).toEqual([]);
  });
  // `--team` is set by the match, on the page.
  it('never asks for a shade that does not exist', () => {
    const lost = sheets.flatMap((f) => [...read(f).matchAll(/var\(\s*(--(?:steel|red|blood|amber|cyan|green|rust|brass|clay|skin|lamp|neon|text|concrete|team)[\w-]*)\s*\)/g)].filter((m) => m[1] !== '--team' && !named.has(m[1]!)).map((m) => `${f} ${m[1]}`));
    expect(lost).toEqual([]);
  });
  it('closes every bracket it opens', () => {
    const open = sheets.flatMap((f) => read(f).split(/[;{}]/).filter((x) => x.split('(').length !== x.split(')').length).map((x) => `${f} ${x.trim().slice(0, 60)}`));
    expect(open).toEqual([]);
  });
});

describe('the sizes and the windows', () => {
  const words = sheets.filter((f) => !/^(type|palette|lettering)/.test(f));
  it('takes one of the six sizes, or a share of the parent', () => {
    const stray = words.flatMap((f) => [...read(f).matchAll(/([^{};]*)\{([^{}]*)\}/g)].flatMap(([, who, what]) => [...what!.matchAll(/(?:^|;)\s*font(?:-size)?\s*:\s*([^;]+)/g)].map((m) => m[1]!)
      .filter((v) => !/var\(--size-(label|text|button|subtitle|number|title)\)|\dem\b|\dcqw\b|^inherit|^0$/.test(v) && !DRAWN.test(who!.trim())).map((v) => `${f} ${who!.trim().slice(-50)}: ${v}`)));
    expect(stray).toEqual([]);
  });
  it('names its window: desk, tablet, phone or flat, with a limit or two more at most', () => {
    const branch = /^--(desk|tablet|phone|flat)( and \((min|max)-(width|height): \d+px\)){0,2}$/;
    const stray = sheets.flatMap((f) => [...read(f).matchAll(/@media ([^{]+)/g)].flatMap((m) => m[1]!.trim().split(/,\s*/)).filter((q) => !branch.test(q) && !/^\((prefers-reduced-motion: reduce|pointer: coarse)\)$/.test(q)).map((q) => `${f} ${q}`));
    expect(stray).toEqual([]);
  });
});
