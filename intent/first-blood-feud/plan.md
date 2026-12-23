# Plan: The Season, first Blood Feud (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-22 ("Yes, code").

## Files that change
- `src/core/story.ts` [NEW]: the rules of the story (report, severity, rival, promo, gauges, lineups, verdict, newspaper headline). No screen, no sound.
- `src/core/squads.ts` [MODIFY]: the 21 names; a player can carry an "injured" mark.
- `src/core/match.ts` [MODIFY]: optional match conditions (rival and cadence, breath, Link-Up cost, injury risk).
- `src/core/links.ts`, `src/core/combos.ts` [MODIFY]: the cost of a Link-Up is read per team.
- `src/core/ai.ts` [MODIFY]: the rival's hunt, and the same Link-Up cost for the AI.
- `src/core/coach.ts` [MODIFY]: their bench does not take the rival off because he is tired.
- `src/game/story.ts` [NEW]: the screen between matches, the outcome, the save.
- `src/game/main.ts`, `src/game/menu.ts`, `src/game/screens.ts`, `index.html`, `src/game/style.css` [MODIFY]: the menu entry, the sequence, the rival's name and close-up.
- `tests/story.test.ts` [NEW], `tests/match.test.ts` [MODIFY]: the proofs.
- `tests/baseline.json` [NEW]: the fingerprint of 200 simple matches, taken before any change.

## Order of work
1. **The fingerprint first** (R14): play 200 simple matches with the current engine and keep their exact result in `tests/baseline.json` [NEW]. Everything that follows must reproduce it.
2. **The names** (R12): `squads.ts` [MODIFY], then a check by eye on the shirts, on the bench and in the announcements.
3. **The thin thread, end to end** (R1, R2, R5, R6, R9, R11): menu, match 1, report, choice of tone, match 2 with the hunt, verdict. Plain screen, with no absent injured and no gauges: fixed cadence of 10 seconds, 25 for a Tank (measured: at 10 seconds, a Tank costs 15 to 19 points of wins, against 8 allowed). `story.ts` [NEW], `ai.ts` and `match.ts` [MODIFY].
4. **Marco's first trial** (R9): can the hunt be felt, and is it fair? The cadence is corrected here, before building the rest. *Reserved for Marco.*
5. **The injured** (R3, R4): severity, "Rest" or "Play hurt", substitutes, relief of the absent rival, promise passed to Ramsden.
6. **The gauges** (R7, R8): Crowd Hype and Heat, their effects, the cadence according to Heat.
7. **The staging** (R10, R11): name above the rival, close-up at kick-off, newspaper headline.
8. **Resuming** (R13): save, "Continue", unreadable save ignored.
9. **The final measurement** (R14): 1,000 matches per level, with and without the hunt, then a full run in the browser.
10. **Marco's validation**, then merge into `main` and push to `MarcoLefrancois/pure-brutalism` (public). *Approval reserved for Marco.* Changed on 2026-12-22 at his request: "I would like to send my game to github"; the plan said "no push".

## Changes agreed on the way
- **Aggressive promise** (R6): take out the named rival, rather than any player; with no injury in match 1, "one of theirs" stays. Measured: the old one was kept without aiming for it in 72 to 95% of stories, the new one in 27 to 45%. Marco, 2026-12-22: "Yes, the named rival".
- **Cadence of a Tank** (R9): 35 to 25 seconds instead of 14 to 7, otherwise he undoes the balance (R14).
- **Final measurement** (R14): 1,050 stories per level; wins without and with the hunt: 89.9 / 87.7%, 49.7 / 48.6%, 9.9 / 8.2%.
- **Validation**: "I validate the Blood Feud" (Marco, 2026-12-22).

## Risks
- **Riskiest step**: number 3, because the hunt can annoy or break the balance. Hence the trial as early as step 4.
- **The engine's randomness**: a single extra draw in the simple match changes all its results. Severity is therefore drawn in the story, after the match, and the hunt draws nothing when there is no rival.
- **An injured player changes name during play**: his substitute takes his slot, so the report notes the name at the moment of the injury, not at the end.
- **The R key**: in the story, it restarts the current match. A bad match 1 can therefore be replayed; accepted for this slice.
- **Option set aside**: giving the rival more speed or strength. Easier to feel, but contrary to R9.
- **Option set aside**: playing match 2 with the whole opposing team more aggressive. You chose one specific man.

## Proof
- R1: browser, with keyboard and mouse; the gamepad goes through the same list code, real trial by Marco.
- R2: `tests/story.test.ts`, a simulated match whose report equals the events counted separately.
- R3: test, 10,000 draws give 65% light injuries within 2 points; a seriously injured player is never lined up.
- R4: test, a weakened player starts at 60 energy and carries 10 points of risk; there are always nine players, even with five injured.
- R5: test, one line per case: culprit present, culprit absent, avenger, avenger absent, Aggressive, nobody.
- R6: test, each promise kept and broken, with the gains and losses of the spec's table.
- R7: test, starting values, additions, bounds 0 and 100.
- R8: test, breath, cost and risk change at the threshold of 75, not before.
- R9: test and measurement, actual interval between two charges at 40 and at 100 Heat; the rival's speed and strength unchanged; wind-up present before each charge.
- R10: browser, captures in the Classic and Broadcast views.
- R11: browser, one kept verdict and one broken verdict.
- R12: test, 24 names, all different; browser for the shirts.
- R13: browser, quit then come back between matches and during match 2; test of a damaged save.
- R14: test, the 200 matches equal `tests/baseline.json`; measurement of 1,000 matches per level with the simulated person, gap of 8 points at most.
- **Overall acceptance**: types, tests and build pass, no error message in the browser, and Marco says whether his decisions changed match 2.

## Anti-rationalization table
| Excuse / Tempting shortcut | Reality & Guardrail |
| :---- | :---- |
| "The hunt works in simulation, the trial can wait." | The AI does not get annoyed. Step 4 blocks what follows. |
| "The win gap is 10 points, that is almost 8." | We lower the cadence and measure again; the threshold moves only if Marco says so. |
| "The fingerprint changed, I will regenerate it." | Forbidden: we find the extra draw or rule. |
| "The text says the promise counts, that is enough." | R8 and R9 must be measurable in the match. |
