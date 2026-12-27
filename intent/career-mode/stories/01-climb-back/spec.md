# Spec: the climb
From: ../../intent.md (Marco, accepted 2026-12-27). Status: accepted by Marco, 2026-12-27 (« Je l'accepte »).
Rules applied: `AGENTS.md` of this repository; measures on Marco's own career, 2026-12-27.
Format: visual
Récit: the climb
Responsable: Marco
Dépend de: rien

Translated from the French specification Marco accepted.

## At a glance
- **Delivers**: the last two clubs get 1,200 credits each winter, and recruits have names of their own.
- **Sacrifices**: 288 names and 72 first names to write and read over; a career that has received a new name no longer opens in an older version of the game.
- **Key decision**: a son has a first name, "Tom Priestley", and never again "Priestley III".
- **Status**: accepted by Marco on 2026-12-27. Next step: the plan.

```mermaid
flowchart LR
  F[End of the season] --> T[Final table]
  T -->|5th and 6th| A[1,200 credits each]
  T --> L[Men who retire]
  L --> C{Son of a former man?}
  C -->|1 in 10| K[First name and his father's name]
  C -->|otherwise| N[New name from the country]
  A --> H[Winter report]
  K --> H
  N --> H
```

| Deferred or risk | Owner |
| :---- | :---- |
| Who gets the help once the 6th goes down | Marco, with the second division |
| A chosen name may be that of a real person people know | Marco reads the list |
| A number of three digits on a shirt | Claude, to see on screen |

## Requirements
- **R1.1**: on the way to the next year, the clubs placed 5th and 6th get 1,200 credits each, before the other clubs do their winter buying.
- **R1.2**: the rule is the same for the six clubs, mine included; the first four get nothing.
- **R1.3**: the winter report says who got the help and how much, and why when it is my club.
- **R1.4**: each club has 48 new names, four for each place among the twelve, so 288 in all.
- **R1.5**: a name serves once in the whole league; none is already worn by a man in the game.
- **R1.6**: each name comes from the country of the club, and the recruit counts as a local.
- **R1.7**: the order is fixed: the original names of today, then the new ones. The old names in II to IX serve only when all the rest is used up.
- **R1.8**: about one recruit in ten is the son of one of the first twelve of his club, of the same trade as his father, after his father has retired. One son for each father, and at most one for each club every five winters.
- **R1.9**: a son has a first name and his father's name; his card says whose son he is.
- **R1.10**: a career under way still opens; its men keep their names, even in III or IV, and the new names come the next winter. A father whose II, III or IV has already come up has no son on top of it.
- **R1.11**: the same career always gives the same recruits; loading it again changes no name.
- **R1.12**: the 200 reference matches do not move.

## Design
- **The help**: paid by the final table, just before the passage to the next year (`next`, `src/core/season.ts`). It is exactly the rule that was simulated. Amount and places in one constant; nothing new in the saved game.
- **The names**: one list for each club in a new file of `src/core`, four names for each place. The Boilermen and Ironport are both British: two separate lists, industrial for one, naval and Scottish for the other, like the names of today.
- **The numbers**: a saved game finds a recruit by his number in a fixed list. Numbers go up to 295 today, sales included; the new names take 300 to 347 and the sons 400 to 411.
- **The count**: in Marco's career a club uses at most 18 names in ten winters, since two boys are offered for each man who leaves. 48 more names last about 25 winters, on top of the original ones.
- **The sons**: a first name written in advance for each of the first 72 men, since the list must be fixed. The draw has dice of its own, from the seed of the career: what recruits have in them does not change. The stories of part 3 may call for a son.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **Saved games**: a career under way still opens, with its men and the names they have today. | R1.10, proven with Marco's real career |
| **One rule for all**: the six clubs follow the same rules for money and recruits. | R1.2, R1.4, R1.8 |
| **Match**: the 200 reference matches do not move. | R1.12 |
| **Originality**: no name taken from the game of 1990, nor from a real person people know. | R1.5, and the list read by Marco before the release |
| **Language**: in the game and its repository, everything is in English. | Every text of this part |

## Open questions from the intent
- "With the second division the 6th goes down: who then gets the 1,200 credits?" Deferred, because the second division does not exist yet: concern 1.
- "How many new names does each country need, and how are they made?" 48 for each club, surnames of the country, four for each place (R1.4 to R1.6).
- The four others belong to parts 2, 3 and 4.

## Areas of concern
1. **The help and going down.** Owner: Marco. Proposal: keep it for the 5th and 6th of each division, and measure again.
2. **Finishing 5th rather than 4th.** The 4th gets nothing and may be tempted to lose. Owner: Marco. Proposal: accept it; each match lost already costs the 200 credits of a win.
3. **A climb that stays slow.** With the help, Marco's simulated career goes from 5.5 to 4.5 in 2088 and 2089, not to the top. Owner: Marco. Proposal: judge by playing before touching the amount.
4. **Back to an old version.** A career with a new name is refused by earlier versions. Owner: Claude. Proposal: say so in the release note, and update both phones before moving a file.
5. **The shirt.** Owner: Claude. Numbers of three digits exist already; check on screen that 300 to 411 can be read, and 450 to 561 for a man who was sold.
