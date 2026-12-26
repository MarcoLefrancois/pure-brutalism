# Spec: The Season, credits and locker room
From: intent.md (Marco, accepted 2026-12-22). Status: accepted by Marco, 2026-12-22 ("Yes, I accept").
Rules applied: `AGENTS.md` of the SpeedBall project (nothing is decided without Marco), spec of the mini-season.
Format: visual

## At a glance
- **Delivers**: after each match, itemized takings; before the next one, a locker room to treat, equip and sign.
- **Sacrifices**: implants change attributes only; the two rivals who play each other have no free agent that day (*proposed*).
- **Key decision**: a refused free agent can be facing you the same day (Q19), so each recruit is painted in the colours of two clubs.
- **Status**: accepted by Marco on 2026-12-22; no code.

```mermaid
flowchart TD
  A[Match report and takings] --> B[The three rivals spend]
  B --> C[Table: what the opponent bought]
  C --> D[Locker room: treatment, implant, free agent]
  D --> E[Free agent refused: the opponent decides]
  E --> F[Match played or simulated]
  F --> A
```

| Deferred or risk | Owner |
| :---- | :---- |
| Purchases weigh too much, or not enough, on wins | Claude measures |
| The glow gets lost when seen from above | Claude tries, Marco judges |
| You may not like the seven recruits' names | Marco |
| Two rivals without a free agent on the day they meet | Marco |
| Thirteen more images to paint and host | Claude |

## Requirements
All values are *proposed*, except those of questions Q1 to Q20 of the intent.

- **R1, takings**: each club receives 300, plus 40 per goal and 50 per injury of both clubs, plus 100 if the lead changes hands in the last 30 seconds of the second half or of extra time. The winner receives 200 more. A promise kept adds 100.
- **R2, receipt**: the match report shows every line of the takings and the total in pocket.
- **R3, same computation**: the takings are the same for a played match, a simulated match and a match between rivals.
- **R4, purse**: each club starts a new season with 600. A purse is never negative. Everything is wiped at the end of the season.
- **R5, locker room**: a LOCKER ROOM button on the table screen, before every New Sheffield match, final included. You can always leave without buying anything.
- **R6, treatment, 300**: it removes one match of absence. A single treatment per injury: a lightly injured player plays the next match without being weakened, a seriously injured one still misses one.
- **R7, implant, 600**: one per man, that of his role, until the end of the season. It cannot be removed or resold.
- **R8, free agent, 900**: one man is on offer before each match, drawn from the season. He arrives rested, with 10 more points in the two strengths of his role. He takes the place of a man you choose, except the goalkeeper; the one who leaves takes his implant with him.
- **R9, refusal**: if New Sheffield plays or simulates without signing him, the day's opponent signs him when they have 900, in place of their outfield player injured for the longest, otherwise the most tired. Before the final, a refusal has no consequence.
- **R10, rivals**: after each match day, each rival buys in this order as long as they have the money: treatment of a starter, implant for their star, implant for another starter. If they have three equipped starters, they keep their money for a free agent. *Clarified in step 2, to be confirmed by Marco*: they do not treat a starter, except their star, when a substitute of the same role is ready; they equip a different role each time; they make a first purchase before the first match day.
- **R11, announcement**: the table screen says what the day's opponent is wearing and whom they signed. If they sign a refused player, you learn it before kick-off.
- **R12, confirmation**: a purchase takes two taps. The first shows the price, the advantage, the drawback and what will be left; the second buys. A purchase is final.
- **R13, impossible purchase**: the button stays visible, greyed out, with the reason: not enough money, already treated, already equipped.
- **R14, glow**: an equipped man carries an amber glow on the affected part of the body, during a match, and an icon on the team sheet. The same colour serves all four clubs. *Clarified in step 4, chosen by Marco on 2026-12-22 ("Yes, continue")*: an amber band on the helmet is added, because the shoulders hide the rest in the Classic view. *Replaced at Marco's request on 2026-12-26 (the band hid their faces; "something subtle but well integrated into the player's outfit, or even redesigned pieces of equipment")*: the amber gives way to pieces of steel bolted on the affected part, with a thin lamp in the neon of the club, and a low fin on the helmet for the view from above (`src/game/implants.ts`).
- **R15, recruits' look**: a body already sculpted, repainted, with his name and number, from 13 to 19. *Sheet of the thirteen kits liked by Marco on 2026-12-22 ("I like the sheet", said in another session and reported here)*; names kept by Marco on 2026-12-23 ("Yes, keep them"): Corrigan, Adeyemi, Steenkamp, Quarles, Moreau, Takeda, Holloway. The look during a match remains to be confirmed by Marco.
- **R16, save**: every purchase is saved before it is shown. Closing the page neither gives back nor takes away money. Reloading gives the same free agent and the same opposing purchases again.
- **R17, old season**: a season saved before credits goes on with zero credits everywhere. A damaged save is ignored, as today.
- **R18, weight**: over at least 1,000 simulated matches per case, with the same seeds, New Sheffield wins 7 to 13 more matches out of 100 when it spends according to R10 and nobody else spends.
- **R19, budget**: in simulation, a club makes 0.7 to 1.3 purchases per match.
- **R20, simple match**: KICK OFF, WATCH and the reference matches stay identical.
- **R21, phone**: every new screen can be read and tapped at 390 × 664 and at 667 × 320, with touch, keyboard and gamepad.

