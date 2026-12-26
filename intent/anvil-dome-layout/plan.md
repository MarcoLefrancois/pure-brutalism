# Plan: The Anvil Dome, the pilot layout (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-26 (« Code tout le plan »).

One plan, on the branch `anvil-dome-layout`.

## Files that change
- `[MODIFY]` `src/core/match.ts`: the two named layouts, the layout given when the match is created, and the places at the kickoff.
- `[NEW]` `src/game/layout.ts`: which layout for which mode and home club; a small rule apart, so that it can be tested.
- `[MODIFY]` `src/game/stage.ts`: move the four Pylons already built.
- `[MODIFY]` `src/game/main.ts`: choose the layout at each new match.
- `[MODIFY]` `src/core/watch-log.ts`: note the layout, and take it back to play a match again.
- `[MODIFY]` `src/game/versus.ts`, and `index.html` if a line is needed: the announcement under the name of the arena.
- `[MODIFY]` `src/game/houses.ts`: the comment « Plan, walls and rules never change », no longer true.
- `[NEW]` `tests/layout.test.ts`: R1 to R7 and R11.
- `[MODIFY]` `CHANGELOG.md`: at publication only.

## Order of work
1. **Prepare** (no R): Git identity, branch, these three documents, `npm run check` green before any change.
2. **Play on the tight layout** (R1, R2, R3, R4, R5, R6, R8), in one commit that can be played from end to end.
3. **Measure the real code** (R9, R10): 1,188 matches per layout. If either fails, stop and tell Marco. **Done on 2026-12-26**: 56.7 % of wins on the tight layout against 56.9 % on the usual one; no man stuck, 6 other anomalies for 11 allowed.
4. **Play again and announce** (R7, R11): « THE PYLONS STAND CLOSE HERE », under the name of the arena.
5. **Check** (R1 to R11): `npm run check`, then the browser.
6. **Marco's trial** (R12), locally. If it is no fun: 12 by 5, then 11 by 7, each measured again; then we stop.
7. **Publish**, on Marco's word only.

## Risks
- **The riskiest step is the second**: it touches the creation of the match, which the whole game uses. The usual layout is the default, and the 200 reference matches stand guard.
- **The kickoff**: moving men may change who contests the duel. Step 3 measures the real code.
- **A layout that leaks** into the season or the BLIND TEST: the choice lives in one place, with a test per mode.
- **Picture and rules that disagree**: the picture takes the places from the match, never from a copy.
- **Aetheris and Dusthaven** already have a man who starts against a Pylon on the usual layout. Left alone: correcting it would change existing matches (R2, R8).
- **Set aside**: deducing the layout from the club (the season would change); a free layout per arena (nothing asks for it before Marco's answer).

## Proof
- **R1**, **R2**, **R3**, **R4**, **R5**, **R7**, **R11**: `npx vitest run tests/layout.test.ts`.
- **R6**: in the browser, Krasnometal, another club, Krasnometal again, without reloading.
- **R8**: `npx vitest run tests/baseline`, and no change to `matches.json`.
- **R9**, **R10**: the measuring script kept with the working notes, on the real code.
- **R12**: Marco's answer, quoted in the intent.

## Anti-rationalization table
| Excuse / Tempting shortcut | Reality & guard |
| :---- | :---- |
| « The measure is already done » | It dates from before the kickoff rule. Step 3 does it again on the real code. |
| « 10 m is nearly the same, and more fun » | At 10 m Krasnometal wins 62 to 68 %. Every touch-up goes through R9. |
| « A reference match moved, let us record it again » | Never. The default layout has changed: correct the code. |
| « The tests pass, so the picture is right » | No test looks at the picture. Screenshots are required (R6). |
