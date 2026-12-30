import { describe, expect, it } from 'vitest';
import { TENTHS, saysOf } from '../src/game/options';
import { schooled } from '../src/game/front';
import page from '../src/game/main.ts?raw';

const shots = Object.keys(import.meta.glob('../public/settings/*.webp')).map((f) => f.split('/').pop());
describe('SETTINGS', () => {
  it('has a word for every setting, whatever its value', () => {
    const l = [...page.matchAll(/name: '([^']+)', group: '\w+', values: (?:\[([^\]]*)\])?/g)]; expect(l).toHaveLength(11);
    for (const [, name, values] of l) for (let i = 0; i < (values ? values.split(',').length : 1); i++) expect(saysOf(name!, i)[0], name).toBeTruthy();
  });
  it('says what the two dead zones do', () => { for (const n of ['Left dead zone', 'Right dead zone']) expect(saysOf(n, 3)[0]).toBeTruthy(); });
  it('goes from nothing to full in ten steps', () => { expect([TENTHS[0], TENTHS[10], TENTHS.length]).toEqual(['0', '10', 11]); });
  it('has its five views of the arena', () => { expect(shots.sort()).toEqual(['broadcast.webp', 'classic.webp', 'impact.webp', 'low.webp', 'side.webp']); });
});
describe('TRAINING on the title screen', () => { it('counts the drills', () => { expect([schooled(0, 5), schooled(2, 5), schooled(5, 5)]).toEqual(['Five short drills', '2 of 5 drills done', 'All done. The arena is yours']); }); });
