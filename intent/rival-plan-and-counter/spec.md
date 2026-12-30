# Spec: A rival's plan, and what beats it
From: intent.md (Marco Lefrancois, accepted 2026-12-28). Status: accepted by Marco Lefrancois, 2026-12-28 ("I accept the spec"). R8 and R9 amended by Marco, 2026-12-28 ("A little breath").
Rules applied: `AGENTS.md` of this repository, the rules at the bottom of `README.md`, the `framing` skill. No conflict between them.
Format: visual

## At a glance
- **Delivers** : a rival who loses two in a row turns to Pack Press, GAME PLAN says what he played last, and Tempo leaves his pressers out of breath.
- **Sacrifices** : Tempo stops being the good choice of every night. Against a rival who does not press, it is worth about as much as Balanced, or a little less.
- **Key decision** : the counter works on breath. Men who hunt in pairs run after a ball that has already left.
- **Status** : accepted on 2026-12-28. Every value below is *proposed*, from a throwaway trial of 24,000 matches, computer against computer.

```mermaid
flowchart LR
  A[Two defeats in a row] --> B[Rival leans on Pack Press]
  B --> C[Plan drawn for tonight]
  C --> D[Match: Tempo tires the pressers]
  D --> E[Result kept with his plan]
  E --> F[GAME PLAN: last seen]
  F --> G[My choice for the next match]
  E --> A
```

| Deferred or risk | Owner |
| :---- | :---- |
| Vespera presses every night and could become an easy win | Claude measures, Marco decides |
| Weekly sessions of every club would start on the first day | Marco |
| The price of Tempo is not proven yet, the margin is wider than the effect | Claude, before the merge |
| The feel with the controller in hand | Marco, in play |

## Requirements
- **R1** : two defeats in a row put a rival under pressure. Two more in a row while he is under pressure end it. A win or a draw starts the count again. *Proposed.*
- **R2** : under pressure, he plays Pack Press 85 nights in a hundred and his usual plan on the others. He keeps his formation and his plan when behind. *Proposed.*
- **R3** : the plan of a night depends only on the career, the season, the day and the club. Opening the screen again, or loading the save again, never changes it.
- **R4** : every match of a career keeps the plan each side walked out with, matches between rivals included. My own is kept too.
- **R5** : GAME PLAN shows the rival of the day: the plan of his last match, the day, and one line on what hurts it. It never says that he will play it tonight.
- **R6** : a rival not seen this season is shown with his usual plan, marked as such.
- **R7** : when he has lost two in a row, the sheet says so. That is the visible reason.
- **R8** : against a side in Tempo, a pressing side spends more breath: its pressing cost is multiplied by 1.5. The aim is 5 to 8 points of wins over Balanced. Tuned on 2026-12-28, from 1.75: +6.6 ± 2.1.
- **R9** : against a side that is not pressing, Tempo strikes half as many one-timers, its passes fly wider, and the side that plays it spends 10% more breath. The aim is 0 to 3 points below Balanced. The breath was added on 2026-12-28, by Marco ("A little breath"): without it, Tempo stayed as good as Balanced or better.
- **R10** : R8 and R9 follow what the other side does at that moment, so a side that presses only when behind counts while it is behind.
- **R11** : R8 and R9 hold for both sides, mine and the rival's, and at half-time when I change my plan.
- **R12** : in a career, plans count from the first day for the six clubs, weekly sessions included. *Proposed.*
- **R13** : a career saved by 0.6.84 opens, plays on, and shows usual plans until each rival has been seen.
- **R14** : GAME PLAN fits without scrolling at 1280×720, 412×915 and 915×412, and works with the mouse, the finger and the controller.
- **R15** : a single match from KICK OFF has no sheet and no rival who changes. Tempo and Pack Press follow R8 and R9 there too.
- **R16** : no plan of the six clubs goes above 58% at a Chemistry of 67, and no club moves by more than 5 points in the league unless Marco agrees.

