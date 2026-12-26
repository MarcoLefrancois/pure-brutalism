# Plan: Dusthaven Strays, the full club (from spec.md)
Status: accepted by Marco, 2026-12-25 (« Je l'accepte »). Done, and released as 0.6.47 on 2026-12-26 on his word (« Mettre en ligne »).

The branch `dusthaven-empty-net` stayed out of `main` until the club was complete and accepted.

## Order of work
1. **Starting point**: `main` had nothing newer. Marco on the play: « C'est amusant ». (R3.22)
2. **The arena**: a floor of container walls laid flat, white light on the play and sodium at the edges, a magnet that drops its scrap on a goal and goes down for it again; readability and frame time against the nine others. (R3.16, R3.17, R3.18)
3. **The eleven men** and their portraits. (R3.15)
4. **[Marco] The picture of Cole Miller.** (R3.15)
5. **Cole Miller** sculpted, his portrait and his place on the title screen. Until then his number and the logo stand in. (R3.15)
6. **The locker room**, for the club and against it; the motto. (R3.20)
7. **The sounds**: two sirens, and the lamps under the crowd. (R3.19)
8. **[Marco] The choice of the sounds**, on `/sounds.html`: siren A, chosen on 2026-12-25 (« Sirène A »), B is removed. On 2026-12-26 he kept the lamps, and chose the sounds of the whole game: 21 from Mixkit take the place of ours (`src/game/lent.ts`), among them an engine that misfires for the keeper who leaves. (R3.19)
9. **Full checks and a trial app** on his phone. (R3.18, R3.21)
10. **[Marco] The word to release**, then version, one squashed merge, site and apps. `NEWEST` moves to Dusthaven then. (R3.21)
11. **The cost of the club.** (R3.22)

## Why a magnet
The first idea was a scrapyard crane whose claw opens on a goal. Every arena already has a crane with a claw, the one that carries off the injured (`src/game/gantry.ts`): a second one would look like an injury at each goal.

## Bodies
The keeper aside, nobody stands on the body of the man of Shinkuro, Aetheris or Cinderfall who wears his number: 1 `anvil_one`, 2 `anvil_six`, 3 `eleven`, 4 `anvil_three`, 5 `ten`, 6 `four`, 8 `twelve`, 9 `seven`, 10 `anvil_seven`, 11 `five`, 12 `three`. Miller wears `anvil_ten` until he has his own.

## Measured, 2026-12-25
- **Readability**, how far men stand out from the floor: 60 from above (55 to 66 elsewhere), 64 from the side (64 to 83 elsewhere: level with the lowest). The ball: 36 and 27 (34 to 42, 25 to 30 elsewhere).
- **A frame** takes 4.3 ms on Marco's PC, the others 3.8 to 4.3 ms. It is the arena with the most draw calls, 291 against 245 to 263, because each piece of scrap moves by itself. Not measured on a phone.
- **Siren B** was first too close to the foghorn of Ironport (0.91 alike). Remade, its nearest is Tarragona (0.74); two sirens already in the game are 0.84 alike. Siren A: 0.53 at most. Marco kept A.
