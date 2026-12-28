# Plan: second implant and player points (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-24 ("I accept the plan").

A single plan, in the game repository, in four slices that can each be played from end to end. Surveyed on version 0.6.28 (`main` 0c2263b), the same as that of the specification's measurements. **Nothing starts before step 0.**

## Files that change
Game repository, unless stated otherwise:
- `intent/second-implant-and-player-points/` [NEW]: intent, specification, plan and mockup, translated into English as the repository asks.
- `src/core/marks.ts` [NEW]: counts the actions, gives the mark and the experience of the match. No screen, no sound, no chance.
- `src/core/growth.ts` [NEW]: a man's experience, points earned and placed, ceiling, button, choice of the other clubs.
- `src/core/season.ts` [MODIFY]: `follow` feeds the counter; `close` freezes marks and experience in the result; `next` carries the points over; `revive` keeps and checks the new fields.
- `src/core/years.ts` [MODIFY]: `winter` no longer teaches the young anything; `aged` adds the placed points.
- `src/core/squads.ts` [MODIFY]: table of the six second implants; a man can wear one.
- `src/core/purse.ts` [MODIFY]: `second` purchase, its price, its refusals, the purchase of the other clubs, the check of recorded purchases.
- `src/core/gear.ts`, `src/core/relief.ts`, `src/core/tales.ts` [MODIFY]: which piece stays when a man leaves, and who receives it.
- `src/core/underworld.ts` [MODIFY]: the Overclock and The Raid aim at the first implant.
- `src/game/season.ts` [MODIFY]: YOUR MEN tab of the post-match screen, Locker Room, winter, passing on of gear.
- `src/game/evening.ts`, `src/game/evening.css` [NEW]: the YOUR MEN tab, in files of its own (added on 2026-12-24, see step 1). `src/game/main.ts` [MODIFY]: one line for the style.
- `src/game/roster.ts`, `src/game/card.ts` [MODIFY]: three identical slots everywhere, the man separated from his implants.
- `src/game/season.css`, `src/game/locker.css`, `src/game/inspection.css` [MODIFY]: the mockup, on computer and on phone.
- `tests/marks.test.ts`, `tests/growth.test.ts`, `tests/saves/` [NEW]: proofs, and real saves from before the change.
- `tests/purse.test.ts`, `tests/years.test.ts`, `tests/gear.test.ts`, `tests/season.test.ts`, `tests/underworld.test.ts`, `tests/friendly.test.ts`, `tests/roster.test.ts`, `tests/card.test.ts` [MODIFY].
- `README.md`, `CHANGELOG.md` [MODIFY].
- In this analysis folder: `measure-growth-careers.ts` [MODIFY], which will play the real rules instead of laying them on top.

Do not change: `src/core/match.ts`, `src/core/ai.ts`, `src/game/halt.ts`, `tests/baseline/*`.

## Order of work
Everything is done in a throwaway copy, on the `second-implant` branch. Each step ends with `npm run check`, the build of the game and a local commit. A step's tests are written first and seen to fail.

