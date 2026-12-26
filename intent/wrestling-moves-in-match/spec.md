# Spec: Wrestling moves in the match
From: intent.md (Marco, accepted 2026-12-26). Status: accepted by Marco, 2026-12-26 (« J'accepte la spec »).
Rules applied: `framing`; `AGENTS.md` of this repository and of the French notes; no conflict between them.
Format: visual

Translated from the French notes. Marco's words are quoted as he wrote them.

## At a glance
- **Delivers**: first Spear, Clothesline and Wall Crush in every match; then the Double Slam and the rival's move, on the big nights.
- **Sacrifices**: a blow from behind keeps the present fall; the Impact Cam does not follow the body yet; one block, one plan.
- **Key decision**: a blow needs a force of 0.70, and each condition lowers or raises it. In simulation: 3.8 moves a match in KICK OFF, 4.3 with a grudge.
- **Status**: accepted by Marco on 2026-12-26 (« J'accepte la spec »), points marked *proposed* included.

```mermaid
flowchart LR
  A[Heavy tackle, man down] --> B{From behind?}
  B -->|Yes| C[Present fall]
  B -->|No| D{Force needed reached?}
  H[Story, attributes, size] --> D
  D -->|No| C
  D -->|Yes| E{Wall within 3 m?}
  E -->|Yes| F[Wall Crush]
  E -->|No| G[Spear or Clothesline]
```

| Deferred or risk | Owner |
| :---- | :---- |
| C1: Cocky will almost never show, the star does not tackle | Marco |
| C2: the landing sound is still to be chosen | Marco |
| C3: the Double Slam comes about one big night in three | Marco |
| C4: the tackler's gesture is cut very early | Agent |
| C5: the count is measured between AI clubs, not with a human | Marco |
| C6: smoothness on a phone is not measured | Marco |
| C7: the rival's move has not been seen yet | Marco |

## Requirements

### First slice: the three moves
- **R1** A move happens when a heavy tackle puts the man down, the blow does not come from behind, and its force reaches the force needed.
- **R2** The force needed starts at 0.70, then every condition that holds is added (*proposed*):

| Condition | Force needed |
| :--- | ---: |
| The tackler has 75 or more in AGR or in POW | −0.05 |
| The tackler is clearly bigger | −0.05 |
| The tackler is clearly smaller | +0.10 |
| The man of the grudge gives or takes the blow | −0.10 |
| Aggressive: your team hits the man you threatened | −0.15 more |
| Cocky: your star hits | −0.10 |
| Respectful: every man of the match | +0.05 |
| Deflect | 0 |

- **R3** The Enforcer and the Tank give the Clothesline; the Disruptor, the Striker, the Playmaker and the keeper give the Spear.
- **R4** If a wall is less than 3 m away in the direction of the blow, the move is a Wall Crush, whatever the trade; never in the mouth of a goal. (*proposed*)
- **R5** Over 210 matches between AI clubs, there are 3 to 5 moves a match on average. (*proposed*)
- **R6** A small man who brings down a bigger one makes the crowd react louder than another move does.
- **R7** The tackler keeps his gesture until the rules free him, then runs again with no visible jump.
- **R8** The man hit gets up at the same moment as today, at the same place.
- **R9** If the move injures the man, it goes on to the ground, then the Gantry scene plays as today.
- **R10** The sound of the tackle does not change. The landing, and the wall for the Wall Crush, has a sound of its own, fainter when the action is far.
- **R11** From above (Classic View), each move is recognised: the sparks do not hide it.
- **R12** The moves exist in KICK OFF, in a season and in WATCH, with no line in SETTINGS. Without a grudge, only attributes and size count.
- **R13** Nothing changes under `src/core`, and the 200 reference matches pass without being recorded again.
- **R14** On the same machine, a match with moves does not lose more than 5% of its frames per second. (*proposed*)

### Second slice: the big nights
- **R15** A big night is a Rivalry Night or a final; these moves appear in no other match.
- **R16** On a big night, every successful *Guillotine* that puts the man down becomes a Double Slam, whatever the force of the blow. (*proposed*)
- **R17** On a big night, the man of the grudge gives his own move in place of the Spear or the Clothesline; at the wall, the Wall Crush stays.
- **R18** This move is called *The Receipt*: the man spins on himself and lands face down. Marco sees it on the trial page before it enters a match. (*proposed*)

### Proof
- **R19** Marco plays a few matches after each slice and says whether he keeps the moves. Nothing goes online before his answer.

## Design
- **One place decides**: a function without chance is given the blow and the conditions, and answers a move or none. It is tested without a picture.
- **The display reads, it never writes in the match.** The same match gives the same score, with or without moves.
- **The conditions already exist**: the man of the grudge is in the match, the attitude and the man named are in the season[^1]. No new data, no save to convert.
- **The wall is foreseen at the moment of the blow**: the body must be carried towards it from the start, so contact is not waited for.
- **The end walls**: the trial page only knows the side walls; the two others must be added.
- **The gestures come from the trial page**, which stays the place to judge a move before it enters a match.
- **The Impact Cam** keeps its present triggers.

### Measures
Matches between AI clubs, 0.6.50, blows from behind left out, 210 matches without a grudge and 140 with one:

| Starting force | Moves a match | Median | Maximum | Matches with none |
| :--- | ---: | ---: | ---: | ---: |
| 0.65 | 4.8 | 4 | 14 | less than 1% |
| **0.70 (proposed)** | **3.8** | **4** | **11** | **3%** |
| 0.75 | 2.8 | 3 | 10 | 9% |
| 0.80 | 2.0 | 2 | 8 | 15% |

At 0.70, per match:

| Measure | Result |
| :--- | :--- |
| Clothesline, Spear, Wall Crush | 2.0; 1.4; 0.4 |
| By trade | Disruptor 1.3; Enforcer 1.3; Tank 1.0; Playmaker 0.1; Striker 0.1 |
| Small man against a bigger one | 0.24 |
| With a grudge, no attitude | 4.3 |
| With Respectful | 3.1 |
| Threatened man who takes a move, without then with Aggressive | 0.34 then 0.57 |
| Star who gives a move with Cocky | less than 0.01 |

- **Wall**: closer than 3 m, the man met it in all 92 cases measured; closer than 5 m, in 94% of cases.
- **Tackler**: free 0.13 s after the blow at the latest in nine cases out of ten.
- **Scripts**: kept with the French notes, outside this repository.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **Rules untouched**: nothing changes under `src/core`; paths, time on the ground, injuries and balance stay the same. | R8, R9, R13 |
| **Sound of the tackle**: it does not change; the sound of the move is a second beat, on landing. | R10 |
| **Original moves**: no name, signature gesture or visual taken from a wrestler or a wrestling league. (*proposed*) | Common wrestling names for the first three; R18 goes through the trial page |

## Open questions from the intent
- « What force does a blow need, and by how much does each condition lower it, to stay at about 4 moves a match? » 0.70, and the table of R2. *proposed*
- « What does the tackler do, who can leave 0.13 s after the blow? » His gesture stops when the rules free him, then blends into the run (R7). *proposed*
- « What is seen when the move injures the man and the Gantry comes for him? » The move down to the ground, then the crane. It grabs the man 1.25 s after the blow and the longest move lasts about 0.7 s (R9). *proposed*
- « What is the move of the man of the grudge? » *The Receipt*, to be seen on the trial page (R18, C7). *proposed*
- « Is there a rival's move in a final, when there is no grudge? » No: the Double Slam remains. The press never speaks before a final, so the attitude plays no part there. *proposed*
- « Does the game stay smooth in a match and on a phone? » On a computer, R14. On a phone, deferred, because it takes Marco's device (C6).
- « Which landing sound, of Slab, Plates and Boards? For Marco to judge on the trial page. » Deferred, because the choice is made by ear (C2).

## Areas of concern
- **C1. Cocky will almost never show.** The star is a Striker: between AI clubs, he puts a man down on a heavy blow, not from behind, 0.03 times a match. Owner: Marco. Proposal: keep the rule as decided, because a human player can tackle with him. Other option: Cocky also makes your star a target, and the opponent brings him down more easily.
- **C2. the landing sound.** Owner: Marco. Proposal: start with Slab, the closest to concrete, until he chooses.
- **C3. a rare Double Slam.** *The Guillotine* puts a man down on a heavy blow 0.3 times a match with a grudge. With the threshold of the other moves it would almost have vanished, so R16 removes it. Owner: Marco.
- **C4. the gesture cut short.** 0.13 s is enough to strike, not to finish the movement. Owner: Agent. Proposal: judge it in a match in slow motion, then shorten the gesture if the cut shows.
- **C5. a human does not play like the AI.** He may charge far more often. Owner: Marco. Proposal: count the moves during his trial matches and correct the 0.70 if needed.
- **C6. the phone.** Owner: Marco. Proposal: a match on his device before anything goes online.
- **C7. The Receipt is only an idea.** Owner: Marco. Proposal: try it on the trial page at the start of the second slice.

[^1]: `src/core/match.ts:207` and `src/core/story.ts:96`
