import type { Tune } from './music';

/** The music of the game as a match plays it, layer after layer, for the listening page. `when`: what has to happen, from `layersOf` and `songOf`. `like`: what is heard. */
export interface Tuned { id: string; name: string; when: string; like: string; tune: Tune; on: readonly boolean[] }
const of = (tune: Tune, song: string, night: string, [first, second]: readonly [layers: string, like: string][]): Tuned[] => ([
  ['base', first[0], 'From the start of the match to the first point, then whenever more than one goal (10 points) lies between the two clubs. Also at half time.', first[1]],
  ['guitar', second[0], 'Once somebody has scored, as long as one goal at most lies between the two clubs. From start to end in front of a full house.', second[1]],
  ['bass', 'with the bass', 'The last 20 seconds of the second half when the score is close, and the whole of overtime.', 'The bass comes in too: the whole song.'],
] satisfies [string, string, string, string][]).map(([id, layers, when, like], i) => ({ id: `${tune}-${id}`, name: `${song}: ${layers}`, when: `${night} ${when}`, like, tune, on: [true, i > 0, i > 1] }));
export const TUNED: readonly Tuned[] = [
  { id: 'title', name: 'The Cascade', when: 'The title screen, and nowhere else.', like: 'A voice opens it once, then it turns without words.', tune: 'title', on: [true] },
  { id: 'menu', name: 'Last Man Out', when: 'CAREER, and the choice of the two clubs for KICK OFF and WATCH.', like: 'The locker room after the shift: slow drums, bass and a guitar held back, without a word.', tune: 'menu', on: [true] },
  ...of('match', 'Gridlock', 'An ordinary match, every other one.', [['drums and machines', 'The base of the song, alone.'], ['with the guitars', 'The guitars come in over the base, in one second.']]),
  ...of('crane', 'Feed the Crane', 'An ordinary match, every other one.', [['drums alone', 'Only the drums.'], ['with the guitars and synths', 'Guitar and synths come in over the drums, in one second.']]),
  ...of('great', 'Meltdown Protocol', 'A Rivalry Night or the final.', [['drums alone', 'Only the drums.'], ['with the guitars and synths', 'Guitar, synths and brass come in over the drums, in one second.']]),
];
