# Intent: The Season, first Blood Feud
Author: Marco. Status: accepted by Marco, 2026-12-22 ("I confirm").
Format: visual

## At a glance
- **Delivers**: two matches against Krasnometal Anvil, linked by a promo and by a grudge born on the floor.
- **Sacrifices**: no season, no other clubs, no credits; a match without an injury creates no Blood Feud, except through an aggressive promo.
- **Key decision**: the second match is felt first through one specific rival who comes looking for you.
- **Status**: accepted by Marco on 2026-12-22.

```mermaid
flowchart LR
  A[Match 1] --> B{Injury?}
  B -->|yes| C[Blood Feud]
  B -->|no| D[Promo]
  C --> D
  D -->|tone and promise| E[Match 2]
  E --> F[Outcome]
```

## Problem
- **Question of the stage**: "Do the decisions between matches change the matches?"[^1]
- **No memory**: every match starts from zero, with the same players at full strength[^2].
- **A faceless rival**: 64% of the injuries inflicted on New Sheffield come from a nameless Enforcer.

## Proposed outcome
- **Story**: what really happened in match 1 lights the Blood Feud.
- **Choice**: three promo tones, Respectful, Cocky and Aggressive, with one promise each.
- **Promises**: Respectful, no starter injured; Cocky, two goals by Mercer; Aggressive, injure a rival.
- **Feel**: in match 2, one specific rival goes after the player you control.
- **Faces**: every player of both clubs has a name, benches included.
- **Gauges**: Crowd Hype and Heat show between matches only; during a match, you sense them through the crowd and the rival.
- **Ending**: the promise is judged, an outcome falls, then it is over.

## Affected users and systems
- **Marco**: plays both matches and judges whether the second one is different.
- **The game**: the match engine, the screens and the menu.

## Constraints
- The tones, the promises and their memory follow the narrative matrix already decided[^3].
- A lightly injured player rests, or plays with a risk of making it worse, as in the career sheets[^4].
- The names are original; Marco validates them before they are settled.
- Matches keep the rules and the balance validated in stage 2.
- Out of scope: calendar, other clubs, transfers, credits, match simulation, Deflect and surveillance.

## Open questions
- Who is the rival when the injury comes from a player who went off himself, or when you are the one who injured somebody?
- What becomes of Mercer's promise if he is injured before match 2, or during it?
- How far can the rival go after you without undoing the balance and the three difficulty levels?
- What do Crowd Hype and Heat change in match 2, and by how much?
- What happens if you quit between the two matches?
- Where do you enter this story from the menu?

## Detail
Round 1, Marco's answers on 2026-12-22 (confidence 3 out of 5):
- Q1: "A — What really happened in match 1"
- Q2: "A — Respectful, Cocky and Aggressive, one promise each"
- Q3: "A — One specific rival who comes looking for me"
- Q4: "A — An outcome, then it is over"

Round 2, Marco's answers on 2026-12-22:
- Q5: "A — No starter injured, two goals by Mercer, injure a rival"
- Q6: "A — The player I control"
- Q7: "A — Yes, you propose and I validate"
- Q8: "A — Only between matches"

Measurements, 1,000 AI against AI matches, New Sheffield against Krasnometal, chances that a promise comes true without aiming for it:
- Finishing with no starter injured: 48%. Injuring a rival: 49%. Two goals by Mercer: 16%. One goal by Mercer: 52%. Holding all three Breakers: 10%. Landing The Guillotine: 8%.
- At least one injury in the match: 80%. Morozov injured: 0%.

[^1]: `C:/git/projects/SpeedBall/analyse/roadmap.md:11`
[^2]: `src/core/match.ts:175`
[^3]: `C:/git/projects/SpeedBall/analyse/narrative-matrix.md:3`
[^4]: `C:/git/projects/SpeedBall/design/02-career.md:28`
