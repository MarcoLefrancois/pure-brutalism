# Plan: An AI agent plays a whole match (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-23 ("Yes, code").

A single plan, on the local branch `agent-match-trial`. Steps 1 to 4 are free. Two gates can stop the trial before any money is spent: the scripted player (step 2) and the replay (step 3).

## Files that change
- `src/core/orders.ts` [NEW]: the orders, and the inputs they become for a team.
- `src/core/match.ts` [MODIFY]: an optional mark that leaves the changes of a team to its orders (`src/core/match.ts:391`).
- `src/core/ai.ts` [MODIFY]: `go`, `keep`, `look` and `aimed` are exported; their content does not move.
- `src/agent/turns.ts` [NEW]: the turn loop, the match file, and playing a file again.
- `src/agent/scripts.ts` [NEW]: the naive script and the scripted player.
- `src/agent/prompt.ts` [NEW]: the state of the match as text, the prompt, and reading an answer.
- `src/agent/model.ts` [NEW]: the call to the gateway, the time limit and the spending limit.
- `src/agent/replay.ts` [NEW]: the replay and the agent's sentence.
- `src/game/main.ts` [MODIFY]: the entry to the replay, in development only (`src/game/main.ts:606`).
- `agent.mjs`, `agent.ts` [NEW]: the command, built like `lab.mjs:3`.
- `sheets/default.md`, `sheets/press-high.md`, `sheets/sit-deep.md` [NEW]: the three team sheets.
- `tests/orders.test.ts`, `tests/agent.test.ts` [NEW].
- `.gitignore` [MODIFY]: `matches/` and the spending total stay out of Git.
- `package.json`, `README.md` [MODIFY]: the `agent` command and how to use it.

## Order of work
1. **The orders** (R1, R2, R3, R4, R15) [NEW] [MODIFY]. A team obeys its orders inside a full match, keeper included, and the mark stops the automatic changes. Done when each order has its test and the baseline matches still replay identically.
2. **A free match, start to finish** (R5, R8, R9, R11) [NEW]. Turn loop, equal teams, match file, naive script, scripted player. The existing `Watcher` of `src/core/watch-log.ts:23` follows each match for statistics and stuck situations. **Gate**: the scripted player wins 5 out of 5 against the naive script, then 100 more matches give its real rate. If it fails, enrich the orders; at the second failure, stop and tell Marco.
3. **The replay** (R10, R15) [NEW] [MODIFY]. The scripted player's match plays in the real game with its sentences. **Gate**: Marco watches it and says whether to go on.
4. **The model, without a network** (R5, R6, R7, R12, R16) [NEW]. Prompt, team sheet, reading of answers, limits and spending total, all tested with a fake model that answers well, badly, late, or not at all.
5. **Marco's part** (R16): confirm that the Nmédia key may be used, and put it in the environment of the terminal. Claude neither reads nor asks for the key. Permission confirmed by Marco on 2026-12-23 ("Yes, it is allowed").
6. **The paid matches** (R12, R13, R14, R17). One tiny call per model to check its name and how its cost is read; one match per model; a forecast shown to Marco; then the series, the game's AI, the sheet test, and 2 seconds per turn, cut in the order of the spec if the forecast passes $10.
7. **The report** (R13, R14). Results, cost, time, refused orders and sheet comparison in Marco's project folder, with the best replay to watch. Marco decides about the league. Merging into `main`, pushing and publishing each wait for his word.

## Outcome, 2026-12-23
Steps 1 to 7 are done: 30 paid matches, $3.17, two models at 5 wins out of 5. The report is in Marco's project folder, `analyse/agent-match-trial-report.md`. Left to Marco: whether the replay is interesting to watch, the league, and merging this branch.

## Risks
- **Riskiest step: 2.** Orders that change every 3 seconds may not beat a script that reacts at every step. It comes early because it is free and can stop everything.
- **The keeper's reflexes use chance** (`src/core/ai.ts:266`), so the order in which players are computed matters. Playing a file again must go through exactly the same path as the first time.
- **The game's AI computes all 18 players** (`src/core/ai.ts:50`). It keeps doing so, and the inputs of a team with orders are then replaced: possession counters that the other side reads stay right.
- **Wrong colours in the replay**: armour is painted man by man, so the Boilermen's men came out in cyan on both sides. Changed on 2026-12-23: the red side takes the Anvil's names and numbers, and `main.ts` keeps its bodies as they were. Morozov then plays as a Striker with the build of a Tank.
- **The gateway tries again by itself**, twice by default, which would break the single attempt and could bill three times. Found on 2026-12-23: each call asks for no retry.
- **The spending total lives in the working copy** (`spending.log`): a new copy starts again at zero. The paid matches all run from this one.
- **Match files are tied to the build that played them**: since 480700e in `main`, each player has his own ratings. The files of this trial play again only from this branch before that commit is merged.
- **Other sessions change `main.ts`**: the entry to the replay stays a few lines, and `main` is merged into the branch before each gate.
- **Discarded**: a match server or MCP now (the league needs it, the trial does not); a memory of past turns (the cost would grow with each turn); asking a model for buttons 60 times per second.

## Proof
- **R1**: `npx vitest run tests/orders.test.ts`, one test per order, seen in the state of the match.
- **R2**: same file: the ball changes sides and the other plan applies on the next step.
- **R3**: same file: over a full match, an outfield player without orders never tackles, passes or shoots.
- **R4**: same file: the same orders given from the other end get mirrored inputs; the keeper throws after 180 steps.
- **R5**: `npx vitest run tests/agent.test.ts`: a turn every 120 or 180 steps of play and at each restart; the state reads the same from both ends.
- **R6**: same file: wrong order dropped alone, silent model, late model, both counted.
- **R7**: same file: a sheet of 301 words is refused; the match file carries the sheet.
- **R8**: same file: same men, same attributes, no synergy, ends swapped from one match to the next.
- **R9**: same file: ten match files played again give the same score, step count and draw of chance.
- **R10**: replay opened in the browser at full speed, sentence timed at 5 seconds or more, screenshot shown to Marco.
- **R11**: `npm run agent -- --player captain --foe naive --matches 5`, output shown.
- **R12**: `tests/agent.test.ts`: with $9.99 spent, no call leaves; a second run reads the total of the first.
- **R13**: the report lists 7 matches per model, or says which were cut and why.
- **R17**: `tests/agent.test.ts`: two fake models, each with its own sheet, and a file that plays again the same; the report lists the three duels.
- **R14**: the report puts the two sheets side by side on the same three seeds.
- **R15**: `npm run check` with `tests/baseline` untouched, then `npm run build` and a search of `dist` for the replay and runner markers, which must find nothing.
- **R16**: `tests/agent.test.ts`: the key appears in no output, error or match file; a search of the tracked files finds no gateway address.
- **Overall**: at least one model wins 5 out of 5 against the naive script, Marco finds the replay interesting, and the total stays under $10.

## Anti-rationalization table
| Excuse / Tentation de raccourci | Réalité & Garde-fou |
| :---- | :---- |
| "The scripted player almost passes, let's try a real model." | The gate is 5 out of 5. A model paid to use orders that cannot win teaches nothing. |
| "The naive script is too strong, let's slow it down." | It is the yardstick Marco accepted. Changing it goes back to him. |
| "Record the baseline again, the difference is tiny." | The file is never recorded again. A difference means that a rule changed. |
| "One more match, we are only slightly over." | The limit is checked before each call, in code, across runs. |
| "4 wins out of 5 is nearly a success." | The report says 4 out of 5, and that the threshold was not met. |
