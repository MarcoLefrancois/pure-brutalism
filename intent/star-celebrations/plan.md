# Plan: One celebration per star (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-26 (« Oui, code 1 à 4 »).

Translated from the French notes. One plan, three slices, on the local branch `star-celebrations` and its working copy. Marco's yes covers steps 1 to 4; step 5 is his. Line numbers are those of 0.6.51. Nothing under `src/core`.

## Files that change
- `[MODIFY]` `src/game/celebrate.ts`: the six ends, the arms of Cold Stare, the signatures, and the list from name to signature.
- `[NEW]` `src/game/acclaim.ts`: the decision, without picture or chance. Who celebrates after a goal, who celebrates a win, with which gesture, and for how long.
- `[MODIFY]` `src/game/figure.ts`: a knee on the floor, the force of a blow, the age of the gesture.
- `[MODIFY]` `src/game/spotlight.ts`: a length of the lamp given by the gesture; 1.8 s by default.
- `[NEW]` `src/game/props.ts`: load a prop with the club of its man, keep it hidden, put it away after the gesture.
- `[MODIFY]` `src/game/main.ts`: the gesture at the goal, the win, the camera, the skip button, and the reset at the kickoff and at a new match.
- `[MODIFY]` `src/game/celebrations.ts`: the trial page shows the six and the signatures, one at a time or together, then the scene of the win.
- `[NEW]` `tools/sculpt/props/`: the Sculta recipe of each prop and the script that writes it as `.bin`; `[NEW]` `public/props/*.bin`.
- `[MODIFY]` `src/game/audio.ts`, and the sound lists `kept.ts`, `soundlist.ts`, `cues.ts`, `families.ts` only if a new sound is needed.
- `[NEW]` `tests/acclaim.test.ts`; `[MODIFY]` `tests/celebration.test.ts`.
- `[NEW]` `intent/star-celebrations/`; `[MODIFY]` `README.md`, and `CHANGELOG.md` only at publication.

## Order of work

### First slice: the six, Mercer, Morozov and the win
1. **Prepare** (R19). Working copy and branch from `main`, lent sounds copied, Git identity checked, documents translated, `npm run check` green before any change.
2. **The six on the trial page** (R1, R2). An end of its own for each, then the crossed arms.
3. **Three Blows, without a prop** (R12, R15). Body, sparks and cracks only. It proves the knee on the floor.
4. **Blow the Valve, with the valve** (R12, R15, R16). The Sculta recipe, the prop on the bone, the steam. If the valve floats, the gesture stays without it. The length of the lamp (R10) came forward from step 6: a signature that ends in the dark cannot be judged.
5. **Marco's stop** (R12). He looks at the six and the two signatures on the trial page. No signature enters a match before his answer. A refused gesture is reworked once, then replaced.
6. **The goals in a match** (R3, R4, R10, R11, R17). The decision and its tests, the lamp, the sounds.
7. **The win in a match** (R5, R6, R7, R8, R9, R11). Camera, man on his feet, length, skip button, then the result.
8. **Measure and check** (R1 to R12, R15 to R19). `npm run check`, then the game in the browser: KICK OFF, WATCH, BLIND TEST, TRAINING, a season match won and one lost; Classic and Broadcast views; phone size. If R18 fails, stop and tell Marco.
9. **Marco's trial** (R20), on a computer and on his phone, locally.
10. **Publish the first slice** (R20), reserved to Marco: only on his word.

### Second slice: the season
11. **Reid, Vance, Lindqvist, Cruz on the trial page** (R13, R15, R16). The chain and the anchor for Reid. Marco's stop.
12. **In a match, measure, try** (R17, R18, R19, R20), as in steps 6 to 9. Lights Out gives the light back even when the scene is skipped.
13. **Publish** (R20), reserved to Marco.

### Third slice: the guests
14. **Sato, Takahashi, Kowalski, Miller on the trial page** (R14, R15, R16). The shovel for Kowalski. Marco's stop.
15. **In a match, measure, try** (R17, R18, R19, R20).
16. **Publish** (R20), reserved to Marco.

## Risks
- **Riskiest step: 7.** At the end of the match the rules have stopped, and the man may be on the floor or in the air. Answer: put him on his feet on the change of camera, and try an end of match during a tackle, a dive and a jump.
- **A forgotten state.** A skipped scene, a new match or a return to the menu could leave the arena dark or a prop in the air. Answer: everything is given back where the lamp is today, and one trial cuts each signature in the middle.
- **The knee on the floor.** The legs are solved from the feet; the knee may go through the floor. Answer: seen at step 3, before the valve.
- **The conflict with the wrestling moves.** Their second slice touches `figure.ts` and `main.ts`. Answer: do not open it before step 10, or bring `main` into this branch at once.
- **The stop seen on a simulated phone**: measured again on 2026-12-26 (C3). It comes once a run, mostly at a kickoff: 30 programs compiled at once, very probably when the game goes to low quality by itself. Nothing to do with the celebrations, so out of this plan. For R18, measure after that change.
- **Options put aside**: a `.glb` reader, about 15 kB more for three props; sculpting the bodies again, refused in the intent; a longer stop after a goal, forbidden by R19.

## Proof
Tests: `npx vitest run tests/acclaim.test.ts tests/celebration.test.ts`. The whole repository: `npm run check`.

- **R1**: test; the last poses of the six differ two by two, and a sheet of captures.
- **R2**: captures from the front and from the side, shown to Marco.
- **R3**: test; two goals in a row by the same man give his signature twice.
- **R4**: test; a man without a signature never repeats the gesture before, for the six trades.
- **R5**: test; the star of the winners, on my side then on the other; browser, a win and a loss.
- **R6**: test; star gone, then star without a signature, then no scorer.
- **R7**: test; a draw names nobody.
- **R8**: test; the deciding goal of the star does not play the scene again.
- **R9**: browser; length measured to the result, then the button pressed at 0.5 s and at 1 s.
- **R10**: test; the lamp holds to the end of a signature, and 1.8 s for one of the six.
- **R11**: test and browser; BLIND TEST and TRAINING.
- **R12**: Marco's answer on the trial page, quoted in the intent.
- **R13**: Marco's answer on the four signatures of the season, quoted in the intent.
- **R14**: Marco's answer on the four signatures of the guests, quoted in the intent.
- **R15**: test; at every instant a boot or a knee is on the floor, and the man has not moved.
- **R16**: test; weight of the file and number of triangles; browser, the prop is not asked for when its club does not play.
- **R17**: `npx vitest run tests/kept.test.ts`, then Marco's ear.
- **R18**: the smoothness script of the French notes, three runs before and three after on the same machine.
- **R19**: `npx vitest run tests/baseline`, and `git diff main -- src/core tests/baseline` empty.
- **R20**: Marco's answer after each slice, quoted in the intent.

Overall: `npm run check` green, R18 held on the real game, and Marco's yes for each slice.

## Anti-rationalization table
| Excuse / Tentation de raccourci | Réalité & Garde-fou |
| :---- | :---- |
| "The gesture is good on the page, it will be in a match" | The page has no pylon, no other man, no match camera. Captures in a match at step 8. |
| "The tests pass, so the picture is right" | No test looks at the picture. R2, R5 and R9 ask for the browser. |
| "A star seldom wins, the win can be tried later" | The scene is provoked: a set score, then the end of the match, both ways. |
| "While at it, Reid now" | Not before Marco's yes on the first slice. |
| "The simulated phone is enough" | Its numbers are noisy. Only Marco's trial counts for R20. |
