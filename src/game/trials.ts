/** Sounds tried on the listening page only: the game does not play them, even kept. `beside`: the sound of the game each one is compared with. `db`: how loud it is made, its loudest tenth of a second, near that sound. The `file` stays out of the repository (`.verdicts/trial/`, never committed), and the row is not shown without it. `asked`: raised each time it is asked again. What Marco kept went to `lent.ts`. */
export interface Trial { id: string; beside: string; asked: number; db: number; file: string; name: string; like: string; last: number }
export const TRIAL_DIR = '/.verdicts/trial/';
export const TRIALS: readonly Trial[] = [
  { id: 'siren-oakhaven-b', beside: 'goal-oakhaven', asked: 1, db: -12, file: 'siren-oakhaven-b.mp3', name: 'Goal in Bunker 09, siren B', like: 'Two low pipes held like a chant, with nothing under them.', last: 3 },
];
