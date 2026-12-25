# Spec: Shinkuro Phantoms, the play round the shutters
From: ../../intent.md (Marco, accepted 2026-12-25). Status: accepted by Marco, 2026-12-25 (« Je l'accepte »).
Story: The play round the shutters
Owner: Marco
Depends on: nothing
Rules applied: `AGENTS.md`; the accepted intent; what is marked *proposed* was accepted with this spec.
Format: visual

## At a glance
- **Delivers**: Shinkuro playable locally in KICK OFF and WATCH, a side that stands high, goes through the shutters all the time, and gets a burst from each crossing.
- **Sacrifices**: no arena, faces or locker room in this part; nothing online; the AI seldom manages the last-instant crossing itself with the ball.
- **Key decision**: the identity comes from the places and the runs; the burst is there for the feeling, for it hardly changes who wins.
- **Status**: accepted by Marco on 2026-12-25 and coded on a branch. R1.12, his trial, passed the same day (« C'est amusant »).

```mermaid
flowchart LR
  P[A side that stands high] --> G[Waiting at the shutter]
  G --> A{When does he go?}
  A -->|Open shutter| N[Small burst]
  A -->|Last half second| L[Great burst]
  A -->|Too late| B[He runs into it, on his feet]
  N --> C[Counter-attack]
  L --> C
```

| Deferred or risk | Owner |
| :---- | :---- |
| The burst may be felt too little, or too much | Marco |
| Mates who wait at the shutters may look disobedient | Marco |
| Locker room of KICK OFF, left to the dressing up | Marco |
| Pink and colour blindness, left to the dressing up | Marco |

## Requirements
- **R1.1** The club exists: Shinkuro Phantoms, of Shinkuro in Japan, nine men and three reserves with invented names, the synergy Phantom Step. The nine: a Goalkeeper, a Tank, three Disruptors, a Playmaker, three Strikers. (*proposed*)
- **R1.2** It is picked in KICK OFF and WATCH, on either side. It is neither in the season nor in the BLIND TEST.
- **R1.3** The side stands high and on the two lanes of the shutters; two men go to the man with the ball. (*proposed*)
- **R1.4** A man of Shinkuro who changes halves takes an open shutter when it is near his way. When his side has the ball, the men of the lanes wait at the shutter and leave in the last 0.7 second. (*proposed*)
- **R1.5** Through an open shutter: 10 % faster for 2 s; in the last half second before it closes, 40 % for 3 s. With the ball or without, both ways, for the men of the AI and for the man of the person. (*proposed*)
- **R1.6** A shutter gives its burst once to a man each time it opens: going back and forth earns nothing. (*proposed*)
- **R1.7** The man of the person obeys nobody else. A mate who is passed to, or who must go to the ball, to its carrier or in front of the goal, leaves the shutter. The share of the time the carrier has a free mate ahead stays within the range of the six clubs.
- **R1.8** Between 40 and 60 % of wins in single matches between AIs, over at least 600 matches against the six clubs.
- **R1.9** The trial uses existing figures repainted in pink `#ff3ca5`, with the simplified logo; at least 0.12 away from every club.
- **R1.10** The burst is seen and heard: a trail behind the man, short for the small one, long for the great one, with a sound already in the game for the great one. For the man of the person, the controller shakes. (*proposed*)
- **R1.11** The 200 reference matches give the same result and are not recorded again; a saved game opens as it was.
- **R1.12** Marco plays a few matches locally and says what he thinks. If it is no fun: two touch-ups at most, then another way of playing. The dressing up starts only after his yes.

## Design
- **A list apart**: the six clubs stay as they are, for the season and the BLIND TEST use them. Guests have their own list, read by KICK OFF and WATCH.
- **Two separate pieces**: the burst is a rule of the match (the synergy); places, waiting and runs are the club's way of playing. A club without these settings plays exactly as before.
- **No new chance**: the burst depends only on the clock of the shutters and on where the man is.
- **Weakened like the others**: injuries take from the synergy, as for the six clubs.
- **What a throwaway trial showed first**: a side that stands low won only 22 to 29 %; one that stands high, 49 %.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **Marco's notebook**: the name, the city, the arena, the synergy Phantom Step and the star Kaito Sato come from it. | R1.1 for the name, the city, the logo and the synergy. The arena and Kaito Sato come in the other part. |
| **Originality**: no name, picture, text, sound or arena plan taken from the game of 1990. | R1.1 and R1.10: invented names, Marco's logo, sounds already in the game. |
| **References**: the 200 reference matches are never recorded again. | R1.11. |
| **Seasons under way**: they go on as they are. | R1.2 and R1.11: Shinkuro stays out of the list the season uses. |
| **Control**: playing Shinkuro must not feel as if the side disobeys. | R1.7, then Marco's trial (R1.12). |
| **Balance**: between 40 and 60 % of wins in single matches, between two AIs. (Q7) | R1.8. |
| **Bounded work**: if the trial is no fun, two touch-ups, then another way of playing. (Q8) | R1.12. |

## Open questions from the intent
- What living round the shutters means on the floor: places, runs, strength and length of the burst. → Answered by R1.3 to R1.6.
- The locker room of KICK OFF for Shinkuro. → Left to the dressing up: it leans on the season and does not help to judge the play.
- The blind test, which draws among all the clubs: is Shinkuro in it? → Not during the trial (R1.2). To be seen again when the club is complete.
- Whether a colour-blind person can read the pink. → Left to the dressing up, which settles the colours. Until then R1.9 keeps the least distance.

## Areas of concern
1. **The feeling of the burst.** No measure says whether 40 % is fun. Owner: Marco. *Proposed*: try it first; a change of strength counts as a touch-up.
2. **Obedience.** Measured between AIs only. Owner: Marco. *Proposed*: if the mates seem deaf, the waiting at the shutter is the first thing to cut.
3. **The last-instant crossing is rare for an AI with the ball**: about 0.4 a match. Owner: Marco. *Proposed*: accept it, then look at WATCH.
4. **Two men together in the last half second**: at 4 % of closings only. Owner: Marco. *Proposed*: not promised; the first touch-up if the play lacks allure.
