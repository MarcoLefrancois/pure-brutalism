# Spec: One celebration per star
From: intent.md (Marco, accepted 2026-12-26). Status: accepted by Marco, 2026-12-26 (« Oui, j'accepte »).
Rules applied: `framing`; `AGENTS.md` of this repository and of the French notes; one departure from a decision of 2026-12-22, said in C1.
Format: visual

Translated from the French notes. Marco's words are quoted as he wrote them.

## At a glance
- **Delivers**: ten signatures in three slices, the six gestures corrected, and a scene for the win at the end of the match.
- **Sacrifices**: the result panel comes about 1 s later after a win; one block, one plan.
- **Key decision**: the signature belongs to the man, not to the poster. When Mercer retires, his gesture leaves with him.
- **Status**: accepted by Marco on 2026-12-26, points marked *proposed* included.

```mermaid
flowchart LR
  A[Goal] --> B{Scorer with a signature?}
  B -->|Yes| C[Signature, lamp to the end]
  B -->|No| D[One of the six, by trade]
  E[Match won] --> F{Star of the winners in play?}
  F -->|Yes| C
  F -->|No| D
  C --> G[Kickoff or result]
  D --> G
```

| Deferred or risk | Owner |
| :---- | :---- |
| C1: the signature repeats, against the rule "never the same twice in a row" | Marco |
| C2: the ten gestures have not been seen moving yet | Marco |
| C3: a stop of 1.9 s seen once on a simulated phone | Agent |
| C4: no real phone measured | Marco |
| C5: same files as the second slice of the wrestling moves | Agent |
| C6: a prop held by a closed fist may seem to float | Agent |

## Requirements

### First slice: the six, Mercer, Morozov and the win
- **R1** Each of the six present gestures ends in a pose different from the five others.
- **R2** In Cold Stare, the forearms cross in front of the chest, without visibly going through the plate.
- **R3** A man who has a signature does it at each of his goals, even twice in a row. (*proposed*)
- **R4** The other men draw one of the six gestures by trade, never the same twice in a row, as today.
- **R5** At the end of a won match, the camera comes down on the star of the winning club, who does his signature. The same when the opponent wins. (*proposed*)
- **R6** If that star is no longer in play, or has no signature, the last scorer of the club still in play does one of the six; without a scorer, the shooter of the club. (*proposed*)
- **R7** A drawn match shows no celebration. (*proposed*)
- **R8** If the star has just scored the goal that ends the match, the signature is not played again. (*proposed*)
- **R9** The scene of the win lasts 3.5 s at most, then the result shows. It can always be skipped after 0.9 s. (*proposed*)
- **R10** The lamp stays on to the end of a signature; it keeps its 1.8 s for the six others. (*proposed*)
- **R11** The BLIND TEST shows no signature and no scene of the win, and neither does TRAINING. (*proposed*)
- **R12** Blow the Valve and Three Blows are judged on `/celebrations.html` before they enter a match.

### Second slice: the four other clubs of the season
- **R13** Reid, Vance, Lindqvist and Cruz each have their signature, judged first on the trial page.

### Third slice: the guests
- **R14** Sato, Takahashi, Kowalski and Miller each have their signature, judged first on the trial page.

### For every slice
- **R15** The scorer does not slide and does not float; at least one boot or one knee stays on the floor.
- **R16** A prop comes from Sculta, weighs at most 20 kB and 1,500 triangles, and is loaded only with the club of its man. (*proposed*)
- **R17** Each blow of a signature has a sound, chosen among those of the game when possible. (*proposed*)
- **R18** On the same machine, a celebration does not go more than 5 % under the images a second of play, and its first appearance does not freeze the picture for more than 50 ms. (*proposed*)
- **R19** Nothing changes under `src/core`, and the reference matches pass without being recorded again.
- **R20** Marco judges each slice in a match, on a computer and on his phone. Nothing goes online before his answer.

## Design
- **A signature is one more gesture** in `celebrate.ts`, beside the six: same bones, same springs, same instants of the blows.
- **A list from name to signature**, like that of the sculpted bodies. The man keeps it if he changes poster or club.
- **The succession already exists**: without a star, the game puts the best of the nine starters on the poster[^1]. This new man has no signature and draws from the six.
- **The win** reuses the camera and the lamp of a goal. The code already leaves the winners a moment before the numbers, but nobody does anything in it[^2].
- **The win is for the eye only**: at that point the rules have stopped. The man is put on his feet on the change of camera, even if he was on the floor.
- **The effects** are those of the game: sparks, cracks, dust, steam, dimmed lights. Lights Out always gives the light back, even when the scene is skipped.
- **The props**: a valve for Mercer; a chain and an anchor for Reid; a shovel for Kowalski. The seven other signatures ask for none. The prop takes a `.bin` format of the game, which avoids adding a `.glb` reader.
- **Nothing to compile at the first goal**: the prop is already in the scene, unseen, like the lamp today.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **Rules untouched**: nothing changes under `src/core`; the reference matches pass without being recorded again. | R19 |
| **Length**: the stop after a goal stays at 3.5 s. | R19; each signature fits in that time |
| **Bodies kept**: the present models, which already come from Sculta, are not sculpted again. | Design; no body file changes |
| **The scorer stays put**: he does not slide and does not float during his gesture. | R15 |
| **Smoothness**: a celebration costs no more than an ordinary image of play. (*proposed*) | R16, R18 |
| **Original gestures**: nothing is taken from a real work, league or athlete. | R12, R13, R14: checked before each trial |
| **Publication**: no push, no merge into `main` and nothing online without Marco's agreement. | R20 |
| **Out of scope**: the second slice of the wrestling moves, which will also touch `figure.ts` and `main.ts`. | C5 |

## Open questions from the intent
- Do the ten proposed gestures suit him? Deferred to C2, because a gesture is judged moving.
- Does a star who scores twice do the same gesture again, when the present rule forbids the same one twice in a row? Yes (R3, *proposed*); see C1.
- What is seen at the win if the star is injured or replaced? The last scorer of the club still in play, with one of the six (R6, *proposed*).
- What is seen at the end of a drawn or lost match? Nothing after a draw (R7); after a loss, the opponent's star (R5). (*proposed*)
- Does the gesture of the win fit in the 2.6 s before the result panel? No: the scene goes to 3.5 s at most (R9, *proposed*).
- In a season, who inherits the signature when the star retires? Nobody: it leaves with the man (*proposed*).
- Must the lamp, out after 1.8 s, last to the end of the gesture? Yes for a signature (R10, *proposed*).
- Which gestures ask for a prop, and which sounds go with them? Mercer, Reid and Kowalski; sounds of the game first (R16, R17, *proposed*).
- Does the game stay smooth on a real phone? Deferred to C4, because only Marco's phone can answer.

## Areas of concern
- **C1. a rule contradicted.** The signature contradicts the rule of 2026-12-22, "never the same twice in a row". Owner: Marco. Proposal: the exception holds for signatures only. Mercer scores 1.19 goals a match between AI clubs, so the repeat stays rare.
- **C2. gestures never seen.** Marco has said nothing of the ten gestures. Owner: Marco. Proposal: judge them one by one on the trial page; a refused gesture is reworked once, then replaced.
- **C3. an unexplained stop.** A stop of 1.9 s was seen once at the end of a goal, on a simulated phone, cause unknown. Owner: Agent. Proposal: measure again before coding; if it comes back on the present game, tell Marco and treat it apart.
- **C4. the phone.** No real phone was measured. Owner: Marco. Proposal: his trial at the end of the slice, as for the wrestling moves.
- **C5. shared files.** `figure.ts` and `main.ts` will also serve the big nights of the wrestling moves. Owner: Agent. Proposal: a branch apart, and the two pieces of work one after the other on these files.
- **C6. fists without fingers.** The hands have no fingers. Owner: Agent. Proposal: try it on Mercer's valve; if it floats, keep the gesture without a prop.

[^1]: `src/core/purse.ts:63`
[^2]: `src/game/main.ts:593`
