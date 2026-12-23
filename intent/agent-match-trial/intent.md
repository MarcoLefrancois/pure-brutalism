# Intent: An AI agent plays a whole match
Author: Marco. Status: accepted by Marco, 2026-12-23 ("I confirm"); team sheet ("Yes, add it") and naive script ("Yes, the naive script") added the same day.
Format: visual

## At a glance
- **Delivers**: a language model moves its nine players through a full match, and Marco watches the replay in the real game.
- **Sacrifices**: the agent may lose to the game's AI; no league, no server for colleagues, nothing in the online game.
- **Key decision**: the agent chooses where each player goes and what he does; the game only carries out the gesture.
- **Status**: accepted by Marco on 2026-12-23.

```mermaid
flowchart LR
  A[Match stops] --> B[Agent reads the state of the match]
  B --> C[Agent gives orders to its nine]
  C --> D[Game carries them out for 2 or 3 seconds]
  D --> A
  D -->|full time| E[Replay in the real game]
  E --> F{Is a league worth it?}
```

## Problem
- **Ambition**: Marco wants an office league where his colleagues' AI agents play each other for a championship.
- **No way in**: today only a person or the game's own AI can play; the match takes one person's input and computes the rest[^1].
- **Too fast for a model**: the match runs at 60 steps per second[^2], while a language model takes seconds to answer.
- **Unknown**: nobody has seen a language model place nine players sensibly in this game, nor measured what a match costs.

## Proposed outcome
- **It plays sensibly**: at least one model wins 5 matches out of 5 against a naive script: the closest man chases the ball, tackles, and shoots from close range.
- **A real opponent**: each model also plays the game's AI, to be watched; winning is not expected.
- **Worth watching**: Marco watches the match as a replay in the real game, without the stops, and finds it interesting; a short sentence on screen says what the agent had in mind.
- **Three models**: three fast ones, one per provider (Claude, GPT, Gemini), so their play can be compared.
- **Team sheet**: a short text written as a prompt (style, line-up, match plan, orders per player) guides the agent; two opposite sheets show whether the team really plays differently.
- **Known cost**: tokens, dollars and computing time per match are measured, at 2 then at 3 seconds per turn.
- **A decision**: Marco can say whether the league is worth framing.

## Affected users and systems
- **Marco**: runs the matches and watches them.
- **The game's code**: match AI and replay; people who play online see no change.

## Constraints
- **Who decides**: the agent chooses destinations, sprints, passes, shots, tackle targets, Link-Ups and changes; the game goes around obstacles, times the tackle and makes the keeper dive.
- **No order, no initiative**: a player without orders keeps his place; he does not tackle or shoot by himself.
- **Same rules**: speed, energy, injuries and rebounds apply as they do to a person.
- **Existing matches unchanged**: the recorded baseline matches replay identically[^3].
- **Stage rule**: a system outside the current stage does not get coded[^4]; this trial is a written exception, in parallel and apart from the online game.
- **Spending limit**: $10 for the whole trial, on Marco's personal LiteLLM key; the trial stops there.
- **Client budgets**: the LiteLLM keys of clients are never used.
- **Public repository**: no key, company address or colleague's name in it.
- **Out of scope**: the league, the match server, colleagues' agents, live broadcast.

## Open questions
- Does Nmédia allow this key to pay for a personal game? Marco to confirm before the first paid match.
- What happens when a model answers late, badly or not at all?
- Which club does each side wear, so that both teams are equal and still easy to tell apart?
- How are the matches shared between models and between 2 and 3 seconds per turn, to stay under $10?

## Detail
Marco's words, translated from French, 2026-12-23:

- "I would like AI agents to be able to play as the player against other agents. My ambition: start an office league of the game and have my colleagues' AI agents face each other to win the championship."
- "I would give control of the team to the agent, without a button, it moves the players itself according to the established rules."
- On the reflexes left to the game: "the game's AI plays in its place at those moments."

Interview, round 1:

- Q1, what makes the trial a success: "A — It plays sensibly and beats a passive agent".
- Q2, which agent and whose account: "B — Several models through [the company]'s LiteLLM".
- Q3, how to watch: "A — As a replay in the real game".
- Q4, place in the roadmap: "A — In parallel, outside the online game"; confidence 5 out of 5.

Interview, round 2:

- Q5, spending limit: "A — $10".
- Q6, which models: "A — Three fast models, one per provider".
- Q7, clearly beating a team without orders: "A — 5 wins out of 5 for at least one model". On a coin toss, that happens 3 times in 100.
- Q7, revised the same day: "Yes, the naive script". In 60 simulated matches, that script beat a team without orders 60 times, 172 points to 1 on average, so the first threshold proved nothing. It lost 60 times out of 60 to the game's AI, 14 to 121.
- Q8, reading the agent's mind during the replay: "A — Yes, a short sentence on screen".

Idea for the league, outside this trial:

- Marco: "is it possible to plan rewards for those who manage to win with smaller models [...] e.g. Claude Opus 5.5 loses to Gemini Flash 2.5, the player who used Gemini earns more points".
- Proposed, not decided: compare what each side really spent on the match instead of the model's name. The cost per match measured here will show whether the gaps are wide enough.

- Marco: "could they use prompting to configure their team, or give the agent directives to frame their team or the course of the match?" The team sheet joins the trial; the rest waits for the league.
- Ideas for the league, proposed: match days with one imposed model, a word limit that shrinks, a token tank per match, a bench to compare two sheets on the same matches, a report after each match, sheets published after each match day, a surprise before kickoff, trophies apart from the points.

Measured on 2026-12-23:

- 600 matches simulated without display took about 26 seconds, in three processes.
- The ball changes sides about 75 times per match, roughly every 3 seconds.
- Marco's personal LiteLLM key had enough left for the trial.

[^1]: `src/core/session.ts:28`
[^2]: `src/core/match.ts:9`
[^3]: `tests/baseline/same.ts:1`
[^4]: `speedball:AGENTS.md:4`