0. **The start**: Marco's answer on The Underworld, then their "let's code". *Reserved for Marco.* **Done on 2026-12-24**: "The Underworld is good, let's code". This job therefore comes before the balancing of the clubs and the second division.
1. **Prepare** (R17, R21, R22): start from the day's `main`. *Deviation of 2026-12-24:* the `honours-desk` branch, which changes the same screens, is still being worked on in another session. The preparation and the rules of slice 1 touch none of its files and start without it. The YOUR MEN tab lives in files of its own and meets the shared screen in two places only; it is joined to `honours-desk` after its merge. *Done the same evening:* that work went online as 0.6.29 (`main` 4112668) and was merged into this branch, locally; it touches no rule. Translate the `intent/` folder [NEW]. Keep real saves [NEW]: every day of a first season, then seasons 2 to 4. Measure 48 careers again with the day's rules; this is the point of comparison for R22. If the engine has changed since 0.6.28, measure the usual values of the six trades again too.
2. **Slice 1, the marks can be read** (R1, R2, R18, R19, R21): `src/core/marks.ts` [NEW], `src/core/season.ts` [MODIFY], then the YOUR MEN tab of the post-match screen. No rule changes: Marco plays a match and reads the marks of their men. *Stopping point: Marco says whether a mark is understood without explanation.*
3. **Slice 2, experience becomes points** (R3, R4, R6, R7, R8, R9, R10, R17, R18, R19): `src/core/growth.ts` [NEW], `src/core/years.ts` [MODIFY], then the Locker Room and the player card. Winter stops teaching the young in the same commit, so as never to pay twice. *Deviations of 2026-12-24:* one test of winter learning lived in `tests/relief.test.ts` as well (a boy catches up with his trade in two seasons); it keeps its threshold and now goes through his points. `src/core/gear.ts` gains the reading of a man without his implant. The real careers are measured by a script of their own, `measure-growth-real.ts`, so that the trial of the specification can still be replayed. The bar of a number has four colours (the man, points placed, what the implant gives, what it takes), after the mockup reworked the same day. That mockup shows a young man paying 160 per point and a ceiling for each number: the specification stands (100 per point in R6, a ceiling on his whole progress in R9).
4. **Slice 3, the second implant** (R5, R11, R12, R13, R14, R16, R18, R19, R20): `src/core/squads.ts`, `src/core/purse.ts` and `src/core/underworld.ts` [MODIFY], then the three slots and their five states. *Deviations of 2026-12-24:* `src/core/underworld.ts` did not need to change: the second implant is put on last, out of reach of the Overclock and of The Raid, and tests hold it there. `src/core/growth.ts` gains the experience of arrival, `src/core/gear.ts` and `src/core/relief.ts` the reading of a man with two. A man without a club gains 100 with each year too, as R5 says "100 per year of age". The price is written on the slot, not on a label beside the name, and in YOUR NINE the slot itself is the button: a label cut the long names in two. The desk shows the whole experience of a man (arrival included), the one the threshold is compared with. The lit parts of the body in three dimensions still show the first implant only. 0.6.30, which redrew the same desk, was merged into this branch, locally; it touches no rule.
5. **Slice 4, the departures** (R15): `src/core/gear.ts`, `src/core/relief.ts` and `src/core/tales.ts` [MODIFY], then the screen where Marco chooses the piece that stays. *Deviations of 2026-12-24:* `src/core/tales.ts` did not need to change: its stories look at the first implant only. `src/core/purse.ts` and `src/core/growth.ts` did: a second one that was handed down counts in the numbers, in the checks of a file, and makes a boy learn faster like the first. Both pieces lie on the table until Marco has spoken, and nobody wears the second meanwhile. It goes over a first implant (R18): a man of the trade who wears his first, has no second and was fitted nothing this winter can take it. If it goes to one of them, the boy in the empty place starts without an implant. *Corrected the same day, on Marco's answer* ("a young man without a first implant can receive the second"): that boy can take it too, and wears it alone for the season; his first can be bought from the next one on. Every club has one Goalkeeper and one Playmaker, and in those trades nobody else could ever take it: there is now a choice for every man who leaves with two. It follows that a man can leave with a second only, that boy later or a man whose first was confiscated: it stays at the club like any other. `src/core/bond.ts` changes too: the boy in the second of an old hand counts as known, as in the first.
6. **The final measurement** (R2, R12, R14, R22): 48 careers of four seasons before and after, same draws, spread in parallel; 2,400 matches per second implant. Settings allowed: price, experience threshold, the Striker's THR (C2 of the specification). After three settings without reaching R22, stop and ask Marco. *Measured on 2026-12-24:* three goals out of four are reached: 4.9 second implants per club at the end of season 4, goals per match within 2% of the day's rules, a first-to-last gap up by 1.5%. The fourth is not: marks of 8 and more are 14.0% for the Tank, 11.9% for the Enforcer and 11.1% for the Disruptor, against 10% at most, from the first season on. The second implants have nothing to do with it: the ordinary evening of each trade (`USUAL` in `src/core/marks.ts`) was measured on single matches, not in careers. Values taken from 12 careers and tried on 12 others bring the six trades between 6.1% and 8.0%. *Set and measured again the same day, on Marco's answer* ("I adjust the marks"), as this setting is not in the list above: the four goals are reached. Marks of 8 and more go from 6.2% to 7.2% depending on the trade, their median from 5.7 to 5.9; 5.0 second implants per club at the end of season 4 (255 clubs out of 288 between 3 and 7); goals per match within 1.5% of the day's rules; the first-to-last gap up by 1%. In these careers I always keep the first implant: the second handed to a boy is held by the tests, not by this measurement. Matches already played keep the mark they were given.
7. **The check of the screens** (R7, R13, R19): keyboard, gamepad and finger, at 1280 × 720, 390 × 844 and 844 × 390.
8. **Marco's trial, the merge and going online.** *Reserved for Marco.* *On 2026-12-24*, shown the four screens of a departure with two implants, Marco answered "That works for me" and asked for the merge to be prepared locally, nothing published. The whole branch is ready as one version, 0.6.32, joined to 0.6.31 of `main` (58301e3), which touches no rule. Merging into `main`, pushing and going online still wait for their word. *The same evening*, asked whether a mark is understood without explanation (R22), Marco answered "Yes, it is clear". Proposal: put slice 1 online on its own first. It changes no rule and gives real marks of played matches, which simulations do not show (C8 of the specification).

