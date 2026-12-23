# Spec: The Season, first Blood Feud
From: intent.md (Marco, accepted 2026-12-22). Status: accepted by Marco, 2026-12-22 ("Yes, I accept").
Rules applied: `AGENTS.md` of the SpeedBall project (nothing is decided without Marco), narrative matrix, rules of The Match.
Format: visual

## At a glance
- **Delivers**: a story in two matches, playable from the menu, with a screen between the two and an outcome.
- **Sacrifices**: a single way to feel the grudge on the floor, a rival who charges you; no credits, nothing after the outcome.
- **Key decision**: the tone of your promo acts from match 2 onward; the promise itself is judged at the end (*proposed*).
- **Status**: accepted by Marco on 2026-12-22.

```mermaid
flowchart LR
  A[Match 1] --> B[Report: injured, culprit]
  B --> C[Lineup: rest or play hurt]
  C --> D[Promo: tone and promise]
  D --> E[Crowd Hype and Heat]
  E --> F[Match 2: the rival charges you]
  F --> G[Outcome: kept or broken]
```

| Deferred or risk | Owner |
| :---- | :---- |
| The rival may make match 2 unfair or annoying | Claude measures, Marco judges by playing |
| You may not like the 21 names | Marco |
| The immediate effect of the tone is not in your sheets | Marco |

## Requirements
All values are *proposed* and are tuned in play.

- **R1, entry**: the menu offers "Blood Feud". The simple match stays there, unchanged.
- **R2, memory**: at the end of match 1, the game remembers the score, Mercer's goals, each injured player and who injured him.
- **R3, severity**: an injury is light (65%) or serious (35%). A seriously injured player misses match 2.
- **R4, lineup**: for each of your lightly injured players, you choose "Rest" or "Play hurt". Playing hurt: he starts at 60% of his energy and his injury risk rises by 10 points. Krasnometal's injured always rest.
- **R5, rival**: a single man carries the grudge, chosen in this order:
  - the one who injured one of yours (a starter first, then the last one injured);
  - otherwise, if you injured one of theirs, their number 4 Enforcer comes to avenge him;
  - otherwise, if your promo is Aggressive, Morozov;
  - otherwise, nobody: match 2 is played without a Blood Feud.
- **R6, promo**: three tones, one promise each. The screen shows the effect of the tone, then the gain and the loss of the promise, before you choose.

| Tone | Immediate effect | Promise | Kept | Broken |
| :---- | :---- | :---- | :---- | :---- |
| Respectful | Heat -20 | No starter injured | Hype +8 | Hype -5 |
| Cocky | Hype +15 | Two goals by Mercer | Hype +15, Heat +8 | Hype -12 |
| Aggressive | Heat +20, Blood Feud lit | Injure a rival | Heat +20 | Hype -10 |

- **R7, gauges**: Crowd Hype starts at 50, with +15 if you win match 1 and +3 per goal. Heat starts at 40, with +20 for the first injury of match 1 and +10 for each further one. Both stay between 0 and 100 and show only between matches and at the outcome.
- **R8, effects in match 2**: at 75 Crowd Hype or more, your players get their breath back 15% faster and your Link-Ups cost 15% less. Above 75 Heat, the injury risk rises by 5 points for both clubs.
- **R9, the hunt**: in match 2, the rival leaves his position to charge the player you control, even without the ball. One charge every 14 seconds at 40 Heat, every 7 seconds at 100. He follows everybody's rules: same speed, same strength, same visible wind-up before hitting.
- **R10, recognizing him**: his name stays above him throughout match 2, and a close-up introduces him at kick-off.
- **R11, outcome**: after match 2, a screen says whether the promise is kept or broken, shows the gauges, and displays a newspaper headline with the real names and the real score. A single button: back to the menu.
- **R12, names**: all 24 players have a name, on the back of the shirt, on the bench and in the announcements.
- **R13, resuming**: quitting keeps the story. The menu then offers "Continue"; a match left midway resumes at its kick-off.
- **R14, balance**: the simple match gives exactly the same results as before. In match 2, the hunt does not change the chances of winning by more than 8 points, at each level.

