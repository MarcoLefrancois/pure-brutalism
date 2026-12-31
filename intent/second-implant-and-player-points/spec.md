# Spec: second implant and player points
From: intent.md (Marco, accepted 2026-12-24). Status: accepted by Marco, 2026-12-24 ("I accept").
Rules applied: `AGENTS.md` of the project (order of work, language, nothing borrowed from an existing game); freeze of the match rules; `framing` skill.
Format: visual

Rules proposed by the agent from Marco's answers (Q1 to Q12), then accepted by Marco on 2026-12-24 with the mockup.

## At a glance
- **Delivers**: a mark for each man after each match, points to place in the Locker Room, a second implant from the second season.
- **Sacrifices**: winter no longer makes the young progress on their own; a placed point cannot be taken back; the Playmaker's second implant changes nothing measurable.
- **Key decision**: the mark is computed beside the match, without touching it; it alone gives experience.
- **Status**: accepted by Marco on 2026-12-24, mockup included; no code before the end of the freeze.

```mermaid
flowchart LR
  M[Actions of the match] --> K[Mark from 3 to 10]
  K --> X[Experience: mark × 8]
  H[Story night] --> X
  X --> P[Points to place]
  X --> S[Threshold of 1,200]
  C[1,200 credits] --> J[Second implant]
  S --> J
  P --> N[The man's eight ratings]
  J --> N
```

| Deferred or risk | Owner |
| :---- | :---- |
| C1. Playmaker and Tank: effect too weak to be measured | Marco, by playing |
| C2. Striker: the strongest second implant | Claude, at the final measurement |
| C3. One club already dominates in the fourth season | Marco, separate job |
| C4. The experience threshold holds back only the youngest | Marco |
| C5. The promise kept benefits only Marco's club | Marco |
| C6. Too much management between two matches | Marco, by playing |
| C7. The freeze of the match rules | Marco |
| C8. Measurements made outside the game's code | Claude |

