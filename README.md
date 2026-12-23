# PURE BRUTALISM

[![Title screen of PURE BRUTALISM: Morozov, number 8 of the Anvil, shouting behind his face guard, next to the main menu](docs/title.jpg)](https://marcolefrancois.github.io/pure-brutalism/)

*The title screen. Click it to open the game.*

An original arena sport game in the browser: six clubs, nine men a side, two 90-second halves, goals and shoulder charges. TypeScript, Three.js and Vite; the sound is synthesized.

**Play: https://marcolefrancois.github.io/pure-brutalism/** (keyboard, gamepad, or thumbs on a phone; the controls are in the CONTROLS menu).

| | |
| :---: | :---: |
| ![A match seen from above: a wall breaker lights up in cyan while Dead Weight chains a ball to every Anvil player](docs/match.jpg) | ![Mercer of the Boilermen celebrates in front of the goal, an Anvil player beside him with his head down](docs/goal.jpg) |
| *A match, in the Classic camera* | *A goal for the Boilermen* |
| ![Club selection: Boilermen and Anvil, their star players and eight ratings compared](docs/clubs.jpg) | ![YOUR NINE: the starting nine, the bench, and the card of Mercer](docs/your-nine.jpg) |
| *Pick your club, then theirs* | *Your nine, before a season match* |

This is a prototype. The **The Match** stage is validated. The current stage, **The Season**, is playable with any of the six clubs: ten matches and a final, linked by tired and injured men, by what you tell the press and by rivals who remember.

## Run the game locally

```powershell
npm install
npm run dev      # game: http://localhost:5175  test bench: /bench.html
npm run check    # types and tests
npm run lab      # 600 simulated matches: clubs, swapped sides, mirror
npm run agent    # matches played with orders: a script or a language model
npm run benchmark # does the game reward what it claims to teach? The free part, 40 seconds
npm run deploy   # publishes the game page, from a `main` that is already pushed
```

| Folder | Role |
| :--- | :--- |
| `src/core` | Match rules, with no display and no browser. 60 steps per second, replays identically. |
| `src/game` | Three.js, synthesized sound, controls, test bench. |
| `src/core/story.ts`, `src/game/tale.ts` | What links two matches against the same club: the injured, the promo, the rival, Crowd Hype and Heat. |
| `src/core/bond.ts`, `src/core/air.ts` | Team Chemistry, then Crowd Hype and Heat in the season. Everything is read back from the results: nothing more is saved. |
| `src/core/loot.ts`, `src/game/loot.ts` | Credits and armour on the floor, in the season only: rules, then display. |
| `tests` | Rules, and 16 full matches. `tests/baseline`: 200 simple matches recorded before The Season, never to be recorded again. |
| `src/core/orders.ts`, `src/agent`, `agent.ts`, `sheets` | Trial: a whole team played from outside, by orders given every few seconds. Not in the published game. |
| `lab.ts`, `person.ts` | Balancing: AI against AI, then simple human tactics against the AI. |

In `src/core`: no `Math.random`, no `Math.sin`, no clock. Chance goes through `random(match)`.

Game without a human player: http://localhost:5175/?demo

## A language model plays a match (trial)
The model gives orders to its nine players every 2 or 3 seconds of play, and the match waits for it. Free, with the scripted player instead of a model:

```powershell
npm run agent -- --player captain --foe naive --matches 5 --save
```

With `npm run dev` running, http://localhost:5175/?replay=captain-naive-1 shows that match in the real game: the name of a file in `matches/`, without `.json`.

With a model, the command needs its name, its price in dollars per million tokens (read, written), and `AGENT_GATEWAY` (address of an OpenAI-compatible gateway, up to `/v1`) and `AGENT_KEY` in the environment. **This spends real money.** `spending.log` adds up every run in this folder, and no call leaves if it could pass $10.

```powershell
npm run agent -- --player model --model <name> --price 1,5 --sheet press-high --foe naive --matches 1
```

Two models play each other with `--foe model --foe-model <name> --foe-price 1,5 --foe-sheet sit-deep`.

A team sheet is a text of 300 words at most in `sheets/`: how the team should play, in plain words.

## Display
`look.ts`: flat paint, black outline, neon edge · `ink.ts`: the same line work on the arena · `body.ts`: bodies and armour by archetype · `figure.ts`: skeleton, gait, falls, dives · `/celebrations.html`: the six celebrations in a loop · `/sheet.html?a=run&role=Tank`: contact sheet of one action (`run`, `stop`, `tackle`, `down`, `dive`) · `overloads.ts`: hatches, icons and effects of the Overloads · `stage.ts` and `crowd.ts`: The Iron Boiler and its crowd · `logo.ts`, `screens.ts` and `menu.ts`: title, menu, settings and introduction · `C` key: Broadcast or Classic camera.
The browser pane throttles hidden pages (10 to 14 frames per second): measure smoothness only while the pane is showing.
