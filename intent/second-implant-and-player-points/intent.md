# Intent: second implant and player points
Author: Marco ("Frame both", 2026-12-24). Status: accepted by Marco, 2026-12-24 ("I confirm").
Format: visual

Translated on 2026-12-24 from the French working copy in `design-notes:analyse/second-implant-and-player-points`. **No code before the end of the freeze.**

## At a glance
- **Delivers**: a mark for each man after each match, points that Marco places himself, and a second implant for men with experience.
- **Sacrifices**: no second implant before the second season; the third slot stays shut; the balance of the six clubs has to be measured again.
- **Key decision**: each man gets a mark after the match; it gives experience, and experience gives points and opens the second implant.
- **Status**: accepted by Marco on 2026-12-24; no code. Next step: the specification.

```mermaid
flowchart LR
  M[Match played or simulated] --> K[Mark of each man]
  K --> X[Experience]
  M --> C[Credits]
  X --> P[Marco places the points]
  X --> J[Second implant]
  C --> J
  P --> N[Next match]
  J --> N
  N --> M
```

## Problem
- **Marco's words**: "Locker Room, the handling of the CYBER-CLINIC IMPLANT SLOTS and the giving of points to players, all of that seems incomplete".
- **Shut slots**: the Locker Room shows three, only one opens, the one of the trade[^1].
- **No implant left to buy**: the nine starters all wear one by the end of the second season; my club then has 4,400 credits left and the others 6,400[^2].
- **No point to place**: those under 24 progress on their own in winter, in the two ratings set by their trade[^3].
- **Nine men out of twelve never progress**: a club has on average two to three and a half young men[^2].