## Design
- **The rival's plan** : a function in `src/core` reads the results already kept and draws the night. Nothing new is saved for it.
- **The kept match** : `Result` gains an optional field for the two plans, as it did for the marks and the wages.[^1]
- **The breath** : the cost of pressing already goes through one place in the match; the chase is one more factor there.[^2]
- **The price** : the share of one-timers and the spread of a pass already read Tempo; both also ask whether the other side presses.[^3] So does the breath of the side in Tempo, in the same place as the chase.
- **The words** : for example `VESPERA, LAST SEEN DAY 4`, `Man-to-Man · Pack Press`, `Two men on the carrier. Quick passes wear them out.`
- **The screen** : a mock-up comes first, and Marco sees it before the screen is coded.

What the trial showed, 1,200 pairs of matches per line, Tempo against Balanced:

| Rival | Setting tried | Gain in points |
| :---- | :---- | :---- |
| Presses | as in 0.6.84 | +2.0 ± 4.0 |
| Presses | sharper passes and more one-timers | +4.5 ± 3.8 |
| Presses | pressing costs twice the breath | +9.0 ± 3.9 |
| Does not press | as in 0.6.84 | +5.1 ± 3.9 |
| Does not press | half the one-timers, passes twice as wide | +0.8 ± 3.9 |
| Does not press | half the one-timers, passes three times as wide | −1.9 ± 4.0 |

The rule of R1 and R2, replayed on 120 simulated seasons without Vespera: a rival presses 27 nights in a hundred, a season holds about 2.7 of my ten matches against such a rival, and one seen pressing does it again 73 times in a hundred.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **One counter** : Tempo against Pack Press, nothing else in this work. | R8, R9 |
| **Saves** : a career already saved still opens, and shows a rival's usual plan until he has been seen. | R6, R13 |
| **Same replay** : `src/core` stays free of display and replays identically. | R3 |
| **Balance** : no plan goes above the 58% ceiling, and the league is measured again before and after. | R16 |
| **Screen** : GAME PLAN still fits without scrolling at 1280×720, 412×915 and 915×412. | R14 |
| **Out of scope** : other counters, rivals who adapt to my plan, a change of plan at half-time by a rival, single matches, the full Manager Mode, and publishing. | R15; nothing here touches the others |

## Open questions from the intent
- **The exact reason** : how many defeats, and what brings a rival back to his usual plan? Two in a row, and two more in a row bring him back (R1, *proposed*).
- **How often the clue is right** : what share of nights does he repeat his last plan? About three in four when he was seen pressing (R2, *proposed*).
- **The size of the counter** : 5 to 8 points of wins is proposed. Is it felt with the controller in hand? The size is R8. The feel is deferred, because only play can tell: concern 4.
- **The price of Tempo** : how much worse than Balanced on an ordinary night, and by what in the match? 0 to 3 points, by fewer one-timers and wider passes (R9, *proposed*): concern 3.
- **Vespera** : it already presses every night. Does Tempo make it too easy to beat? Deferred, because the final values are needed: concern 1.
- **Weekly training** : today it starts for the rivals with my first change of plan. Does it start on the first day too? Yes, for all six clubs (R12, *proposed*): concern 2.

## Areas of concern
1. **Vespera** : with the breath cost doubled, Tempo won 67% of 200 matches against it, and Balanced 46%. Proposal: a club that presses by nature pays the chase in the same small share as the press, 15%, then the league is measured again. Owner: Claude for the measure, Marco for the choice.
2. **Sessions from the first day** : a player who never opens GAME PLAN stays on Rest while rivals train. Proposal: start them for everybody, because one hidden switch for the whole league is harder to explain, and measure what it costs that player. Owner: Marco.
3. **The price is not proven** : −1.9 ± 4.0 can still be zero. Proposal: measure the values kept on new matches, with a margin of 2 points or less. Owner: Claude.
4. **The feel** : breath is seen late in a match, so the counter may be won without being noticed. Proposal: Marco plays two matches against a pressing rival, one in Balanced and one in Tempo, before the merge. Owner: Marco.
5. **Tempo in my hands** : my team-mates never strike a one-timer without my word, so the one-timers of R9 do not reach a person who plays.[^4] The breath of R8 and of R9 does. Proposal: judge it in the same two matches. Owner: Marco.

[^1]: `src/core/season.ts:43`
[^2]: `src/core/match.ts:566`
[^3]: `src/core/ai.ts:161`
[^4]: `src/core/ai.ts:159`
