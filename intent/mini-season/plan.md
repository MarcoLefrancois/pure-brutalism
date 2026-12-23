# Plan: The Season, the mini-season (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-22 ("Yes, code").

## Files that change
- `src/core/season.ts` [NEW]: calendar, table, wear, injuries over several matches, proposed team, final, review, save. No screen, no sound.
- `src/core/squads.ts` [MODIFY]: Ironport, Vespera, two new strengths, optional starting energy per player.
- `src/core/match.ts` [MODIFY]: reads that energy; Iron Grip and Overdrive; optional extra time.
- `src/core/story.ts` [MODIFY]: the Blood Feud receives the opposing club instead of knowing only Anvil.
- `src/game/season.ts` [NEW]: screens for the table, the team sheet, the simulated match and the review.
- `src/game/simulate.ts`, `src/game/simulate.worker.ts` [NEW]: matches simulated off the display thread.
- `src/game/tale.ts`, `src/game/main.ts`, `src/game/menu.ts`, `src/game/screens.ts`, `index.html`, `src/game/style.css` [MODIFY]: SEASON entry, sequence, club names, taps on the phone.
- `src/game/stage.ts`, `src/game/crowd.ts` [MODIFY]: colours of the four clubs and dressing of the home club.
- `src/game/sculpt.ts`, `src/game/figure.ts` [MODIFY]: load only the match's two clubs, dress a player in repainted armour.
- `tools/sculpt/guests.py` [NEW] (planned under the name `repaint.py`), `src/game/houses.ts` [NEW]: the arena's dressing per club, `public/sculpt/*` [NEW]: the repainted armour, from the colour trial.
- `tests/season.test.ts` [NEW], `tests/story.test.ts`, `tests/match.test.ts` [MODIFY]: the proofs. `tests/baseline/*` does not change.

## Order of work
Each step ends with the types, all the tests, the build and a local commit.

1. **The season on paper** (R2, R3, R4, R5, R6): `src/core/season.ts` [NEW], the two clubs in `src/core/squads.ts` [MODIFY] without their strength, starting energy in `src/core/match.ts` [MODIFY]. A whole season is played in a test, with no screen.
2. **Measuring the wear** (R4): 200 simulated seasons. Target: average starting energy of at least 80, and no club under nine players. If the target is missed, correct the 40 and the 70, and tell Marco.
3. **The thin thread, end to end** (R1, R2, R3, R8, R9, R19): SEASON in the menu, table, Play or Simulate, match report, next match day, up to the sixth match. Proposed team by default, tinted armour with no sculpture. Simulation speed shown in development.
4. **The team sheet** (R5, R6, R7, R20): energy, injuries, swap in two taps, playing hurt.
5. **Marco's first trial** (R4, R7, R9): does fatigue change his choices, and is the simulation fast on his two phones? *Reserved for Marco; putting the trial online needs his approval.*
6. **The new clubs' playing style** (R10, R11, R12): Iron Grip and Overdrive, tuned by measuring every duel.
7. **The Blood Feud in the season** (R15): `src/core/story.ts` and `src/game/tale.ts` [MODIFY], club by club, before the return match. BLOOD FEUD leaves the menu only at this step, when the season really replaces it.
8. **The ending** (R16, R17, R18): final, extra time, champion without New Sheffield, review.
9. **The look** (R13, R14): purple and ochre armour, then the arena in the colours of the home club. Compare the four clubs in a match before painting the substitutes. Deviation: the substitutes are painted at the same time, because the same command produces them with no extra work; Marco's judgement of the four clubs therefore comes before going online.
10. **The stars** (R13): Marco generates the images of Vance and Reid from two prompts written by Claude; sculpture as soon as they arrive. This step stops no other. *Images reserved for Marco.*
11. **The final measurement** (R9, R12, R19, R20): duels, seasons, full run with the keyboard and at phone sizes, damaged saves.
12. **Marco's validation**, then merge into `main` and going online. *Approval reserved for Marco.*

    Measured on 2026-12-22, fresh seeds, 300 matches per duel:

    | Duel | Wins of the first | Wins of the second |
    | :---- | :---- | :---- |
    | New Sheffield, Anvil | 53.7% | 43.3% |
    | New Sheffield, Ironport | 64.3% | 32.3% |
    | New Sheffield, Vespera | 57.3% | 42.3% |
    | Anvil, Ironport | 53.0% | 46.0% |
    | Anvil, Vespera | 47.7% | 49.7% |
    | Ironport, Vespera | 49.0% | 49.3% |

    200 seasons: average starting energy of 83 to 85 from the third match day on, 2.41 injured per match, never more than three absent per club. Saves: 40,000 alterations, no crash. Full runs with the keyboard at 390 × 664 and 667 × 320, every button on the screen. Deviation found and corrected: the first meeting with a club froze the screen for 1 s during the simulation (R9), because a temporary body was built for each of the 12 players; it is now built only if it is used (`src/game/figure.ts`). Marco's two phones remain.

