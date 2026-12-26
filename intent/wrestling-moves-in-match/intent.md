# Intent: Wrestling moves in the match
Author: Marco (« Cadrer pour le match », 2026-12-26). Status: accepted by Marco, 2026-12-26 (« Je confirme, écris la spécification »).
Format: visual

Translated from the French notes, where Marco's answers were given. His words are quoted as he wrote them.

## At a glance
- **Delivers**: three wrestling moves, Spear, Clothesline and Wall Crush, on the heaviest blows of a match; then two moves for the big nights.
- **Sacrifices**: no grapple, no throw over the back, no new combo to trigger; ordinary tackles keep the present fall.
- **Key decision**: rare moves, about 4 a match, which the story, the attributes and the size of the men make easier or harder.
- **Status**: accepted by Marco on 2026-12-26; the specification follows.

```mermaid
flowchart LR
  A[Heavy tackle] --> B{Violent enough?}
  B -->|No| C[Present fall]
  H[Story, attributes, size] --> B
  B -->|Yes| D{A wall behind him?}
  D -->|Yes| E[Wall Crush]
  D -->|No| F[Spear or Clothesline]
```

## Problem
- **One fall only**: a match has about 25 falls on a heavy tackle, and all of them use the same animation[^1].
- **The big blow does not stand out**: about 4 of these falls come from a blow of force 0.7 or more, and nothing sets them apart on the ground.
- **The request**: « Concept Wrestling Moves lors des impacts avec améliorations des sons et des scènes » (Marco, 2026-12-26).

## Proposed outcome
- **Rare**: about 4 moves a match, on the heaviest blows.
- **The trade picks the move**: a man is known by his gesture; Clothesline for Enforcer and Tank, Spear for the others.
- **The wall**: Wall Crush on a big blow only.
- **The conditions help**: story, attributes and size make a move easier; none of them is required.
- **The attitude names a man**: Aggressive, the one you threatened takes a move more easily; Cocky, your star gives one more easily; Respectful, fewer moves; Deflect changes nothing.
- **The feat**: a small man can bring down a bigger one, on a near perfect blow; the crowd reacts louder.
- **The big nights**: on a Rivalry Night and in a final, *The Guillotine* becomes a Double Slam by two men, and the man of the grudge has a move of his own.
- **The order**: the three moves first, the big nights next.
- **The proof**: Marco's opinion after a few matches. (*proposed*)

## Affected users and systems
- **Players**: all of them, in every match, with no setting to turn the moves off. Story and attitude exist in a season only.
- **Game**: how bodies are shown, and the sounds; the trial page already exists.

## Constraints
- **Rules untouched**: nothing changes under `src/core`; paths, time on the ground, injuries and balance stay the same.
- **Sound of the tackle**: it does not change; the sound of the move is a second beat, on landing.
- **Original moves**: no name, signature gesture or visual taken from a wrestler or a wrestling league. (*proposed*)

## Open questions
- What force does a blow need, and by how much does each condition lower it, to stay at about 4 moves a match?
- What does the tackler do, who can leave 0.13 s after the blow?
- What is seen when the move injures the man and the Gantry comes for him?
- What is the move of the man of the grudge?
- Is there a rival's move in a final, when there is no grudge?
- Does the game stay smooth in a match and on a phone?
- Which landing sound, of Slab, Plates and Boards? For Marco to judge on the trial page.

## Detail
- **Round 1, Marco's answers (2026-12-26)**:
  - Q1, how rare: « A — Environ 4 par match », confidence 3 out of 5.
  - Q2, what decides: « A — Le métier ». Note: « Il faudrait avoir des conditions pour avoir l'action : storyline, l'attitude sélectionner lors des échanges pour la storyline, les attributs du joueurs y sont proprices. La grosseur du joueurs ».
  - Q3, Wall Crush: « A — Seulement sur un gros choc ».
  - Q4, matches: « B — Tous, sans réglage ». Note: « on pourrait avoir une très courte liste de move spécial pour les Rivalry Night et Finale ? onpourrait y voir des combos et tag teams ».
- **Round 2, Marco's answers (2026-12-26)**:
  - Q5, conditions: « A — Elles rendent la prise plus facile ».
  - Q6, attitude: « A — Elle désigne un homme ».
  - Q7, small against big: « A — Oui, mais c'est un exploit ».
  - Q8, big nights: « A — Un habillage de The Guillotine, puis une prise de rival », confidence 3 out of 5.
- **First slice, Marco's answer after his trial (2026-12-26)**: « Je les garde. J'essaie le téléphone avec toi, puis on prépare la publication ; rien en ligne encore ». The landing sound and the phone are still to be judged.
- **On his phone (2026-12-26)**: « C'est fluide ». The landing sound stays Slab until he says otherwise.
- **Attitudes of the game**: Respectful, Cocky (the star scores two goals), Aggressive (you put a given man out of the match) and Deflect[^2]. The match already knows the man of the grudge[^3].
- **Size, at 0.7 and more, per match**: the tackler is bigger 1.6 times, the same size 1.7, smaller 0.7.
- **Attributes, at 0.7 and more**: AGR or POW of 75 or more for the tackler in 2.0 cases out of 4.1.
- **Existing move by two men**: *The Guillotine* succeeds 0.4 times a match (120 matches).
- **Measured on 2026-12-26**, 120 simulated matches between the six clubs of the league, per match. Falls on a heavy tackle: 24.8. Force of 0.5 and more: 9.0; 0.6: 6.4; 0.7: 4.1; 0.8: 2.1. At 0.6, from 0 to 14 a match, median 6.
- **By trade, at 0.7 and more**: Disruptor 1.8; Tank 1.1; Enforcer 0.9; Playmaker 0.2; Striker 0.1.
- **Direction of the blow, at 0.7 and more**: from the front 3.6 out of 4.1. All heavy tackles: from behind 14.9 out of 24.8.
- **The man meets a wall** within half a second: 5.2 times on a heavy tackle, 1.0 time at 0.6 and more.
- **Scripts**: kept with the French notes, outside this repository.
- **Limit**: matches between AI clubs only; a human may charge more or less often.
- **Trial page**: `/wrestling.html`, commit `3384317`.

[^1]: `src/game/figure.ts:328`
[^2]: `src/core/story.ts:18`
[^3]: `src/core/match.ts:209`
