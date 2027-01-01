# Plan: Rheinwerk Wreckers, the play (from spec.md)
Status: accepted by Marco, 2026-12-31 (« Code tout le plan »). Waiting for Marco's trial.

The branch `rheinwerk-pendulum` stays out of `main` until the club is complete and accepted.

**What a steal is**: one of theirs, not the keeper, takes in his own half a pass or a shot of the other club, or a ball that one of their blows knocked loose less than 1.5 s ago. A clean slide and the Iron Wall Trap count too.

## Order of work
1. **A copy and a starting point**, tests green before any change. (R5.15)
2. **The club**: twelve men, their traits and their figure. (R5.1, R5.2, R5.9)
3. **The swing**, 15 seconds apart at least. (R5.3, R5.4, R5.5, R5.6, R5.10, R5.15)
4. **Measure the swing, and stop** if R5.4, R5.12 and R5.13 do not hold.
5. **Guillotine Watch**, on the chance to pick a pass off and on the speed of a pass along the floor. (R5.7, R5.8)
6. **Measure the club, and stop** if R5.4, R5.12, R5.13 and R5.14 do not hold together.
7. **Choose it and see it**. (R5.1, R5.10, R5.11)
8. **Full checks**, then matches in the browser, large and phone-sized.
9. **A trial app** next to the real one, nothing published. (R5.16)
10. **[Marco] The trial**. (R5.16)

## Measured, 2026-12-31
Between machines, against the twelve others, 624 matches a setting. The margin on the wins is about 4 points. "Up": metres gained from the steal to the end of the swing. "Lost during, otherwise": how often a ball they lose ends in their net within 6 seconds.

| Setting | Won | Goals for, against | Swings a match | Up | Lost during, otherwise |
| :---- | ----: | :---- | ----: | ----: | :---- |
| **Kept: 10 m, 15 s apart, Watch 15 %** | 49.5 % | 2.14, 1.82 | 8.7 | 12.3 m | 6.4 %, 4.1 % |
| 8 m | 49.8 % | 2.10, 1.80 | 8.7 | 11.7 m | 5.7 %, 4.2 % |
| No swing, 0 m | 46.2 % | 1.81, 1.67 | 8.7 | 7.3 m | 4.2 %, 4.2 % |

| With the men and the swing kept | Won |
| :---- | ----: |
| No Watch | 47.4 % |
| Watch 10 % | 47.7 % |
| Watch 25 % | 51.6 % |
| Tarragona, Ironport, Oakhaven, for comparison | 49.4 %, 45.9 %, 52.6 % |

Before the men were made weaker, over 600 matches: 10 s apart gave 10.9 swings a match, 15 s gave 8.6, 20 s gave 7.0.

**A swing lasts 2.0 s on average**, not 4: they have often lost the ball by then. 48 % of them last two seconds or more. For Marco to judge: is it long enough to be seen?

## Departures from the plan
- **10 m, not 8**: the back is more open (6.4 % against 5.7 %), for the same wins.
- **The figure stands 2 m lower**, the two Strikers apart, and the men are weaker than planned: the first ones won 64 % of their matches.
- **The trial borrows** the arena and the siren of Oakhaven, walls included, and repainted men of Vespera and Shinkuro (`tools/sculpt/slate.py`, not `guests.py`). The logo stands in for Weber, who is not on the title screen; nobody has a portrait yet.
- **The flat games do without them** until they are drawn there.
- **The row of crests** goes from twelve to thirteen: the last one stood alone on a second line.
- **The sound** is made of three already in the game, and is heard for the trial only until Marco keeps it.