### Proposed implants
Tuned in step 2: over 2,040 matches per case and new seasons, 10.4 more wins out of 100 (margin 2.9) and 1.12 purchases per club per match.

| Role | Implant | Advantage | Drawback |
| :---- | :---- | :---- | :---- |
| Goalkeeper | Hydraulic Reach Arms | DEF +16, THR +6 | SPD −8 |
| Tank | Titanium Core | DEF +14, POW +16 | SPD −6 |
| Enforcer | Kinetic Pauldrons | POW +18 | STA −10 |
| Disruptor | Servo-Knee Slides | ATT +20, POW +12 | STA −10 |
| Playmaker | Neural Predictor | INT +14, SPD +12 | DEF −6 |
| Striker | Reflex Boosters | SPD +10, POW +12 | DEF −8 |

### Proposed free agents

| Number | Name | Role |
| :---- | :---- | :---- |
| 13 | Corrigan | Enforcer |
| 14 | Adeyemi | Striker |
| 15 | Steenkamp | Tank |
| 16 | Quarles | Disruptor |
| 17 | Moreau | Playmaker |
| 18 | Takeda | Striker |
| 19 | Holloway | Enforcer |

## Design
- **Rules apart**: a module `src/core/purse.ts`, with no screen and no sound: takings, prices, purchases, rivals' choices. `src/core/season.ts` calls it when the match day closes.
- **Takings computed, never guessed**: the match sheet already keeps the goals, the injured, the decisive moment and the promise[^1].
- **Season roster**: today, a club's list of men is fixed[^2]. It will become something read from the season: the original twelve, minus those who left, plus the recruits. The team sheet, the press, the review and the save will all read that list. The men who left stay known, so that old results keep their names.
- **Implants**: attributes modified when the team is formed[^3]. The match engine does not change, except to tell the display who is equipped.
- **Glow**: the bodies already carry a glow value per vertex[^5]; one zone per implant (arms, torso, shoulders, knees, visor, legs) lights it, without repainting anybody.
- **Recruits**: a borrowed body and an image of their own, like the men of Ironport and Vespera[^6]. The opponent of each match day is known in advance: two images per recruit are enough for the first six, one for the final. An image is downloaded only if the man is involved in the match to be played.
- **Screen**: the current season screen gets one more view, with the same buttons and the same navigation. Mockup: `C:/git/projects/SpeedBall/analyse/locker-room-mockup.png`.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **Same engine**: a simulated match follows the rules of a played match. | R3; implants go through the attributes, read by both |
| **Three absent at most**: no club is missing more than three men[^4]. | R8 and R9 replace one man with another: the club stays at twelve, the current rule applies |
| **Phone**: every screen fits on a small phone, upright or lying down. | R21 |
| **No real purchase**: credits are earned by playing, never with money. | R1 and R4 are the only sources of money |
| **Out of scope**: transfers, salaries, sponsors, credits on the floor, illegal implants, career over several seasons. | No requirement mentions them |
| **Nothing borrowed**: no name, visual, text or sound from the 1990 game. | Implants taken from Marco's notebook; recruits' names kept by Marco (concern 3) |

## Open questions from the intent
- What advantage and what drawback does each role's implant carry? To be written in the specification, then measured. *Proposed*: the table of implants, tuned until it holds R18.
- Is an implant's glow noticeable from above? To be tried before generalizing it. Deferred, because only a trial in a match will tell (concern 2).
- Which exact amounts keep about one purchase per match? To be tuned by simulation. *Proposed*: R1, tuned until it holds R19. The prices stay 300, 600 and 900.

## Areas of concern
1. **The weight of purchases**: nobody knows yet what an implant is worth. Proposal: build the rules without a screen first, measure R18 and R19, correct the tables, and only then draw. Owner: Claude measures.
2. **The glow from above**: it may get lost in the arena's light or be mistaken for the amber of the charged ball. Proposal: a trial on a single man, in the Classic and Broadcast views, before the other five. If it cannot be seen, a ring on the floor replaces it. Owner: Claude tries, Marco judges.
3. **The recruits' names**: all seven are invented here. Proposal: Marco crosses out the ones he does not like. Owner: Marco. **Settled on 2026-12-23**: "Yes, keep them".
4. **Matches between rivals**: "same rules" (Q5) would call for a free agent for them too. He would have to be painted in two more colours, for a man you would rarely see. Proposal: offer none on those days; each rival gets its chance both times it faces you. Owner: Marco.
5. **The promise**: only New Sheffield talks to the press, so only it can earn the 100 of R1. Proposal: keep it, it is the reward for a risk. Owner: Marco.
6. **The weight of the images**: thirteen images, in both sizes, add about 6 MB to the site. A player downloads only one at a time, 0.1 MB on a phone. Owner: Claude.
7. **The final**: the opponent is known only on the last day. Painting the seventh recruit in four colours would cost three images for a single match. Proposal: a refusal has no consequence before the final. Owner: Marco.

[^1]: `src/core/season.ts:23`
[^2]: `src/core/season.ts:30`
[^3]: `src/core/season.ts:87`
[^4]: `src/core/season.ts:15`
[^5]: `src/game/look.ts:14`
[^6]: `src/game/sculpt.ts:22`
