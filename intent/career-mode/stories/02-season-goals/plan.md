# Plan: the goals of the season (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-27 (« Je l'accepte »).

One plan, one version of the game. Branch `season-goals`. Translated from the French plan Marco accepted, and brought up to date with what was done.

## Files that change
- `src/core/goals.ts` [NEW]: the twelve kinds, their figures by level, the amounts, the draw and the judgement.
- `src/core/season.ts` [MODIFY]: an optional field `aims`; the draw at the start and in `next`; the pay beside the help; the check in `revive`; the goal in the line of honours.
- `src/core/air.ts` [MODIFY]: the crowd of a club that let it down starts at 35.
- `src/game/shelf.ts` [MODIFY]: added on the way. The honours are checked when they are read, so the goal had to be checked too.
- `src/game/season.ts`, `src/game/season.css` [MODIFY]: the choice, the line under the table, the winter report, the honours.
- `src/game/roster.ts` [MODIFY]: the words.
- `tests/goals.test.ts`, `tests/goals-screen.test.ts` [NEW]; `tests/climb.test.ts` [MODIFY]: it measures the help alone.
- `CHANGELOG.md` [MODIFY]: the note and the number.

## Order of work
1. **The rules alone** [NEW] (R2.1, R2.4, R2.6, R2.7, R2.8, R2.13, R2.16).
2. **In the career** [MODIFY] (R2.3, R2.5, R2.9, R2.12).
3. **The whole rule measured** (R2.15). The figures of the kinds may be set again, never the amounts nor the levels.
4. **The choice** [MODIFY] (R2.1, R2.2).
5. **The season and the winter** [MODIFY] (R2.5, R2.10, R2.11).
6. **The whole proof** (R2.12, R2.14).
7. **The version** [MODIFY].
8. **Merge and publication: only when Marco agrees.**

## Risks
- **Step most at risk: 2.** It touches the passage of the year and the saved game. The field is optional, and Marco's real career was opened again.
- **The offers are kept, not worked out again.** A purchase or the winter would change the draw.
- **An old career opened on its first day** does not say how many matches were won: it gets the goals of the middle level, that once.
- **A season under way without goals**: no club is paid nor counted as missing.
- **The final** does not count for the wins, the margins nor the crane.
- **"Finish 4th or better" sits on the limit** of R2.15: 40.2 % for 40 %, over 112 seasons.
- **Set aside: blocking in the rules.** The block is in the screen; tests and measures play seasons without a pick.

## Proof
- **R2.1, R2.3 to R2.9, R2.13, R2.16**: `goals.test.ts`.
- **R2.2, R2.10, R2.11**: `goals-screen.test.ts`, then on screen at 1280×720, 412×915 and 740×360, with a mouse, a keyboard and a simulated gamepad.
- **R2.12**: Marco's real career opens on day 7 the same as in 0.6.76, without goals, and gets three the next winter.
- **R2.14**: the full suite, `tests/baseline` untouched.
- **R2.15**: 1,061 seasons of clubs. The goals really picked:

| Wins last season | Careful | Fair | Bold |
| :--- | ---: | ---: | ---: |
| 2 or less | 27 of 36 | 25 of 37 | 15 of 39 |
| 3 | 33 of 48 | 21 of 39 | 7 of 35 |
| 4 or more | 213 of 281 | 143 of 270 | 55 of 276 |

  In new leagues the 5th and 6th stay there 36 % of the time, 39 % without goals. In Marco's simulated career, 84 %.

## Anti-rationalization table
| Excuse / Temptation | Reality and guard |
| :---- | :---- |
| "The goals about results are measured, the rest will follow." | The whole rule is simulated before the release. |
| "A figure is a little out, that is luck." | The number of seasons is written beside it. |
| "The screen works with a mouse." | Keyboard, gamepad and finger are tried too. |
