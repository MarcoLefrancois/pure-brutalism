# PURE BRUTALISM

[![Title screen of PURE BRUTALISM: Morozov, number 8 of the Anvil, roaring in his red horned helmet next to the main menu](docs/title.jpg)](https://marcolefrancois.github.io/pure-brutalism/)

**An original arena sport game, in your browser.** Nine against nine, two halves of 90 seconds, a steel ball, and no fouls. Score, light the walls, or put their men out of the match.

### [Play now](https://marcolefrancois.github.io/pure-brutalism/)

Keyboard, gamepad, or thumbs on a phone. Nothing to install. The buttons are in CONTROLS, and the rules in HOW TO PLAY.

**More:** [apps for Windows, Steam Deck and Android](#install-it) · [career guide](docs/career-guide.md) · [what changed](CHANGELOG.md) · [for developers](docs/development.md)

## The match

| | |
| :---: | :---: |
| ![A match seen from above: a pass of the Cyber Maniacs flies past two pylons while the shutters rise on the halfway line](docs/match.jpg) | ![Ramsden of the Boilermen celebrates a one-timer under the lamp, his team-mates behind him](docs/goal.jpg) |
| *A pass, as the shutters rise on the halfway line* | *A goal for the Boilermen* |

Most points wins:

| | Points | |
| :--- | ---: | :--- |
| **Goal** | 10 | The ball in their net |
| **Injury** | 5 | A man put out of the match, two a club at most |
| **Pylon** | 2 | Hit one with the ball, until it breaks |

- **Breakers:** hit the lamps on the walls with the ball. With two lit your points count ×1.5, with three ×2.
- **Shutters:** steel walls rise on the halfway line. Go around, or lob the ball over.
- **Overloads:** step on the lit hatch for a few seconds of power.
- **Link-Ups:** when the floor lights up, two of your men can make a move together.

## Four ways to play

- **KICK OFF**: one match, now. Twelve clubs, each with its star and its own way to play. Three levels: Rookie, Pro and Brutal.
- **CAREER**: one club, year after year. See below.
- **TRAINING**: five short drills, then the arena to yourself.
- **WATCH**: two clubs play without you. BLIND TEST hides their names: say who is who by the way they play.

![Club selection: the Boilermen and the Anvil, their stars Mercer and Morozov, and eight ratings compared](docs/clubs.jpg)

*Pick your club, then theirs*

## Career

![The page of the career: the poster of the next match, Crowd Hype, Heat, the starting nine, what waits this morning, and the league table](docs/career/day.jpg)

Ten matches, a final, a winter, and again. Your men get tired, hurt, better and old. The other clubs remember what you did to them, and what you told the press.

- **Before a match:** choose nine men out of twelve, a game plan against the one your rival showed last, and a session for the week.
- **With your credits:** the clinic, implants, free agents, men from other clubs.
- **After a season:** trophies, goodbyes, recruits, and implants handed down with the names of those who wore them.
- **In the dark:** a terminal that sells what the league forbids.

**[Read the career guide](docs/career-guide.md)**: ten tips for a first season, then every page, price and choice explained.

| | |
| :---: | :---: |
| ![LOCKER: the starting nine, the bench, and everything about Mercer](docs/locker-room.jpg) | ![GAME PLAN: formation, strategy, and the last known plan of the Anvil](docs/career/game-plan.jpg) |
| *LOCKER: your twelve* | *GAME PLAN: yours, and the last one seen from theirs* |

## Install it

The same game, with no browser and no network. The apps can be a version behind the site.

| Machine | File | How |
| :--- | :--- | :--- |
| Windows, handheld PC | [`…-windows.zip`](https://github.com/MarcoLefrancois/pure-brutalism/releases/latest) | Unzip, open `Pure Brutalism.exe`. F11 leaves full screen. |
| Steam Deck, Linux | [`…-linux.tar.gz`](https://github.com/MarcoLefrancois/pure-brutalism/releases/latest) | In desktop mode, unpack, then Steam > Add a Non-Steam Game > `pure-brutalism`. |
| Android phone or handheld (Android 10 and later) | [`…-android.apk`](https://github.com/MarcoLefrancois/pure-brutalism/releases/latest) | Copy it over, open it, allow the install. |
| Android TV (Android 10 and later) | [`…-tv-8bit.apk` or `…-tv-16bit.apk`](https://github.com/MarcoLefrancois/pure-brutalism/releases/tag/tv-v0.6.101) | Copy it over, open it, allow the install. The match only, drawn flat: no career. |
| iPhone, iPad | none | In Safari, open the game, then Share > Add to Home Screen. SAVE OFFLINE, on its title screen, keeps every file on the device (about 50 MB on a phone). Any browser that installs web pages does the same. |

The full game also runs on an Android TV, but slowly: about 16 images a second on the TCL it was tried on. How to install it there is in [the notes for developers](docs/development.md#on-a-television).

**Your careers stay with each app**, and the one on a home screen has its own, apart from those of the browser. To take one along, use CAREER FILE.

## Make it yourself

TypeScript, Three.js and Vite.

```powershell
npm install
npm run dev
```

Then open http://localhost:5175. The folders, the checks, the rules of the code and how to package the apps are in [docs/development.md](docs/development.md).

## Credits

- **Game, clubs and paintings:** Marco Lefrançois.
- **Music:** *The Cascade*, *Gridlock*, *Feed the Crane*, *Meltdown Protocol*, *No Whistle* and *The Iron Boiler*, made by Marco with Suno.
- **Sound:** made by the game itself, by `tools/sounds` and from songs made with Suno, with 21 sounds from [Mixkit](https://mixkit.co/license/#sfxFree). The Mixkit files are not in this repository: their licence does not let us hand them on.
- **Fonts:** Archivo, Barlow and Inconsolata, under the SIL Open Font License.
