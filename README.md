# PURE BRUTALISM

[![Title screen of PURE BRUTALISM: Morozov, number 8 of the Anvil, shouting behind his face guard, next to the main menu](docs/title.jpg)](https://marcolefrancois.github.io/pure-brutalism/)

*The title screen. Click it to open the game.*

An original arena sport game in the browser: six clubs and six guests, Shinkuro Phantoms, Aetheris Razors, Cinderfall Furnace, Dusthaven Strays, Oakhaven Sentinels and Cyber Maniacs (KICK OFF and WATCH only), nine men a side, two 90-second halves, goals and shoulder charges. TypeScript, Three.js and Vite; the sound is synthesized, except the crowd, its drums, the passes and two quiet loops, made from songs Marco made with Suno or built by `tools/sounds`, and 21 sounds from [Mixkit](https://mixkit.co/license/#sfxFree). Those are not in this repository, their licence does not let us hand them on: `tools/sounds/lent.py` makes them from the downloaded files, the build packs them in one (`src/game/lent-pack.ts`), and without them the game plays its own (`src/game/lent.ts`). The song of the title screen, *The Cascade*, and the music of the matches, *Gridlock*, *Feed the Crane* and *Meltdown Protocol*, are Marco's, made with Suno, and so are the two the teams walk in on, *No Whistle* and *The Iron Boiler*; *No Whistle* also plays in CAREER and where the clubs are chosen (`src/game/music.ts`, `tools/music`).

**Play: https://marcolefrancois.github.io/pure-brutalism/** (keyboard, gamepad, or thumbs on a phone; the controls are in the CONTROLS menu).

**Download: [Windows, Steam Deck and Android](https://github.com/MarcoLefrancois/pure-brutalism/releases/latest)** (no browser, no network; the apps can be a version behind the site).

**On an iPhone or an iPad:** from Safari, on the home screen ([how](#on-an-iphone-or-an-ipad)).

**On a television: [the TV versions, 8 and 16 bits](https://github.com/MarcoLefrancois/pure-brutalism/releases/tag/tv-v0.6.86)** (Android TV; the match alone, drawn flat, for a television too slow for the full game).

What changed in each version is in [CHANGELOG.md](CHANGELOG.md), and under WHAT'S NEW on the title screen.

| | |
| :---: | :---: |
| ![A match seen from above: a wall breaker lights up in cyan while Dead Weight chains a ball to every Anvil player](docs/match.jpg) | ![Mercer of the Boilermen celebrates in front of the goal, an Anvil player beside him with his head down](docs/goal.jpg) |
| *A match, in the Classic camera* | *A goal for the Boilermen* |
| ![Club selection: Boilermen and Anvil, their star players and eight ratings compared](docs/clubs.jpg) | ![LOCKER: the starting nine, the bench, and everything about Mercer](docs/locker-room.jpg) |
| *Pick your club, then theirs* | *The locker room, before a season match* |

This is a prototype. The **The Match** and **The Season** stages are validated: ten matches and a final with any of the six clubs, linked by tired and injured men, by what you tell the press and by rivals who remember. The current stage, **The Legacy**, has started: NEXT SEASON keeps your men, their implants and your credits. Everybody is a year older: under 24 a man learns from what he plays, from 27 he loses speed, breath and strength (`src/core/years.ts`). The oldest say goodbye, and you choose one of two boys for each place (`src/core/relief.ts`). The implant of a man who leaves goes to a team-mate, with his name on it, and of two you choose the one that stays; the boy in his place can take either (`src/core/gear.ts`). A man can wear a second one, of another kind for each trade: a season after the first at the soonest, once he knows enough, and for twice the price (`SECOND` in `src/core/squads.ts`, `refusal` in `src/core/purse.ts`). After the final come the trophies: the winner of the Chrome Sphere ages less that winter, and is hunted all the next season (`src/core/awards.ts`). A grave injury may leave a scar for good, or end the career of a man of thirty and more (`src/core/scars.ts`). What happens to a man may become a question with two answers, twice a season at most: The Last Stand, The Return, Mentor vs. Protege, The Weight of the Crown (`src/core/tales.ts`). The twelve are paid out of the takings of each match, more every winter until the third season (`WAGE` in `src/core/purse.ts`). After the first bad injury, or a lost Rivalry Night, a terminal opens in the locker room: it overclocks an implant against the rules, puts a man on Stims for one match, sells a contract on a rival, a leak or false papers, the press asks about it, and League Scrutiny rises (`src/core/underworld.ts`). From 75, the league is at the door the morning after a match: The Subpoena, The Raid or The Scandal. HONOURS keeps every season you finished, and the Hall of Fame. **The World** has begun with a way to play for each club (`style` in `src/core/squads.ts`), which only the AI reads, and a BLIND TEST in WATCH (`src/game/blind.ts`): two clubs in yellow and purple, to be named by the way they play. Each club also has a logo, the emblem of its own floor (`houses.ts`), which `src/game/crest.ts` puts on shoulders, banners and pages.

## Run the game locally

```powershell
npm install
npm run dev      # game: http://localhost:5175  test bench: /bench.html
npm run check    # types and tests
npm run lab      # 600 simulated matches: clubs, swapped sides, mirror
npm run deploy   # publishes the game page, from a `main` that is already pushed, with its version in CHANGELOG.md
```

| Folder | Role |
| :--- | :--- |
| `src/core` | Match rules, with no display and no browser. 60 steps per second, replays identically. |
| `src/game` | Three.js, sound, controls, test bench. |
| `src/core/story.ts`, `src/game/tale.ts` | What links two matches against the same club: the injured, the promo, the rival, Crowd Hype and Heat. |
| `src/core/marks.ts` | The mark of each man after a match, out of ten, against an ordinary evening of his trade. Counted beside the match, never read by it. `src/game/evening.ts` shows it. |
| `src/core/growth.ts` | What a man learns: experience frozen on the night of the match, the points it makes, and where they may go. The five other clubs place theirs by the same rules. |
| `src/core/bond.ts`, `src/core/air.ts` | Team Chemistry, then Crowd Hype and Heat in the season. Everything is read back from the results: nothing more is saved. |
| `src/game/shelf.ts`, `src/game/season-file.ts` | Where a season is kept: in the browser, and in a file the player saves. A file is read by `revive`, like the browser's own copy: what does not hold is refused, and nothing is touched. |
| `src/core/loot.ts`, `src/game/loot.ts` | Credits and armour on the floor, in the season only: rules, then display. |
| `src/core/underworld.ts` | The black market, League Scrutiny and what the league does about it. Nothing here exists until the terminal opens. |
| `tests` | Rules, and 16 full matches. `tests/baseline`: 200 simple matches recorded before The Season, never to be recorded again; one is set aside, the reason is in `same.ts`. |
| `lab.ts`, `person.ts` | Balancing: AI against AI, then simple human tactics against the AI. |

In `src/core`: no `Math.random`, no `Math.sin`, no clock. Chance goes through `random(match)`.

Game without a human player: http://localhost:5175/?demo

## Play it as an app
The same game, with no browser and no network. `src/` does not know about it: `desktop/` (Electron) and `android/` (a web view) only open the built page.

Ready to install: [the latest release](https://github.com/MarcoLefrancois/pure-brutalism/releases/latest). To make them yourself, the files land in `release/`, the Android one where the last command says.

| Machine | File | How |
| :--- | :--- | :--- |
| Windows, handheld PC | `…-windows.zip` | Unzip, open `Pure Brutalism.exe`. F11 leaves full screen. |
| Steam Deck, Linux | `…-linux.tar.gz` | In desktop mode, unpack, then Steam > Add a Non-Steam Game > `pure-brutalism`. |
| Android phone or handheld (Android 10 and later) | `…-android.apk` | Copy it over, open it, allow the install. |
| Android TV (Android 10 and later) | `…-tv-8bit.apk` or `…-tv-16bit.apk`, on [their own page](https://github.com/MarcoLefrancois/pure-brutalism/releases/tag/tv-v0.6.86) | Copy it over, open it, allow the install. The match only: no season. |
| Android TV, the full game in 3D | `…-android.apk`, the one for phones | `adb connect <tv>`, then `adb -s <tv> install -r <file>`. It shows among the apps of the TV. Tried on a TCL: the 3D game turns there at about 16 images a second. |

```powershell
npm run build                                   # the game, first
npm --prefix desktop install                    # once
npm --prefix desktop run package                # Windows and Linux
cd android; .\gradlew assembleRelease           # app/build/outputs/apk/release (needs the Android SDK)
```

- Seasons stay with each app: carry one over with CAREER FILE. The number of the game comes from `CHANGELOG.md`.
- The APK is signed with the debug key of the computer that made it. An update must come from the same computer, or the app has to be uninstalled first, and its seasons with it.
- On Android a button the game leaves alone would turn into Back and close it: `GameActivity.dispatchKeyEvent` stops that. The Back of the phone is one step back in the game, as on the site; on the title, it puts the app aside.

### On an iPhone or an iPad
In Safari, open the game, then Share > Add to Home Screen. It opens full screen. SAVE OFFLINE, on its title screen, keeps every file on the device (about 50 MB on a phone): it then plays with no network. It has its own careers, apart from those of Safari. Any browser that installs web pages does the same.

`src/offline/worker.js` answers in place of the network. The build adds the list of its files, each with its print (`vite.config.ts`), so an update only fetches what changed. It runs from a home screen alone: the site and the packaged apps never start it.

## Display
`look-config.ts`: every number of the look, players and effects · `shock.ts`: rings, bolts and smoke of a blow (HIT on `/look.html`) · `ball-trail.ts`: the trail of the ball · `snap.ts`: sparks and debris on a coarse grid · `player-paint.ts`: their shader and their outline (try both on `/look.html`) · `look.ts`: the crowd's paint, the arena's outline, the shapes bodies are made of · `ink.ts`: the same line work on the arena · `body.ts`: bodies and armour by archetype · `controls.ts`: keyboard, mouse, gamepad and thumbs into one input · `bindings.ts`: which button does what, and the curve of the stick · `keys.ts`: the list that changes them · `crest.ts`: the logo of each club · `houses.ts`: what the home club changes, light and colours included · `halls.ts`: the giant of each arena · `ground.ts`: its floor and its far wall · `falls.ts`: rain, frost, sparks, dust · `/sheet.html?a=team&hall=IRONPORT&y=3&d=16&at=8&fov=44`: a hall on its own · `figure.ts`: skeleton, gait, falls, dives · `gestures.ts`: the shot over the shoulder, the pass from below, the lob over the head (`/sheet.html?a=release&kind=pass`, `&view=front`, `&arm=1`, `&wind=0`, `&size=1`) · `moves.ts`: which heavy tackles are shown as a wrestling move, every number of it, and the moves under way; display only, the rules never hear of it · `wrestle.ts`: their gestures, one at a time on `/wrestling.html` · `contact.ts`: the shadow under each man · `sparks.ts`: sparks of the heavy blows · `spotlight.ts`: the lamp on the scorer · `/celebrations.html`: the six celebrations in a loop, `?solo=0` to `5` for one of them under the lamp, `6` and `7` for the signatures of Mercer and Morozov, `8` to `11` for those of Reid, Vance, Lindqvist and Cruz, `12` to `15` for those of Sato, Takahashi, Kowalski and Miller, `&slow` four times slower · `props.ts`: what a star brings to his signature, modelled with Sculta (`node tools/sculpt/props/prop.mjs valve`) · `/sheet.html?a=run&role=Tank`: contact sheet of one action (`run`, `stop`, `tackle`, `down`, `dive`) · `overloads.ts`: hatches, icons and effects of the Overloads · `stage.ts` and `crowd.ts`: The Iron Boiler and its crowd · `logo.ts`, `screens.ts` and `menu.ts`: title, menu, settings and introduction · `C` key: Broadcast or Classic camera.
Screens: [docs/ui-design-system.md](docs/ui-design-system.md) lists the colours, the pieces and the rules they share. Read it before drawing one. [docs/ui/navigation.md](docs/ui/navigation.md) says how one leaves a screen, [docs/ui/checks.md](docs/ui/checks.md) how to check it.

Fonts: `lettering.css` for the pages, `lettering.ts` for what is painted on a canvas. They name the files the game ships in `public/fonts`, never a font of the system, which a phone would not have. `tools/fonts/cut.py` makes them from Archivo, Barlow and, for the black market, Inconsolata (SIL Open Font License, its text is beside them).

The browser pane throttles hidden pages (10 to 14 frames per second): measure smoothness only while the pane is showing.
