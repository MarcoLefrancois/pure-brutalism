# Spec: the same face in a match
From: ../../intent.md (Marco, accepted 2026-12-27). Status: accepted by Marco, 2026-12-27 (« I accept it »).
Rules applied: `AGENTS.md` (rules without display in `src/core`, English in the repository, the version in `CHANGELOG.md`).
Format: visual

## At a glance
- **Delivers**: every recruit plays in a real sculpted body, with the face of his card, his age, his number and his name on his back.
- **Sacrifices**: about 10 MB more, so nearly all that is left of the 15 MB allowed; only three bodies for all the recruits.
- **Key decision**: the game puts each recruit together, from a bare armour and a small piece of skin, instead of shipping one whole painting for each player.
- **Status**: accepted by Marco on 2026-12-27 (« I accept it »).

```mermaid
flowchart LR
  A[18 bare armours<br/>3 bodies, 6 clubs] --> M[Put together<br/>before the match]
  V[44 faces<br/>24 young, 20 marked] --> M
  F[Card of the recruit<br/>face, age, number, name] --> M
  C[3 sculpted bodies<br/>already in the game] --> J[The recruit<br/>on the pitch]
  M --> J
```

| Deferred or risk | Owner |
| :---- | :---- |
| The finished version has not been timed on the Pixel | Claude |
| The weight comes close to the 15 MB | Claude |
| Helmet in the colours of the club in a match, of steel on the card | Marco |

## Requirements
- **R3.1** In a match a recruit has a sculpted body and the face of his card, in my club and in the five other clubs of the career.
- **R3.2** The face in the match has the age of the one on the card: young, then marked from the season he is 30.
- **R3.3** A heavy trade has the heavy body, a running trade the body of the runner, a woman the body of the woman.
- **R3.4** The skin of the face, the neck and the arms has one tone, from the front and from the back.
- **R3.5** Armour and helmet are in the colours of the club the recruit plays for, also after a sale.
- **R3.6** The number is painted on the chest and on the back, the name on the back. A long name is squeezed and stays on its plate.
- **R3.7** A recruit who comes on during the match has his face too, and an implant fits him as it fits the others.
- **R3.8** If a picture is missing or does not load, the recruit plays in the body made in code. Nobody disappears and the match starts.
- **R3.9** On the Pixel 10, a match with 12 recruits in my team starts at most half a second later than with 12 painted players, and stays as smooth.
- **R3.10** The added pictures weigh 11 MB at most, phone sizes included.
- **R3.11** Nothing is added to the save. A career already begun shows its recruits in a match from this version on.
- **R3.12** Players already painted, the invited clubs, the quick match and the 8 and 16 bit versions do not change.

## Design
- **Three bodies already there**: that of Cruz for the heavies, of Sato for the runners, of Lindqvist for the women. All have an open face, and their files serve as they are.
- **The bare armour**: the painting of these bodies with no number and no name, once for each club.
- **The piece of skin**: face, neck, arms and collar, cut out of the painting of the bank. The script gives the back of the arms the tone of the face. One piece serves the six clubs.
- **Putting together**: the game lays the skin on the armour, then writes the number and the name.
- **Where it plugs in**: a player with no painting gets the body made in code. A recruit comes before that, with the face his card already asks for.
- **The rules of the game**: nothing changes in `src/core`.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **15 MB more at most**: menus and match together. | R3.10: 3.4 MB for the menus and 11 MB at most for the match |
| **One change of face only**: recruits already in a career change in one single version, announced; a man stays a man, a woman stays a woman. | R3.1, R3.3: the match takes the face of the card |
| **The names are fixed**: the list published in 0.6.66 does not change. | No name touched |
| **The sons stay men**: their 72 first names are those of men. | R3.3 |
| **Careers still open**: nothing new in the save. | R3.11 |
| **The rules do not move**: the 200 reference matches stay identical. | Display only; the matches are played again |
| **Players already painted keep their pictures**: they do not age in this work. | R3.12 |
| **The 8 and 16 bit versions do not change**. | R3.12 |
| **Nothing from the game of 1990**. | The folder of the paintings is an argument of the script |

## Open questions from the intent
- « Can the second age of a face be drawn from the first picture by a tool, or does it take a second picture, so up to 36 more? To settle with a trial on one face. » Answered by part 2: by a tool. The marked face holds in a match too.
- « Does the face in a match fit in the 15 MB, and how long does a team take on the Pixel? To measure. » It fits: 3.4 MB for the menus and 9.7 MB for the match. The time: concern 1.
- « How often are there twins in real careers? To measure. » Answered by part 2.
- « At what age does the face change? » Answered by part 2: at 30.

## Areas of concern
- **1. The time on the Pixel.** Owner: Claude. The trial was timed on it, five passes: 12 recruits take 322 to 546 ms more than 12 painted players, median 383. Only the first pass is over half a second. *Proposed*: the bodies of my next match are put together on the screens before it. To time again with the finished version.
- **2. The weight.** Owner: Claude. About 1.9 MB are left of the 15. The 16 faces set aside in part 2 would take about 2.4 MB in a match, and do not fit without a higher limit.
- **3. The helmet.** Owner: Marco. The portraits have a steel helmet. Settled by Marco on 2026-12-27: the colours of the club in a match, because the helmet helps to tell the teams apart; the card does not change.
- **4. Three bodies for all.** Owner: Claude. Two heavy recruits have the same armour with the same scratches. *Proposed*: accepted; face, skin, number and name tell them apart.
