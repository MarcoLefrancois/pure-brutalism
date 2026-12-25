# Plan: Aetheris Razors, the play off the walls (from spec.md)
Status: accepted by Marco, 2026-12-25 (« Code tout le plan »). Done: Marco tried it the same day (« C'est amusant »).

The branch `aetheris-bank-play` stays out of `main` until the club is complete and accepted. The dressing up (R1.12 to R1.19) has its own plan, after Marco's yes to the play.

## Order of work
1. **A copy and a starting point**: branch from `origin/main`, tests green before any change. (R1.10)
2. **The club**: twelve men, trades and traits; the season, its saves and the BLIND TEST never see it. (R1.1)
3. **The rebound**: side and end walls, not the sealed goal, the pylons or the shutters; weakened by injuries. (R1.2, R1.3, R1.4)
4. **The way round**: `src/core/bank.ts`, shared by the AI and the help. (R1.5)
5. **The AI**: by the wall when the straight pass is closed; a shot by the wall last; the receiver runs to where the ball comes out. (R1.4, R1.5)
6. **Measure, and stop** if R1.6 and R1.9 do not hold together. The AI is tuned first, then the traits, the speed last.
7. **The help**: for the person only, on a ground pass, when nobody is found straight ahead. (R1.7)
8. **Choose it and see it**: KICK OFF, WATCH, logo, mint, repainted armour, burst, trail, sound. (R1.1, R1.8)
9. **Full checks**, then a match at the keyboard and a WATCH in the browser, large and phone-sized.
10. **A trial app** next to the real one on Marco's phone, nothing published. (R1.11)
11. **[Marco] The trial**: a few matches, then his impression. Two changes at most. None was needed. (R1.11)

## Measured, 2026-12-25
2254 matches between machines, Aetheris against the seven others.

| Per match | Aetheris | Best of the others |
| :---- | ----: | ----: |
| Matches won | 55 % | |
| Mates found by a wall | 15.1 | 4.2 (Vespera) |
| Same, without a breaker thrown on the way | 11.7 | 2.0 (Vespera) |
| Balls lost after a wall | 7.3 | 7.3 (Vespera) |

- **Speed**: at 105 % Aetheris wins 53 %, at 125 % 58 %, over 686 matches each, taken just before the landing below was counted. The rule stays at 115 %.
- **A pass meant for a wall** reaches its club 46 % of the time.
- **The help** finds somebody in at least one direction out of sixteen, with nobody straight ahead, 64 % of the time a man of Aetheris has the ball.

## Departures from the plan
- **The landing counts**: a ball thrown along the floor lands after 0.2 s and loses a tenth of its speed. The sum allows for it; without it the receiver was expected too early.
- **The flight is worked out, not simulated** tick by tick: drag, landing and rebound have exact formulas. A test checks it against the real flight, to 0.8 m and 0.1 s.
- **The traits went down a little** after the first measure (61 % won).
- **Number 8** wears a repainted Vesperan, not a repainted Sato, whose face is his own.
- **`dash.ts`, `soundlist.ts`, `samples.ts` and `foundry.ts` did not change**: the trail of the ball takes the colour of the club, and the wall sounds higher.
- **`home.ts` changed**: a star nobody has painted never comes to the title screen.
