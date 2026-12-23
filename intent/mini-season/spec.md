# Spec: The Season, the mini-season
From: intent.md (Marco, accepted 2026-12-22). Status: accepted by Marco, 2026-12-22 ("Yes, I accept").
Rules applied: `AGENTS.md` of the SpeedBall project (nothing is decided without Marco), rules of The Match, spec of the first Blood Feud.
Format: visual

## At a glance
- **Delivers**: four clubs, six matches played or simulated, men who wear down, a table and a final.
- **Sacrifices**: the old two-match story disappears from the menu; the new clubs wear repainted armour, except their star.
- **Key decision**: a player who was lined up recovers 40 energy before the next match, a player left out recovers 70 (*proposed*).
- **Status**: accepted by Marco on 2026-12-22.

```mermaid
flowchart TD
  A[Calendar and table] --> B[Team sheet: nine starters]
  B --> C{Play or simulate}
  C --> D[Report: score, injured, energy]
  D --> E[Other match of the day, simulated]
  E --> F[Press, before a return match]
  F --> A
  A -->|after six matches| G[Final]
```

| Deferred or risk | Owner |
| :---- | :---- |
| Fatigue may sink an injured club until the end | Claude measures, Marco judges by playing |
| You may not like the 24 names | Marco |
| Iron Grip and Overdrive may undo the balance | Claude measures |
| Simulating is harder than playing at Rookie level | Marco |
| Simulation speed on a phone is not measured | Claude, then Marco on his devices |

## Requirements
All values are *proposed* and are tuned in play.

- **R1, entry**: the menu offers SEASON in place of BLOOD FEUD. KICK OFF, the simple match, stays unchanged. A season in progress is resumed from the menu.
- **R2, calendar**: six match days. Anvil, Ironport, Vespera, then the same again for the return. You play at home every other time. The other two clubs meet on the same day, always simulated.
- **R3, table**: win 3 points, draw 1, loss 0. Tie: difference in points scored, then points scored, then matches between the two clubs, then the season's draw.
- **R4, fatigue**: end-of-match energy is kept. Before the next match, a man who played gets 40 back, a man who did not play gets 70 back, never above 100. All four clubs follow the same rule.
- **R5, injuries**: light (65%), he misses one match or plays hurt, your choice; serious (35%), he misses two matches. Playing hurt keeps the current effect: 60 energy at most and 10 more points of risk.
- **R6, team always complete**: at most three absent per club. Beyond that, the least injured play hurt. With no goalkeeper, a substitute keeps goal.
- **R7, team sheet**: the game proposes nine starters according to role, energy and injuries. One tap accepts. Tapping a starter, then a substitute, swaps them. Everybody's energy and injury are visible.
- **R8, simulating**: "Play" or "Simulate" on every match, final included. The simulated match goes through the same engine and shows score, scorers, injured and key moment. Reloading the page gives the same result again.
- **R9, speed**: the screen never freezes during a simulation. A match day is computed in under 3 seconds on Marco's two phones.
- **R10, Ironport Dreadnoughts**: defence with two Tanks and three Disruptors, long throws. **Iron Grip**: for 6 seconds after a clean save, their passes go 20% faster and their catches reach 20% farther.
- **R11, Vespera Nightshift**: attack, two Enforcers and three Strikers. **Overdrive**: an interception makes the whole team 8% faster for 4 seconds.
- **R12, balance**: between two rested clubs, over 300 simulated matches, neither wins more than 70%. New Sheffield against Anvil stays identical to the current match.
- **R13, look**: purple for Vespera, ochre for Ironport, on the existing armour repainted, with no trace of Anvil's red. Vance and Reid wear their own sculpture as soon as the images exist; until then, repainted armour.
- **R14, arena**: banners, centre ring and crowd take the colours of the home club. The layout, the walls and the rules do not change. In the final, each half of the crowd wears the colours of one finalist.
- **R15, Blood Feud**: in the first match, the game remembers who injured whom, club by club. Before the return match against that club, the current press screen is used as is: gauges, three tones, promise, rival. The final picks up the grudge from the last match against that club, with no new promo.
- **R16, final**: the top two play it. In case of a draw, the next point wins; after 90 seconds without a point, the first in the table is champion.
- **R17, without a final**: if New Sheffield has not qualified, the final is simulated and you see the champion, then the review of your season.
- **R18, review**: champion, final table, top scorer, most injured man and a headline with real names.
- **R19, save**: the season is saved after every choice and every match. Quitting during a match makes it resume at kick-off, with the same team. A damaged save is ignored without blocking the game.
- **R20, phone**: every new screen can be read and tapped at 390 × 664 and at 667 × 320, with no button off the screen.

### Proposed names

