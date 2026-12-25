# Plan: a drill for the drop
Status: accepted by Marco, 2026-12-25 ("The three tasks: moment, aim, duel against a Rookie, plus the duel in Free play. Locally"). Tried and approved by him the same day ("C'est bon"): version 0.6.36.

## Why
Every match has opened with a duel since 0.6.34, with one press in under two seconds, and nothing in TRAINING shows it.

## The drill, "The drop"
| Task | To do | Need | The man opposite |
| :--- | :--- | ---: | :--- |
| 1. The moment | Press SHOOT when the ring closes on its mark | 3, within 0.1 s | Never presses |
| 2. The aim | Hold the stick towards a teammate as well | 2 balls caught by the man aimed at | Never presses |
| 3. The duel | Beat him | 2 won | Plays like a Rookie |

- A miss costs nothing: everybody is put back for another drop.
- The word over my man tells by how much, "Early · 0.12 s". In Training only.
- Task 2 has a mate in each of the eight directions of a keyboard, and says "Steer as you press" when the ball left without the stick. Found while trying it: with one key held, it went to nobody and still said "Perfect".
- Fifth, right before Free play: drills are remembered by their rank, so none of those already done moves.
- Free play has the duel at every kickoff.

## Files
`src/core/training.ts`, `src/game/main.ts` (the word, and five drills remembered instead of four), `tests/training.test.ts`. Not touched: the rules of the match, `tests/baseline/*`.

## Left out
Choosing the level in Training, records, any change to the duel itself.
