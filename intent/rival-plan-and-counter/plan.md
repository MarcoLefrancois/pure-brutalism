# Plan: A rival's plan, and what beats it (from intent.md and spec.md)
Status: accepted by Marco Lefrancois, 2026-12-28 ("I accept, start").

One plan, one branch: `rival-plan-and-counter`. Nothing is published by this plan.

## Files that change
- `src/core/rival-plan.ts` [NEW] : whether a rival is under pressure, his plan of the night, what he was last seen playing.
- `src/core/tactics.ts` [MODIFY] : the two values of the counter, and one function that says whether a side presses right now.
- `src/core/match.ts` [MODIFY] : the chase, in the cost of pressing.
- `src/core/ai.ts` [MODIFY] : the price of Tempo, on one-timers and on passes.
- `src/core/season.ts` [MODIFY] : rivals walk out with their plan of the night, results keep both plans, plans count from the first day, old saves still open.
- `src/game/tactics-room.ts`, `src/game/rooms.css` [MODIFY] : the sheet, and the words of Tempo and Pack Press.
- `tests/rival-plan.test.ts` [NEW], `tests/tactics.test.ts` [MODIFY] : the proof below. Other tests are corrected only where a career now has plans from day one, each with its reason in the commit.
- `CHANGELOG.md` [MODIFY] : one version, in the player's words.
- In the private notes folder, under `analyse/`, outside this repository: the measuring scripts and their results.

## Order of work
1. **The league as it is** : measure the six clubs over whole seasons, before any change. It is the reference of R16.
2. **The mock-up of the sheet** : GAME PLAN at 1280×720, 412×915 and 915×412, in four states: seen in his usual plan, seen pressing, two defeats in a row, not seen yet. **Marco sees it before step 4.** Covers R5, R6, R7, R14.
3. **A rival who changes** [NEW] `rival-plan.ts`, [MODIFY] `season.ts` :
   - Pressure is read from the results of the season, in order: two defeats in a row bring it, two more end it (R1).
   - The night is drawn from the seed of the career, the season, the day and the club. It is computed each time and never saved (R2, R3).
   - `Result` keeps the plan of both sides, without the weekly session. `enter` writes mine as I walk out, `close` writes the others (R4).
   - A new career, a new season and an opened save receive the usual plan of my club when they have none (R12, R13). A single match never does, so its rival stays as he is (R15).
4. **The sheet** [MODIFY] `tactics-room.ts`, `rooms.css` : as drawn in step 2 and agreed. After this step a career shows a rival who changes, from end to end (R5, R6, R7, R14).
5. **The counter** [MODIFY] `tactics.ts`, `match.ts`, `ai.ts` :
   - One function answers "does this side press right now", behind or not, for both rules and both sides (R10, R11).
   - The chase multiplies the cost of pressing against Tempo, at 1.5 (1.75 was too strong, +9.8 ± 3.0; 1.3 too weak, +3.6 ± 2.0; 1.5 gives +6.6 ± 2.1). A club that presses by nature pays 15% of the extra (R8).
   - Against a side that does not press, Tempo strikes half as many one-timers and spreads its passes three times as wide. That gave it no price (+3.4 ± 3.0), so the side in Tempo also spends 10% more breath, accepted by Marco on 2026-12-28 (R9).
6. **Tuning** : about 2,300 pairs of matches per setting, which gives a margin near 3 points; then the values kept are measured once more on about 5,000 new pairs, for a margin near 2 points (R8, R9). The values are written down with their measure.
7. **The league again** : the seasons of step 1 on the same seeds, and the 27 plans of the six clubs against the 58% ceiling. A gap beyond R16 goes to Marco with a proposal; nothing is retuned in silence (R16).
8. **The words and the version** : GAME PLAN says what Tempo and Pack Press now cost, then `CHANGELOG.md`, `npm run check`, and the browser with the mouse, a phone size and the controller keys (R14).
9. **Marco plays** : two matches against a pressing rival, one in Balanced and one in Tempo. He says whether he felt it.
10. **Reserved to Marco** : the merge into `main`, the push and the publication. Each needs his word.

## Risks
- **The riskiest step is 3** : plans from the first day change every career, so matches replay differently from 0.6.84 on the same seed. Saved results do not change. Tests that hold exact scores of a career will move: each one is read before it is corrected.
- **Step 5 also touches matches outside a career** : only where a side plays Tempo from GAME PLAN. A match with no plan on either side must stay identical to the last number, and a test holds it.
- **Another branch is open** : `season-stories` also changes `src/core/season.ts` and `src/game/season.ts`. The rule of the rival lives in its own file to keep the common part small. Whoever merges second replays the checks. `main` has also moved since this branch began: it is brought in before step 1.
- **Vespera** : even at 15% of the chase it may fall. Step 7 shows it by itself.
- **PRESS HIGH from the bench** : it has its own price in energy, and does not count as pressing here. Counting it would widen this work.
- **Set aside** : saving tonight's plan in the career, because a save opened again could then disagree with the results; and sharper passes alone, because the trial gave +4.5 ± 3.8, not enough.

## Proof
| Requirement | Verified by |
| :---- | :---- |
| R1 | `tests/rival-plan.test.ts`: series of results, a draw in the middle, two more defeats |
| R2 | same file: share of pressing nights over 2,000 draws between 82% and 88%; formation and plan when behind untouched |
| R3 | same file: the same night read twice, and after `revive`, gives the same plan |
| R4 | same file: after `enter` and `close`, the three matches of the day hold two plans each, and they are those that walked out |
| R5 | same file for the last match and its day; the text of the sheet read in the page |
| R6 | same file: no kept plan gives the usual one, marked as not seen |
| R7 | same file, and the screen seen with two defeats |
| R8 | the measure of step 6: 5 to 8 points, margin 2; a test that the presser ends with less breath against Tempo |
| R9 | the measure of step 6: 0 to −3 points, margin 2 |
| R10 | `tests/tactics.test.ts`: a side that presses only when behind, at level score and behind |
| R11 | same file: both sides, and after `replan` |
| R12 | `tests/rival-plan.test.ts`: a new career has six plans and its rivals train on day one |
| R13 | same file: a career made by 0.6.84 opens, plays a day and is kept |
| R14 | screens at the three sizes with no scrolling, then mouse, finger and controller |
| R15 | `tests/friendly.test.ts` stays green; a single match shows no sheet |
| R16 | the tables of steps 1 and 7, side by side |

Accepted when `npm run check` is green, the tables of steps 6 and 7 are shown, and Marco has played his two matches.

## Anti-rationalization table
| Excuse / Tentation de raccourci | Réalité & Garde-fou |
| :---- | :---- |
| "The trial already gave +9, no need to measure again." | It was picked among several settings on the same matches, and 1.75 was never run. New seeds, margin 2. |
| "The exact scores in this test changed, update them all." | A changed score can hide a fault. Each one is explained in its commit. |
| "The sheet fits on my screen." | Three sizes and the controller, seen, not supposed. |
| "The simulation says it works." | It has no person in it, and my team-mates wait for my word to strike. Marco's two matches decide. |
| "Vespera is only one club." | It is met twice a season. Its line is read by itself in step 7. |
