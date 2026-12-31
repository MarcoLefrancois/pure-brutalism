# Plan: the music of the game (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-25 ("I accept the plan"). Slices 1 to 5 are coded; what is left is under "Where it stands".

A single plan, in the game's repository, in five slices that can each be heard in the game. Surveyed on `main` aa00eab, 2026-12-25 (version online: 0.6.35). **Nothing starts before step 0.**

## Files that change
Repository of the game:
- `intent/game-music/` [NEW]: intent, specification and plan, translated into English.
- `src/game/music.ts` [NEW]: loads a song, turns its layers together, sets their volume. Holds the rule of the steps, a function without sound.
- `src/game/audio.ts` [MODIFY]: lends its audio context to the music; no sound changes.
- `src/game/main.ts` [MODIFY]: "Music" setting, choice of the song, events of the match, pause and screens.
- `public/music/` [NEW]: `cascade.m4a`, `gridlock-base.m4a`, `gridlock-guitar.m4a`, `gridlock-bass.m4a`, and the three of *Meltdown Protocol*.
- `tools/music/make.py` [NEW]: makes these files again from the approved WAV loops.
- `tests/music.test.ts` [NEW]: the rule of the steps, the choice of the song, the files.
- `README.md`, `CHANGELOG.md` [MODIFY].

Unchanged: all of `src/core`, `src/game/foundry.ts`, `tests/baseline/`.

## Order of work
In a throwaway copy, on the `game-music` branch. Every step ends with `npm run check`, a build of the game and a local commit. The tests of a step are written first and seen to fail.

0. **The start.** *Marco only*: listen again to the pending sounds (kept on 2026-12-25, except the sound of the passes, to be reviewed), then say "let's code".
1. **Prepare** (R13, R14): start from the `main` of the day, translate the three documents, produce the files of `public/music/` with a little music on each side of the loop marks, and the mention of Suno kept.
2. **Slice 1, a match has music** (R8, R9, R10, R11): the base of *Gridlock* plays in KICK OFF, loads after the game, follows the pause and the end of the match, and obeys the "Music" setting. *Stopping point: trial on the iPhone 11 and the Pixel 10, turn of the loop and smoothness included, before going further.*
3. **Slice 2, the music rises** (R3, R5, R6): the three layers start at the same instant; the score and the clock set their volume. *Stopping point: Marco plays a match and says whether the rise is felt.*
4. **Slice 3, the impacts in front** (R7, R12): drop on a big tackle and on a Link-Up Move that comes off, silence on an injury until the ball is back in play.
5. **Slice 4, the great nights** (R2, R4): *Meltdown Protocol* on Rivalry Night and in the final, guitars throughout at 75 of Crowd Hype, base alone at half time, three layers in overtime, nothing in training.
6. **Slice 5, the title screen** (R1), *done first on 2026-12-25, at Marco's request, with the "Music" setting (R8), on the `sounds-from-songs` branch*: *The Cascade* opens with its voice, then turns on its 16 bars without a voice. It leaves the memory when a match starts.
7. **The level** (R7, R8): three settings to compare in the same recorded match. *Marco chooses.*
8. **The publication.** *Marco only*: the answer on Cole and Amber (*received on 2026-12-25: "Voices from Suno"*), a trial, then "put it online". New version in `CHANGELOG.md`.

**After the first version, [proposed]**: an opening for each arena. Marco liked the New Sheffield trial on 2026-12-25 ("I like all of it"). *The Iron Boiler* brings the teams in, its hit at 2 min 34.35 s lands on the start of play, then *Gridlock* follows (an entrance of 9.2 s on great nights, 2.6 s on the others). The songs of the five other arenas are missing. Trial, in the project folder: `analyse/music-check/stem-sounds/make-kickoff.py`.

## Where it stands, 2026-12-25
Published in 0.6.46, at Marco's word, without the iPhone 11 trial.

- **Slice 1**: coded (8d6d9aa). Slices 2 to 4 were coded before the phone trial, at Marco's request.
- **Slice 2**: coded (7a011fe). Marco approved the rise ("Yes, let's go on").
- **Slice 3**: coded (f017db3).
- **Slice 4**: coded (5c68631). Marco keeps *Meltdown Protocol*.
- **Slice 5**: online since 0.6.44.
- **The level**: chosen by ear in matches, not among three settings. *Gridlock* went from 0.5 to 0.158 in three steps; *Meltdown Protocol* is set from it, at 0.134.
- **Pixel 10**: Marco's trial of slices 1 to 3 went well. Measured afterwards on six watched matches, the first 46 seconds of each: 60 images a second with or without music, about 42 MB more with it. A match played by touch, a whole match and *Meltdown Protocol* are not measured there.
- **iPhone 11**: tried by Marco after the publication ("The music plays well on the iPhone 11"). Memory and images a second are not measured; nothing calls for mono so far.
- **Not done**: the offline renderings listed under Proof for R6, R7 and R12.

## The walk-in songs, 2026-12-26
Asked by Marco the same day ("Code both", in a copy apart, not published). Branch `walk-in-song`.

