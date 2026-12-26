# Intent: The Anvil Dome, the pilot layout
Author: Marco (« Cadrer l'Anvil Dome », 2026-12-26). Status: accepted by Marco, 2026-12-26 (« Je l'accepte »).
Format: visual

Translated from the French notes, where Marco's answers were given. His words are quoted as he wrote them.

## At a glance
- **Delivers**: a first arena where the floor itself changes, The Anvil Dome, with the four Pylons closer to the centre.
- **Sacrifices**: the season keeps the present layout for now; no other layout is drawn before Marco's trial.
- **Key decision**: lift the rule « same plan everywhere », for this arena only.
- **Status**: accepted by Marco on 2026-12-26 (« Je l'accepte »), points marked *proposed* included. Tried by Marco the same day: « Oui, c'est amusant ».

```mermaid
flowchart LR
  A[Same plan everywhere] --> B[Pylons closer at the Anvil Dome]
  B --> C[Simulated matches: balance]
  C --> D[Trial by Marco]
  D --> E{Does one feel the difference?}
  E -->|Yes| F[Frame other layouts]
  E -->|No, after two touch-ups| G[Keep one plan]
```

## Problem
- **One floor only**: each arena has its light, its floor, its giant and its sounds, but plan, walls and rules are the same everywhere[^1].
- **Playing at home changes nothing**: the four Pylons stand in the same places in every match[^2].
- **The request**: « Configuration du terrain, ajouter des variantes ? » (Marco, 2026-12-26).
- **The risk**: Krasnometal already wins 61 % of its single matches between AIs, above the target of 40 to 60 %. A floor cut for it may widen the gap.

## Proposed outcome
- **The feeling**: there is no room in the centre; one goes between the blocks or around them. (*proposed*)
- **Known without the scenery**: one can tell the Anvil Dome by the path one takes. (*proposed*)
- **For both clubs**: the visitor can use the Pylons too; the floor is not a one-way trap. (*proposed*)
- **Where**: KICK OFF and WATCH, when Krasnometal is at home. (*proposed*)
- **The proof**: what Marco thinks after a few matches, as for Shinkuro. (*proposed*)
- **What follows**: a yes opens the framing of other layouts; a no keeps the single plan.

## Affected users and systems
- **Players**: those who pick Krasnometal in KICK OFF, or a fixture it hosts in WATCH.
- **Game**: the places of the Pylons, the movement of the AI, the Pinball Relay, the picture of the arena and the simulated matches.

## Constraints
- **Symmetry**: neither side is favoured, before or after half time.
- **Only the Pylons move**: size of the floor, goals, Breakers, Shutters and Overloads stay in place.
- **Same Pylons**: same number, same size, same points, same shattering on the third hit.
- **Balance**: at the Anvil Dome, Krasnometal wins no more than today, within the margin of the measure. (*proposed*)
- **Other arenas**: their matches stay identical, and the 200 reference matches are never recorded again.
- **Season**: calendar, matches and careers under way do not change.
- **BLIND TEST**: it keeps the present floor.
- **Originality**: no arena plan taken from the game of 1990.
- **Bounded work**: if the trial is no fun, two touch-ups at most, then we stop. (*proposed*)
- **Repository**: no code before the clone of the game is sound again.

## Open questions
- How far from the centre do the Pylons stand?
- If the trial is good but Krasnometal wins too much, what is tuned: the floor or the club?
- How does one play against Krasnometal at its own place, when KICK OFF is always played at the player's club?
- Is the different floor announced before the match, or left for the player to find out?
- What about the season if the pilot is accepted: would the arena have two layouts, depending on the mode?

## Detail
- **Why this arena**: the notebook gives Krasnometal a heavy line of Tanks and Enforcers that closes space together. A tight centre carries that play further.
- **Why the Pylons**: the AI already reads their places in the match. Shutters and Breakers are fixed in the code. A Breaker 13 m from the centre had made 72 % of matches go to a side that aimed at nothing else.
- **Present places**: 14 m from the centre lengthwise and 8 m across, on a floor of 60 m by 34.
- **Rule lifted**: the accepted specs of Shinkuro and Aetheris say that plan, walls and rules are those of the other arenas. Both stay true for those clubs.

[^1]: `src/game/houses.ts:1`
[^2]: `src/core/match.ts:325`
