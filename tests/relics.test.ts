import { expect, it } from 'vitest';
import { IMPLANTS, SECOND } from '../src/core/squads';

it('has a picture for every implant a man can leave behind', () => {
  const there = Object.keys(import.meta.glob('../public/relics/*.webp')).map((f) => f.split('/').pop()!.replace('.webp', ''));
  const asked = [...Object.values(IMPLANTS), ...Object.values(SECOND)].map((i) => i.name.toLowerCase().replace(/ /g, '-'));
  expect(asked.filter((n) => !there.includes(n))).toEqual([]);
});
