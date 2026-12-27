# Plan: the climb (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-27 (« Je l'accepte »).

One plan, one version of the game. Working copy: branch `career-mode`. Translated from the French plan Marco accepted.

## Files that change
- `src/core/names.ts` [NEW]: the 288 names and the 72 first names.
- `src/core/relief.ts` [MODIFY]: the list of recruits and the draw of the sons.
- `src/core/season.ts` [MODIFY]: the amount of the help, the clubs that get it, and its payment in `next`.
- `src/game/season.ts` [MODIFY]: the line of the help in the winter report, and "Son of" when a recruit is picked.
- `src/game/card.ts` [MODIFY]: "Son of" on the card.
- `src/core/squads.ts`, `purse.ts`, `match.ts` and the screens that show a number [MODIFY]: added on 2026-12-27, on Marco's word (« les numéros sont seulement double digits et jamais plus grand de 99 »). The number in the file stays the rank of the recruit; past 99, his back shows the shirt of the place he takes.
- `src/core/years.ts` [MODIFY]: found on the way. Men long gone went on ageing past the limit of the file check, and every career was refused at its 22nd winter.
- `src/game/versus.ts` [MODIFY]: the rule that says whether a recruit has a portrait.
- `tests/names.test.ts` [NEW] and `tests/climb.test.ts` [NEW].
- `tests/second.test.ts` [MODIFY]: one hand-made season forgets what the rivals bought that morning, now that the help lets them buy. `tests/relief.test.ts` and `tests/roster.test.ts` did not need a change.
- `CHANGELOG.md` [MODIFY]: the note of the version.

## Order of work
0. **After the fixes of the code review**, which changed the same files. Done: merged into `main` on 2026-12-27.
1. **The help** [MODIFY] (R1.1, R1.2, R1.3). A failing test first, then the constant, the payment and the line of the report.
2. **The list of names** [NEW] (R1.4, R1.5, R1.6). Written, checked by the tests, then handed to Marco to read. Accepted on 2026-12-27 (« Les noms sont bons »): the list is fixed.
3. **The new names among the recruits** [MODIFY] (R1.6, R1.7, R1.10, R1.11). Numbers 300 to 347, before the II to IX. In the same step, the rule of the portrait: today a name without a space is taken for a painted man, which would show a broken picture.
4. **The sons** [MODIFY] (R1.8, R1.9, R1.10, R1.11). Numbers 400 to 411, dice of their own, "Son of" in both places.
   - Added on the way: the end of the season said "with 14 credits" for next year and left the help out. It now says what the league adds.
5. **The whole proof** (R1.10, R1.12). Full suite, Marco's real career opened and played to the next winter, screens seen at 412×915 and 740×360.
6. **The version** [MODIFY]. Its note, once the names have been read.
7. **Merge and publication: only when Marco agrees.**

## Risks
- **Step most at risk: 4.** A draw that used the dice of the recruits would change what they have in them. A test compares them before and after.
- **No portrait**: new recruits show their number instead of a face and wear the common body, like the II to IX today. Painting 288 faces is not in this part.
- **Older version**: a career with a new name is refused there. The file is put aside, not lost; the note says so.
- **Order of the names**: once released, the list is never put in another order. A name taken out is replaced in the same place, or recruits already there would change names.
- **Set aside: writing the name in the saved game.** More supple, but ten places in the code find a man through the fixed list.
- **Set aside: names put together at random.** Nobody could read them over before the release.

## Proof
- **R1.1**: `climb.test.ts`, the 5th and 6th have 1,200 more before the rivals buy.
- **R1.2**: `climb.test.ts`, each of the six clubs in 4th, 5th and 6th place; the 4th gets nothing.
- **R1.3**: `climb.test.ts` for the words, and the winter report on screen, my club helped and not.
- **R1.4**: `names.test.ts`, 48 names a club, four for each place and trade.
- **R1.5**: `names.test.ts`, no name twice in the league, nor among the men, the free agents and the guests.
- **R1.6**: `names.test.ts`, each recruit counts as a local; where the names come from is read by Marco.
- **R1.7**: `climb.test.ts`, original names, then the new ones, then the II to IX.
- **R1.8**: `climb.test.ts`, long careers: 7 to 13 % of sons, never two in five winters in a club, father retired and of the same trade.
- **R1.9**: `climb.test.ts` for the words, then the card and the choice of a recruit on screen.
- **R1.10**: Marco's real file opens with the same twelve men, then goes through the winter with a new name; `climb.test.ts` refuses a son when a II, III or IV of the father has come.
- **R1.11**: `climb.test.ts`, the same winter twice, and a file read again gives the same names and the same talents.
- **R1.12**: the full suite, the 200 reference matches included, `tests/baseline` untouched.
- **As a whole**: `npm run check` and `npm run build` pass, the names read by Marco, the screens shown.

## Anti-rationalization table
| Excuse / Temptation | Reality and guard |
| :---- | :---- |
| "The help is three lines, no need for a test." | It touches six clubs every winter: a test seen failing first. |
| "The names are fine, Marco will read them after the release." | Once out, they are fixed in the careers: read before step 6. |
| "A test of the recruits fails, I change the number it expects." | Only what is expected of the II changes; every other failure is explained first. |
| "The test file is enough." | Only Marco's real career has III and IV: it is opened again. |
