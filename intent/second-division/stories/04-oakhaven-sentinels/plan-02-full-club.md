# Plan: Oakhaven Sentinels, the full club (from spec.md)
Status: accepted by Marco, 2026-12-28 ("I accept the plan / I code the arena, the twelve men, the locker room and the sounds, locally, without publishing"). Steps 1 to 9 are done on the branch; the trial app is on Marco's Pixel 10, for him to play; the word to release is to come.

The branch `oakhaven-closing-door` stays out of `main` until the club is complete and accepted.

## Order of work
1. **Starting point**: `main` had nothing newer. Marco on the play: "It's fun". (R4.22)
2. **The arena**: a floor cast in one pour, white light, a low ceiling, and three slabs that wall up the last opening, one more at each notch; readability and frame time against the ten others. (R4.16, R4.17, R4.18)
3. **The eleven men** and their portraits. (R4.15, R4.18)
4. **[Marco] The picture of Tomas Novak**, received on 2026-12-28. (R4.15)
5. **Tomas Novak** sculpted, his portrait and his place on the title screen. (R4.15)
6. **The locker room**, for the club and against it; the motto. (R4.20)
7. **The sounds**: two sirens, and the stand that stamps. (R4.19)
8. **[Marco] The choice of the sounds**, on `/sounds.html`: siren A, chosen on 2026-12-28 ("Siren A"), B is removed. The same day he kept the stamping and the bolt of the door. (R4.19)
9. **The 8 and 16-bit versions**: the nine men of Oakhaven. Without their pictures they would be invisible there (`src/game/retro.ts`). (R4.15)
10. **Full checks and a trial app** on his phone. (R4.18, R4.21)
11. **[Marco] The word to release**, then version, one squashed merge, site and apps. `NEWEST` moves to Oakhaven then. (R4.21)
12. **The cost of the club.** (R4.22)

## Why three slabs
The first idea was a round blast door with a wheel. The Vault of Vespera already has one (`src/game/halls.ts`). The slabs are the three bars of the scoreboard, as tall as the hall: one is down at the start, two at the second notch, three at the third, when a thread of light is all that is left. They go up again for the second half, and those that are down jump for a goal. Like every giant, they are seen in the menus, at the walk-in and behind a scorer, not from above.

## Bodies
The keeper aside, nobody stands on the body of the man of Shinkuro, Aetheris, Cinderfall or Dusthaven who wears his number: 1 `one`, 2 `three`, 3 `anvil_six`, 4 `anvil_five`, 6 `anvil_three`, 7 `anvil_twelve`, 8 `anvil_nine`, 9 `anvil_ten`, 10 `seven`, 11 `six`, 12 `anvil_eleven`. Novak has his own.

## Measured, 2026-12-28
- **Readability**, how far men stand out from the floor: 44 from above (41 to 58 elsewhere), 59 from the side (59 to 78 elsewhere: level with the lowest). The ball: 38 and 27 (36 to 46, 26 to 30 elsewhere).
- **A frame** takes 4.8 ms on Marco's PC, the others 4.3 to 5.1 ms, with 290 draw calls (260 to 306 elsewhere). On the Pixel 10, a watched match in Bunker 09 runs at about 59 frames a second (1,188 in 20 s, 1.4 % late). No clean comparison with another arena: the phone was turned meanwhile.
- **Sirens**: with one measure for all eleven clubs, A is 0.52 alike at most (Dusthaven) and B 0.42 (Dusthaven). The two closest sirens of the game, New Sheffield and Valkyrion, are 0.67 alike.
- **In a watched match in Bunker 09**: one, two, three slabs at 1:30, 1:00 and 0:30, then one again in the second half; the siren at a goal. The nine men are drawn in both flat versions.
- **1,218 tests**, the 200 reference matches untouched.

## Bone-grey shoulder plates
From above, Oakhaven and Tarragona were two greens that could not be told apart. On 2026-12-28 Marco chose bone-grey shoulder plates; the green stays everywhere else (R4.18). `pads` in `tools/sculpt/guests.py`, `PADS` in `tools/portraits/portraits.py`, and `pads` in `src/game/retro-clubs.ts` for the flat versions. Seen in a match against Tarragona and against Valkyrion, the white club. The men stand out from the floor of Bunker 09 as before: 45 from above, 59 from the side.

## Departures from the plan
- **The pieces of song the sirens come from were not found** on this PC. The siren of New Sheffield is the same chord as it was cut: the two sirens are made from it (`python tools/sounds/goals.py - siren-oakhaven`).
