# Plan: Cinderfall Furnace, the full club (from spec.md)
Status: accepted by Marco, 2026-12-25 (« Je l'accepte »). Steps 1 to 8 done on the branch; the trial app and his word to release remain.

## Order of work
1. **Starting point**: `main` had nothing newer, tests green. (R2.22)
2. **The arena**: black casting sand, runners in a herringbone, a blast furnace behind glass that runs over on a goal; readability and frame time against the eight others. (R2.16, R2.17, R2.18)
3. **The eleven men** and their portraits. (R2.15)
4. **[Marco] The picture of Jax Kowalski.** (R2.15)
5. **Jax Kowalski** sculpted, his portrait and his place on the title screen, all three from his own picture. (R2.15)
6. **The locker room**, for the club and against it; the motto. (R2.20)
7. **The sounds**: two sirens, and the furnace under the crowd. (R2.19)
8. **[Marco] The choice of the sounds**, on `/sounds.html`: siren A or B; the sound of the Meltdown, kept or not. (R2.19) Siren done, 2026-12-25: « Sirène A », a note that climbs in jerks and boils over. The sound of the Meltdown is kept, the same day: « Je le garde ».
9. **Full checks and a trial app** on his phone. (R2.18, R2.21)
10. **[Marco] The word to release**, then version, one squashed merge, site and apps. `NEWEST` moves to Cinderfall then. (R2.21)
11. **The cost of the club.** (R2.22)

## Bodies
The keeper aside, nobody stands on the body of the man of Shinkuro or Aetheris who wears his number: 1 `one`, 2 `two`, 3 `three`, 5 `anvil_five`, 6 `twelve`, 7 `anvil_seven`, 8 `anvil_four`, 9 `nine`, 10 `ten`, 11 `four`, 12 `anvil_six`. Number 4, Kowalski, has his own, `coral_four`: his picture keeps the pose of the heavy armour, so it is painted on whole, helmet without a cage.

## Measured, 2026-12-25
- **Readability**, how far men stand out from the floor: 66 from above (59 to 70 elsewhere), 69 from the side (70 to 85 elsewhere: the lowest, by one point). Ball and coral as elsewhere.
- **A frame** takes 4.6 ms on Marco's PC, the others 4.3 to 4.6 ms. Not measured on a phone.
- **Siren A** was first too close to the horn of Valkyrion (0.79 alike); its jerks are now cut short (0.49).
- **The speed of the match**: 406 ms for a match between machines, 401 on `main`. The balance test ran within seconds of its limit of a minute; it now has three, for the same 240 matches.
