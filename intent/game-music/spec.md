# Spec: the music of the game
From: intent.md (Marco, accepted 2026-12-25). Status: accepted by Marco, 2026-12-25 ("I accept").
Rules applied: `AGENTS.md` of the game's repository (a core without display, English in the repository, version in `CHANGELOG.md`), `design/14-audio-direction.md` of the project folder (sections 4 and 5).
Format: visual

## At a glance
- **Delivers**: *The Cascade* on the title screen, *Gridlock* or *Meltdown Protocol* in a match, three layers that come in and leave, a "Music" setting of its own.
- **Sacrifices**: the music drops at the moment of the blow, not just before it as in the notebook; *Meltdown Protocol* comes round every 16 seconds.
- **Key decision**: the three layers of a song always turn together; the game changes only their volume. Nothing can drift apart.
- **Status**: accepted by Marco on 2026-12-25; plan accepted the same day, code waiting for Marco's "let's code". Whatever is not in the intent is *proposed*.

```mermaid
flowchart LR
  E[Title screen] --> T[The Cascade]
  M[Match: score, clock, Hype] --> R[Rule of the steps]
  R --> L[Base, guitars, bass]
  K[Big blow or injury] --> D[Drop or silence]
  T --> V[Music volume]
  L --> D --> V
  V --> H[Speaker]
```

