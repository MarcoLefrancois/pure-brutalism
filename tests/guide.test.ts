import { describe, expect, it } from 'vitest';
import { PLAYABLE } from '../src/core/invited';
import { DRILLS } from '../src/core/training';
import { SHOWN } from '../src/game/guide';
import { drillOf, parts } from '../src/game/rules';
import source from '../src/game/guide.ts?raw';
import { PLAYS } from '../src/game/versus';

const files = Object.keys(import.meta.glob('../public/{rules,relics,ways,portraits,settings}/*.webp')).map((f) => f.replace('../public/', '')), all = parts();
describe('the page of HOW TO PLAY', () => {
  it('has a picture for each rule, and none too many', () => { expect(SHOWN).toHaveLength(all.length); all.forEach((p, i) => expect(Object.keys(SHOWN[i]).sort(), p.name).toEqual(p.rules.map((r) => r.name).sort())); });
  it('finds every picture it names', () => {
    const l = [...source.matchAll(/(scene|relics|ways|men)\(((?:\[?'[^)]*)?)\)/g)].flatMap(([, kind, args]) => (kind === 'men' ? [...args.matchAll(/\['([^']+)'/g)] : [...args.matchAll(/'([^']+)'/g)]).map(([, n]) => `${{ scene: 'rules', relics: 'relics', ways: 'ways', men: 'portraits' }[kind!]}/${n}.webp`));
    expect(l.length).toBeGreaterThan(25); for (const f of [...l, 'settings/impact.webp']) expect(files, f).toContain(f);
    for (const f of files.filter((q) => q.startsWith('rules/'))) expect(l, `${f} is shown nowhere`).toContain(f);
  });
  it('writes on a picture only a number its words give', () => {
    for (const p of all) for (const r of p.rules) { expect(r.tag, r.name).toBeTruthy(); expect(r.tag).not.toMatch(/undefined|NaN/); }
    const tag = (part: number, name: string) => all[part].rules.find((r) => r.name === name)!;
    expect(tag(0, 'The match').tag).toBe(tag(0, 'The match').points!.map((p) => p.worth).join(' · '));
    for (const [part, name] of [[0, 'Breakers'], [0, 'Overloads'], [1, 'Locker'], [2, 'Season goal'], [2, 'Rivals'], [2, 'Points to place'], [2, 'The terminal']] as const) { const r = tag(part, name); for (const n of r.tag.match(/[\d.,]*\d/g)!) expect(name === 'Points to place' && n === '2' ? r.says.replace('twice', '2') : r.says, name).toContain(n); }
    expect(tag(1, 'Two clubs').tag).toBe(`${PLAYABLE.length} clubs`); expect(PLAYS.BOILERMEN).toContain(tag(1, 'A way to play').tag.toLowerCase());
  });
  it('TRY IT opens the drill that teaches the rule', () => {
    const at = (part: number, name: string) => drillOf(all[part].rules.find((r) => r.name === name)!);
    expect(DRILLS[at(0, 'Breakers')].name).toBe('Wall breakers'); expect(DRILLS[at(0, 'Link-Ups')].name).toBe('Link-Up'); expect(at(3, 'Your pace')).toBe(-1); DRILLS.forEach((d, i) => expect(at(3, d.name)).toBe(i));
    for (const p of all) for (const r of p.rules) if (r.drill && r.drill !== 'next') expect(drillOf(r), r.name).toBeGreaterThanOrEqual(0);
    for (const r of [...all[1].rules, ...all[2].rules]) expect(r.drill, r.name).toBeUndefined();
  });
});
