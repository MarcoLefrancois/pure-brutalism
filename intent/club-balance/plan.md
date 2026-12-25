# Plan: the balance of the clubs
Status: accepted by Marco, 2026-12-25 ("Code set 2. The most balanced; Valkyrion presses less. Locally, tried before going online"). Asked how the clubs feel once tried, Marco answered "It's good" the same day. Version 0.6.35 is ready locally; going online waits for their word.

## Why
Between simulated clubs, single matches went from 37 % of wins (Ironport) to 59 % (Boilermen, Anvil), and the cups of careers from 6 % (Anvil) to 34 % (Valkyrion).
Causes, found by taking one thing away at a time:
- Ironport loses single matches by its figure (36 % with it, 57 % without), and makes up for it in a season by wear: it comes with 91 energy, the others with 80 to 85.
- Pack Mentality was worth 14 points to the Boilermen, their men 13 and Glass Cannon 8 to Valkyrion.
- The duel at the drop is not a cause: without it the gap was already 35 to 63 %.

## What changes
| Where | Before | Now |
| :--- | ---: | ---: |
| Energy given back between matches, a man who played (`REST.played`) | 40 | 55 |
| Energy given back, a man who rested (`REST.spared`) | 70 | 75 |
| Boilermen, share of Pack Mentality (`might`) | 1 | 0.5 |
| Overdrive, speed (`SYNERGY.drive`, Vespera) | 0.17 | 0.25 |
| Ironport, line | -1 | 0 |
| Tarragona, pull | 0.3 / 0.1 | 0.4 / 0.15 |
| Valkyrion, two men on the carrier (`press`) | yes | no |

Not touched: the places of the figures (`posts`), the ratings of the men, `tests/baseline/*`. `might` rather than `SYNERGY.pack`, because the reference matches play the whole strength.

## Measured
| Club | Single, before | after | Cups, before | after |
| :--- | ---: | ---: | ---: | ---: |
| Boilermen | 59 % | 51 % | 22 % | 14 % |
| Anvil | 59 % | 61 % | 6 % | 10 % |
| Ironport | 37 % | 43 % | 17 % | 27 % |
| Vespera | 45 % | 44 % | 8 % | 13 % |
| Valkyrion | 58 % | 55 % | 34 % | 22 % |
| Tarragona | 42 % | 47 % | 12 % | 14 % |

- Single: 600 matches a club before, 500 after, give or take 4 points. Cups: 96 careers of six seasons each, give or take 2 to 5 points. Half of the careers after were drawn once the set was chosen.
- Men carried off in careers: 4.2 a match before, 3.3 after.
- To watch: Anvil at the top of the range in single matches, Ironport at 63 % of wins in seasons 2 and 3.
- Not measured: a person at the controls.
