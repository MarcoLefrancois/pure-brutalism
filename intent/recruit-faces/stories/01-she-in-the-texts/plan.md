# Plan: the game says she to the women (from ../../intent.md and spec.md)
Status: accepted by Marco, 2026-12-27 (« Yes, begin »).

One plan, one version of the game, 0.6.73, on the branch `recruit-faces`. The 285 texts are sorted one by one in the French notes: 131 to change, 147 that stay, 7 that are not texts.

## Files that change
- `src/core/women.ts` [NEW]: the list of the 68 women and the function that gives the right word.
- `src/game/bank.ts` [MODIFY]: the face follows the list, instead of deciding who is a woman.
- `src/game/card.ts`, `choices.ts`, `locker-room.ts`, `roster.ts`, `parts.ts` [MODIFY]: card, locker room and bench.
- `src/core/underworld.ts`, `src/game/market.ts`, `sell.ts`, `deals.ts`, `terminal.ts` [MODIFY]: press, market, sale and deals.
- `src/game/season.ts` [MODIFY]: season, winter, replacements and trophies.
- `src/game/stories.ts`, `tale.ts`, `evening.ts`, `halt.ts` [MODIFY]: stories, rival, evening and end of a match.
- `tests/women.test.ts` [NEW]: the list, the faces, the texts and the automatic check.
- `CHANGELOG.md` [MODIFY]: the version. No other file holds its number.

## Order of work
1. **Who is a woman** (R1.1, R1.7, R1.10): freeze the face of every recruit in a test, write the list, make `bank.ts` follow it.
2. **The right word** (R1.2, R1.7): `about(name, sentence)`.
3. **Card, locker room and bench** (R1.2, R1.8).
4. **Market, sale, deals and press** (R1.2, R1.3): when one player hunts another, the word follows the hunted.
5. **Season and winter** (R1.2, R1.3, R1.4, R1.5).
6. **Stories and titles** (R1.2, R1.3, R1.4, R1.5).
7. **The automatic check** (R1.6, R1.9): it reads the whole code; a sentence with he that goes neither through `about` nor in the list of general texts fails.
8. **The whole proof** (R1.8, R1.10): full suite, then the screens with a woman at 1280×720, 412×915 and 740×360.
9. **The version**: `CHANGELOG.md`.
10. **Merge, push, publication and installation: only when Marco says so.**

## What went otherwise
- Steps 1 and 2 share a commit, and so do 5, 6 and 7: the check of step 7 found seven places the first pass had missed, in the season and the locker room, and they were corrected with it.
- The tests of the texts came with step 7, not before each step. The check was then seen failing: on those seven places, and on a fault added on purpose.
- The French plan expected the number of the version in `package.json` too: only `CHANGELOG.md` holds it.

## Risks
- **Two people in a sentence**: the word follows the one spoken of, not the first one named. The mentor, the hunt and the press have a test in both directions.
- **Another branch changes `season.ts` and `locker-room.ts` too**: the first one merged makes the other catch up.
- **Going back**: one `git revert` per commit. Nothing is written in the saves.

## Proof
- **R1.1**: `npx vitest run tests/women.test.ts`: 67 recruits and Lindqvist, no son, every face identical to 0.6.72.
- **R1.2**, **R1.9**: same command: no he outside of `about` in the whole code, and a fault added on purpose fails.
- **R1.3**: same command: master and pupil, hunter and hunted, the press.
- **R1.4**: same command for the mentor; the other titles read in the code, and their length measured on the screen.
- **R1.5**: same command: no a boy left in a text.
- **R1.6**, **R1.7**: the changed lines compared with 0.6.72 once `about` is taken away: same words for a man.
- **R1.8**: the boxes measured in the browser at the three sizes.
- **R1.10**: a career saved by 0.6.72 opens, says she, and its content is the same.
- **As a whole**: full suite, `npx tsc --noEmit` and `npm run build` pass, `tests/baseline` untouched.
