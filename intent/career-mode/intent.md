# Intent: the career mode
Author: Marco (« je veux travailler le mode career pour bien le cadrer », 2026-12-27). Status: accepted by Marco, 2026-12-27 (« Je l'accepte »).
Format: visual

Translated from the French notes, where Marco's answers and the sources are kept. His words are quoted as he wrote them.

## At a glance
- **Delivers**: a career in which a club can always climb back, each season has its story and its goal, and one can leave at the top to build everything again.
- **Sacrifices**: about twenty stories to write and to measure; selling the club waits for the second division; losing is a little less frightening.
- **Key decision**: the climb comes first. The help for the last clubs and the new names are out before the stories. (Q1, Q9)
- **Status**: accepted by Marco on 2026-12-27. Next step: the specification.

```mermaid
flowchart LR
  O[Goal, one out of three] --> S[Season and its big story]
  S --> R[Table]
  R -->|5th or 6th| A[Help from the league]
  R -->|title, from the 5th season| V[Offer for the club]
  A --> H[Winter: new recruits]
  V -->|no| H
  V -->|yes| E[Expansion club, at the very bottom]
  H --> O
```

## Problem
- **Name and substance**: « le mode season n,est pas vraiment une saison, c'est une carrière au finale ».
- **A vicious circle**: « si je ne gagne pas, j'ai pas de crédit pour équiper mon équipe ». His career carried on 12 times, all simulated: not one of the 48 seasons ended in the first two places.
- **Recruits without a name of their own**: « on reprend le nom du joueur et on y ajout I ou II ou III ». The game has 52 original names for six clubs; after them the first twelve come back with a number[^1].
- **Few stories**: 5 in 11 seasons of his career, none since 2080. The notebook has eleven, the game has five.

## Proposed outcome
- **The feeling**: a club that climbs; the story of the men and the dynasty matter as much. (Q1)
- **The bottom of the table**: it is hard, but a club can always climb back. (Q2)
- **Help from the league**: 1,200 credits a year to the 5th and the 6th, the same rule for the six clubs. Decided (« Oui, 1 200 »).
- **Recruits**: new names; a son comes up rarely, mostly when a story calls for him. (Q4)
- **The big story**: one a season, drawn at random, announced on the first morning, with a hidden turn; it changes what is at stake and never comes back in the same career. (Q5, Q12)
- **The reserve**: about twenty stories, five at a time, added to careers under way too. After them, seasons live on their own rivalries. (Q6)
- **Small stories**: beside the big one, some of them grow over several seasons. (Q5, note)
- **The goal**: the club offers three, the player picks one; a weak club can have a good season without a title. (Q8)
- **The sale**: after a title, from the fifth season on, an offer comes in. To say yes is to leave and build the expansion club. (Q7, Q10)
- **The expansion club**: it takes the place of the last club of the second division. (Q11)
- **Length**: no end. (Q3)
- **Order**: the help and the names, then the goals, five stories, and the sale last. (Q9)

## Affected users and systems
- **Marco and his friends**: those who play several seasons with the same club.
- **The game**: recruits, credits, stories, press, calendar, honours, locker room, saved games.

## Constraints
- **Saved games**: a career under way still opens, with its men and the names they have today.
- **One rule for all**: the six clubs follow the same rules for money and recruits.
- **Match**: the 200 reference matches do not move.
- **Balance**: each big story is measured before it is out.
- **Twelve clubs**: decided on 2026-12-25; the expansion club replaces one of them.
- **Second division**: its accepted intent is not redone here; selling the club waits for it.
- **Originality**: no name taken from the game of 1990, nor from a real person people know.
- **Language**: in the game and its repository, everything is in English.

## Open questions
- With the second division the 6th goes down: who then gets the 1,200 credits?
- What does a goal bring when it is met, and what does it cost when it is missed?
- How many new names does each country need, and how are they made?
- Which are the first five big stories?
- What does one keep when leaving for the expansion club: honours, money, a man?
- What becomes of the men of the club it replaces?

## Detail
Asked in three rounds on 2026-12-27; Marco took the recommended answer to each of the twelve questions. His notes:

- Q1: « B et C sont également important » (the story of the men, the dynasty).
- Q3: « on pourrait penser à l'introduction d'un club d'expension, à la vente du club de notre saison après x années ».
- Q4: « parfois selon les story line des saison avoir la famille ».
- Q5: « mais avec des petites histoires (side quest) au fil du temps qui peuvent se développer sur plusieurs saisons ».
- Added in round 1: « j'aimerais que les storylines changent de saison en saison, prévoit un bon nombre de storyline choisi de façon aléatoire pour la saison encours, la storyline ne doit pas revenir une fois associée à une saison, elle ne revient pas ».

Average place of his career in 2088 and 2089, all simulated: 5.5 today, 4.5 with 1,200 credits a year. Six rules were compared. A career played by hand has not been measured.

[^1]: `src/core/relief.ts:18`
