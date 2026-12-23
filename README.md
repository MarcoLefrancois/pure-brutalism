# PURE BRUTALISM

[![PURE BRUTALISM illustration: number 8 of the Boilermen holds the ball in front of the Anvil captain, in The Iron Boiler arena](docs/title.jpg)](https://marcolefrancois.github.io/pure-brutalism/)

*Title illustration. Click it to open the game.*

An original arena sport game in the browser: two clubs, two 90-second halves, goals and shoulder charges. TypeScript, Three.js and Vite; the sound is synthesized.

**Play: https://marcolefrancois.github.io/pure-brutalism/** (keyboard, gamepad, or thumbs on a phone; the controls are in the CONTROLS menu).

This is a prototype. The **The Match** stage is validated. The current stage, **The Season**, starts with **Blood Feud**: two matches linked by the injured, by what you tell the press and by a rival who remembers.

## Run the game locally

```powershell
npm install
npm run dev      # game: http://localhost:5175  test bench: /bench.html
npm run check    # types and tests
npm run lab      # 600 simulated matches: clubs, swapped sides, mirror
npm run deploy   # publishes the game page, from a `main` that is already pushed
```

| Folder | Role |
| :--- | :--- |
| `src/core` | Match rules, with no display and no browser. 60 steps per second, replays identically. |
| `src/game` | Three.js, synthesized sound, controls, test bench. |
| `src/core/story.ts`, `src/game/tale.ts` | Blood Feud: two matches linked by the injured, the promo, Crowd Hype and Heat. |
| `src/core/bond.ts`, `src/core/air.ts` | Team Chemistry, then Crowd Hype and Heat in the season. Everything is read back from the results: nothing more is saved. |
| `src/core/loot.ts`, `src/game/loot.ts` | Credits and armour on the floor, in the season only: rules, then display. |
| `tests` | Rules, and 16 full matches. `tests/baseline`: 200 simple matches recorded before The Season, never to be recorded again. |
| `lab.ts`, `person.ts` | Balancing: AI against AI, then simple human tactics against the AI. |

In `src/core`: no `Math.random`, no `Math.sin`, no clock. Chance goes through `random(match)`.

Game without a human player: http://localhost:5175/?demo

## Display
`look.ts`: flat paint, black outline, neon edge · `ink.ts`: the same line work on the arena · `body.ts`: bodies and armour by archetype · `figure.ts`: skeleton, gait, falls, dives · `/celebrations.html`: the six celebrations in a loop · `/sheet.html?a=run&role=Tank`: contact sheet of one action (`run`, `stop`, `tackle`, `down`, `dive`) · `overloads.ts`: hatches, icons and effects of the Overloads · `stage.ts` and `crowd.ts`: The Iron Boiler and its crowd · `logo.ts`, `screens.ts` and `menu.ts`: title, menu, settings and introduction · `C` key: Broadcast or Classic camera.
The browser pane throttles hidden pages (10 to 14 frames per second): measure smoothness only while the pane is showing.
