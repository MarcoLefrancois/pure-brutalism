# Spec: the goals of the season
From: ../../intent.md (Marco, accepted 2026-12-27). Status: accepted by Marco, 2026-12-27 (« Je l'accepte »).
Rules applied: `AGENTS.md` of this repository; measures on simulated seasons, 2026-12-27.
Format: visual
Récit: the goals
Responsable: Marco
Dépend de: 01-climb-back

Translated from the French specification Marco accepted.

## At a glance
- **Delivers**: before the first match the club offers a careful goal, a fair one and a bold one; I pick one, and it pays 400, 600 or 1,500 credits when I reach it.
- **Sacrifices**: the rivals earn that money too; a goal that has become impossible stays missed; twelve kinds of goals to write and to measure.
- **Key decision**: how hard they are follows the wins of the season before, not the ratings of the men.
- **Status**: accepted by Marco on 2026-12-27, the plan the same day.

```mermaid
flowchart LR
  W[Wins of last season] --> L[Level of the club]
  L --> P[Three goals offered]
  P --> C[One picked before the first match]
  C --> S[Season played]
  S -->|reached| M[400, 600 or 1,500 credits]
  S -->|missed three times in a row| F[The crowd starts at 35]
  M --> H[Winter report]
  F --> H
```

| Deferred or risk | Owner |
| :---- | :---- |
| Playing by hand may make a goal much easier | Marco, after a season played |
| The league grows richer | Claude, measured with the whole rule |

## Requirements
- **R2.1**: each season starts with three goals: a careful one, a fair one, a bold one.
- **R2.2**: I pick one before the first match; no match is played or simulated without it, and it does not change afterwards.
- **R2.3**: a goal reached pays 400, 600 or 1,500 credits, in the winter, before the other clubs do their buying.
- **R2.4**: a goal missed costs nothing more.
- **R2.5**: after three goals missed in a row, the crowd starts the next season at 35 instead of 50, and the papers say so. One goal reached wipes the count.
- **R2.6**: how hard they are depends on the wins of the season before: 2 or less, 3, 4 or more. A first season counts as 4 or more.
- **R2.7**: at least one of the three is about the table or the wins; the three are of different kinds, so "win matches" is there only once.
- **R2.8**: the goal I picked is not offered the next season; the same kind may come back with another figure.
- **R2.9**: the six clubs follow the same rule: goals, pay and crowd. The five others pick at random, with dice of the career itself.
- **R2.10**: during the season, the career screen shows the goal, what it pays and how far I am ("3 of 5 wins").
- **R2.11**: the winter report says whether my goal was reached and what it pays, and which other clubs reached theirs. The history of the club keeps my past goals.
- **R2.12**: a career already started still opens; if its season is under way, the goals come with the next one.
- **R2.13**: the same career always offers the same goals; loading it again does not change them.
- **R2.14**: the 200 reference matches do not move.
- **R2.15**: before the release, the whole rule is simulated: at each level, new leagues and Marco's career together, a careful goal is reached at least 2 times in 3 and a bold one at most 2 in 5, and the clubs placed 5th and 6th stay there no more often than today (44 %).
- **R2.16**: a goal that is impossible from the start is never offered, for instance the goals of a young man when the club has nobody of 24 or less.

## Design
- **Where**: `src/core/goals.ts`, without a screen or a clock. It offers, follows and judges; everything is read in the results the season already keeps.
- **What the saved game adds**: the three goals offered, my pick, the goals of the five others, and the misses in a row of each club. The past goals go with the honours.
- **The pay**: on the way to the next year, where the help of the league is paid (`next`, `src/core/season.ts`).
- **The crowd**: the start of 50 becomes 35 for a club that let it down (`src/core/air.ts`).
- **The goals about results**, by level:

| Wins last season | Careful | Fair | Bold |
| :--- | :--- | :--- | :--- |
| 2 or less | win 2 matches | win 3 matches | finish 4th or better |
| 3 | win 3 matches | win 4 matches | play the final |
| 4 or more | win 4 matches | win 5 matches | win the cup |

- **The other kinds**, which always take the place of one or two of these three: wins in a row, wins at home, a named club beaten once or twice, a win by a wide margin, men sent to the crane, goals from a man of 24 or less, a trophy, a crowd at 80. With the wins, the place, the final and the cup: twelve kinds. Their figures are in `STYLES`, set by R2.15.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| Saved games: a career already started still opens | R2.12, R2.13, shown with Marco's real career |
| Same rule for all | R2.9 |
| Match: the 200 reference matches do not move | R2.14 |
| Language: English in the game and its repository | the words of the game and this translation |

## Open questions from the intent
- "What does a goal bring when it is met, and what does it cost when it is missed?" 400, 600 or 1,500 credits; nothing but the lost reward, then a crowd let down after three misses in a row (R2.3 to R2.5).

## Areas of concern
1. **Playing by hand.** Owner: Marco. Every chance comes from simulated matches. Proposal: play a season, then set the figures again if the bold goal falls too easily.
2. **The money of the league.** Owner: Claude. Proposal: lower the three amounts together if the gap grows.
3. **Losing on purpose.** Owner: Claude. A strong club that falls to 2 wins would get easy goals. Proposal: accept it; each win given up already costs 200 credits.
4. **A bold goal close to impossible.** Owner: Marco. After 3 wins, Marco's simulated career never reached the final in 12 seasons. Proposal: keep it; the two others stay within reach.
5. **Back to an old version.** Owner: Claude. An earlier version opens the career and forgets the goals: tried with 0.6.76.