## Requirements
- R1. **Mark**: At the end of a played or simulated match, each man present for at least a tenth of the match gets a mark from 3.0 to 10.0; the formula is the same for all six clubs. (Q7)
- R2. **Comparison**: The mark compares his actions with those of his trade: 6 is an ordinary evening. The "Mark" table in Design gives the weight of each action.
- R3. **Experience**: The experience of the match is worth the mark × 8, full from half the match, proportional below that. A young man keeps today's accelerations: a veteran of the same trade, gear passed on, the mentor's story.
- R4. **Story bonus**: A Rivalry Night won, a promise kept or a final won adds 20 to each man of the club who played, and 40 instead of 20 to the man of the story: the one the story names, otherwise the best mark of the club. Only one bonus per match; an ordinary win adds nothing. (Q9)
- R5. **Starting experience**: A man arrives with 100 experience per year of age above 18. It counts towards the threshold of the second implant and gives no point. (Q6)
- R6. **Earning points**: A man earns one point per 100 experience before 24, per 200 after that. (Q2)
- R7. **Placing**: Between two matches, Marco places a point in one of the eight ratings: 1 point in the two ratings of the trade, 2 elsewhere. A placed point is final, no rating goes above 99, and points not placed stay from one season to the next. (Q3, Q4)
- R8. **Button**: A button places all of a man's points in his two trade ratings, the lower one first. The five other clubs do the same after each match. (Q3)
- R9. **Ceiling of the young**: Before 24, total progress stops at the man's hidden ceiling: 6, 10, 15 or 20 points. His player card says so only when it is reached; his points then wait until he is 24. (Q11)
- R10. **Winter**: Winter no longer gives points to the young; wear from 27 does not change.
- R11. **Conditions of the second implant**: It is fitted if the man wears his first implant, has had no fitting this season, has 1,200 experience, and the club has 1,200 credits. Arriving by transfer with an implant counts as a fitting. (Q1, Q5)
- R12. **Effects**: Each trade has a single second implant, taken from the notebook, with the effects of the "Second implants" table.
- R13. **Shut slot**: A shut slot gives a single reason, in this order: first implant missing, season, experience missing, credits missing.
- R14. **Purchases of the other clubs**: Another club buys a second implant only if its nine starters wear the first; it follows today's buying pace, 3 implants a season and 1 more every three days.
- R15. **Departure and transfer**: When a man leaves with two implants, Marco chooses which one stays; the other clubs keep the first. The heir receives it with no experience condition, and it counts as his fitting of the season. A man bought from another club arrives with his first implant only. (Q8) *Clarification of 2026-12-24, after acceptance* (Marco: "a young man without a first implant can receive the second"): the boy who takes the empty place can receive the second and wears it alone; his first can be bought from the next season on. Any other man still needs his first.
- R16. **Overclock**: The Overclock and The Raid touch only the first implant; the second stays in place. (Q10)
- R17. **Career already started**: A career started before this change opens and can be finished. Each match without a mark counts as a mark of 6: those of past seasons towards the threshold only, those of the current season towards the threshold and the points. (Q12)
- R18. **Save**: Marks, points earned, points placed and second implants survive closing the game; an impossible save (one point too many, a second implant without a first) is refused as today. The only second accepted alone is the one handed to the boy with the place (R15).
- R19. **Screens**: After the match, a YOUR MEN tab shows for each man his actions, his mark and his experience. The Locker Room and the player card show the same three slots, the points to place, and separate the man from his implants. Layout: `mockup.html`.
- R20. **KICK OFF**: KICK OFF keeps one implant per man and no points.
- R21. **Reference matches**: The 200 reference matches give the same result, without being recorded again.
- R22. **Success**: It succeeds if, over at least 48 careers of four seasons: 4 to 10% of marks reach 8 in each trade; a club wears on average 3 to 7 second implants at the end of the fourth season; goals per match stay within 10% of today's; the gap between the first and the last of the table does not grow by more than 10%, on average over the four seasons. Then, Marco says whether they understand a mark without explanation.

## Design
- **Mark**: a counter follows the events of the match, like that of the man of the match, which the rules never read[^1]. No random draw changes, so R21 holds.
- **Computation**: value = sum of actions × weights. With `u` and `e`, the usual value and the spread of the trade, and `t`, the share of the match played: mark = 6 + 1.2 × (value − u × t) ÷ (e × √t), bounded from 3 to 10.
- **Save**: three optional additions. Marks go into the match result; placed points and the experience of finished seasons go into the career; the second implant is a new kind of purchase, dated like the others. An old file, without these fields, stays valid.
- **Placed points**: stored apart from wear, so that the player card says where each difference comes from. The points already learned by a young man count towards his ceiling[^2].
- **Purchases**: the rule "only one implant per man" of the purchase check[^3] becomes "a first, then a second, never in the same season".
- **Wages**: nothing to change, they already follow the ratings, implants included[^4].

### Mark

| Action | Weight | | Trade | Usual (u) | Spread (e) | Marks of 8 and over |
| :--- | ---: | :--- | :--- | ---: | ---: | ---: |
| Goal | 4 | | Goalkeeper | 2.2 | 3.3 | 6.7% |
| Man put out | 3 | | Tank | 4.5 | 4.0 | 7.2% |
| Save | 1.5 | | Enforcer | 10.4 | 5.8 | 6.6% |
| Ball won, Link-Up, Breaker | 1 | | Disruptor | 7.2 | 4.4 | 6.5% |
| Pass made | 0.4 | | Playmaker | 6.6 | 3.7 | 6.2% |
| Hit landed | 0.2 | | Striker | 5.3 | 4.7 | 6.6% |
| Ball lost | −0.5 | | | | | |
| Goal let in (goalkeeper) | −1.5 | | | | | |