## Risks
- **Riskiest step**: number 7. `src/core/story.ts` mentions Anvil in the choice of the rival, the teams, the headlines and the save; one oversight would put an Anvil player at Ironport. A test will look, in every text produced, for a name foreign to the match.
- **The engine's randomness**: one extra draw in a simple match changes all its results. Energy, strengths and extra time draw nothing when they are absent; the 4 reference games prove it.
- **The fatigue spiral**: measured in step 2, before any screen.
- **Weight on a phone**: the player files already make 18 MB, all versions included. Load two clubs per match, never four.
- **Replaying a lost match**: quitting during a match makes it resume at kick-off, so a loss can be dodged. Accepted for this slice; once the match is over, the result is saved and the R key no longer restarts it.
- **Option set aside**: repainting in the browser. That would weigh down the phones' first display; the repainted files are prepared in advance.
- **Option set aside**: doing the armour first. It does not answer the question of the stage; the choices between matches do.

## Proof
- R1: browser, SEASON with keyboard, mouse and touch; resuming after a reload; KICK OFF unchanged.
- R2: test, each club plays six matches, two against each opponent, three at home.
- R3: test, one case per tie-break rule, in order.
- R4: test of the 40 and 70 gains and of the cap; measurement of 200 seasons.
- R5: test, a light injury misses one match or plays at 60 energy at most, a serious one misses two; 65% split over 10,000 draws, within 2 points.
- R6: test, nine players with five injured, and with the goalkeeper injured.
- R7: browser, accept with one tap, swap in two taps; test of the proposed team.
- R8: test, same seed, same result; the report equals the events of the match.
- R9: browser, the display goes on during the computation; time read by Marco on his two phones.
- R10: test, pass and catch change for 6 seconds after a clean save, not before nor after.
- R11: test, 8% speed for 4 seconds after an interception, not on a pass received from a teammate.
- R12: measurement, 300 matches for each of the six duels, in parallel; the reference matches stay identical.
- R13: captures of the four clubs in a match, Classic and Broadcast views; no trace of red on the two new ones.
- R14: captures of the arena in the colours of each club and of the final.
- R15: test, one culprit per opposing club; no name foreign to the match in the texts; browser, one promise kept and one broken.
- R16: test, the next point ends extra time; without a point, the first in the table wins.
- R17: test and browser, a season where New Sheffield finishes third.
- R18: test, every name and every figure in the review come from the matches played.
- R19: test of damaged saves; browser, quitting during a match and between two matches.
- R20: browser, every new screen at 390 × 664 and 667 × 320, every button on the screen.
- **Overall acceptance**: types, tests and build pass, no error in the browser, a full season played by Marco, and his answer to the question "Do the decisions between matches change the matches?".

## Anti-rationalization table
| Excuse / Tempting shortcut | Reality & Guardrail |
| :---- | :---- |
| "The reference matches changed, I will record them again" | The validated simple match would have changed. The file is never recorded again; we fix the code. |
| "200 seasons is long, 20 are enough" | 20 seasons leave too much to chance. Split the computation in parallel, keep 200. |
| "The simulation is fast on the workstation, so it is on a phone" | Nothing proves it. The measurement is done on the devices in step 5. |
| "One duel is at 74%, that is almost 70" | R12 is a threshold. We tune the club's strength or we ask Marco. |
| "I am waiting for the images of the stars" | The season must be playable without them. Repainted armour first. |
