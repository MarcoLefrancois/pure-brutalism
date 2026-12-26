# Spec: The Anvil Dome, the pilot layout
From: intent.md (Marco, accepted 2026-12-26). Status: accepted by Marco, 2026-12-26 (« J'accepte la spec »).
Rules applied: `framing`; `AGENTS.md` of this repository; no conflict between them.
Format: visual

## At a glance
- **Delivers**: at the Anvil Dome, the four Pylons go from 14 m by 8 to 11 m by 5 from the centre, in KICK OFF and WATCH.
- **Sacrifices**: an even tighter centre (10 m), because it makes Krasnometal too strong; playing against Krasnometal at its own place, put off.
- **Key decision**: 11 m by 5. There are 60 % more men around the Pylons, and the strength of Krasnometal does not measurably change.
- **Status**: accepted by Marco on 2026-12-26 (« J'accepte la spec »), points marked *proposed* included.

```mermaid
flowchart LR
  C[Mode and home club] --> Q{Krasnometal at home, KICK OFF or WATCH?}
  Q -->|Yes| S[Tight: 11 by 5]
  Q -->|No| N[Usual: 14 by 8]
  S --> M[Match: rebounds, AI, Link-Ups]
  N --> M
  M --> I[Picture: Pylons in the same place]
  M --> J[WATCH log: layout noted]
```

| Deferred or risk | Owner |
| :---- | :---- |
| C1: the feeling is not proved, only the crowding is measured | Marco |
| C2: one metre less is enough to upset the balance | Agent |
| C3: KICK OFF does not let one face Krasnometal at its own place | Marco |
| C4: two layouts for one arena, depending on the mode | Marco |
| C5: the Pinball Relay comes out less often | Agent |

## Requirements
- **R1** When Krasnometal is at home in KICK OFF or WATCH, the Pylons stand 11 m from the centre lengthwise and 5 m across. (*proposed*)
- **R2** Everywhere else they stay at 14 m and 8 m: other arenas, season, TRAINING and BLIND TEST, even if Krasnometal plays there.
- **R3** Their number, size, points and shattering on the third hit do not change.
- **R4** The layout is symmetrical: turned by half a turn it is the same, before and after half time.
- **R5** No man starts a kickoff inside a Pylon of the tight layout; one who would stands beside it.
- **R6** The picture, the shadows and the close shots show the Pylons where the ball bounces, also when the fixture changes without reloading the page.
- **R7** A match of the WATCH log plays again identically, on the right layout; an old entry, with no layout noted, plays again on the usual one.
- **R8** The 200 reference matches pass without being recorded again.
- **R9** Between AIs, on at least 1,100 matches per layout and the same draws, Krasnometal wins at most 4 points more on the tight layout than on the usual one. (*proposed*)
- **R10** On those matches the log finds no man stuck and no ball outside, and at most one match in 100 carries another anomaly. (*proposed*)
- **R11** Before the match, one line in English announces the different floor; it gives no figure. (*proposed*)
- **R12** Marco plays a few matches with Krasnometal and watches one, then says whether one feels the difference. Nothing goes online before his answer.

## Design
- **The layout is given to the match**, not deduced from the club: otherwise the season and the BLIND TEST, which use the same squads, would take it too.
- **Two named layouts**, the usual one by default. A match created without a word is today's match, which protects the reference matches.
- **The AI does not change**: it already reads the places of the Pylons in the match, to go around them and to aim.
- **The picture**: the Pylons are built once, at the start; they have to be moved when the layout changes.
- **The WATCH log**: it plays a match again from the draw and the two clubs; it needs the layout as well.

### Measures

Matches between AIs, Krasnometal against the nine other clubs, 0.6.49, 1,188 matches per layout, same draws, before R5 was written:

| Per match | 14 by 8 (usual) | 11 by 5 (tight) |
| :--- | ---: | ---: |
| Wins of Krasnometal | 56.9 % | 58.9 % |
| Men within 3 m of a Pylon, on average | 0.70 | 1.14 |
| Pylons hit, Krasnometal and opponent | 2.8 and 2.4 | 2.7 and 2.1 |
| Goals, both clubs | 3.10 | 3.25 |
| Tackles | 117 | 117 |

At 10 m, on an older version, Krasnometal won 62 to 68 % of its matches: set aside. 12 by 5 (58.5 %) and 11 by 7 (58.6 %) are the two touch-ups kept ready.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **Symmetry**: neither side is favoured, before or after half time. | R4 |
| **Only the Pylons move**: size of the floor, goals, Breakers, Shutters and Overloads stay in place. | R1 moves the Pylons only; R8 protects the rest |
| **Same Pylons**: same number, same size, same points, same shattering on the third hit. | R3 |
| **Balance**: at the Anvil Dome, Krasnometal wins no more than today, within the margin of the measure. (*proposed*) | R9 |
| **Other arenas**: their matches stay identical, and the 200 reference matches are never recorded again. | R2, R8 |
| **Season**: calendar, matches and careers under way do not change. | R2 |
| **BLIND TEST**: it keeps the present floor. | R2 |
| **Originality**: no arena plan taken from the game of 1990. | The layout comes from our measures: four Pylons already in the game, moved (R1) |
| **Bounded work**: if the trial is no fun, two touch-ups at most, then we stop. (*proposed*) | R12; 12 by 5 and 11 by 7 are ready |
| **Repository**: no code before the clone of the game is sound again. | New clone read on 2026-12-26: clean, at 0.6.49 |

## Open questions from the intent
- « How far from the centre do the Pylons stand? » 11 m lengthwise, 5 m across (R1). *proposed*
- « If the trial is good but Krasnometal wins too much, what is tuned: the floor or the club? » The floor. Touching the club would change its seasons too. *proposed*
- « How does one play against Krasnometal at its own place, when KICK OFF is always played at the player's club? » Put off, because choosing the arena is a menu option of its own (C3).
- « Is the different floor announced before the match, or left for the player to find out? » Announced in one line (R11). *proposed*
- « What about the season if the pilot is accepted: would the arena have two layouts, depending on the mode? » Put off, because the answer depends on the trial (C4).

## Areas of concern
- **C1. The feeling is not proved.** Crowding goes up by 60 %, but the number of tackles between AIs does not move. Owner: Marco. Proposal: the trial decides (R12).
- **C2. The balance tips between 11 and 10 m.** Owner: Agent. Proposal: every touch-up goes through R9 again.
- **C3. Krasnometal at home as an opponent.** In KICK OFF one tries the layout only by playing Krasnometal. Owner: Marco. Proposal: accept this limit for the pilot.
- **C4. Two layouts for one arena.** The season at the Anvil Dome keeps the old one. Owner: Marco. Proposal: decide after the trial, with a measure on whole careers.
- **C5. Fewer Pinball Relays.** 0.23 a match instead of 0.28. Owner: Agent. Proposal: accept it; look again if Marco notices.
