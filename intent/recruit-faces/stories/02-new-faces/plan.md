# Plan: new faces, and the age that marks them (from ../../intent.md and spec.md)
Status: accepted by Marco, 2026-12-27 (« Yes, begin »).

One plan, one version of the game, 0.6.74, on the branch `new-faces`. Steps 2 to 4 do not wait for the pictures. The texts that ask for the pictures are in the French notes.

## Files that change
- `tools/portraits/older.py` [NEW]: the script that makes a face older.
- `tools/portraits/bank.py` [MODIFY]: 36 faces and two ages.
- `src/core/faces.ts` [NEW]: who has which face in a career, and at what age.
- `src/game/bank.ts` [DELETE]: replaced by `src/core/faces.ts`.
- `src/game/versus.ts`, `card.ts`, `roster.ts`, `changes.ts`, `tale.ts`, `parts.ts` [MODIFY]: a picture is asked for with the season.
- `src/game/season.ts`, `main.ts`, `locker-room.ts`, `market.ts`, `sell.ts`, `terminal.ts` [MODIFY]: they pass the season on.
- `public/portraits/bank/` [NEW] [MODIFY]: 432 portraits.
- `tests/faces.test.ts` [NEW]; `tests/climb.test.ts`, `roster.test.ts`, `women.test.ts`, `geometry.test.ts`, `phantom.test.ts` [MODIFY].
- `CHANGELOG.md` [MODIFY].

## Order of work
1. **Four trial pictures, by Marco** (R2.1, R2.4), checked and made older before the 21 others.
2. **The script** [NEW] [MODIFY] (R2.2, R2.4).
3. **The choice of the face** [NEW] (R2.3, R2.5, R2.6, R2.7, R2.8, R2.9, R2.10, R2.12).
4. **The screens** [MODIFY] (R2.15): the season is compulsory, so that a forgotten screen does not compile.
5. **The portraits** [NEW] (R2.1, R2.2, R2.4, R2.13, R2.14), shown to Marco on one sheet.
6. **The whole proof** (R2.5, R2.11, R2.12, R2.15): the full suite, the screens at three sizes, an older career.
7. **The version** [MODIFY] (R2.11): the note says that recruits change face once.
8. **Merging, pushing, publishing and installing: on Marco's word only.**

Nothing is merged between steps 3 and 5: until the 432 portraits are there, one test fails on purpose.

## Risks
- **Pictures out of frame**: the greatest one. The script is told where the eyes and the mouth are, so a small shift can be taken.
- **Not enough free faces**: the country gives way first, then the skin of the father, never the rule against twins.
- **Way back**: one `git revert` for each step. Nothing is written in a save.

## Proof
- **R2.1, R2.5 to R2.9, R2.12**: `npx vitest run tests/faces.test.ts`.
- **R2.2, R2.4**: the sheet of the 36 faces at both ages, looked at by Marco.
- **R2.3**: the same tests: young at 29, marked at 30.
- **R2.6**, **R2.7**, **R2.8**: the same tests: each face followed from season to season, through choices and sales; the share of the country between 40% and 60%.
- **R2.10**: the same tests, with the list of `src/core/women.ts`.
- **R2.11**: a career saved in 0.6.73 opens.
- **R2.13**: the weight of `public/portraits/bank` against today's.
- **R2.14**: `git diff --stat main`: no other portrait touched.
- **R2.15**: the compiler, then the screens with a recruit over 30.
- **Accepted when**: the full suite and `npm run build` pass, the 200 reference matches have not moved, and Marco has seen the sheet and the screens.

## Anti-rationalization table
| Shortcut | Reality and safeguard |
| :---- | :---- |
| « The first pictures look good, no need to run the script. » | A few pixels put the folds in the wrong place. Each picture is made older and looked at up close. |
| « The measure without twins is done already. » | It came from a trial, without sales. It is made again on the real code. |

## What changed from the plan
- **The country**: with two faces of a build for each country, at most one recruit in three could have one. The faces of neighbouring countries count too: 43% to 51% by club, measured.
- **The skin of the father**: the first 72 portraits have nearly the same light, tanned skin. No table for each of them: a son never gets one of the three darkest faces.
- **Twins after a sale**: 43 teams of 1608 (2.7%), always the buyer's, never mine.
