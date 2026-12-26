import type { Order } from '../core/match';
import type { Act } from './bindings';

/** What the screen calls the two orders of the bench. */
export const ORDER_NAMES: Record<Order, string> = { press: 'Press high', fold: 'Fall back' };
/** The keys of a player are free while he only watches: SHOOT sends the team forward, PASS calls it back. */
export const ORDER_ACTS: Record<Order, Act> = { press: 'shoot', fold: 'pass' };
export const ORDERS = Object.keys(ORDER_ACTS) as Order[];
/** The order asked for, if any. `on`: is that act called for right now? */
export const orderOf = (on: (act: Act) => boolean): Order | undefined => ORDERS.find((o) => on(ORDER_ACTS[o]));
/** The button to write next to an order. The mouse gives none: a click on the floor would send eight men back by accident. */
export const codeOf = (codes: readonly string[]): string | undefined => codes.find((c) => !c.startsWith('Mouse'));
