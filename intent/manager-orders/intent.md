# Intent: The manager's orders
Author: Marco (« Cadrer les consignes », 2026-12-26). Status: accepted by Marco, 2026-12-26 (« Je l'accepte »).
Format: visual

## At a glance
- **Delivers**: while he watches his match of the season, Marco shouts an order from the bench and sees his team change its game.
- **Sacrifices**: the long game waits; the other coach gives no orders; falling back, a team hardly scores any more.
- **Key decision**: pressing is paid in energy, and so in changes of players.
- **Status**: accepted by Marco on 2026-12-26 (« Je l'accepte »), points marked *proposed* included.

```mermaid
flowchart LR
  A[Match of the season, watched] --> B{What does the manager do?}
  B -->|Press| C[Win it back high, players wear out]
  B -->|Fall back| D[Protect the lead, hardly score]
  B -->|Nothing| E[The usual game of the club]
  C --> F[The bench becomes the resource]
```

## Problem
- **The request**: to watch the match and step in as a manager on the decisions to take, without playing it (Marco, 2026-12-26).
- **One decision today**: in a watched match, players can be changed, but not the way they play.
- **Orders without a choice**: played as the AI had them, pressing won 60 % of matches, falling back 26 %, the long game 49 %, against 48 % with no order.
- **Pressing for free**: energy only goes down when a player is hit, so pressing costs nothing.

## Proposed outcome
- **At once**: an order can be given at any time, and the team moves before our eyes.
- **Pressing**: it helps to come back into a match, and wears the players out.
- **Falling back**: with a lead, it protects it, at the price of hardly scoring.
- **A real choice**: no order is always the best, and none is never useful.

## Affected users and systems
- **Marco**: in WATCH, on his match of the season.
- **The game**: the AI of the players, energy, the screen of the watched match.

## Constraints
- **Balance**: a match without an order stays identical to today.
- **Measured first**: an order with no measurable effect, or always the best, is not kept.
- **Where**: WATCH on my match of the season only; nothing changes in PLAY, SIMULATE and KICK OFF.
- **Who pays**: only the manager's order costs energy; a club that presses by nature does not pay.
- **The other side**: its coach gives no orders in this version.
- **Out of scope**: the long game, orders to one player, a detailed match plan, publishing without Marco's word.

## Open questions
- **The price**: how much energy does pressing cost, to stay useful without always being the right choice?
- **Falling back**: which behaviour really protects a lead, since simply dropping deeper does not?
- **Clubs that already press**: what does Vespera gain from this order?
- **The buttons**: which keys, which buttons on a phone and a gamepad, and how is the current order shown?
- **How long**: does an order hold until the next one, half-time included? (*proposed*: yes, and each match starts without one)

## Detail
The interview, in French, is kept outside this repository. Marco accepted every recommendation of its two rounds.

**His trial** (R13), 2026-12-26, asked whether the orders stay: « Je les garde » (I keep them).
