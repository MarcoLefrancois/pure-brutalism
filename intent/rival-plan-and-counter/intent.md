# Intent: A rival's plan, and what beats it
Author: Marco Lefrancois. Status: accepted by Marco Lefrancois, 2026-12-28 ("I confirm").
Format: visual

## At a glance
- **Delivers** : in a career, a rival sometimes turns to Pack Press, GAME PLAN shows the last plan he was seen playing, and Tempo beats that press.
- **Sacrifices** : Tempo loses its small edge on ordinary nights, and careers under way change too.
- **Key decision** : the sheet is a clue, never a certainty. It says what he played last, not what he plays tonight.
- **Status** : accepted on 2026-12-28, one counter only. The others wait until Marco has judged this one in play.

```mermaid
flowchart LR
  A[Rival in trouble] --> B[Turns to Pack Press]
  B --> C[His match is kept with its plan]
  C --> D[GAME PLAN: last seen]
  D --> E{My bet}
  E -->|Tempo, he presses| F[Edge for me]
  E -->|Tempo, he does not| G[I pay the price]
```

## Problem
- **Blind choice** : "Right now you set up your team, but you do not know whether it counters the other team or not."
- **Rivals never change** : each one keeps its own plan for the whole career.[^1]
- **Nothing to counter** : over 17,820 simulated matches, Tempo won 54.4% against Pack Press and 53.3% against Balanced. The gap is inside the margin.[^2]
- **So showing the plan is not enough** : the information would change almost nothing in the result.

## Proposed outcome
- **I see him coming** : a rival changes for a reason I can read in the season, such as a run of defeats.
- **I know his last plan** : GAME PLAN shows it, with the day it was seen and what hurts it, in a few words.
- **I make a bet** : he often does it again, not always.
- **My choice counts** : Tempo clearly helps against a press, and is a little worse than Balanced against a rival who does not press.
- **It is felt in play** : Marco can say after a few matches whether it changed how he prepares.

## Affected users and systems
- **Players** : anyone in a career, from the first day, saved careers included.
- **Game** : the season, the match rules of Tempo and Pack Press, the saved file and the GAME PLAN screen.

## Constraints
- **One counter** : Tempo against Pack Press, nothing else in this work.
- **Saves** : a career already saved still opens, and shows a rival's usual plan until he has been seen.
- **Same replay** : `src/core` stays free of display and replays identically.
- **Balance** : no plan goes above the 58% ceiling, and the league is measured again before and after.
- **Screen** : GAME PLAN still fits without scrolling at 1280×720, 412×915 and 915×412.
- **Out of scope** : other counters, rivals who adapt to my plan, a change of plan at half-time by a rival, single matches, the full Manager Mode, and publishing.

## Open questions
- **The exact reason** : how many defeats, and what brings a rival back to his usual plan?
- **How often the clue is right** : what share of nights does he repeat his last plan?
- **The size of the counter** : 5 to 8 points of wins is proposed. Is it felt with the controller in hand?
- **The price of Tempo** : how much worse than Balanced on an ordinary night, and by what in the match?
- **Vespera** : it already presses every night. Does Tempo make it too easy to beat?
- **Weekly training** : today it starts for the rivals with my first change of plan. Does it start on the first day too?

## Detail
Answers given in French on 2026-12-28, translated:

- **Q1, what pushes a rival to Pack Press** : "A, a visible reason."
- **Q2, how far the last known plan can be trusted** : "A, a clue."
- **Q3, what Tempo costs when the rival does not press** : "A, a real price."
- **Q4, where rivals change plan** : "A, every career, from the first day."
- **What is missing** : left empty.
- **First request** : "It would be fun to have the last known strategy of the opponent, so as to adapt, to be able to counter."

Facts found on the way:

- Until GAME PLAN is touched, no tactics apply to anybody in a career.[^3]
- A season lasts ten days.[^4]
- Vespera is the only one of the six league clubs that always presses.[^5]
- A kept match has the score, the injuries and the marks, not the plans.[^6]
- The simulations put computer against computer. The effect for a person holding the controller is not measured.

[^1]: `src/core/season.ts:153`
[^2]: `design-notes:analyse/measure-counter-plans-results.txt:12`
[^3]: `src/core/season.ts:147`
[^4]: `src/core/season.ts:25`
[^5]: `src/core/squads.ts:68`
[^6]: `src/core/season.ts:42`
