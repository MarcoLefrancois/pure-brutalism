# Free results

Written by `npm run benchmark`, 2026-12-23. What it means: `plan.md`.

Build 386f5abe6d, seeds 1001 to 1200, scripted coach against the game's AI. Margin: points scored minus points conceded.

| Claim: the first does better | Pairs | First | Second | Gain | 95 % interval | One match misleads | Three matches mislead | Pairs needed | Verdict |
| :--- | ---: | ---: | ---: | ---: | :--- | ---: | ---: | ---: | :--- |
| Every man has an order with the ball, or every second man has none | 200 | 3.5 | -23.3 | +26.7 | 22.4 to 31.0 | 19 % | 8 % | 11 | **supported** |
| Tired men come off, or never | 200 | 3.5 | 4.4 | -1.0 | -2.5 to 0.7 | 91 % | 76 % | 1118 | **undecided** |
| The same, face to face: he who changes, or he who never does | 200 | 6.2 | 0.0 | +6.2 | 2.3 to 10.1 | 44 % | 32 % | 164 | **supported** |
| Orders every 3 seconds, or every 8 | 200 | 3.5 | -25.8 | +29.3 | 23.4 to 35.2 | 25 % | 14 % | 17 | **supported** |
| A coach who reads the match, or one blind line for everybody | 200 | 3.5 | 113.2 | -109.7 | -117.6 to -102.0 | 2 % | 0 % | 3 | **contradicted** |
| The same, face to face | 200 | 47.1 | 0.0 | +47.1 | 39.6 to 54.4 | 19 % | 6 % | 11 | **supported** |

- Fairness: the same coach on both sides, cyan minus red 0.5 (-3.8 to 4.9): no side is favoured.
- Replays: 0 not identical.
- Same seeds: they leave 107 % of the noise of different seeds (28 % for the bench).
- Men lost a match: 0.01 when tired men come off, 0.01 when they never do.
- Face to face, men lost: 1.10 by the one who changes. A change was asked for in 24 % of the matches against the game's AI, 100 % face to face.
- Calls a match: 65 at 3 seconds, 27 at 8.
- Matches won: bench 57 %, full 56 %, gaps 6 %, rare 17 %, rush 100 %.
