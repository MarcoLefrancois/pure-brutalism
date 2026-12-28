import { SON, type Ended, type Plot, type Saga } from '../core/sagas';
import { FOUNDED } from '../core/season';
import { about } from '../core/women';
import type { Page } from './stories';

/** The words of the big stories. What they do is decided in core/sagas.ts. */
export const NAME: Record<Plot, string> = { son: 'THE CHOSEN SON' };
const TITLE: Record<Plot, string> = { son: 'The Chosen Son' };
const sign = (v: number) => `${v < 0 ? '−' : '+'}${Math.abs(v)}`;
/** How it begins. `won` and `lost`: what each end leaves. `warning`: something will happen, and nobody says what. */
export interface Herald { title: string; line: string; text: string; won: string; lost: string; warning: string }
export function herald(g: Saga): Herald {
  const n = g.name ?? '', of = (text: string) => about(n, text);
  return { title: `THE CITY HAS CHOSEN ${n.toUpperCase()}`, line: 'The story of your season.', text: of(`They paint his name on the bridges. Children wear his number. ${n} was born six streets from the arena, and this year the whole city plays through him.`),
    won: of(`${n} grows into it: ${sign(SON.gain)} for good in both numbers of his trade.`), lost: of(`He doubts, and learns half as fast all next season.`), warning: 'One morning this story will turn, and it will want an answer from you.' };
}
/** The morning it turns. */
export function turning(g: Saga, q: { role: string; age: number }): Page {
  const n = g.name ?? '', of = (text: string) => about(n, text);
  return { title: `${n.toUpperCase()} CANNOT SLEEP`, line: `${q.role}, ${q.age}. The whole city is on ${of('his')} back.`, text: of(`He has not eaten since yesterday. “They shout my name in the street, and I look behind me.” The papers want him on the floor tonight. He will do what you say.`),
    yes: { head: of('PROTECT HIM'), text: of(`Then he needs ${SON.need.yes} goals or men on the crane before your season ends.`), cost: of(`He misses ${SON.rest} matches, whoever you play.`) },
    no: { head: of('LET HIM FACE THEM'), text: of(`He plays on, and needs ${SON.need.no} goals or men on the crane before your season ends.`), cost: `The crowd waits for one mistake: Crowd Hype ${sign(SON.boo)} today.` } };
}
/** Where it stands, in a few words under the table. */
export function soFar(g: Saga, t?: [done: number, need: number]): string {
  if (g.end) return g.end === 'won' ? 'Answered the city' : g.end === 'lost' ? 'Never answered' : 'Cut short'; return t ? `${Math.min(...t)} of ${t[1]}` : 'Waiting for its turn';
}
/** How it ended, on the evening it did. */
export function finish(g: Saga): { title: string; text: string } {
  const n = g.name ?? '', of = (text: string) => about(n, text);
  return { title: NAME[g.plot], text: g.end === 'won' ? of(`He answered the city. ${sign(SON.gain)} for good in both numbers of his trade, and his name stays on the bridges.`) : g.end === 'lost' ? of(`They have painted over his name. He doubts, and learns half as fast all next season.`) : of(`${n} is not there to finish it. The story stops here, and leaves nothing behind.`) };
}
/** One line on his card. */
export const recall = (g: Saga): string => `${TITLE[g.plot]}, ${FOUNDED + g.year}: ${g.end === 'won' ? 'answered the city' : 'never answered the city'}`;
/** One line of the honours. */
export const engraved = (e: Ended): string => `${TITLE[e.plot]}${e.name ? `, ${e.name}` : ''}: ${e.end === 'won' ? 'won' : 'lost'}`;
