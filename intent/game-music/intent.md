# Intent: the music of the game
Author: Marco ("Frame the code", 2026-12-25). Status: accepted by Marco, 2026-12-25 ("I confirm").
Format: visual

Translated from the French on 2026-12-25, once the code was written. Marco's words are translated too.

## At a glance
- **Delivers**: music on the title screen and during matches, rising and falling with the action.
- **Sacrifices**: the other menus and the arenas stay without music; a big tackle alone does not make it rise; on the very first launch, it may come in late.
- **Key decision**: the score and the clock make the music rise: the base alone until the first point, the guitars when the match is close, the bass in the last 20 seconds.
- **Status**: accepted by Marco on 2026-12-25; no code. Next step: the specification.

```mermaid
flowchart LR
  T[Title screen] --> C[The Cascade]
  S[Season: Hype and Heat] --> D[Starting level]
  A[Score and clock] --> N[Level of the music]
  D --> N
  N --> G[Gridlock or Meltdown]
  G --> I[The impacts stay in front]
```

## Problem
- **No music**: the game has only the sounds of impacts, crowd and arena; all of them are made by the code[^1].
- **The request**: the roadmap was waiting for Marco's loops; they are ready and approved[^2].
- **The notebook's plan does not move**: Crowd Hype and Heat are set before the kick-off, and in a season only[^3]. Followed to the letter, the level would stay the same for a whole match.
- **A lost step**: Rivalry Night is Heat above 75[^3], and *Meltdown Protocol* replaces *Gridlock* there. The bass step of *Gridlock*, tied to Heat, would therefore never play.

## Proposed outcome
- **On the title screen**: the player recognises the game by *The Cascade*; the voice opens, then leaves room for the menu.
- **In a match**: they feel the tension rise without looking at the score.
- **On a great night**: they recognise a Rivalry Night or a final by its music.
- **Always**: a tackle is heard as well as it is today.

## Affected users and systems
- **The player**, on computer and phone, in the browser and in the apps.
- **The sound of the game, the CONTROLS screen** and the weight to download.

## Constraints
- **The rules of the match do not change**: the music listens to the match, it never acts on it.
- **Behind the impacts**: the music drops at every big tackle and falls silent on an injury; the approved sounds do not change.
- **The game first**: the music loads afterwards; the wait before playing gets no longer.
- **First version**: the title screen and the matches, nothing else. WATCH has the music, training does not.
- **Rule of the steps**: base until the first point; guitars when the gap is one goal or less; bass in the last 20 seconds.
- **In a season**: at 75 of Crowd Hype and more, the guitars play from start to end; Heat above 75 chooses *Meltdown Protocol*, it no longer adds the bass.
- **No siren**: the low siren waits for later.
- **Separate volume**: turning the music off does not turn the impacts off.
- **Songs chosen**: *The Cascade* version 1 on the title screen, *Gridlock* in an ordinary match, *Meltdown Protocol* on Rivalry Night and in the final.
- **The original The Cascade** never enters the game.
- **The sounds first**: the roadmap asks that Marco listen again to the pending sounds before this code[^2].
- **Out of scope**: the code, as long as the plan is not accepted.

## Open questions
- What does the music do in a pause, at half time, in overtime and when the window goes to the background?
- Does the bass of the last 20 seconds also play when the match is already won, and at the end of the first half?
- Is the music on by default, and at what volume?
- What happens if a music file does not load?
- Is the level "behind the impacts" the right one? To be judged by ear in the game (Marco's confidence: 3 out of 5).

## Detail
**Start, 2026-12-25**

- Method: "Be guided".
- "What should make the music rise?": "The match itself". The guitars and the bass come in with the action; Crowd Hype and Heat set the starting level.
- Folder name: "game-music".

**Round 1, 2026-12-25**

- Q1, what makes the music rise: "A: The score and the clock" (guitars when the gap is one goal or less, bass in the last 20 seconds; a big tackle alone changes nothing).
- Q2, first version: "A: The title screen and the matches".
- Q3, place of the music: "A: Behind the impacts", confidence 3 out of 5.
- Q4, phone: "A: The game first, the music next".
- Added by Marco: a single version of The Iron Boiler will be handed in; it will serve after this first version.

**Round 2, 2026-12-25**

- Q5, at 0 to 0: "A: The base until the first point". Corrects the rule of Q1, which would have played the guitars from the kick-off.
- Q6, Crowd Hype and Heat: "A: Hype: guitars from the start; Heat: Meltdown". A deliberate departure from the notebook, which tied the bass to Heat.
- Q7, where the music plays: "A: Every match, not training".
- Q8, low siren: "A: After the first version".

**Put off until after the first version**: The Iron Boiler and the arenas, the other menus, the low siren, *The Cascade* when the teams walk in for a final and when the title is won, its version 2.

**Material**: `analyse/soundtrack-suno-prompts.md` and `analyse/music-loops/`, in the project folder.

[^1]: `game:src/game/audio.ts:4`: "All sound is synthesised: no recording, nothing borrowed".
[^2]: `project:analyse/roadmap.md:104`
[^3]: `game:src/core/story.ts:82` and `game:src/core/air.ts:39`.
