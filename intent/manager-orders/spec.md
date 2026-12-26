# Spec: The manager's orders
From: intent.md (Marco, accepted 2026-12-26). Status: accepted by Marco, 2026-12-26 (« J'accepte la spec »).
Rules applied: `framing`; `AGENTS.md` of this repository; no conflict between them.
Format: visual

## At a glance
- **Delivers**: two orders in WATCH of the season, PRESS HIGH and FALL BACK, given with one key and followed at once.
- **Sacrifices**: pressing a whole match multiplies the injured by four; falling back, a team scores about a third fewer goals.
- **Key decision**: pressing costs every outfield player 0.5 energy per second of play.
- **Status**: accepted by Marco on 2026-12-26 (« J'accepte la spec »), points marked *proposed* included.

```mermaid
flowchart LR
  T[Key or button] --> O{Current order}
  O -->|PRESS HIGH| P[The AI steps up and hunts the ball]
  O -->|FALL BACK| R[The AI gets behind the ball]
  O -->|None| N[Style of the club]
  P --> E[Energy goes down]
  E --> B[Bench: whom to replace?]
```

| Deferred or risk | Owner |
| :---- | :---- |
| C1: falling back protects little, 4 to 7 points on fresh draws | Agent |
| C2: with a lead, pressing wins as much as falling back | Marco |
| C3: the effect of more injuries over a season is not measured | Agent |
| C4: the effect by club is not measured | Agent |
| C5: how it feels on the bench is not proven | Marco |

## Requirements
- **R1** In WATCH, on my match of the season, I can give PRESS HIGH or FALL BACK at any time of play; the AI follows it from the next tick.
- **R2** Giving the current order again cancels it; giving the other one replaces it. One order at a time.
- **R3** An order holds until the next one, half-time and overtime included. Every match starts without one. (*proposed*)
- **R4** PRESS HIGH: the team plays 3 m higher, two men go to the carrier, three to a loose ball. (*proposed*)
- **R5** FALL BACK: without the ball, every outfield player out of a duel stands behind the ball and two men go to the carrier; with it, only the Strikers go forward. (*proposed*)
- **R6** Under PRESS HIGH, every outfield player of my club loses 0.5 energy per second of play, and nothing during stoppages. FALL BACK costs nothing. (*proposed*)
- **R7** A club that presses by its style does not pay; the other side gets no order.
- **R8** A match without an order goes exactly as today; the 200 reference matches pass without being recorded again.
- **R9** SHOOT gives PRESS HIGH and PASS gives FALL BACK, on keyboard and gamepad, as set in CONTROLS. On a phone, two buttons carry their names. (*proposed*)
- **R10** The current order stays on screen; a short message confirms it when it changes. (*proposed*)
- **R11** Between AIs, on at least 1,000 matches a case: PRESS HIGH wins at least 5 points more when behind, FALL BACK at least 3 when ahead, and neither more than 5 when held all match. (*proposed*)
- **R12** Over simulated seasons, pressing in every match brings no more wins than never pressing. (*proposed*)
- **R13** Marco watches at least two matches with orders and says whether the difference shows and whether it is fun. Nothing goes online before his answer.

## Design
- **The engine**: the order is a fact of the match, absent by default. The AI lays it over the style of the club, including what that style changes when behind.
- **Tiredness**: a rule of the match reads the order, and only the order. No club falls under it.
- **Why these keys**: SHOOT and PASS do nothing in WATCH, and can already be set on every device.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **Balance**: a match without an order stays identical to today. | R8 |
| **Measured first**: an order with no measurable effect, or always the best, is not kept. | R11, R12 |
| **Where**: WATCH on my match of the season only; nothing changes in PLAY, SIMULATE and KICK OFF. | R1, R8 |
| **Who pays**: only the manager's order costs energy; a club that presses by nature does not pay. | R6, R7 |
| **The other side**: its coach gives no orders in this version. | R7 |
| **Out of scope**: the long game, orders to one player, a detailed match plan, publishing without Marco's word. | No requirement; R13 for publishing |

## Open questions from the intent
- « **The price**: how much energy does pressing cost, to stay useful without always being the right choice? » 0.5 per second of play (R6).
- « **Falling back**: which behaviour really protects a lead, since simply dropping deeper does not? » Everyone behind the ball, two men on the carrier, only the Strikers forward (R5).
- « **Clubs that already press**: what does Vespera gain from this order? » Three men on every loose ball and a higher line; the effect by club is C4.
- « **The buttons**: which keys, which buttons on a phone and a gamepad, and how is the current order shown? » R9 and R10.
- « **How long**: does an order hold until the next one, half-time included? (*proposed*: yes, and each match starts without one) » Yes (R3).

## Areas of concern
- **C1, falling back protects little.** Proposal: keep it if it meets R11, otherwise strengthen it or drop it. Owner: Agent.
- **C2, pressing with a lead.** Both orders win about as much; the bodies pay the difference. Proposal: accept it as a choice between risk and care. Owner: Marco.
- **C3, the season.** Proposal: R12 before Marco sees the result. Owner: Agent.
- **C4, the clubs.** Proposal: measure R11 by club and report any gap over 15 points. Owner: Agent.
- **C5, the feeling.** Proposal: R13. Owner: Marco.
