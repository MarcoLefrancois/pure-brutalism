import { PLAYER_R, random, type Match, type Player } from './match';
import type { Attributes } from './squads';

/** What lies on the floor of a season match: credits for the club, and pieces of armour for one man. An ordinary match has neither. */

/** Each lasts until the man who wears it is first tackled. The plate takes the whole of that blow: no energy lost, nothing broken. */
export const PIECES = [
  { name: 'Bulwark Plate', gain: {}, says: 'Takes the next hit for him' },
  { name: 'Piston Greaves', gain: { SPD: 20, STA: 10 }, says: 'Faster until he is hit' },
  { name: 'Ram Gauntlets', gain: { POW: 20 }, says: 'Hits harder until he is hit' },
] as const satisfies readonly { name: string; gain: Partial<Attributes>; says: string }[];
export const BULWARK = 0, GREAVES = 1, GAUNTLETS = 2, COIN = -1;
/** Credits in one coin. */
export const COIN_WORTH = 100;
/** Six places, the same for both ends and both sides: they can be learnt. */
export const PLACES = [{ x: -9, y: -13 }, { x: 9, y: 13 }, { x: -9, y: 13 }, { x: 9, y: -13 }, { x: -21, y: 0 }, { x: 21, y: 0 }] as const;
/** Ticks: announcement, time on offer, first arrival and the gap that follows (plus a random part), for the coin then for the armour. */
export const LOOT = { arm: 40, stay: 720, first: [600, 240], gap: [2700, 1200], vary: 600, reach: 1 };
/** `kind`: COIN, or a piece. `place` -1: nothing there, `wait` until the next. */
export interface Item { kind: number; place: number; age: number; wait: number }
/** The coin first, then the armour. `coins`: false when credits are worth nothing any more. */
export interface Loot { coins: boolean; items: [Item, Item] }
export const stock = (coins: boolean): Loot => ({ coins, items: [0, 1].map((i) => ({ kind: COIN, place: -1, age: 0, wait: LOOT.first[i] })) as [Item, Item] });

/** The armour leaves him, wherever he is. */
export function shed(m: Match, p: Player): void {
  if (p.piece === undefined) return; const kind = p.piece; p.attr = p.bare!; p.piece = p.bare = undefined;
  m.events.push({ type: 'loot', move: 'lost', kind, x: p.x, y: p.y, team: p.team, by: p.id });
}
function don(p: Player, kind: number): void {
  const attr = { ...p.attr }; for (const [k, v] of Object.entries(PIECES[kind].gain)) attr[k as keyof Attributes] += v; p.bare = p.attr; p.attr = attr; p.piece = kind;
}
/** Called every tick of play. `order`: who is looked at first, turned round every tick. */
export function loot(m: Match, order: Player[]): void {
  const l = m.loot; if (!l) return;
  l.items.forEach((o, i) => {
    if (!i && !l.coins) return;
    const clear = () => { o.place = -1; o.wait = LOOT.gap[i] + Math.floor(random(m) * LOOT.vary); };
    if (o.place < 0) {
      if (--o.wait > 0) return; const other = l.items[1 - i].place, free = PLACES.map((_, k) => k).filter((k) => k !== other);
      o.kind = i ? Math.floor(random(m) * PIECES.length) : COIN; o.place = free[Math.floor(random(m) * free.length)]; o.age = -LOOT.arm; m.events.push({ type: 'loot', move: 'up', kind: o.kind, ...PLACES[o.place] }); return;
    }
    if (++o.age < 0) return; const { x, y } = PLACES[o.place];
    if (o.age > LOOT.stay) { m.events.push({ type: 'loot', move: 'gone', kind: o.kind, x, y }); clear(); return; }
    const p = order.find((q) => !q.out && q.mode === 'free' && (!i || q.piece === undefined) && (q.x - x) ** 2 + (q.y - y) ** 2 < (PLAYER_R + LOOT.reach) ** 2); if (!p) return;
    if (i) don(p, o.kind); m.events.push({ type: 'loot', move: 'taken', kind: o.kind, x, y, team: p.team, by: p.id }); clear();
  });
}
