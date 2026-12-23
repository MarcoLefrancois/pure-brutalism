# Spec: An AI agent plays a whole match
From: intent.md (Marco, accepted 2026-12-23). Status: accepted by Marco, 2026-12-23 ("I accept").
Rules applied: repository rules (English only, `src/core` free of display and replaying identically).
Format: visual

## At a glance
- **Delivers**: orders a language model can give, a runner that plays and records matches, a replay in the real game, and a measured answer on quality and cost.
- **Sacrifices**: one call per turn with no memory of earlier turns, one attempt, and no page for colleagues.
- **Key decision**: a free scripted player proves the orders work before the first dollar is spent.
- **Status**: accepted by Marco on 2026-12-23, keeper's throw after 3 seconds included.

```mermaid
flowchart LR
  S[Team sheet] --> P[Prompt of the turn]
  M[State of the match] --> P
  P --> L[Model]
  L --> O[Orders]
  O --> G[Match engine, 2 or 3 seconds]
  G --> M
  G --> R[Match file]
  R --> V[Replay in the real game]
```

| Deferred or risk | Owner |
| :---- | :---- |
| C1. The free scripted player may not beat the naive script | Claude |
| C2. Permission to use the Nmédia key | Marco |
| C3. A goalkeeper without orders sits on the ball | Marco |
| C4. Exact models and how the cost is read | Claude |
| C5. The agents may be too weak to be fun to watch | Marco |

## Requirements
- **R1. Orders**: for each of its players, the agent can order: go to a point, follow an opponent, go for the ball, tackle or slide on an opponent, carry the ball to a point, pass to a mate, shoot, aim at a Breaker or a Pylon, call a Link-Up. It can also ask for changes.
- **R2. Two plans**: each player holds one order for when his team has the ball and one for when it does not, and may be told what to do once he holds it himself; the switch is immediate. An order may list several acts: the first one possible is done.
- **R3. Nothing by himself**: an outfield player without an order goes back to his place and neither tackles, passes nor shoots.
- **R4. Shared reflexes**: the game goes around obstacles, times an ordered tackle and makes the keeper dive, the same way for both teams. A keeper who holds the ball for 3 seconds without an order throws to his closest free mate.
- **R5. Turns**: the match stops every 2 or 3 seconds of play, and each time play resumes after a stoppage. The agent always sees itself attacking to the right.
- **R6. Bad answers**: 30 seconds and one attempt per turn. A wrong order is dropped alone; without a usable answer, the previous orders go on. Both are counted in the report.
- **R7. Team sheet**: a text file of 300 words at most is added to the prompt; the match file keeps the sheet that was used.
- **R8. Equal teams**: both sides have the same roles, places and attributes, man for man, bench included, without line synergy. Cyan has the Boilermen's names, red the Anvil's. Ends alternate from one match to the next.
- **R9. Match file**: seed, teams, sheet, model, orders of each turn, sentences, tokens, cost, time and final state. Played again, it gives the same score.
- **R10. Replay**: the real game plays a match file without stops, with the agent's sentence at the foot of the screen, 80 characters at most, shown for at least 5 seconds.
- **R11. Free proof first**: no paid match before a scripted player, using the same orders, wins 5 out of 5 against the naive script.
- **R12. Spending**: the total is kept across runs; no call leaves if it could take the trial past $10.
- **R13. Series**: for each of the three models, 5 matches at 3 seconds against the naive script, 1 against the game's AI, and 1 against the game's AI at 2 seconds.
- **R17. Duels**: after the series, each of the three models plays one match against each of the others, with the default sheet; neither reads the other's sentences. Added by Marco on 2026-12-23 ("Yes, add the three duels between models").
- **R14. Sheet test**: one model plays the same 3 seeds with two opposite sheets, "press high" and "sit deep"; the report compares where the team stands, its tackles, passes and shots.
- **R15. Nothing moves elsewhere**: the baseline matches replay identically, and the published build contains neither the runner nor the replay.
- **R16. No secret**: key and gateway address come from the environment, only the personal key is read, and neither is printed or written to a file.

