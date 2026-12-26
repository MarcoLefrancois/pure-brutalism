# Intent: One celebration per star
Author: Marco (« J'aimerais travailler les célébrations de PURE BRUTALISM », 2026-12-26). Status: accepted by Marco, 2026-12-26 (« Oui, j'accepte »).
Format: visual

Translated from the French notes. Marco's words are quoted as he wrote them.

## At a glance
- **Delivers**: a signature celebration for the star of each of the ten clubs, and the six present gestures corrected for everybody else.
- **Sacrifices**: no body is sculpted again, no open hand; every gesture is done with closed fists.
- **Key decision**: the signature is seen at the star's goals and at the end of a won match, so that even a goalkeeper has his.
- **Status**: accepted by Marco on 2026-12-26; the specification follows.

```mermaid
flowchart LR
  A[Goal] --> B{By the star?}
  B -->|Yes| C[His signature]
  B -->|No| D[One of the six corrected gestures]
  E[Match won] --> F{Star still in play?}
  F -->|Yes| C
  F -->|No| G[To be decided]
```

## Problem
- **The request**: « les mettre à jour (modèle 3D via Sculta et optimiser) » and « en envisager par “vedette” par équipe » (Marco, 2026-12-26).
- **Nothing sets a star apart**: the gesture depends on the trade only, not on the club nor on the man[^1].
- **Gestures look alike**: three of the six end in the same pose, and the arms of Cold Stare do not cross.
- **Four stars almost never seen**: between AI clubs, Reid and Cruz never score, Takahashi and Morozov 0.03 and 0.12 goals a match.
- **A win is not celebrated**: the result panel comes 2.6 s after the end, without any gesture[^2].

## Proposed outcome
- **A signature**: each star has a gesture of his own, drawn from his club and his story.
- **At his goals**: he does it when he scores.
- **At the win**: he also does it at the end of a match his club won.
- **The other men**: they keep the six gestures, with an end of its own for each and arms that really cross.
- **A prop where it helps**: modelled with Sculta, such as a chain or a valve.
- **The order**: Mercer and Morozov on the trial page, then the four other clubs of the season, then the four guests.
- **The proof**: Marco's opinion on the trial page, then in a match, on a computer and on a phone. (*proposed*)

## Affected users and systems
- **Players**: all of them, in every match; the guest clubs only play in KICK OFF and WATCH.
- **Game**: the drawing of the men, the end of the match, the sounds and the page `/celebrations.html`.

## Constraints
- **Rules untouched**: nothing changes under `src/core`; the reference matches pass without being recorded again.
- **Length**: the stop after a goal stays at 3.5 s[^3].
- **Bodies kept**: the present models, which already come from Sculta, are not sculpted again.
- **The scorer stays put**: he does not slide and does not float during his gesture.
- **Smoothness**: a celebration costs no more than an ordinary image of play. (*proposed*)
- **Original gestures**: nothing is taken from a real work, league or athlete.
- **Publication**: no push, no merge into `main` and nothing online without Marco's agreement.
- **Out of scope**: the second slice of the wrestling moves, which will also touch `figure.ts` and `main.ts`.

## Open questions
- Do the ten proposed gestures suit him?
- Does a star who scores twice do the same gesture again, when the present rule forbids the same one twice in a row?
- What is seen at the win if the star is injured or replaced?
- What is seen at the end of a drawn or lost match?
- Does the gesture of the win fit in the 2.6 s before the result panel?
- In a season, who inherits the signature when the star retires?
- Must the lamp, out after 1.8 s, last to the end of the gesture?
- Which gestures ask for a prop, and which sounds go with them?
- Does the game stay smooth on a real phone?

## Detail
- **Marco's answer (2026-12-26)**, to « Est-ce que tu prends mes quatre recommandations sur les célébrations ? »: « Oui, les quatre ». That is: at his goals and at the end of a won match; keep the bodies, redo the gestures, a Sculta prop where it helps; the six present ones corrected, for everybody but the stars; Mercer and Morozov first.
- **The verdict on the trial page (R12, 2026-12-26)**: « Oui, en match ». The six and the two signatures, Blow the Valve and Three Blows, go into the match as they are.
- **The verdict on the first slice in a match (R20, 2026-12-26)**, to « Est-ce que la première tranche te convient, sur PC et sur téléphone ? »: « Oui, ça me va ». Publishing it is a separate decision.
- **The verdict on the second slice, trial page (R13, 2026-12-26)**, to « Est-ce que je mets ces quatre célébrations dans les matchs ? »: « Oui, en match ». Drop Anchor, Lights Out, Break the Ice and Close the Gate go into the match as they are, the ice shards included.
- **The verdict on the second slice in a match (R20, 2026-12-26)**, to « Est-ce que les quatre célébrations te vont, en match ? »: « Oui, ça me va ». Then: « publie la deuxième tranche quand la mesure est finie ».
- **Smoothness of the second slice (R18, 2026-12-26)**, same Intel chip: 71 to 72 images a second in play and in the celebrations of Reid, Vance, Lindqvist and Cruz. On the first goal the longest image took 56 to 83 ms, on a machine shared with other sessions; the 50 ms of R18 is not proven. The long image noted here at the result panel was made by the measuring script, see below.
- **The verdict on the third slice, trial page (R14, 2026-12-26)**, to « Les quatre gestes te vont-ils pour passer en match? »: « Oui, en match ». Shutter, The Angle, Stoke and Dust Off go into the match as they are, the door behind Sato, the steam and the embers of Kowalski included.
- **Publishing the third slice (R20, 2026-12-26)**, said by Marco while the smoothness was being measured: « publie la troisième tranche quand la mesure est finie ».
- **Smoothness of the third slice (R18, 2026-12-26)**, same Intel chip: 60 images a second, the median, in play and in the four celebrations. On the first goal the longest image took 20 ms for Sato, Takahashi and Kowalski, 50 ms for Miller, on a machine shared with other sessions. No real phone was measured.
- **No freeze at the result panel (2026-12-26)**: the 330 to 870 ms noted for the second slice, and the 380 to 470 ms for the third, came from the measuring script. Its last witness sum blocked the page 3.6 s after the whistle, just as the panel opens; run 3 s later, the long image moved with it. Without it the longest image is 44 to 74 ms after a short match and 116 to 168 ms after three goals. In the traces, taken on the short match, the graphics chip is drawing the panel for the first time.
- **"Star"**: the man on the poster of the club, not its best scorer; they are two different men in six clubs out of ten[^4].
- **Gestures [proposed]**: Mercer, Blow the Valve; Morozov, Three Blows; Reid, Drop Anchor; Vance, Lights Out; Lindqvist, Break the Ice; Cruz, Close the Gate; Sato, Shutter; Takahashi, The Angle; Kowalski, Stoke; Miller, Dust Off.
- **Goals a match**, 540 matches between AI clubs, 108 per club: Mercer 1.19; Lindqvist 1.02; Sato 1.00; Miller 0.56; Vance 0.52; Kowalski 0.18; Morozov 0.12; Takahashi 0.03; Reid and Cruz 0.00. A human can make anybody score; not measured.
- **Smoothness**, Intel chip, picture reduced by the game: 72 images a second in play as in a celebration; 1.44 million triangles against 1.32.
- **Sculta 0.5.1**: the `.glb` carries the shape and flat colours, without skeleton, animation or painting. The gestures are written in the code.
- **Limit of the bodies**: the hand is a single bone, without fingers.

[^1]: `src/game/celebrate.ts:5`
[^2]: `src/game/main.ts:594`
[^3]: `src/core/match.ts:223`
[^4]: `src/core/story.ts:26`
