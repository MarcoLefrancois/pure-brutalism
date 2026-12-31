# Plan: the stories of the season (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-28 (« Je l'accepte »).

One plan, one version of the game. Branch `season-stories`. Translated from the French plan Marco accepted, and brought up to date with what was done. "Day 4" is the morning of the 4th match.

## Files that change
- `src/core/sagas.ts` [NEW]: the draw, the turn, the end and the marks of the five big stories. No screen, no clock.
- `src/core/sequels.ts` [NEW]: the four sequels. Added on the way, see below.
- `src/core/tales.ts` [MODIFY]: a small story waits when the turn or a sequel comes that morning.
- `src/core/season.ts` [MODIFY]: two optional fields, `sagas` and `sequels`; the draw at the start and in `next`; the end of a day; the check in `revive`; the story in the line of honours.
- `src/core/air.ts` [MODIFY]: the crowd of the day, of the arranged evening and of the year after.
- `src/core/bond.ts`, `years.ts`, `growth.ts`, `relief.ts` [MODIFY]: Team Chemistry, +2 for good, slower or faster learning, who leaves in the winter.
- `src/core/purse.ts` [MODIFY]: the sale of The Betrayal to the club announced, at the price of any sale, and the money that club keeps for it.
- `src/core/underworld.ts` [MODIFY]: the Scrutiny of the arranged evening.
- `src/game/sagas.ts`, `sagas.css`, `sequels.ts` [NEW]: the words and the pages.
- `src/game/season.ts`, `messages.ts`, `offseason.ts`, `word.ts`, `ending.ts`, `choices.ts`, `locker-room.ts`, `roster.ts`, `shelf.ts` [MODIFY]: the announcement, the turn, the line that follows it, the end, the honours, the man who cannot be picked.
- `tests/sagas.test.ts`, `tests/sagas-screen.test.ts`, `tests/sequels.test.ts` [NEW].
- `docs/career-guide.md`, `docs/development.md`, `CHANGELOG.md` [MODIFY].

## Order of work
1. **One story from end to end: The Chosen Son** (R3.1 to R3.9, R3.12, R3.16). First, because it can nearly always be. Done.
2. **Its screens shown to Marco**, before the four others were written. Done: he accepted the frame on 2026-12-28 (« Cadre accepté »).
3. **Underdog Run and Commissioner Interference** (R3.10, R3.12). Done.
4. **The Snub** (R3.10, R3.11). Done.
5. **The Betrayal** (R3.10). Done.
6. **Both answers measured** (R3.19, R3.20). Done.
7. **The four sequels** (R3.13, R3.14), then the same measure. Done.
8. **The whole proof** (R3.15, R3.17, R3.18). Done on simulated devices.
9. **The version**: these documents, the note and the number. Done.
10. **Merge and publication: only when Marco agrees.**

## What changed on the way
- **The Chosen Son**: protected, he needs 2 goals or men on the crane; exposed, 3. With the same figure, protecting him had no advantage. The turn comes from day 4 to day 6, so that matches are left after two missed. A recruit of that very winter is not drawn.
- **Commissioner Interference** is drawn only when the league already watches the club, so never in a first season. The evening is that of the same day: 15 energy less for one side, 12 Crowd Hype given to one club and taken from the other.
- **The Snub**: the duel compares the two marks of the match. A draw, or my man absent, is lost; the winner of the vote absent is won, if my man has a mark.
- **The Betrayal**: a man sold elsewhere after I held him closes the story without a mark.
- **The sequels have a field of their own**, `sequels`, instead of the field `sagas`. 0.6.77 forgets both; the big stories cannot count a sequel by mistake.
- **No sequel for a goalkeeper**, except The Return. The second answer closes a sequel without a page for its end.

The answers and figures of the sequels are **proposed**: Marco has not judged them yet. A good end is +2 for good in the two numbers of the trade.

| Sequel | When | First answer | Second answer |
| :--- | :--- | :--- | :--- |
| **The Last Stand**: the recruit who waited | Days 2 to 4 of his first season | Say his name: crowd +8, a goal or a man on the crane in 4 matches, or crowd −8 | Give him time: he learns 50 % faster, Team Chemistry −3 |
| **The Return**: the old wound | The year after, day 9 to the final, when the match can decide the season | He plays with 30 energy less, and has to win | He misses that match, Team Chemistry +3 |
| **Mentor vs. Protege**: the one I did not choose | The year after, days 2 to 4 | 4 matches as a starter: do more than the other, or Team Chemistry −3 | He leaves in the winter, Team Chemistry +3 |
| **The Weight of the Crown**: the man I stood by | At least 3 seasons after, days 2 to 7 | The implant goes to a man of 24 or less: crowd +8, 4 matches to answer, or crowd −8 | He keeps it: crowd −6 |

