# Plan: The Season, credits and locker room (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-22 ("Yes, code").

## Files that change
- `src/core/purse.ts` [NEW]: takings, prices, implants, free agents, purchases, rivals' choices. No screen, no sound.
- `src/core/season.ts` [MODIFY]: purse and roster in the season, list of men read from the season, rivals' purchases when the match day closes, save.
- `src/core/squads.ts` [MODIFY]: a man can carry an implant; the seven free agents.
- `src/core/match.ts` [MODIFY]: a player keeps the mention of his implant, for display only.
- `src/core/story.ts` [MODIFY]: a recruit in the starting nine, numbered 13 and up, is no longer taken for a substitute.
- `src/game/season.ts` [MODIFY]: receipt, announcement of opposing purchases, locker room, icon on the team sheet; names read from the roster.
- `src/game/main.ts`, `src/game/style.css` [MODIFY]: sequence, and the three screens of the mockup.
- `src/game/look.ts`, `src/game/figure.ts` [MODIFY]: the glow, set man by man.
- `src/game/sculpt.ts` [MODIFY]: who lends his body to each recruit, and one image per club.
- `tools/sculpt/guests.py` [MODIFY]: numbers 13 to 19, colours of the four clubs; `public/sculpt/*` [NEW]: thirteen images of recruits, in two sizes.
- `tests/purse.test.ts` [NEW], `tests/season.test.ts`, `tests/feud.test.ts` [MODIFY]: the proofs. `tests/baseline/*` does not change.

## Order of work
Everything is done on the local branch `locker-room`. Each step ends with the types, all the tests, the build and a local commit.

1. **The money on paper** (R1, R3, R4, R6, R7, R8, R9, R10, R16, R17, R20): `src/core/purse.ts` [NEW], `src/core/season.ts`, `src/core/squads.ts`, `src/core/match.ts` and `src/core/story.ts` [MODIFY]. The season roster first, with no purchase at all: every current test must pass as is. The purchases next.
2. **Weighing the purchases** (R18, R19): at least 1,000 simulated matches per case, same seeds, computations split in parallel. Tune the implants, the recruits' 6 points and the takings, never the prices 300, 600 and 900. After three tunings without reaching R18, stop and ask Marco.
3. **The full thread on screen** (R2, R5, R11, R12, R13, R21): receipt, announcement, locker room with the three expenses, icon. The recruits first wear the body made by the code, the one already used when an image is missing.
4. **The glow, on a single man** (R14): `src/game/look.ts` and `src/game/figure.ts` [MODIFY]. Mercer equipped, seen in Classic and in Broadcast. *Marco judges on an image before the other five implants.* If it cannot be seen, a ring on the floor replaces it and the spec is corrected in the same commit.
5. **The recruits' look** (R15): Corrigan first, in two colours, compared with his teammates in a match; then the other six. Painting in parallel, one working folder per image.
6. **The final measurement** (R16, R18, R19, R20, R21): fresh seeds, damaged saves, full seasons with the keyboard and at both phone sizes.
7. **Marco's validation**, then merge into `main` and going online for his two phones. *Approval reserved for Marco.*

## Risks
- **Riskiest step**: number 1. The fixed list of twelve men serves fatigue, injuries, the proposed team, the review and the save. One oversight would play a man who left, or wipe a season. The roster therefore changes alone, before the money.
- **Wiping a game in progress**: `revive` throws away the whole season if one value is missing. A season without a purse must be completed before it is checked. Proof: real saves from before credits, at each match day.
- **A man who left coming back in a text**: old results, top scorer and grudge keep his name; only the team and the press forget him. If he was the expected rival, the Blood Feud passes to his replacement, as today for an injured player.
- **The engine's randomness**: no extra draw in a match. The free agent and the rivals' purchases draw from the season's seed.
- **The shared glow**: two men who have the same body also share its glow value. It takes a setting per man, otherwise equipping one would light the other.
- **Weight on a phone**: a recruit's image is downloaded only if the man is in the match to be played.
- **Option set aside**: painting the recruits in the browser. The name and the colours are in the image, and it would slow the start of a match on phones.
- **Option set aside**: starting with the locker room screen. It would be beautiful before we know whether purchases change anything.

## Proof
- R1: test, a known match sheet gives every line and the total, for the winner, for the loser and in case of a draw.
- R2: test, the sum of the lines equals the total; browser, the receipt after a played match and a simulated match.
- R3: test, the same sheet pays the same, played or simulated, with or without New Sheffield.
- R4: test, 600 at the start, never below zero over 200 seasons, nothing passes to the next season.
- R5: browser, button present on all six match days and before the final, leaving without a purchase.
- R6: test, light injury ready and not weakened, serious one absent for one more match, second treatment refused.
- R7: test, only one per man, that of his role, attributes changed by the value in the table and nowhere else.
- R8: test, same free agent after a reload, goalkeeper impossible to replace, implant lost with the man who left, club always at twelve.
- R9: test, the opponent signs with 900 and does not sign with 899; never before the final.
- R10: test, the order of purchases on prepared clubs, and no purchase without money.
- R11: test, the announcement names every purchase of the day's opponent and none of another club; browser, a refusal followed by a signing.
- R12: browser, two taps, price and remainder displayed, with touch, keyboard and gamepad.
- R13: browser, the three reasons for refusal.
- R14: captures in a match, an equipped man beside one who is not, same body, Classic and Broadcast views.
- R15: sheet of the thirteen images, front and back; name and number legible.
- R16: test, reloading after each purchase gives the same purse; browser, closing the page right after a purchase.
- R17: test, seasons saved before credits, at each match day, go on at zero; 40,000 alterations with no crash.
- R18: measurement, win gap between 7 and 13 out of 100, at least 1,000 matches per case.
- R19: measurement, 0.7 to 1.3 purchases per club per match, over 200 seasons.
- R20: the reference matches of `tests/baseline`, identical.
- R21: browser, every new screen at 390 × 664 and 667 × 320, no button off the screen, text never cut off.
- **Overall acceptance**: types, tests and build pass, no error in the browser, a full season played by Marco, and his answer to the question "Do the decisions between matches change the matches?".

## Anti-rationalization table
| Excuse / Tempting shortcut | Reality & Guardrail |
| :---- | :---- |
| "The gap is 5 wins, that is almost 7" | R18 is a threshold. We tune the implants, or we ask Marco. |
| "300 matches are enough to see the gap" | The margin would be about 8 points, almost the whole effect sought. Keep 1,000 matches per case and the same seeds. |
| "Nobody has an old save" | The game is online and Marco's friends play. Test every match day. |
| "The glow shows well on the player's sheet" | It is judged in a match, seen from above. Captures with both cameras. |
| "A current test is in the way, I will adjust it" | The roster must first pass the current tests as is. |
| "All thirteen images at once will go faster" | A defect would be painted thirteen times. Corrigan first. |
