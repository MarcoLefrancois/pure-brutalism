// @ts-expect-error no types for Node
import { parentPort, workerData } from 'node:worker_threads';
import { createMatch, faceOff } from '../src/core/match';
import { play } from '../src/core/session';
import { CLUBS } from '../src/core/squads';

/** One round of tests/balance.test.ts, away from the others: every club receives every other club once. Only the points go back, the verdict is given on all the rounds. */
const s = workerData as number, won = CLUBS.map(() => 0); let n = 0;
for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if (i !== j) { const m = faceOff(createMatch(90_000_00 + s * 100 + i * 6 + j, [CLUBS[i], CLUBS[j]])); while (m.phase !== 'over') play(m); const d = Math.sign(m.score[0] - m.score[1]); won[i] += (1 + d) / 2; won[j] += (1 - d) / 2; n++; }
parentPort!.postMessage({ won, n });