*Values corrected on 2026-12-24, after acceptance* (Marco: "I adjust the marks"): usual and spread come from 12 careers of four seasons, tried on 12 others; the shares are those of 48 careers played with them, 118,682 marks. The first values came from 1,500 single matches, 20,666 almost complete appearances[^5]; in careers they gave up to 14% of marks of 8 and over. The mark follows winning very little (link from −0.01 to 0.23 depending on the trade): it judges the man, not the club.

### Second implants

| Trade | Implant | Slot | Effects | Wins out of 100 |
| :--- | :--- | :--- | :--- | ---: |
| Goalkeeper | Impact Visor | Neural | INT +18, THR −8 | 52.4 |
| Tank | Shock Gauntlets | Limbs | ATT +16, AGR +8, STA −10 | 50.8 |
| Enforcer | Shock Gauntlets | Limbs | DEF +14, SPD +10, STA −10 | 52.1 |
| Disruptor | Neural Predictor | Neural | INT +14, SPD +12, DEF −6 | 55.4 |
| Playmaker | Mag-Grip Gloves | Limbs | ATT +20, DEF +10, POW −8 | 48.4 |
| Striker | Curve Stabilizers | Neural | THR +12, INT +10, STA −10 | 60.6 |
| The nine starters | | | | 73.6 |

How to read it: the same match played twice, only one side wearing the implant; 50 means no effect. Margin of 1.9 points per trade, 1.7 for the nine[^6]. Benchmark: today's nine first implants give 71.1 (margin of 2.7).

### Simulated careers

24 careers of four seasons with today's rules, then the same ones with the proposed rules[^7]:

| End of season | 1 | 2 | 3 | 4 |
| :--- | ---: | ---: | ---: | ---: |
| Second implants per club | 0 | 0 | 2.8 | 5.1 |
| Credits of the other clubs, today | 3,657 | 6,338 | 8,818 | 10,859 |
| Credits of the other clubs, proposed | 3,929 | 6,629 | 5,495 | 2,609 |
| Points earned per club and per season | 22 | 29 | 28 | 25 |
| Average rating of a starter, today | 69.2 | 69.7 | 69.4 | 69.2 |
| Average rating of a starter, proposed | 69.4 | 70.1 | 70.5 | 70.9 |
| First-to-last gap, today | 13.0 | 14.3 | 14.9 | 15.4 |
| First-to-last gap, proposed | 14.9 | 15.0 | 15.5 | 15.6 |
| Goals per match, today | 3.90 | 3.47 | 3.51 | 3.58 |
| Goals per match, proposed | 3.83 | 3.59 | 3.49 | 3.37 |

The first-to-last gap rises by 6% on average over the four seasons. In these trials, all clubs, Marco's included, buy by rule R14: that is why no second implant appears in season 2. Marco will be able to buy one from the first morning of the second season.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **Freeze**: no code before Marco's answer on The Underworld. | The specification and the plan get written; nothing is coded before Marco's answer (C7). |
| **Same engine**: implants and points go through the eight attributes; a simulated match follows the rules of a played match. | R1, R12, R21: the mark is computed beside the match, and points and implants go through the eight ratings. |
| **Same rules for all six clubs**. | R1, R8, R14; a single exception, the promise to the press (C5). |
| **Current season**: a season saved before this change opens and can be finished. | R17, R18. |
| **Management does not crush the match**: the critical review aims at a single strong decision a week. | R7, R8: the points wait, and a button places them (C6). |
| **Reference matches**: the 200 matches are never recorded again. | R21. |
| **Nothing borrowed**: the training room of an existing game serves neither as a name, nor as a screen, nor as text. | R12, R19: names taken from the notebook, the game's own screens; no training screen. |
| **Out of scope**: third slot, ranks I and II, Breakout Moments, painted images of the new implants. | R19, R20: the third slot stays shut; ranks, Breakout Moments and painted images are not touched. |