## Risks
- **Riskiest step**: slice 2, because of the seasons under way. `revive` rebuilds the season field by field[^1]: a forgotten field disappears on reopening, without a message. Safeguard: each new field has a test that closes and reopens the season.
- **Points that evaporate**: a young man learns faster as long as a veteran of his trade is among the nine[^4]. If experience were computed again later, that veteran's departure would take away points already earned. So it is frozen on the night of the match, in its result; changing an amount in a future version will not touch past matches either.
- **An Overclock that doubles too much**: it doubles the trade's implant, read in a single table[^5]. The second implant keeps its own table; added to the first, it would be doubled too.
- **Two men confused**: a result files men by number, a career by name. The mark follows the number of the evening, experience follows the name.
- **An old app**: Windows, Steam Deck and Android keep their version. A season saved with a second implant will be refused there, without being erased. The same refusal would happen on going back to the previous version; after going online, we therefore fix forward.
- **Two jobs on the same numbers**: the balancing of the clubs is already in `roadmap.md`, line 6. Only one of the two at a time, otherwise we will not know which one moved the titles.
- **Too few careers to judge the titles**: the specification named Valkyrion after 24 careers. The review of the same day counts 120, of six seasons: Ironport 33.1% of titles, Valkyrion 26.3%[^2]. So R22 does not judge titles; the plan reports them, without concluding.
- **Option set aside**: showing the marks on the end-of-match screen. A simulated match does not go through it, and the story bonus is not yet known there. The post-match screen serves both[^3].
- **Option set aside**: coding all the rules, then all the screens. Nothing could be played before the end.

## Proof
- R1: test, a simulated match and the same match followed step by step give the same marks; none below 3 or above 10; a man present less than a tenth of the match has none.
- R2: test, a known sheet of actions gives the mark computed by hand for each trade; measurement, median between 5.5 and 6.5 in all six trades.
- R3: test, 6.0 gives 48; a quarter of the match gives half; each acceleration of a young man applies once.
- R4: test, an ordinary win adds nothing; Rivalry Night, promise and final add 20, and 40 to a single man; two reasons on the same night do not add up.
- R5: test, a man of 30 arrives at 1,200, one of 18 at 0, and neither has a point to place.
- R6: test, 1 point at 100 and not at 99 before 24, at 200 and not at 199 after that; a birthday takes away no point earned.
- R7: test, cost of 1 and of 2 depending on the rating, refusal at 99, refusal with no point, points kept from one season to the next; browser, place a point with keyboard, gamepad and finger.
- R8: test, the button fills the lower of the two ratings; after a match, the five other clubs have no placeable point waiting.
- R9: test, a young man stops at his ceiling, points already learned included; his player card says nothing about it before; his points can be placed at 24.
- R10: test, a winter raises no rating, and wear is identical to today's.
- R11: test, each missing condition refuses on its own; 1,200 passes and 1,199 does not, for experience as for credits; a transferred man waits for the next season.
- R12: test, each trade receives the effects of the table and nothing else; measurement, 2,400 matches per implant.
- R13: test, a single reason, in the planned order; browser, the five states.
- R14: test, no second implant as long as a starter does not have the first, nor beyond the buying pace, nor without credits.
- R15: test, only one piece stays, the one chosen; the heir receives it without experience and has no other fitting this season; browser, the choice screen.
- R16: test, the Overclock doubles the first implant only; after The Raid, the second is still there.
- R17: test, each real save kept at step 1 opens, can be finished and moves on to the next season; its old matches are worth 48 each.
- R18: test, closing and reopening after each action gives the same season; one point too many, a second implant without a first or a mark of 11 are refused; files damaged at random, without a crash.
- R19: browser, tab, Locker Room and player card compared with the mockup at the three sizes; test, Locker Room and player card show the same three slots.
- R20: test, KICK OFF refuses a second implant and gives no point.
- R21: `npm run check`, the `tests/baseline` matches identical and their file unchanged in git.
- R22: measurement, the four goals over 48 careers before and after, table attached to the report; then Marco's answer.
- **Overall acceptance**: types, tests and build succeed, no error in the browser, a season played by Marco, and their answer to "Do you feel more attached to your players?".

## Anti-rationalization table
| Excuse / Temptation to cut corners | Reality & Safeguard |
| :---- | :---- |
| "The mark does not touch the match, it can be coded during the freeze" | Marco said no code before the end of the freeze. Step 0 is theirs. |
| "A current test is in the way, I'll adjust it" | Only the tests of winter learning may change, because R10 changes the rule. Any other failure is a defect. |
| "500 matches are enough" | The Playmaker seemed to gain 2.5 wins over 550 pairs of matches; over 1,200 pairs, nothing left. Keep the planned volume. |
| "R22 is almost reached" | It is a threshold. Three settings, then Marco. |
| "Nobody has an old season" | The game is online and Marco has a career under way. Test every day of the season. |
| "The screens can wait until the end" | A rule you cannot see cannot be judged. Each slice ends on screen. |

[^1]: `src/core/season.ts:250`
[^2]: `design-notes:analyse/match-health-2026-12-24.md:68`
[^3]: `src/game/season.ts:520`
[^4]: `src/core/years.ts:81`
[^5]: `src/core/squads.ts:93`
