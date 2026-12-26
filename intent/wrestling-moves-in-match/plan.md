# Plan: Wrestling moves in the match (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-26 (« Code la tranche 1. J'accepte le plan ; étapes 1 à 5, puis tu essaies. Rien en ligne »).

Translated from the French notes. One plan, two slices, on the local branch `wrestling-moves` and its working copy, which already holds the trial page (commit `3384317`). The line numbers are those of 0.6.50 (`main` af604dd). Nothing under `src/core`.

## Files that change
- `[NEW]` `src/game/moves.ts`: the decision. A function without chance or picture is given the blow and the conditions, and answers the move or none. The numbers of R2 live there, in one place.
- `[MODIFY]` `src/game/wrestle.ts`: the gestures; the moves of the big nights in the second slice.
- `[MODIFY]` `src/game/figure.ts`: drop the words « on trial »; adjust the end of the tackler's gesture.
- `[MODIFY]` `src/game/main.ts`: decide at the tackle, pick the pose, mark the landing, clear everything at the kickoff and at a new match.
- `[MODIFY]` `src/game/audio.ts`: the landing sound goes from the trial page to the game, with distance.
- `[MODIFY]` `src/game/kept.ts`, `soundlist.ts`, `cues.ts`, `families.ts`: enter this sound in the lists of the game, which the tests compare.
- `[MODIFY]` `src/game/foundry.ts`: keep the chosen sound. The two others stay on the trial page until Marco chooses.
- `[MODIFY]` `src/game/wrestling.ts`: use the sound of the game, show an end wall, then the moves of the big nights.
- `[NEW]` `tests/moves.test.ts`; `[MODIFY]` `tests/wrestle.test.ts` and `tests/kept.test.ts`.
- `[NEW]` `intent/wrestling-moves-in-match/`: the intent, the specification and this plan, in English.
- `[MODIFY]` `README.md`, and `CHANGELOG.md` at publication only.

## Order of work

### First slice: the three moves
1. **Prepare** (no R). Check the personal Git identity and bring the branch level with `main`. Add the three documents in English. `npm run check` green before any change.
2. **Spear and Clothesline in the match, end to end** (R1, R2, R3, R6, R7, R8, R10, R11, R12, R13). One commit that can be played in KICK OFF:
   - the decision, with attributes and size;
   - the speed of the man is read before the blow, because the rules crush it at the tackle;
   - the tackler's gesture, cut as soon as the rules free him;
   - the landing sound, made before the match, so the picture does not freeze at the first move;
   - fewer sparks on a move seen from above;
   - no move in TRAINING, which is not a match. *proposed*
3. **Wall Crush** (R4, R9). The four walls, the mouths of the goals left out; then the move that injures, up to the crane.
4. **The season** (R2). The grudge, then the attitude and the man threatened, read in the season without writing in it.
5. **Measure and check** (R1 to R14). Count again over 210 matches with the real function, then R14. `npm run check`, then the game in the browser: KICK OFF, WATCH, BLIND TEST, a season match; Classic, Broadcast and Pro; pictures of the three moves. If R5 or R14 fails, stop and tell Marco.
6. **Marco's trial** (R19), locally: a few matches, one on his phone, and the choice of the sound. The agent counts the moves of these matches.
   - Yes: step 7.
   - Too many or too few: correct the starting force, measure again, a second trial.
   - No: the game keeps the present fall, and the branch stays local.
7. **Publish the first slice** (R19), reserved for Marco: only on his word, merge into `main`, version in `CHANGELOG.md`, push and put online.

### Second slice: the big nights
8. **Double Slam and The Receipt on the trial page** (R18). Marco looks at them. A refused move is touched up once, then dropped. *proposed*
9. **Bring them into the match** (R15, R16, R17). Recognise a Rivalry Night or a final, replace the fall of *The Guillotine*, give his move to the man of the grudge.
10. **Measure, check, try** (R13, R14, R19), as in steps 5 and 6, on a Rivalry Night and a final.
11. **Publish the second slice** (R19), reserved for Marco, as in step 7.

## Risks
- **Riskiest step: 2.** It touches the pose of every man in the display loop. Answer: without a move, the present path stays the same, line for line.
- **A move forgotten on a man.** A kickoff, a substitution or a new match in the middle of a move would leave a frozen pose. Answer: everything is cleared where the other display states are, and one trial cuts a move with a goal.
- **The man away from his true place.** During the Wall Crush, the picture holds the man against the wall. Answer: he is back at his true place 0.5 s after the wall, well before he gets up.
- **The gesture cut short** (C4). Answer: judge it in slow motion at step 5, then shorten the gesture.
- **Two camera effects at once.** A very heavy blow starts both the move and the Impact Cam. Answer: pictures of this case at step 5; the Impact Cam keeps its triggers.
- **Dismissed: deciding in `src/core`.** Easier to read, but the reference matches and the replays would be at stake.
- **Dismissed: delivering everything at once.** The second slice depends on moves Marco has not seen yet.

## Proof
Command of the tests: `npx vitest run tests/moves.test.ts tests/wrestle.test.ts`. The whole repository: `npm run check`.

- **R1**: test; a blow from behind, a blow too weak and a man still standing give no move.
- **R2**: test; one line per condition, just under and just at the force needed, then a case where they add up.
- **R3**: test; the six trades.
- **R4**: test; the four walls at 2.9 m and at 3.1 m, and the mouths of the two goals.
- **R5**: the count script of the French notes, on the real function; 3 to 5 moves a match over 210 matches.
- **R6**: test; the reaction asked of the crowd is stronger when the tackler is clearly smaller.
- **R7**: browser, in slow motion; the tackler runs again, pictures at 0.10, 0.15 and 0.25 s.
- **R8**: test; every move ends before the time on the ground does, and the picture is back at the place given by the rules.
- **R9**: browser; an injury caused during a move, pictures up to the crane.
- **R10**: `npx vitest run tests/kept.test.ts`, and a test: the sound of the tackle gets the same values as before, the landing one fades with distance.
- **R11**: pictures of the three moves seen from above, shown to Marco.
- **R12**: browser; KICK OFF, season and WATCH; no new line in SETTINGS.
- **R13**: `npx vitest run tests/baseline`, and `git diff main -- src/core tests/baseline` empty.
- **R14**: visible browser, same machine and same match replayed, three passes with moves and three without; 5% of the frames per second lost at most.
- **R15**: test; Rivalry Night and final yes, KICK OFF, WATCH and ordinary season match no.
- **R16**: test; a weak *Guillotine* on a big night gives a Double Slam, the same on an ordinary night does not.
- **R17**: test; the man of the grudge gives his move, and a Wall Crush near the wall.
- **R18**: Marco's answer on the trial page, quoted in the intent.
- **R19**: Marco's answer after each slice, quoted in the intent.

Overall: `npm run check` green, R5 and R14 held on the real code, and Marco's yes for each slice.

## Anti-rationalization table
| Excuse or shortcut | Reality and safeguard |
| :---- | :---- |
| « The count is already measured » | On a copy of the rule. Step 5 does it again with the real function. |
| « A small touch in `src/core` would simplify everything » | Never here. R13 forbids it, and `git diff` shows it. |
| « The trial page looked good, so will the match » | The page has two men only and a tackler who does not leave. Pictures in a match are required. |
| « The tests pass, the picture is fine » | No test looks at the picture. R7, R9 and R11 ask for pictures. |
| « While we are at it, the Double Slam now » | Not before Marco's yes on the first slice. |