## Open questions from the intent
- "What exact amounts: price of the second implant, experience threshold, experience per mark, story bonus? To be written in the specification, then tuned by simulation." **Proposed**: 1,200 credits, 1,200 experience, mark × 8 per match, bonus of 20 or 40 (R3, R4, R11). Tried over 24 simulated careers; to be measured again in the real code (C8).
- "What advantage and what drawback does each second implant carry? To be written in the specification, then measured." **Proposed**: the "Second implants" table in Design (R12). Measured over 2,400 matches per trade; the effect of the Playmaker's and the Tank's does not show (C1).
- "Which actions should be added to the count to judge a Playmaker, such as passes and lost balls? To be written in the specification." **Proposed**: passes made, balls lost, Breakers hit and goals let in are added to the actions already counted (R2).
- "Where is the mark read? To be settled on a mockup, during the specification." **Proposed**: in a YOUR MEN tab after the match, then on the player card and in the Locker Room (R19, mockup `mockup.html`).
- "By what sign will we know it succeeded? To be proposed in the specification, with a measurable balance goal." **Proposed**: the four measurable goals of R22, then Marco's trial.

## Areas of concern
- C1. **Playmaker and Tank**: their second implant cannot be told apart from chance. Neither can the Playmaker's first implant (50.8, margin of 3.2): this trade weighs little in simulated matches. Six settings were tried for it. Owner: Marco. Proposal: keep these effects and judge by playing, because a person uses their Playmaker differently from the computer.
- C2. **Striker**: 60.6 wins out of 100, the strongest of the six. Owner: Claude. Proposal: leave it, then lower THR to +8 if R22 is not reached.
- C3. **One club dominates in the fourth season**: Valkyrion wins 12 titles out of 24 today, 15 out of 24 with the proposed rules. The gap between the two is too small to conclude, but the domination already exists. Owner: Marco. Proposal: make it a separate balancing job. *Clarification of 2026-12-24, after acceptance:* a wider review (120 careers of six seasons, `analyse/match-health-2026-12-24.md`) puts Ironport first with 33.1% of titles and Valkyrion second with 26.3%; this job already exists in `roadmap.md`, line 6.
- C4. **The threshold holds back few men**: 7 to 8 starters out of 9 already reach it, because veterans arrive with their experience (Q6). In practice, the price and the limit per season brake more. Owner: Marco. Proposal: keep 1,200, which makes the youngest wait; raising it to 1,600 would make those who start before 29 wait, against 25 at 1,200.
- C5. **Promise kept and same rules for all**: only Marco's club talks to the press, so only it gets this bonus. The two rules do not hold together. Owner: Marco. Proposal: accept the gap, which already exists for money; it is worth about one promise a season.
- C6. **Too much management**: twelve men can earn points. Owner: Marco. Proposal: no blocking reminder, a single number in the Locker Room and the button of R8; to be judged by playing, like Q9 to Q12 (confidence 3 out of 5).
- C7. **Freeze**: the code waits for Marco's answer on The Underworld. Owner: Marco. Proposal: write the plan now, code afterwards.
- C8. **Measurements outside the game**: the rules were laid on top of the game, in separate scripts. Gear passed on with a second implant, the Overclock and Marco's transfers are not in them, and the story bonus is simplified there (20 for everybody, without the 40). A match played by a person can also give higher marks; the cap of 10 limits the gain to 80 experience, against 48 on an ordinary evening. Owner: Claude. Proposal: redo the measurements of R22 in the real code before delivering.

[^1]: `src/core/tally.ts:7`
[^2]: `src/core/years.ts:32`
[^3]: `src/core/purse.ts:130`
[^4]: `src/core/purse.ts:26`
[^5]: `design-notes:analyse/measure-marks.ts:1`
[^6]: `design-notes:analyse/measure-second-implants.ts:1`
[^7]: `design-notes:analyse/measure-growth-careers.ts:1`