## Risks
- **Step most at risk: 5.** The sale moves a man, his implants and money between two clubs. It goes through `sell`, already tested, with the buyer imposed; there is no second way to sell.
- **The club announced no longer has the money.** From the announcement on, it puts the price aside. If the man cannot be sold that morning, the story closes without a mark (R3.8).
- **The end must still be ahead.** The return match against a club is played on days 6 to 10, so the turn is drawn before it.
- **An older version refuses a kind of story it does not know.** Big stories and sequels live in fields it ignores.
- **Set aside: the big stories inside `tales.ts`.** Older versions would refuse the career.
- **Set aside: bending the evening inside the match.** It would touch the 200 reference matches (R3.18).

## Proof
- **R3.1, R3.2, R3.4 to R3.12, R3.16**: `sagas.test.ts`, both answers and both ends of the five stories.
- **R3.3, R3.4, R3.17**: `sagas-screen.test.ts`, then seen on screen.
- **R3.13, R3.14**: `sequels.test.ts`, 40 careers: each sequel once at most, three decisions a season at most, one a morning at most.
- **R3.15**: a copy of Marco's career, of 2026-12-27, opens as it does in 0.6.77. Nine seasons simulated bring the five big stories, never twice, and one sequel; 0.6.77 opens it again at each step. 40 checks of 40.
- **R3.18**: the full suite, 1771 tests, `tests/baseline` untouched.
- **R3.19**: the same seasons played both ways, in new leagues, all simulated. "Gap" is wins after the first answer less wins after the second, with its margin of error.

| Story | Seasons | Good end, first / second answer | Gap in wins, points |
| :--- | ---: | :--- | :--- |
| The Betrayal | 68 | 37 % / 47 % | −3.4 ± 6.2 |
| Underdog Run | 195 | 59 % / 56 % | 3.1 ± 4.1 |
| The Chosen Son | 133 | 57 % / 34 % | −1.0 ± 4.3 |
| The Snub | 135 | 42 % / 51 % | 3.9 ± 5.6 |
| Commissioner Interference | 63 | 49 % / 46 % | −0.2 ± 7.2 |
| The Last Stand, part two | 71 | 54 % | −0.8 ± 5.5 |
| The Return, part two | 135 | 28 % | 1.3 ± 3.4 |
| Mentor vs. Protege, part two | 71 | 55 % | 1.0 ± 5.7 |
| The Weight of the Crown, part two | 72 | 60 % | 3.4 ± 6.0 |

  Every gap measured is under 5 points and no figure had to be set again, but the margin of error of six of them goes past 5. For the sequels, the story they follow was written by hand.
- **R3.20**: 908 club seasons with stories, 906 without, before the sequels were written. One goal is at its limit of 40 %, "finish 4th or better" for the weakest clubs: 40 % with stories, 41 % without. The stories are not the cause.
- **Screens**: 18 pages in 1280×720, 412×915 and 740×360, by mouse or touch, keyboard and simulated gamepad: 891 checks, 0 fault. The rule of navigation holds on 139 screens.
- **Pixel 10, in Chrome**: 18 pages by touch, 2026-12-31. The bar of the browser leaves 697 px of height: texts ran under the cards, which the checks above did not see. Corrected in `sagas.css`, then measured without a fault in sizes from 640 to 915 px high upright and two lying down. Seen again on the phone, upright: 100 checks, 0 fault, and every picture read.
- **Not shown yet**: the phone lying down, the Android app, a real gamepad, a season played by hand.

## Anti-rationalization table
| Excuse / Temptation | Reality and guard |
| :---- | :---- |
| "It is a small change, no need for a test of the opposite." | Each story has a case where it must not come. |
| "The first story works, the four others will follow." | Each has its four cases, two answers and two ends. |
| "The gap in wins is small, 20 seasons are enough." | The limit is 5 points: at least 60 seasons, with the margin written beside. |
| "Marco will see the screens at the end." | Step 2 stops after one story, when changing the tone costs nothing. |
| "One more sale in `purse.ts` is simpler." | One way to sell: implants and money are already tested in `sell`. |
