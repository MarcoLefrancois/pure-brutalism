# Plan: The manager's orders (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-26 (« Code tout le plan »).

One plan, on the branch `manager-watch`, which already carries WATCH with the bench.

## Files that change
- `[MODIFY]` `src/core/match.ts`: the order of each team, absent by default, and what pressing costs.
- `[MODIFY]` `src/core/ai.ts`: the order laid over the style of the club, and how a team falls back.
- `[MODIFY]` `src/game/main.ts`: keys, gamepad and display.
- `[MODIFY]` `index.html` and `src/game/style.css`: the two orders on screen, buttons on a phone.
- `[NEW]` `tests/orders.test.ts`: R1 to R9.
- `[MODIFY]` `CHANGELOG.md`: only when published.

## Order of work
1. **Catch up with `main`** (R8), and put these documents here.
2. **PRESS HIGH, from the key to the floor** (R1, R2, R3, R4, R6, R7, R8, R9, R10). A click of the mouse on the floor gives no order. *proposed*
3. **FALL BACK** (R2, R5, R9, R10).
4. **Measure the real code** (R11, R12). If a threshold fails, stop and tell Marco before touching a figure. **Done on 2026-12-26**: FALL BACK narrowly misses both its thresholds; Marco: « Le garder tel quel » (C1 of the spec).
5. **Phone and gamepad** (R9, R10). Deviation: done before the end of step 4, while the measure was running.
6. **Check** (R1 to R10): `npm run check`, then the browser, on a computer and at the size of a phone.
7. **Marco tries it** (R13), locally. **Done on 2026-12-26**: « Je les garde » (I keep them).
8. **Publish**, only on Marco's word.

## Risks
- **Riskiest step: 2.** It touches the tick of every match. Guard: nothing runs without an order, and the 200 reference matches prove it.
- **Falling back may fail its measure.** Guard: step 4 comes before phone and gamepad.
- **A key held down.** Guard: one change a press.
- **Set aside: swapping the squad to change its style**, as the trials did. Two objects for one team would end up disagreeing.

## Proof
- **R1 to R7, R9**: `npx vitest run tests/orders.test.ts`; the browser for the screen and the phone. A real gamepad is left to Marco.
- **R8**: `npx vitest run tests/baseline`; `matches.json` unchanged in `git diff`.
- **R10**: pictures on a computer and at the size of a phone.
- **R11, R12**: a measure on the real code, kept with Marco's analysis files.
- **R13**: Marco's answer, quoted in the intent.

## Anti-rationalization table
| Excuse | Reality and guard |
| :---- | :---- |
| "It has been measured already" | On a throwaway copy, with another mechanism. Step 4 does it again. |
| "A reference match moved, record it again" | Never. A rule runs without an order: fix the code. |
| "The tests pass, so the order shows" | No test looks at the screen. Pictures are required (R10). |