## Design
- **Where the orders act**: a match already computes the inputs of all 18 players, then applies them[^1]. A new file in `src/core` replaces the inputs of a team that has orders; the rules stay untouched.
- **What is reused**: walking around obstacles[^2], the keeper's reflexes[^3], and aiming with its natural imprecision[^4]. A shot from an agent is no more accurate than one from the game's AI.
- **Changes**: today the game replaces tired players by itself on both sides when nobody plays[^5]. An optional mark on the match turns that off for a team with orders; without the mark, nothing changes.
- **Turn counter**: it counts ticks of play, so stoppages cost no call. Orders given for a kickoff act once play starts, since the game ignores inputs before that[^6].
- **Prompt of the turn**: the rules (fixed), the team sheet (fixed), then the state: score, clock, ball, 18 players with position and energy, Breakers, Shutters, Overloads, possible Link-Ups[^7], and what became of the last orders. No history, so the cost of a turn stays flat.
- **Opponent's words**: never sent to the agent, so one side cannot slip instructions to the other.
- **Runner**: a command at the root, built like the balancing lab[^8]. Match files go to a folder that Git ignores.
- **Replay**: a development page only, behind the same switch as the existing debugging hook[^9]. Club colours already exist[^10]; the red side wears the Anvil's armour, names and numbers over identical players, since the armour is painted man by man.
- **Order of the spending**: one match per model first, to measure its price. If the forecast passes $10, matches are cut in this order: 2 seconds, then the game's AI, then the sheet test. The series goes last.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **Who decides**: the agent chooses destinations, sprints, passes, shots, tackle targets, Link-Ups and changes; the game goes around obstacles, times the tackle and makes the keeper dive. | R1, R4 |
| **No order, no initiative**: a player without orders keeps his place; he does not tackle or shoot by himself. | R3; one exception, the keeper of R4, explained in C3 |
| **Same rules**: speed, energy, injuries and rebounds apply as they do to a person. | R4: orders become ordinary inputs, the rules are not touched |
| **Existing matches unchanged**: the recorded baseline matches replay identically. | R15 |
| **Stage rule**: a system outside the current stage does not get coded; this trial is a written exception, in parallel and apart from the online game. | R15, and a separate branch |
| **Spending limit**: $10 for the whole trial, on Marco's personal LiteLLM key; the trial stops there. | R12 |
| **Client budgets**: the LiteLLM keys of clients are never used. | R16 |
| **Public repository**: no key, company address or colleague's name in it. | R16; match files are ignored by Git |
| **Out of scope**: the league, the match server, colleagues' agents, live broadcast. | None of them is in the requirements |

## Open questions from the intent
- Does Nmédia allow this key to pay for a personal game? Marco to confirm before the first paid match. **Deferred** to C2, because only Marco can answer; everything up to R11 is free and can go ahead.
- What happens when a model answers late, badly or not at all? **Proposed**: R6.
- Which club does each side wear, so that both teams are equal and still easy to tell apart? **Proposed**: R8, equal men in cyan and in red.
- How are the matches shared between models and between 2 and 3 seconds per turn, to stay under $10? **Proposed**: R13 and R14, 27 matches. At about 75 turns per match at 3 seconds and 105 at 2 seconds, that is some 2,100 calls, so $10 allows about half a cent per call. The first match of each model tells whether that holds.

## Areas of concern
- **C1. The free scripted player may not beat the naive script.** The naive script reacts at every step, while orders only change every 3 seconds. The game's AI beats it 60 times out of 60, 121 points to 14, but it reacts at every step too. Owner: Claude. Proposal: if the scripted player fails R11, enrich the orders before paying for anything, and tell Marco if that is not enough.
- **C2. Permission to use the Nmédia key.** Owner: Marco. Proposal: ask before the first paid match; otherwise, a personal API key with the same $10 limit.
- **C3. A goalkeeper without orders sits on the ball.** In a trial of 40 matches where one team did nothing at all, someone kept the ball for up to 82 seconds in a row, and the keeper held it 36 % of the time. Owner: Marco. Proposal: the throw after 3 seconds in R4, a small exception to "no order, no initiative".
- **C4. Exact models and how the cost is read.** This month the key was used with a light GPT and a light Gemini; a light Claude was not seen, and whether the gateway returns the cost of each call is not verified. Owner: Claude. Proposal: check both with one tiny call per model, once C2 is answered; otherwise, compute the cost from tokens and published prices.
- **C5. The agents may be too weak to be fun to watch.** A turn of 3 seconds is about as long as a possession, and the naive script shows how hard the game's AI hits. Owner: Marco. Proposal: judge on the replay; two agents facing each other matter more to the league than beating the game's AI.

[^1]: `src/core/session.ts:30`
[^2]: `src/core/ai.ts:63`
[^3]: `src/core/ai.ts:223`
[^4]: `src/core/ai.ts:266`
[^5]: `src/core/match.ts:391`
[^6]: `src/core/match.ts:323`
[^7]: `src/core/links.ts:24`
[^8]: `lab.mjs:3`
[^9]: `src/game/main.ts:607`
[^10]: `src/game/colours.ts:6`
