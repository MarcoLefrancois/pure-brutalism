# Plan: Shinkuro Phantoms, the play round the shutters (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-25 (« Code tout le plan »).

One plan, one branch, `shinkuro-gate-play`, from 0.6.36. It stays **out of `main`** until the club is complete: `main` must always be fit to release.

## Files that change
- **Rules**: [NEW] `src/core/invited.ts` (the club, its twelve men, `PLAYABLE`); [MODIFY] `squads.ts`, `match.ts` (the burst and its event), `ai.ts` (waiting, leaving, the way through), `watch-log.ts`. `CLUBS` does not change.
- **Screens**: [NEW] `src/game/dash.ts` (the trail); [MODIFY] `versus.ts`, `main.ts`, `card.ts`, `changes.ts`, `log.ts`, `halt.ts`, `sheet.ts`, `houses.ts`, `colours.ts`, `crest.ts`, `emblems.ts`, `stage.ts`, `sculpt.ts`, `audio.ts`, `soundlist.ts`, `style.css`, `clubs.css`, `versus.css`.
- **Tools and pictures**: [NEW] `tools/sculpt/repaint.py`, 24 `public/sculpt/neon_*.webp`, `public/logos/shinkuro.webp`; [MODIFY] `tools/logos/trace.py`.
- **Tests**: [NEW] `tests/phantom.test.ts`; [MODIFY] `versus`, `colours` and `crest`.

## Order of work
1. A copy of `main`, tests green before any change. (R1.11)
2. The club with nothing special; the season and the blind test do not see it. (R1.1, R1.2)
3. The burst, with its tests. (R1.5, R1.6)
4. Places and runs. (R1.3, R1.4, R1.7)
5. Measure at least 600 matches; tune the traits first, the places next, the burst last. (R1.7, R1.8)
6. Pick it: KICK OFF, WATCH, saved pair, log, player cards, half-time changes. (R1.2)
7. Its looks for the trial: repainted armour, pink, logo; at home in The Iron Boiler. (R1.9)
8. See and hear the burst. (R1.10)
9. Every check, then the browser, on a large screen and on a phone. (R1.2, R1.9, R1.10, R1.11)
10. **[Marco only]** The trial. Two touch-ups at most. (R1.12)

No merge into `main`, no push and no release in this plan.

## What was measured
Between AIs, on the men as committed; half the matches on each side.

| | Shinkuro | The six clubs, measured the same way |
| :---- | :---- | :---- |
| Matches | 797 | 207 to 215 each |
| Wins | 51 % ± 3.5 | 39 to 55 % |
| Free mate ahead of the carrier | 67 % | 53 to 71 % |
| Crossings of a shutter a match, last half second | 125, 9.5 | |
| With the ball a match, last half second | 3.4, 0.37 | |

Against Boilermen, Anvil, Ironport, Vespera, Valkyrion, Tarragona: 61, 44, 52, 47, 48, 52 %. The first traits gave 57 % and were lowered. With a last-instant burst of 20 % in place of 40: 47 %. Without the two men on the carrier: 42 %.

## Where the code left the plan
- `celebrations.ts` needed no change; `log.ts`, `halt.ts`, `sheet.ts`, `houses.ts` and `versus.css` did.
- The names of the men of Vespera are painted on their armour. They are rubbed out, and each man wears the painting of his own number; number 3 borrows its figure.

## Risks
- **The number 6 as a club.** A screen that reads the list of six would crash. Guard: `PLAYABLE` in the tests of the screens, then every screen by hand.
- **The locker room of KICK OFF** leans on the season, for the opponent as well. Its button is hidden when Shinkuro is on either side.
- **Men of Vespera repainted**: against Vespera, the same bodies in two colours. Accepted for the trial.
- **A saved pair with Shinkuro**, opened in the online version, falls back to the first pair.
- **Set aside**: adding Shinkuro to `CLUBS`. Shorter, but it would enter the calendar and the blind test.

## Proof
- **R1.1, R1.2, R1.3, R1.4, R1.5, R1.6, R1.7**: `tests/phantom.test.ts`; `tests/versus.test.ts` for the pick on both sides; the table above for the free mate.
- **R1.8**: the table above; a shorter run keeps a wide net in the suite.
- **R1.9**: `tests/colours.test.ts`, `tests/crest.test.ts`, and the figures seen in `sheet.html?a=team&club=6`.
- **R1.10**: one event for each crossing, tested; the trails seen in the browser. The sound and the shaking are for Marco's trial.
- **R1.11**: `tests/baseline` green, with an empty `git diff`.
- **R1.12**: Marco's answer, to be quoted in the spec.
- **All**: `npx tsc --noEmit`, the build and the whole suite.
