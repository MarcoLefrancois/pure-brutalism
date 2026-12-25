# Plan: a real duel at the drop
Status: accepted by Marco, 2026-12-24 ("Short plan, then I code"). Shown the duel ready to play, Marco answered "It's good" on 2026-12-25 and asked for the version to be prepared locally. Going online waits for their word.

## Why
Marco, 2026-12-24: "at the restarts there is no jump ball, no duel to take the ball, is that normal?", then "it is always the same team that starts with the advantage of the ball".
Measured on 1,414 drops of 180 simulated matches: the nearest man stands 3.0 m from the ball for three clubs, 5.5 to 7.6 m for the others. The Boilermen are first on it 93 % of the time against Anvil and 100 % against Tarragona. When a man takes it, the nearest rival is within 1.5 m in 2 % of the drops.

## Marco's answers
- **The gesture**: "the right moment". One press of SHOOT / TACKLE when the ball comes back down to the hands. Closest to the moment wins; too early strikes thin air.
- **The prize**: "he directs the ball". It goes where the stick points. Level, it squirts out at random.
- **When**: "at every drop": both halves, overtime, after a goal, after an injury.

## The rule
1. One man per club, the front man of its figure, stands 1.25 m from the ball. The others keep their places and wait.
2. The ball goes up and comes back down. A ring closes on the floor and touches its mark at the right moment.
3. Each man has one press. Before the ball leaves the floor a press does not count. Too early or no press at all: he has lost his chance.
4. The winner strikes the ball: to the mate the stick points at, straight ahead if there is none, to a free mate without the stick. His rival cannot take it at once.
5. Same distance from the moment, or two misses: the ball drops loose between them.
6. No attribute counts: the drop favours no club. The level only changes how precise the opponent is.
7. Under two seconds.

## Files that change
- `src/core/match.ts` [MODIFY]: the duel, switched on by `faceOff`. Without it a match plays exactly as before, so `tests/baseline` does not change.
- `src/core/ai.ts`, `src/core/skill.ts` [MODIFY]: when a simulated man presses, by level.
- `src/core/season.ts`, `src/core/watch-log.ts`, `src/game/main.ts` [MODIFY]: every real match has the duel.
- `src/game/main.ts`, `src/game/touch.ts`, the help page [MODIFY]: ring, words, sound, button.
- `tests/drop.test.ts` [NEW].

Not touched: training, the figures of the clubs, `tests/baseline/*`.

## Proof
- Tests: equal distance for all the pairs of clubs, closest press wins, too early misses, level is loose, the stick chooses, one press only, same seed same match, baseline identical.
- Measure on 180 matches or more: each club first on the ball between 40 and 60 %, no pair always for the same side, a drop under 2 seconds, balance of the clubs before and after.
- Browser: keyboard and phone size. Marco plays it before any merge.

## Measured, 2026-12-24
Matches between simulated clubs, 1,350 before and 1,260 after.

| Club | First on the ball, before | after | Wins, before | after |
| :--- | ---: | ---: | ---: | ---: |
| Boilermen | 74 % | 50 % | 57 % | 60 % |
| Anvil | 42 % | 51 % | 56 % | 53 % |
| Ironport | 31 % | 50 % | 37 % | 31 % |
| Vespera | 50 % | 49 % | 48 % | 43 % |
| Valkyrion | 84 % | 50 % | 55 % | 62 % |
| Tarragona | 12 % | 50 % | 39 % | 44 % |

- Pairs of clubs: from 1-100 % before to 47-52 % after. Goals per match unchanged (4.62). 13 % of the drops are loose. When a man wins it, his club has the ball 99 % of the time.
- The drop is fair, the clubs are not: the gap in wins is wider than before. That belongs to the balance of the clubs, the next piece of work, and is not touched here.
- Not measured: how often a person wins the drop at each level. `drop` in `skill.ts` stays at its first guess (24, 15 and 9 ticks at worst): Marco asked for no change.
- Set aside: a drill in Training; the balance of the clubs. The version is 0.6.34, because 0.6.33 went online from another branch first.