## Proposed outcome
- **Mark**: after a match, each man who played gets a mark out of 10, as in soccer, compared with the men of his trade; it decides his experience. (Marco's idea, Q7)
- **Story bonus**: a Rivalry Night won, a promise kept or a final won adds experience to those who played, and more to the man at the heart of the story; an ordinary win adds nothing. (Marco's comment on Q7, Q9)
- **Points**: everybody earns some, at half rate from 24. (Q2)
- **When**: Marco places them at any time, in the Locker Room; they wait without getting lost, and a button shares them out for Marco. (Q3)
- **Where**: in the eight ratings; a point costs double outside the two ratings of the trade. (Q4)
- **Second implant**: bought, dearer than the first, for a man with enough experience, and only one fitting per man and per season. (Q1, Q5)
- **Ceiling of the young**: it stays hidden, and the player card reveals it when it is reached; at 24, it no longer counts. (Q11)
- **Veterans**: they arrive with the experience of their age. (Q6)
- **Farewell**: when a man leaves with two implants, only one stays at the club, Marco's choice. (Q8)
- **Overclock**: it touches only the first implant. (Q10)
- **Career already started**: matches already played count towards the experience threshold, and those of the current season also bring points, as ordinary matches. (Q12)
- **Readable**: the Locker Room and the player card say the same thing, and separate what comes from the man from what comes from his implants.

## Affected users and systems
- **Players**: those of the public site and of the apps, the current season included.
- **Game**: season rules, ageing, black market, gear passed on, save, Locker Room, player card, YOUR NINE.

## Constraints
- **Freeze**: no code before Marco's answer on The Underworld[^4].
- **Same engine**: implants and points go through the eight attributes; a simulated match follows the rules of a played match.
- **Same rules for all six clubs**.
- **Current season**: a season saved before this change opens and can be finished.
- **Management does not crush the match**: the critical review aims at a single strong decision a week[^5].
- **Reference matches**: the 200 matches are never recorded again.
- **Nothing borrowed**: the training room of an existing game serves neither as a name, nor as a screen, nor as text.
- **Out of scope**: third slot, ranks I and II, Breakout Moments, painted images of the new implants.

## Open questions
- What exact amounts: price of the second implant, experience threshold, experience per mark, story bonus? To be written in the specification, then tuned by simulation.
- What advantage and what drawback does each second implant carry? To be written in the specification, then measured.
- Which actions should be added to the count to judge a Playmaker, such as passes and lost balls? To be written in the specification.
- Where is the mark read? To be settled on a mockup, during the specification.
- By what sign will we know it succeeded? To be proposed in the specification, with a measurable balance goal.

## Detail
Round 1, Marco's answers on 2026-12-24 (confidence 5 out of 5):
- Q1: "A — Bought, dearer than the first". Comment: "proposal: must have gained a certain level of experience".
- Q2: "A — Everybody, at half rate from 24". Comment: "suggestion: could we set up player ratings like in soccer (football) to give players Experience after a match?". Understood as marks, one score per player.
- Q3: "A — Whenever I want, in the Locker Room".
- Q4: "A — All eight, two points outside the trade".

Round 2, Marco's answers on 2026-12-24 (confidence 5 out of 5):
- Q5: "No, both rules": experience, and only one fitting per man and per season.
- Q6: "A — Veterans arrive with their own".
- Q7: "A — Compared with his trade". Comment: "suggestion: the club's result can give bonuses, not always, it depends on the storyline".
- Q8: "A — Only one is passed on, I choose which".

Consequence of Q5 and Q6 together: nobody has a second implant before the second season, since the first fitting takes the one of the first season. The form of round 2 wrongly said "from the first season" for five Boilermen. The Locker Room of KICK OFF, a season of a single morning, therefore keeps one implant per man, and has no points.

Story bonus: the notebook already plans a big Match XP bonus for a successful hit on the target of a Blood Feud[^11]. Measurement of 2026-12-24, 36 simulated first seasons, 368 matches of my club, one press tone per career[^12]: per season, 4.1 wins; 3.1 Rivalry Nights, of which 0.9 won; 0.9 promises kept; 1.5 matches with at least one of these successes or a final won.

Round 3, Marco's answers on 2026-12-24 (confidence 3 out of 5, so to be judged again by playing):
- Q9: "A — Only on story nights".
- Q10: "A — The first only".
- Q11: "A — Kept, revealed when it is reached".
- Q12: "A — The threshold, and the points of the current season".

Control review, 2026-12-24:

| Point | State | By what |
| :--- | :--- | :--- |
| Environments | Covered | Public site and apps, current season included |
| Blast radius and data | Covered | Q12, and the "Current season" constraint |
| Order and concurrency | Covered | Match, mark, bonus, experience, then points and purchases; no code before the end of the freeze |
| Real proof | For the spec | Simulation of the six clubs, then Marco's trial |
| Omitted operations | For the spec | The five other clubs place their points on their own; a placed point is final; experience follows a transferred man (*proposed*) |
| Error handling | Covered | A damaged save is treated as today |
| Data transformations | Covered | Q12: old matches counted as ordinary |
| Exact values | For the spec | Price, threshold, experience per mark, bonus, advantages and drawbacks of the implants |
| Prohibitions | Covered | Constraints section |
| Happy path | Covered | Play, read the mark, place the points, buy |
| Exceptions and rejections | For the spec | A shut slot says why: experience, season or credits |
| Degraded mode | Not applicable | Game without a server, local save |
| Interface states | For the spec | Mockup of the Locker Room, the player card and the mark |
| Marco's additions | Covered | Post-match marks, experience threshold, storyline bonus, limit per season |

Throwaway trial of the mark, 2026-12-24, 372 simulated matches between clubs, 6,696 appearances of starters[^9]. The game already counts per man goals, saves, hits, balls won, men put out and Link-Ups, to name the "Man of the match"[^10]. Trial formula: 6 on average, out of 10, with this same scale.

| Trade | Man of the match | 8 or more, common mark | 8 or more, mark compared with the trade |
| :--- | ---: | ---: | ---: |
| Goalkeeper | 2.0% | 3% | 7% |
| Tank | 1.0% | 2% | 8% |
| Enforcer | 16.1% | 23% | 7% |
| Disruptor | 6.5% | 8% | 7% |
| Playmaker | 2.3% | 4% | 8% |
| Striker | 3.4% | 5% | 8% |

Limit: the count sees neither passes, nor lost balls, nor Breakers. A Playmaker is therefore judged mostly on his hits and the balls he wins. To be completed in the specification.

Reversed decision: "only one implant per player" was decided twice, on 2026-12-22 (Q7 of the intent on credits, when each season started again from zero) and on 2026-12-24 (steel Locker Room)[^6]. Marco reopens it on 2026-12-24 by choosing "Frame both: I write the rules for the 2nd implant and the points; no code before the end of the freeze".

Q5, asked by Marco on 2026-12-24: "do we set implant rules per season per player? or not". The agent's recommendation, *proposed* before Marco's comment on Q1: only one implant fitting per man and per season; no limit on points, because the matches played already set it.

Implants already written in the notebook[^7], a second one per trade without inventing anything:

| Trade | Worn today | Possible second |
| :--- | :--- | :--- |
| Goalkeeper | Hydraulic Reach Arms (Limbs) | Impact Visor (Neural) or Titanium Core (Core) |
| Tank | Titanium Core (Core) | Shock Gauntlets (Limbs) |
| Enforcer | Kinetic Pauldrons (Core) | Shock Gauntlets (Limbs) |
| Disruptor | Servo-Knee Slides (Limbs) | Neural Predictor (Neural) |
| Playmaker | Neural Predictor (Neural) | Mag-Grip Gloves, Pulse Dampeners or Reflex Boosters (Limbs) |
| Striker | Reflex Boosters (Limbs) | Curve Stabilizers (Neural) |

Measurement of 2026-12-24, 0.6.26, 36 careers of three seasons, simulated matches, with no recruit and no transfer, all clubs buying by the AI's rule[^2]:

| End of season | Implants per club | Credits, my club (median) | Credits, other clubs (median) | Points to be earned, under 24 | Points to be earned, 24 and over |
| :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | 6 | 2,400 | 3,800 | 8 | 38 |
| 2 | 9 | 4,400 | 6,400 | 11 | 36 |
| 3 | 9 | 4,100 | 8,400 | 13 | 34 |

- "Points to be earned": for the twelve men together, at today's rate for the young (40 per match, 15 per goal, 15 per man sent to the crane, 100 for a point), before the hidden ceiling and the bonuses. Today, the last column is lost.
- For comparison, wear takes away about 37 points a season from the twelve Boilermen of 2075 (sum of the "Wear" column of `player-ages.md`, times three ratings).
- Doubling the effects of an implant: +3 wins out of 100 for one man, +9 for three[^8].

[^1]: `src/game/roster.ts:14`
[^2]: `design-notes:analyse/measure-points.ts:1`
[^3]: `src/core/squads.ts:99`
[^4]: `design-notes:analyse/roadmap.md:39`
[^5]: `design-notes:analyse/critical-review.md:22`
[^6]: `design-notes:analyse/action-plan.md:152`
[^7]: `design-notes:design/06-cyber-implants-gear.md:13`
[^8]: `design-notes:analyse/underworld-plan.md:33`
[^9]: `design-notes:analyse/measure-match-notes.ts:1`
[^10]: `src/core/tally.ts:5`
[^11]: `design-notes:design/15-storylines.md:24`
[^12]: `design-notes:analyse/measure-story-nights.ts:1`
