import type { Cast } from './foundry';
/**
 * The few sounds cut from the songs of the game, which Marco made with Suno (`tools/sounds/make.py`).
 * They take the place of the cast ones once loaded. Without the file the cast sound plays.
 * `gain` brings a recording up to the weight of the cast sound it replaces.
 */
export const SAMPLES: Partial<Record<Cast, { file: string; gain: number }>> = { buzzer: { file: 'buzzer.wav', gain: 1.45 }, second: { file: 'second.wav', gain: 1.45 } };
/** The blow for each of the last seconds, `left` from 5 to 1: a semitone higher each time, and louder. */
export const countdown = (left: number): { level: number; rate: number } => ({ level: 0.6 + 0.1 * (5 - left), rate: 2 ** ((5 - left) / 12) });
