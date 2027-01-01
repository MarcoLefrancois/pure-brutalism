/** Sounds tried on the listening page only: the game does not play them, even kept. `beside`: the sound of the game each one is compared with. `db`: how loud it is made, its loudest tenth of a second, near that sound. The `file` stays out of the repository (`.verdicts/trial/`, never committed), and the row is not shown without it. `asked`: raised each time it is asked again. What Marco kept went to `lent.ts`. */
export interface Trial { id: string; beside: string; asked: number; db: number; file: string; name: string; like: string; last: number }
export const TRIAL_DIR = '/.verdicts/trial/';
export const TRIALS: readonly Trial[] = [
  { id: 'siren-rheinwerk-b', beside: 'goal-rheinwerk', asked: 1, db: -12, file: 'siren-rheinwerk-b.mp3', name: 'Goal in The Pendulum Hall, the other siren', like: 'Three low notes, each louder, as a mass that gathers way, then the whole chord.', last: 2.6 },
  { id: 'pendulum-alone', beside: 'pendulum', asked: 1, db: -33, file: 'pendulum-alone.wav', name: 'The pendulum, without the knocks of the stand', like: 'The same heavy steel that goes by every two seconds, and nothing between two passes.', last: 8 },
];
