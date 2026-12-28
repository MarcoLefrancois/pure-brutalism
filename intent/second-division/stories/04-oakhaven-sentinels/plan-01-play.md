# Plan: Oakhaven Sentinels, the play (from spec.md)
Status: accepted by Marco, 2026-12-28 (« Code tout le plan »). Steps 1 to 9 done; Marco on the play, 2026-12-28: "It's fun".

The branch `oakhaven-closing-door` stays out of `main` until the club is complete and accepted.

## Order of work
1. **A copy and a starting point**, tests green before any change. (R4.13)
2. **The club**: twelve men and their traits. (R4.1, R4.7)
3. **The notches**, read off the clock and nothing else. (R4.2, R4.3, R4.4, R4.8, R4.13)
4. **Outlast**. (R4.5, R4.6)
5. **Measure the door, and stop** if R4.10 and R4.11 do not hold.
6. **Measure the club, and stop** if R4.10, R4.11 and R4.12 do not hold together.
7. **Choose it and see it**. (R4.1, R4.9)
8. **Full checks**, then matches in the browser, large and phone-sized.
9. **A trial app** next to the real one, nothing published. (R4.14)
10. **[Marco] The trial**. (R4.14)

## Measured, 2026-12-28
Between machines, against the ten others, 600 matches a setting, 540 for the two clubs next to it. By notch: 0 to 30 s, 30 to 60 s, 60 to 90 s of each half.

| Setting | Won | Metres from their own goal | Goals for, a match | Goals against, a match |
| :---- | ----: | :---- | :---- | :---- |
| **Kept: 0, 4 and 8 m, everybody goes up** | 54.5 % | 22.9, 27.1, 30.3 | 0.39, 0.88, 1.32 | 0.65, 0.83, 1.12 |
| One man stays back | 52.3 % | 23.0, 26.6, 28.8 | 0.42, 0.88, 1.20 | 0.68, 0.88, 1.10 |
| Two men stay back | 52.0 % | 23.0, 25.7, 27.6 | 0.37, 0.88, 1.15 | 0.64, 0.83, 1.02 |
| Notches of 20 s | 53.3 % | 22.8, 27.1, 30.1 | 0.24, 0.61, 2.10 | 0.41, 0.58, 1.97 |
| Tarragona, for comparison | 47.2 % | 22.1, 22.9, 22.8 | 0.63, 0.71, 0.65 | 0.71, 0.75, 0.74 |
| Boilermen, for comparison | 44.4 % | 25.0, 25.4, 25.4 | 0.76, 0.81, 0.77 | 0.85, 0.94, 0.97 |

The margin on the wins is about 4 points.

## Departures from the plan
- **Novak breaks a rule of the others**: no trait of a man goes more than 10 over his trade. A Playmaker would stop at 78 of stamina, and R4.7 asks for more than 90. He has 91, paid for in speed, power and attack.
- **`style.door.stay`**, how many men stay back, was built for the measure. It is kept at 0: nobody needs to.
- **The trial borrows** the arena and the siren of Krasnometal, and repainted men of Shinkuro and Vespera (`tools/sculpt/repaint.py`). His logo stands in for Novak, who is not on the title screen.
- **The three bars** take the place of the coloured line under the name of the club. Under the name itself, they pushed the bench out of the board.
- **The sound** is made of two already in the game, and is heard for the trial only until Marco keeps it.