| Number | Ironport Dreadnoughts | Vespera Nightshift |
| :---- | :---- | :---- |
| 1 | Reid, Goalkeeper, star | Calloway, Goalkeeper |
| 2 | Galbraith, Tank | Broussard, Tank |
| 3 | Struthers, Tank | Vance, Enforcer, star |
| 4 | Tulloch, Disruptor | Rourke, Enforcer |
| 5 | Penhallow, Playmaker | Delacroix, Playmaker |
| 6 | Haldane, Disruptor | Montoya, Disruptor |
| 7 | Lockhart, Striker | Fontaine, Striker |
| 8 | Rennick, Disruptor | Escarra, Striker |
| 9 | Kinnaird, Striker | Whitlock, Striker |
| 10 | Muir, Striker | Ledoux, Striker |
| 11 | Dunmore, Disruptor | Barragan, Enforcer |
| 12 | Balfour, Tank | Pruitt, Disruptor |

## Design
- **Rules apart**: a season module in `src/core`, with no screen and no sound, like the current story: calendar, table, wear, save.
- **Wider story**: `src/core/story.ts` knows only Anvil; it will receive the opposing club as a parameter. For Ironport, with no Enforcer and a goalkeeper for a star, the rival is a Tank.
- **Starting energy**: the engine accepts an energy per player; when absent, it is 100, so the simple match does not move.
- **Extra time**: the only change to how a match unfolds, switched on in the final only.
- **Simulation**: computed off the display thread, with a seed drawn from the season.
- **Loading**: only the players of the match's two clubs are loaded, so as not to weigh down the phones.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| A match of your own team can be simulated instead of played, with the same engine[^4]. | R8 |
| The two added opponents come from the notebook: Vespera Nightshift and Ironport Dreadnoughts[^5]. | R10, R11 |
| Matches keep the rules and the balance validated in stage 2. | R12, and the existing reference matches; the extra time of R16 touches only the final |
| The names are original; Marco validates them before they are settled. | Table of proposed names, to be validated with this spec |
| Every new screen can be read and tapped on a phone, upright and lying down. | R20 |
| The arena's layout and rules are the same everywhere; only the dressing changes. | R14 |
| The images of the two stars are generated by Marco; the season must be playable without waiting for them. | R13 |
| Out of scope: money, transfers, ageing, other clubs, best-of-5 final, team orders, stepping into a simulated match, a real arena per club. | No requirement mentions them |

## Open questions from the intent
- Is repainted armour enough to tell four clubs apart from above? *Proposed*: yes, with the purple and the ochre of the colour trial; ivory is set aside. The in-game comparison is in concern 5.
- How much of the fatigue remains for the next match, and how much does a resting player recover? *Proposed*: R4. An average New Sheffield player finishes at 56 and starts again at 96; a player drained to 20 starts again at 60.
- What happens if too many players are injured at the same time? *Proposed*: R6.
- How many points is a win or a draw worth, and how is a tie broken? *Proposed*: R3.
- What do you see if your club does not qualify for the final, and what happens if the final is a draw? *Proposed*: R17 and R16.
- What happens when you quit during a match, or between two matches? *Proposed*: R19.
- What becomes of the BLOOD FEUD menu entry and of a story already started? *Proposed*: SEASON replaces it (R1); a story already started is abandoned, it is only two matches long.
- What do the strengths Iron Grip and Overdrive do, without undoing the balance? *Proposed*: R10 and R11, tuned until they hold R12.
- Does the simulation stay fast on a phone? Deferred, because only a measurement on the devices will tell (concern 4).

## Areas of concern
1. **The spiral**: wear is paid for twice, in losses and in injuries.

   | New Sheffield's starting energy | Wins | Injured per match |
   | :---- | :---- | :---- |
   | 100 | 66% | 0.8 |
   | 85 | 47% | 1.1 |
   | 70 | 53% | 1.3 |
   | 55 | 38% | 1.6 |

   Each row: 150 simulated matches against a rested Anvil, margin of about 8 points on the wins. Proposal: simulate 200 seasons before freezing R4, and aim for an average starting energy of at least 80. Owner: Claude measures, Marco judges by playing.
2. **The names**: 22 of the 24 are invented here; Vance and Reid come from the notebook. Proposal: Marco crosses out the ones he does not like. Owner: Marco.
3. **Simulating at Rookie level**: when simulated, both clubs play at full strength. Against Anvil, New Sheffield wins about 66% of the time, against 83% for a typical person at Rookie. Proposal: keep it, so that playing pays better than simulating, and write it on the screen. Owner: Marco.
4. **Speed on a phone**: a simulated match takes 0.13 seconds on the workstation. Proposal: measure on both phones from the first slice. Owner: Claude, then Marco.
5. **Colours during a match**: the trial was done on still images. Proposal: compare the four clubs in play before painting the substitutes. Owner: Marco.
6. **Weight**: the 24 current players weigh 18 MB, phone versions included. Proposal: repaint from the same files whenever possible. Owner: Claude.

[^4]: `C:/git/projects/SpeedBall/analyse/roadmap.md:43`
[^5]: `C:/git/projects/SpeedBall/design/05-franchises-rivalries.md:10`