| Proposed names, no. | New Sheffield | Krasnometal |
| :---- | :---- | :---- |
| 1 | Stannard, Goalkeeper | Zatvorov, Goalkeeper |
| 2 | Garrick, Tank | Gromov, Tank |
| 3 | Thackray, Disruptor | Lisenko, Disruptor |
| 4 | Boothroyd, Enforcer | Volkov, Enforcer |
| 5 | Quill, Playmaker | Sorokin, Playmaker |
| 6 | Ludlam, Disruptor | Drozdov, Enforcer |
| 7 | Priestley, Striker | Kasatkin, Striker |
| 8 | *Mercer* (existing) | *Morozov* (existing) |
| 9 | *Ramsden* (existing) | Ryabin, Striker |
| 10 | Wragg, Striker | Zimin, Striker |
| 11 | Oakes, Disruptor | Kuvaldin, Enforcer |
| 12 | Cinder, Enforcer | Medvedko, Tank |

## Design
- **A story apart from the match**: a module of pure rules, `src/core/story.ts`, reads the events of a finished match and produces both lineups and the conditions of the next one. It knows neither screen nor sound, so it can be tested and simulated.
- **The match takes optional conditions**: rival, breath bonus, added risk, weakened players. Without them, nothing changes (R14): `createMatch` already accepts any two lineups[^1].
- **The hunt extends an existing move**: Enforcers and Tanks already hit players without the ball[^2], and the charge already has its warning wind-up[^6]. The rival does the same thing, with a single target and a cadence.
- **The counterweight is natural**: while he is looking for you, he leaves a hole in his team.
- **Substitutions**: the reserve closest to the injured player takes his place, by the rule already in play[^7]. If more than three men are missing, the least injured play weakened.
- **Screen between matches**: a single page, three blocks (report, lineup, promo), with keyboard, mouse and gamepad like the rest. Texts in English.
- **Save**: in the browser, under a key separate from your settings. An unreadable save is ignored and the story starts over.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| The tones, the promises and their memory follow the narrative matrix already decided[^3]. | R6: promises, gains and losses taken from the matrix, without the credits. The immediate effect is added (concern 1). The memory lies in the outcome, since the story stops there. |
| A lightly injured player rests, or plays with a risk of making it worse, as in the career sheets[^4]. | R3, R4 |
| The names are original; Marco validates them before they are settled. | R12 and the table of names |
| Matches keep the rules and the balance validated in stage 2. | R9, R14 |
| Out of scope: calendar, other clubs, transfers, credits, match simulation, Deflect and surveillance. | No requirement touches them; the matrix's gains in credits are left aside. |

## Open questions from the intent
- Who is the rival when the injury comes from a player who went off himself, or when you are the one who injured somebody?
  - *Proposed* (R5): if the culprit is himself injured and absent, Volkov takes up the grudge in his place; if you did the injuring, Volkov avenges his teammate. If Volkov is absent, it is Morozov.
- What becomes of Mercer's promise if he is injured before match 2, or during it?
  - *Proposed*: before, the promise passes to Ramsden, and the screen says so before your choice; if he is missing too, to the next Striker. During, it is broken if the two goals are not already scored.
- How far can the rival go after you without undoing the balance and the three difficulty levels?
  - *Proposed* (R9, R14): one charge every 7 to 14 seconds, and a win gap of 8 points at most. I measure, then you judge.
- What do Crowd Hype and Heat change in match 2, and by how much?
  - *Proposed*: R8 and the cadence of R9. The thresholds of 75 and the 5-point risk come from your sheets[^5].
- What happens if you quit between the two matches?
  - *Proposed*: R13.
- Where do you enter this story from the menu?
  - *Proposed*: R1.

## Areas of concern
1. **The tone acts twice.** In the matrix, gains and losses fall after the match. Applied as is, a Respectful or Cocky promo would change nothing in match 2, and the stage would not get its answer. I propose an immediate effect of the tone, on top. Owner: Marco.
2. **An annoying rival.** Being charged without the ball can be frustrating. Proposal: the visible wind-up stays, and the cadence drops if your trial says so. Owner: Marco.
3. **Two stories in ten without an injury.** According to the AI, about 20% of first matches end with no injury; the grudge then depends on your promo. That is your choice from round 1. Owner: Marco.
4. **Names.** Checked against your sheets only, not on the web. Owner: Marco.

[^1]: `src/core/match.ts:175`
[^2]: `src/core/ai.ts:154`
[^3]: `C:/git/projects/SpeedBall/analyse/narrative-matrix.md:3`
[^4]: `C:/git/projects/SpeedBall/design/02-career.md:28`
[^5]: `C:/git/projects/SpeedBall/design/08-balancing-economy.md:18`
[^6]: `src/core/ai.ts:135`
[^7]: `src/core/coach.ts:7`
