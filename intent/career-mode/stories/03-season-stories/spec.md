# Spec: the stories of the season
From: ../../intent.md (Marco, accepted 2026-12-27). Status: accepted by Marco, 2026-12-28 (« Je l'accepte »).
Rules applied: `AGENTS.md` of this repository; measures on simulated seasons, 2026-12-27.
Format: visual
Récit: the stories
Responsable: Marco
Dépend de: 02-season-goals

Translated from the French specification Marco accepted. His answers and the sources are kept in the French notes.

## At a glance
- **Delivers**: each season can have its big story, drawn among five, with a hidden decision and an end played on the floor; the four small stories of today get a sequel.
- **Sacrifices**: two pages before the first match, one more decision a season, no credits at the end; after five stories, the next set is needed.
- **Key decision**: the end leaves a modest mark that lasts, not money. (Q27, Q34)
- **Status**: accepted by Marco on 2026-12-28, areas of concern 1 and 2 included, and the plan the same day.

```mermaid
flowchart LR
  M[First morning] --> T[A story drawn among those that can be]
  T --> O[Choice of the goal]
  O --> J[First matches]
  J --> D{Hidden turn}
  D -->|first answer| F[End on the floor]
  D -->|second answer| F
  F --> K[A mark that lasts, and the honours]
```

| Deferred or risk | Owner |
| :---- | :---- |
| The Betrayal: the star of a club cannot be sold in the game | Marco, by accepting this specification |
| One answer always better than the other | Claude, measured before the release |
| The reserve is empty after five stories | Marco, with the second set |

## Requirements
**The big story**
- **R3.1**: on the first morning, a story is drawn at random among those that can be and that my career has never had; it is announced before the choice of the goal. (Q5, Q12, Q32)
- **R3.2**: a story already lived never comes back in the same career. If none can be, the season starts without one and nothing says so. (Q5, Q6)
- **R3.3**: the announcement says who and what, and warns that a turn will come, without saying which or when. (Q12)
- **R3.4**: the turn comes one morning between the 4th and the 7th match: one page, two answers, each with its price written on it. It cannot be avoided, and the answer is final. (Q26)
- **R3.5**: the end is decided on the floor, after the last match of my club at the latest; a page says how it ends. (Q26)
- **R3.6**: the end leaves a mark that lasts, good or bad, never credits. (Q27, Q34)
- **R3.7**: the story and the goal are judged apart; both can be read on the career screen. (Q25)
- **R3.8**: if the man of the story leaves the club or ends his career before the end, the story closes without a mark, and the page says so.
- **R3.9**: only my club lives a big story; the others play a part in it. (Q31)

**The five stories**
- **R3.10**: The Betrayal, Underdog Run, The Chosen Son, The Snub and Commissioner Interference follow the table of the Design section. (Q24, Q28)
- **R3.11**: The Snub is about my best man in last year's vote, whatever his rank, if the winner plays elsewhere. (Q33)
- **R3.12**: Underdog Run asks for 3 wins or fewer last year; The Chosen Son, for an outfield man of the country aged 24 or less.

**The small stories**
- **R3.13**: each of the four can get a sequel in a later season, once only, with two answers. (Q29, Q35)
- **R3.14**: three decisions a season at most: the turn, and two small ones, sequels included. Never two on the same morning; the turn goes first. (Q30)

**The career and the balance**
- **R3.15**: a career already started still opens; if its season is under way, the first big story comes the year after. Version 0.6.77 opens a career with stories and forgets them.
- **R3.16**: the same career always draws the same stories; loading it again changes nothing.
- **R3.17**: the story, my answer and its end stay in the honours and on the card of the man.
- **R3.18**: the 200 reference matches do not move.
- **R3.19**: before the release, each turn is played both ways from the same seasons, at least 60 times: the gap in wins between the two answers stays at 5 points or less, and the good end comes between 1 and 3 times out of 4 in new leagues.
- **R3.20**: the chances of the goals stay within the limits of R2.15, stories included.

## Design
The conditions, answers and marks follow the outlines Marco accepted; the figures are **proposed** and set with R3.19.

| Story | Turn: first answer | Second answer | Good end | Good mark | Bad mark |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **The Betrayal**: a rival courts the best man I can sell | Sell him to that rival, at the usual price | Hold him: Team Chemistry −3 until the end | Win the last match against that rival | Held: +2 for him. Sold: crowd +8 next year | Crowd −8 next year |
| **Underdog Run**: the papers have us last | Rest them: energy restored, crowd −8 | Ride the wave: crowd +8, tiredness kept | Finish 4th or better | Crowd +8 next year | Crowd −8 next year |
| **The Chosen Son**: a boy of the country carries the city | Protect him: two matches out of the nine | Let him face the crowd, which boos him | 3 goals or men on the crane before the end | +2 for him, for good | He learns half as fast next year |
| **The Snub**: the vote forgot my best man | Play for his revenge: he never leaves the nine | Tell him to wait: Team Chemistry −3 | Do better than the winner in their last duel | +2 for him, for good | He leaves the next winter; a recruit takes his place |
| **Commissioner Interference**: somebody in the league has an eye on us | Accept: the evening leans our way, Scrutiny +15 | Refuse: it leans against us | Win that evening | Crowd +8 next year | Crowd −8 next year |

- **Where**: a new file of rules in `src/core`, beside `tales.ts`, without a screen or a clock.
- **The saved game**: a field apart. An unknown story kept with the small ones would make an older version refuse the career (`written`, `src/core/tales.ts`).
- **The arranged evening**: by the crowd and the energy at the start only; the rules of the match do not change.
- **"+2"**: in the two numbers of his trade, like The Weight of the Crown.
- **The sequels**: the recruit of The Last Stand wants to prove himself; the old wound of The Return wakes up before a big match; the loser of Mentor vs. Protege asks for his place or the door; the man booed in The Weight of the Crown sees his implant go to a young man.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **Saved games**: a career under way still opens, with its men and the names they have today. | R3.15, R3.16, shown with Marco's real career |
| **One rule for all**: the six clubs follow the same rules for money and recruits. | R3.6: no credits; the sale keeps the price of any sale |
| **Match**: the 200 reference matches do not move. | R3.18 |
| **Balance**: each big story is measured before it is out. | R3.19, R3.20 |
| **Originality**: no name taken from an existing game, nor from a real person people know. | Titles from Marco's notebook, men already in the game |
| **Language**: in the game and its repository, everything is in English. | The texts, and this English version |

## Open questions from the intent
- "Which are the first five big stories?" The Betrayal, Underdog Run, The Chosen Son, The Snub and Commissioner Interference (R3.10).
- The others belong to parts 1, 2 and 4.

## Areas of concern
1. **The man of The Betrayal.** Owner: Marco. The game refuses to sell the star of a club (`bid`, `src/core/purse.ts`), and the notebook speaks of him. Accepted: the story takes the best man who can be sold, and the star stays safe. It can only be when there is such a man.
2. **The sale pays.** Owner: Marco. "Not money" (Q27) is about the end of the story. Accepted: the sale of the turn pays the usual price, like any sale; otherwise nobody would choose to sell.
3. **The departure of The Snub.** Owner: Claude. Losing a good man weighs more than a modest mark. Proposal: keep it, and soften it if the measure goes past R3.19.
4. **The reserve.** Owner: Marco. With five stories, seasons are empty again around the sixth year. Proposal: play this set, then frame the second.
5. **Matches played by hand.** Owner: Marco. Everything is measured on simulated matches. Proposal: adjust after a season played.

## Detail
Asked in three rounds on 2026-12-27; Marco took the recommended answer to each of the twelve questions (Q24 to Q35).

How often a story could be, before any was written: 186 club seasons in new leagues, 20 in Marco's career, all simulated.

| Condition | New leagues | Marco's career |
| :--- | ---: | ---: |
| One of my men exactly 2nd in the vote | 17 % | 0 of 20 |
| One of my men from 2nd to 5th | 40 % | 0 of 20 |
| An outfield man of the country aged 24 or less (The Chosen Son) | 95 % | 20 of 20 |
| 3 wins or fewer (Underdog Run) | 21 % | 75 % |