| Deferred or risk | Owner |
| :---- | :---- |
| Listen again to the pending sounds before coding | Marco |
| Cole and Amber: voices from Suno (Marco's answer, 2026-12-25) | Settled |
| Turn of the loops and memory on the iPhone 11 and the Pixel 10 | Claude measures, Marco tries |
| *Meltdown Protocol* may become tiresome | Marco, by playing |

## Requirements
- **R1**: on the title screen, *The Cascade* version 1 starts at the player's first gesture, voice included, then turns without end on 16 bars without a voice (from 38.2 to 70.6 s).
- **R2**: a match plays *Meltdown Protocol* if Heat is above 75 or if it is the final; all the others take turns between *Gridlock* and *Feed the Crane*, KICK OFF and WATCH included (since 2026-12-28): the first by chance, then one after the other. A match played over keeps its song. Training has no music.
- **R3**: the base plays alone until the first point. After that, the guitars play as long as the gap is one goal or less.
- **R4**: when the house is at 75 of Crowd Hype or more, the guitars play from start to end.
- **R5**: the bass comes in for the last 20 seconds of the second half, whatever the score, and stays for the whole of overtime.
- **R6**: a layer comes in over 1 second and leaves over 3 seconds. The layers of a song never drift apart.
- **R7**: the music drops by 6 dB on a big tackle and on a Link-Up Move that comes off, and is back in a third of a second. On an injury, it is silent until the ball is back in play.
- **R8**: CONTROLS has a "Music" setting, from 0 to 10, separate from "Volume", at 6 to begin with and kept from one visit to the next. At 0, no music file is downloaded.
- **R9**: at half time, the base plays alone. In a pause, the music is halved. At the end of the match, it fades out in 3 seconds. Window in the background: silence.
- **R10**: the music downloads after the game, without delaying the title screen or the kick-off. A file that is missing or unreadable gives a match without music, with no message and no failure.
- **R11**: nothing changes under `src/core`; a match played again gives exactly the same result, with or without music.
- **R12**: the present sounds keep their level and their colour.
- **R13**: all the music files together weigh 4.2 MB at most (3 at first, 3.6 with the menus, 4.2 with *Feed the Crane*: Marco, 2026-12-28). Only one song at a time stays in memory.
- **R14**: the README says that the music is made by Marco with Suno, and the mention of Suno stays in the files. Nothing from the `promo/` folder enters the repository.

## Design
- **A module of its own**, `src/game/music.ts`, beside `audio.ts`. The rule of the steps is a small function without sound: score, clock, half and Hype go in, three volumes come out. It is tested without a speaker.
- **Its own way out**: the music does not go through the compressor of the sounds, otherwise a guitar would push the impacts down.
- **The turn of the loop**: each file carries a little music before and after the loop, and the game turns between two marks. The silence added by the compression falls outside the marks.
- **The events already exist**: big tackle, Link-Up Move, injury, restart, half time and end of the match all reach `src/game/main.ts`.
- **The title screen starts from the full song**, not from the stems: the voice stops there by itself. The separate stems are kept for later. Preview to listen to, in the project folder: `music-check/cascade-title-preview.mp3`.
- **Estimated weight** at 96 kbit/s: *The Cascade* 0.8 MB (71 s), *Gridlock* 1.1 MB, *Meltdown Protocol* 0.6 MB. Total: 2.5 MB. In memory, *Gridlock* takes about 37 MB, the heaviest.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **The rules of the match do not change**: the music listens to the match, it never acts on it. | R11 |
| **Behind the impacts**: the music drops at every big tackle and falls silent on an injury; the approved sounds do not change. | R7, R12 |
| **The game first**: the music loads afterwards; the wait before playing gets no longer. | R10, R13 |
| **First version**: the title screen and the matches, nothing else. WATCH has the music, training does not. | R1, R2 |
| **Rule of the steps**: base until the first point; guitars when the gap is one goal or less; bass in the last 20 seconds. | R3, R5, R6 |
| **In a season**: at 75 of Crowd Hype and more, the guitars play from start to end; Heat above 75 chooses *Meltdown Protocol*, it no longer adds the bass. | R2, R4 |
| **No siren**: the low siren waits for later. | Absent from the requirements |
| **Separate volume**: turning the music off does not turn the impacts off. | R8 |
| **Songs chosen**: *The Cascade* version 1 on the title screen, *Gridlock* in an ordinary match, *Meltdown Protocol* on Rivalry Night and in the final. | R1, R2 |
| **The original The Cascade** never enters the game. | R14 |
| **The sounds first**: the roadmap asks that Marco listen again to the pending sounds before this code[^2]. | First point of Areas of concern |
| **Out of scope**: the code, as long as the plan is not accepted. | No code written |

## Open questions from the intent
- "What does the music do in a pause, at half time, in overtime and when the window goes to the background?" *Proposed*: R9, and R5 for overtime.
- "Does the bass of the last 20 seconds also play when the match is already won, and at the end of the first half?" *Proposed*: yes when the match is won, no in the first half (R5).
- "Is the music on by default, and at what volume?" *Proposed*: yes, at 6 out of 10 (R8).
- "What happens if a music file does not load?" *Proposed*: the match is played without music (R10).
- "Is the level "behind the impacts" the right one? To be judged by ear in the game (Marco's confidence: 3 out of 5)." Put off, because only playing can settle it: concern 3.

## Areas of concern
1. **The sounds first.** Line 8 of the roadmap waits for Marco's ear. Owner: Marco. *Proposed*: do not start the code before.
2. **The voice of The Cascade.** If Cole and Amber are real people, their consent is needed before publication. Owner: Marco. *Proposed*: the answer blocks the publication, not the code. **Answered by Marco on 2026-12-25: "Voices from Suno".** This point no longer blocks the publication.
3. **The level.** The 6 dB and the 6 out of 10 are starting points. Owner: Marco. *Proposed*: three levels to compare in a real match before the publication.
4. **Dropping before the blow.** The notebook wants a drop 50 to 100 ms before contact; the game only knows of the blow when it lands. Owner: Claude. *Proposed*: drop at contact, which asks for no change in the core of the match.
5. **Phones.** The turn of the loop and the memory are not measured. Owner: Claude, with Marco's trials. *Proposed*: a trial on the iPhone 11 and the Pixel 10 from the first slice.
6. **The 16-second loop.** *Meltdown Protocol* comes round at least six times a half. Owner: Marco. *Proposed*: if it becomes tiresome, cut a second passage and alternate.

[^2]: `project:analyse/roadmap.md:104`