- **What plays**: *No Whistle* in every hall, *The Iron Boiler* in New Sheffield, on an ordinary evening (2.6 s) and on a Rivalry Night (9.2 s). The great blow falls on the kick-off, with every layer of the song of the match. The final has nothing new: it waits for a passage of *The Cascade*.
- **The picture leads** (`Music.walk`): at each image the game says how many seconds are left. The song is put right only when it is more than 0.25 s away, stops in a pause and jumps ahead when a key cuts the walk-in short. It starts once the picture flows: the first image of a match freezes for about half a second on a Pixel 10, and a song started before it would stammer.
- **Files**: 0.5 s of lead, 9.2 s, the blow, and what rings after it, already faded (0.6 s for *No Whistle*, a clean cut; 2 s for *The Iron Boiler*). Fetched ahead and kept packed; a missing or late file gives the match its music at once, as before.
- **Weight**: all the music together is 2.99 MB, for a limit of 3 (R13). Another song means a lighter format or a higher limit.
- **Not judged yet**: the level (about 4 dB above the song of the match) against the crowd, the boots and the opening siren; the two phones.

## Feed the Crane, 2026-12-28
Asked by Marco ("Code the plan. Every other time with Gridlock, limit at 4.2 MB, on a local branch"). Branch `feed-the-crane`.

- **What plays**: 8 bars without a voice (162.11 to 178.11 s of the song), chosen by Marco out of two, in three layers like *Meltdown Protocol*. Ordinary evenings take turns with *Gridlock*; Rivalry Night and the final do not count in the turns.
- **Weight**: all the music together is 4.12 MB, for a limit of 4.2 (R13). One song at a time in memory, as before.
- **Known**: the band stops for about 0.75 s in the middle of the loop, every 16 s. With the drums alone, it is a real hole. If it bothers, a second loop without it is ready.
- **Not judged yet**: the level in a match (as loud as *Gridlock* by measure), the hole, the two phones.

## Risks
- **Riskiest step**: slice 1, because of the phones. An audible turn or a stuttering image would show there before the rest is built. The image already froze at each touch on Android before 0.6.31, and the iPhone 11 was still to be judged. Both phones have since been tried, and the music plays well on them.
- **The format**: AAC (`.m4a`) proposed, lighter than MP3 for the same quality. If it fails on one of the devices, every file goes to MP3, with no other change.
- **The memory**: *Gridlock* takes about 37 MB once opened. If the iPhone 11 struggles, the layers go to mono, which halves it.
- **A separate audio output**: the music goes around the compressor of the sounds[^1]. Music and impacts then add up on the way out; it must be checked that the whole does not clip.
- **The repository is served to the public**: the music files can be downloaded there. Suno's help pages allow use in a game with a paid subscription; nothing was found about the files being extracted (`soundtrack-suno-prompts.md`, "Droits").
- **A neighbouring piece of work**: `src/game/main.ts` is touched by nearly every branch. Start again from the `main` of the day at each slice.
- **Option set aside**: playing the music with the browser's audio element. Three elements do not start at the same instant, and the loop leaves a gap.
- **Option set aside**: one track per step, fading from one to the next. The drums would be heard twice during the fade.

## Proof
- R1: browser, first click on the title screen: the voice is heard, then two turns of the loop without a voice; Marco's ear.
- R2: test, Heat 76 and a final give *Meltdown Protocol*, Heat 75 gives *Gridlock*, training gives nothing.
- R3: test, 0 to 0 gives the base; the first point gives the guitars; a gap of one goal and one point takes them away.
- R4: test, 75 of Crowd Hype keeps the guitars at a gap of five goals, 74 does not.
- R5: test, 21 seconds without bass, 20 with; none in the first half; present for the whole of overtime.
- R6: test, the rule gives durations of 1 and 3 seconds; offline rendering of ten turns of the loop, no gap between the layers.
- R7: offline rendering, 6 dB less at the blow and back in a third of a second; silence after an injury until the ball is back in play.
- R8: browser, "Music" at 0: no file of `music/` asked of the network, impacts unchanged; the setting survives a reload.
- R9: browser, pause, half time, end of the match and window in the background.
- R10: browser, files blocked: a whole match with no message and no error; time to show the title screen compared before and after.
- R11: `git diff --stat main -- src/core` empty; the reference matches of `tests/baseline` identical.
- R12: offline rendering of each approved sound before and after: identical files.
- R13: test, the sum of `public/music/` is 3 MB at most; browser, memory read during a match.
- R14: test, each file carries the mention of Suno; no file whose name contains `BMTH` or `promo`; sentence present in the README.

**Acceptance**: Marco plays a KICK OFF match and a Rivalry Night on a computer, then a match on each phone. The rise is felt, every tackle is heard, and no turn of the loop is noticed.

## Anti-rationalization table
| Excuse / Temptation to cut corners | Reality & Guard-rail |
| :---- | :---- |
| "The pending sounds can be judged later" | Nobody would know any more whether the sound or the music is in the way. Step 0 comes first. |
| "It loops fine on the computer" | The turn depends on the device and the format. Slice 1 stops at the two phones. |
| "The measurements say it is loud enough" | The agent cannot hear. The level is chosen at step 7, by Marco. |
| "A small change in `src/core` would give the drop before the blow" | Matches would no longer replay the same. The compromise is accepted in the specification. |

[^1]: `game:src/game/audio.ts:47`
