# Intent: The Season, credits and locker room
Author: Marco. Status: accepted by Marco, 2026-12-22 ("I confirm the intent, write the specification").
Format: visual

## At a glance
- **Delivers**: between two matches, takings to read and three ways to spend them, for all four clubs.
- **Sacrifices**: no lasting fervour, no transfer market, no salaries; everything is wiped at the end of the season.
- **Key decision**: the show put on by both clubs pays both clubs; the winner gets a bonus.
- **Status**: accepted by Marco on 2026-12-22; no code.

```mermaid
flowchart LR
  M[Match played or simulated] --> R[Takings from the show]
  R --> V[Locker room]
  V --> S[Treatment 300]
  V --> I[Implant 600]
  V --> H[Recruit 900]
  S --> N[Next match]
  I --> N
  H --> N
```

## Problem
- **Question of the stage**: "Do the decisions between matches change the matches?"[^1]
- **Few choices**: between two matches, you choose only who plays and who rests[^2].
- **No remedy**: 2.41 injured per match over 200 simulated seasons, and nothing to do but wait[^3].

## Proposed outcome
- **Three expenses**: treat an injured player, equip a player, sign a substitute, with the same money.
- **Tight budget**: treatment 300, implant 600, recruit 900, for about 675 per match and 600 in pocket at the start; you can also keep your credits for something bigger.
- **The show pays**: one rating per match (goals and injuries of both clubs, turnaround, promise kept, bonus for the winner), reset afterwards.
- **Same computation everywhere**: a simulated match earns as much as a played one.
- **Opponents**: the other three clubs spend by the same rules, and you learn what they bought before facing them.
- **Treatment**: it brings an injured player back one match earlier, once per injury.
- **Implant**: only one per player, one per role, with an advantage and a drawback; it glows on the body during a match and carries an icon on the team sheet.
- **Recruit**: a different free agent is on offer before each match, take it or leave it; a body already sculpted, repainted, with his name and number. He replaces a man you choose, until the end of the season.
- **Refusal**: the day's opponent can sign the refused free agent, if they have the money.
- **Target weight**: a club that spends well wins about 10 more matches out of 100 than an equal club that spends nothing.
- **New season**: credits, equipment and recruits are wiped at the end of the season.
- **Season already started**: it goes on, with zero credits for all four clubs.

## Affected users and systems
- **Players**: those of the public site, on computer and phone, including with a season already started.
- **Game**: season rules, save, screens between matches, recruits' bodies, glow of the implants.

## Constraints
- **Same engine**: a simulated match follows the rules of a played match.
- **Three absent at most**: no club is missing more than three men[^4].
- **Phone**: every screen fits on a small phone, upright or lying down.
- **No real purchase**: credits are earned by playing, never with money.
- **Out of scope**: transfers, salaries, sponsors, credits on the floor, illegal implants, career over several seasons.
- **Nothing borrowed**: no name, visual, text or sound from the 1990 game.

## Open questions
- What advantage and what drawback does each role's implant carry? To be written in the specification, then measured.
- Is an implant's glow noticeable from above? To be tried before generalizing it.
- Which exact amounts keep about one purchase per match? To be tuned by simulation.

## Detail
<!-- What the short bullets left out: answers quoted in full, measurements, interview notes. Nothing is lost; "None." if there is nothing. The footnote definitions come at the end of the file, one per source: "[^1]: `path:line`". -->

Round 1, Marco's answers on 2026-12-22 (confidence 5 out of 5):
- Q1: "A — Treat, equip, sign a substitute"
- Q2: "A — Free but tight budget: about one purchase per match"
- Q3: "A — The show: the crowd pays, winning helps, a promise kept does too"
- Q4: "A — Nothing: every season starts afresh"

Round 2, Marco's answers on 2026-12-22 (confidence 5 out of 5):
- Q5: "A — Yes, same rules, and you learn it before facing them"
- Q6: "A — It brings an injured player back one match earlier"
- Q7: "A — One implant per player, one implant per role, with an advantage and a drawback"
- Q8: "A — A different free agent is on offer before each match, take it or leave it"

Round 3, Marco's answers on 2026-12-22 (confidence 4 out of 5):
- Q9: "A — One show rating per match, reset to zero"
- Q10: "A — Yes, same computation everywhere"
- Q11: "A — Bodies already sculpted, repainted, with their name and number"
- Q12: "A — A glow on the body during a match, and an icon on the team sheet"

To try: is an implant's glow noticeable from the Classic camera, seen from above?

Measurement of 2026-12-22, current rules, 48 simulated seasons (1,248 club takings): 3.49 goals and 2.32 injured per match, both clubs together; a decisive moment in the last 30 seconds of a half, from the second one on, in 21% of matches. Trial takings, average 675 credits in both cases:
- The whole show counts for both clubs (300 + 40 per goal + 50 per injury + 100 if the ending swings + 200 to the winner): winner 776, loser 576; first in the table 727, last 619.
- Each is paid for its own blows (300 + 80 per goal scored + 100 per opponent injured + 100 + 200): winner 849, loser 502; first 758, last 585.
The promise kept is not counted in these trials.

Round 4, on 2026-12-22, accepted by delegation: "take your recommendations for round 4"
- Q13: "A — The whole show, on both sides; the winner has a bonus"
- Q14: "A — Three tiers: treatment 300, implant 600, recruit 900"
- Q15: "A — He replaces a man I choose, until the end of the season"
- Q16: "A — It goes on, and credits start from zero for all four clubs"

The "Constraints" and "Open questions" sections are a proposal by Claude, accepted by Marco with the intent.

Round 5, on 2026-12-22, accepted by delegation: "take your recommendations for round 5"
- Q17: "A — 600 credits, enough to buy an implant before the first match"
- Q18: "A — No, a single treatment per injury"
- Q19: "A — Your opponent of the day can sign him, if they have the money"
- Q20: "A — About 10 more out of 100 matches"

Control review, 2026-12-22:

| Point | State | By what |
| :--- | :--- | :--- |
| Environments | covered | computer and phone, public site |
| Blast radius and data | covered | season already started is kept (Q16) |
| Order and concurrency | covered | takings, purchases, opposing purchases announced, match |
| Real proof | covered | target of Q20 measured by simulation, then Marco's trial |
| Omitted operations | deferred to the spec | order of purchase of the three rivals; free agent for matches between rivals |
| Errors | deferred to the spec | damaged save, page closed during a purchase |
| Data transformations | covered | credits added to an old save (Q16) |
| Exact values | covered | 300, 600, 900 and 600 at the start, to be tuned by simulation |
| Prohibitions | covered | Constraints section |
| Happy path | covered | read the takings, spend or keep, play |
| Exceptions and rejections | covered | not enough money, one treatment per injury, one implant per player |
| Degraded mode | not applicable | game without a server, local save |
| Interface states | deferred to the spec | mockup of the locker room before any code |
| Marco's additions | none | free field empty in rounds 3 to 5 |

[^1]: `C:/git/projects/SpeedBall/analyse/roadmap.md:11`
[^2]: `src/core/season.ts:11`
[^3]: `intent/mini-season/plan.md:44`
[^4]: `src/core/season.ts:15`
