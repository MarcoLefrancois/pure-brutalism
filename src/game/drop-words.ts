import { DROP, type GameEvent } from '../core/match';

/** The ring that closes on the ball at the drop: where it ends, and where it comes from. In metres. */
export const RING = { mark: 0.84, from: 4.4 };
/** What is said of a drop to the person who played it. `off`: how far from the right moment he pressed. */
export const fate = (e: Extract<GameEvent, { type: 'drop' }>, off?: number): string => (e.move === 'loose' ? (off === undefined ? 'Nobody has it' : off < -DROP.early ? 'Too early' : 'Level') : e.move === 'won' && e.team === 0 ? (Math.abs(e.off) <= 2 ? 'Perfect' : 'Yours') : off === undefined ? 'No press' : off < -DROP.early ? 'Too early' : off < 0 ? 'Early' : off > 0 ? 'Late' : 'So close');
