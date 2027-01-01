# UI design system

What the screens of PURE BRUTALISM are made of. Read it before drawing or changing one.

The direction comes from Marco's style sheet of the menus and from `design/13-ui-design-system.md` in the project folder. This page lists what the game really has, and where. It gives names, not values: the values live in the CSS.

## Rules

1. **Look here first.** A new screen is put together from the pieces below. If one is almost right, widen it; do not draw a second one beside it.
2. **Colours come from `src/game/palette.css`, glows and radii from the top of `src/game/neon-brutalism.css`.** `tests/palette.test.ts` refuses a colour written by hand anywhere else, pure white and black apart.
3. **Dark and matt by default.** Light is for what is alive: a selection, a gauge, an alert.
4. **Corners are square:** `--radius-sharp` or `--radius-panel`. No pills, no round badges.
5. **Nothing is said by colour alone.** A word or a number says it too.
6. **English on every screen**, titles and buttons in capitals, digits of one width (`tabular-nums`).
- The logo of a club stands right before its name, on every screen, in every format and on both sides of a score: `<logo> <name>`. Never on a portrait, never after the name. Alone, it only takes the place of a portrait not painted yet.

## What a colour means

| Token | Means |
| :--- | :--- |
| `--neon-cyan` | Where I am: selected, focused, open. Also Crowd Hype, Team Chemistry and the quota |
| `--neon-amber` | What goes ahead (PLAY) and what waits for me. Also Heat, credits, the final |
| `--neon-red` | Danger: an injury, the terminal, high Scrutiny, a button that destroys |
| `--ok` | A win |
| `--club` | Whatever belongs to a club. Set by `data-club`, never written by hand |
| `--text-main`, `--text-soft`, `--text-muted` | Titles, sentences, labels |

A lost match is not a danger: it gets the LOSS plate, not a red alert.

The other shades have numbers, from dark to light: `--steel-0` to `--steel-19`, `--red-1` to `--red-10`, then `blood`, `amber`, `cyan`, `green`, `rust`. They are for grounds, edges and the light on a piece. Take a shade that is there before adding one.

**See them all:** `/ui.html` on the development server shows every shade, and the shared pieces in each of their states.

## Lettering

| Token | For |
| :--- | :--- |
| `--heavy` | Titles, names, numbers, buttons |
| `--plain` | Sentences and small labels |
| `--terminal` | The terminal only |

The files are named in `src/game/lettering.css`. In LOCKER, the market and the terminal a button is at least 34 px high.

## Pieces

| Piece | Class | In | Use |
| :--- | :--- | :--- | :--- |
| Panel | `.panel-steel`, its title in a direct `h3` | `neon-brutalism.css` | Every block of a screen |
| Main action | `.btn-primary` | `neon-brutalism.css` | One per screen, at the right end of the bar |
| Other action | `.btn-secondary` | `neon-brutalism.css` | `aria-expanded="true"` lights it while what it opens is open |
| Destructive action | `.btn-danger` | `neon-brutalism.css` | Away from BACK |
| Count | `em` inside a button of `#season-acts` | `neon-brutalism.css` | How many things wait behind it. `.hurt` turns it red. The label never changes |
| Gauge | `.gauge-bar`, `.mark` for the line at 75 | `neon-brutalism.css` | Energy, Crowd Hype, Heat |
| Section title | `h4` | `neon-brutalism.css` | A label and its line, inside a panel |
| Alert | `.alert`, with `.ward` or `.calm` | `season.css` | Amber by default, red for an injury, grey for the rest |
| Result plate | `.status` with `data-is` | `season.css` | WIN, LOSS, DRAW, NEXT, UPCOMING |
| Tag | `.mini-tag` with `.hurt`, `.bad`, `.bond`, `.warn` or `.info` | `season.css` | The state of a man, on his card |
| Face to face | `clash()` | `clash.ts`, `clash.css` | The page of a day: two men, two clubs, the gauges |
| Choice | `Offer`, `#ask[data-kind="offer"]` | `ask.ts`, `ask.css` | Several ways of doing one thing, each a card with its picture (`public/ways/`, cut out by `tools/ui/ways.py`). BACK closes it |
| Match display | `Me`, `#board`, `#me` | `me.ts`, `board.css` | The score hangs from the top, the man I play stands at the foot: his face, his energy in figures, his breath, red while he is too winded to sprint. See "During the match" |
| Pause and full time | `Halt`, `.hl` | `halt.ts`, `halt.css` | One page for both: the best man, the match on one line, four duels, tiles with a picture |
| Drill card | `Lesson`, `#lesson` | `lesson.ts`, `board.css` | Hangs where the score does: the sentence with its buttons drawn, one ball per success |
| Result | `result()` | `result.ts`, `result.css` | The stage of the evening: told once in three seconds, still when seen again or when motion is reduced |
| Your men | `evening()` | `evening.ts`, `evening.css` | After a match: one man in large with his mark, what he did, his marks since the first day, what he learned; everybody in a tile, best first. Amber is the one shown. A night of promise, rivalry or final has its line (`NIGHTS`). Everything is under `.evening` or named `ev-` |
| Season | `standings()`, `road()` | `season.ts`, `calendar.ts`, `calendar.css` | Two pages under one button, TABLE (`.board`) and CALENDAR, the open one in cyan. CALENDAR: five rivals, the first match and the return under each, the final, the men the league talks about. Every rule is under `.road` |
| Locker | `lockerRoom()` | `locker-room.ts`, `lockers.css` | The twelve by line, always in sight; under them, up to three things to settle before the match (`shortlist()`) and five figures; beside them, always one man in large. It opens on a hurt man, then a tired one, then the first striker (`firstOf()`). A press puts a man in large, a second one takes the cursor to what can be done with him; passing over him changes nothing. SWAP and SEND IN light those who can trade places and put the two face to face; another man is a press away, the button sends him in. From a starter, SWAP also lights the other starters ("Move"): the two trade posts (`posts()`), and nobody sits down. MATCH DAY asks how to take the match, as in MESSAGES; KICK OFF starts a single match. Every rule is under `.lk` or has an `lk-` name |
| Market | `marketRoom()`, `sellRoom()` | `market.ts`, `sell.ts`, `markets.css` | On the frame of LOCKER, my twelve in the same places (`byLine()`). BUY: the men of the clubs side by side, or one free agent on a poster with who comes on the next days (`coming()`); each of mine wears what the exchange does to the Overall. SELL: each wears his price, amber when a club pays it today. Beside them, the two men face to face, the club before and after, the eight numbers, the credits. A second press on the one chosen takes the cursor to the button. Every rule is under `.mk` or has an `mk-` name |
| Terminal | `terminalRoom()` | `terminal.ts`, `terminal.css` | On the frame of LOCKER, in red light: only the man I choose keeps his colours. The five deals, my twelve in their places (or the nine I meet), and beside them a picture for each deal: the energy that fills up, the implant twice, the forged passport, the target in the sight, the torn photograph. The cards carry the five pictures of `public/deals`, cut out of their magenta ground by `tools/ui/magenta.py`. League Scrutiny runs across the page with its four answers (`ANSWERS`). What a deal changes comes from `outcome()` in `deals.ts`; once it is done, its numbers are those of today. Every rule is under `.tm` or has a `tm-` name |
| Player card | `Card`, `Shown` | `card.ts`, `inspection.css` | Over any screen that asks for a man. His team in a row of faces (`group`: Nine, Bench, Market), amber on the one shown, "vs" on the one he is measured with; the man in large; his eight numbers with an amber tick for the other man; his implants in pictures; his career, scars and stories (`marksOf()`), which a match leaves out. A press on a face shows him, left and right go to the next. Nothing scrolls but the faces: a small screen shows the first lines of a long life, then "And 3 more". Every rule is under `#card` or has a `pc-` name |
| Records | `honoursPage()`, `filePage()`, `asidePage()`, `pickPage()` | `records.ts`, `records.css` | HONOURS: four niches of the Hall of Fame, golden once taken; an empty one shows my man who is closest (`nearest()`) and how far he is, the Chrome Sphere its last holder. Under them the season being played, then one card a season; past three, the hero of the champions gives way to the figures. CAREER FILE: the career to put away, the slot to bring one back. OLD CAREER: one row for each career put aside, the last one first; a press goes back to it. CHOOSE YOUR CLUB: one club on the podium, what leaving costs, and the difficulty (`HARD` says each level in a line). Roots `.honoured`, `.filed`, `.kept`, `.pick` |
| Scout | `scoutPage()` | `scout.ts`, `scout.css` | Their nine on the floor, at the posts of the match, one of them in large, four things to remember. The cursor on a man is enough to see him. Every rule is under `.scouting` |
| Game plan | `tacticsRoom()` | `tactics-room.ts`, `planning.css` | My nine on the floor play the choice under the cursor before it is taken; the page is updated in place, so they walk from one plan to the next. `sceneOf()` says who stands where, `spread()` keeps every face clear. Every rule is under `.planning` or has a `pl-` name |
| Messages | `messagesPage()` | `messages.ts`, `messages.css` | One message in large, six at most under four headings, the ten days at the foot. `everything()` works them out from the season of the morning, `messagesOf()` keeps the six that weigh the most. A press chooses, a second one goes to the page that settles it. Every rule is under `.mail` or has a `ml-` name |
| End of a season | `endingPage()` | `ending.ts`, `ending.css` | The champions in large, gold when they are ours; the six places under them; then the goal and its stamp, the men of the season (one card each, even with two titles) and the winter. No button in the page. Every rule is under `.ending` or has a `nd-` name |
| Men carried off | `crane()` | `result.ts`, `carried.css` | On the result of a match. One portrait each, four at most, the others by name. Red for ours, green for theirs, and the matches missed in large. The whole head always shows: over the words in a tall tile, beside them in a wide one, by the shape of the tile (container `hurt`). Every rule is under `.carried` |
| Receipts | `receiptsPage()` | `receipts.ts`, `receipts.css` | The purse in large with my man who brought the most (`showman()`), a bar from before to now, one picture for each gain (a ball a goal, a coin a pick-up, up to four; then a single large one with its count; two clasped hands for a promise kept; `public/receipts`, cut out by `tools/ui/magenta.py`), the wages in red, the clinic. The purse is counted under the eyes of the player in three seconds (`stops()`, `tally()`): each gain goes in, then the wages come out; GO ON never waits for it, and nothing moves when motion is reduced. The large figure is the purse at the end of that evening; what was spent or earned since is a line of its own, with the purse of today. `takings()` does the sums, `spans()` leaves no hole in a row. From five gains, each is a row on low screens (`.rows`). Every rule is under `.receipts` or has an `rc-` name |
| A man wants my word | `wordPage()` | `word.ts`, `word.css` | The man in large under the lamp of the locker room, his words, two answers with what each does and costs. The lamp and the words follow the answer, never his place. `futures()` plays both winters with the rules of the game, on copies. Serves the four questions of `core/tales.ts`; the league keeps the older page (`data-view="story"`). Every rule is under `.asked` or has a `wd-` name |
| The Chrome Sphere | `galaPage()` | `gala.ts`, `gala.css` | The best man in large, the vote as one bar of a hundred, two behind him, three trophies, and a gold strip when somebody enters the Hall of Fame. The trophy is a painting (`relics/chrome-sphere.webp`) with a blank plate: the game writes the name and the year on it, smaller for a long name (`--len`). Every rule is under `.sphered` or has an `sp-` name |
| What stays | `staysPage()` | `offseason.ts`, `offseason.css` | The man in large, one strong line, what changes for good. The lamp is red for a scar, out for the end of a career, in the colour of the club for a story. `marksOf()` lists what the evening left; with more than one, each has a button. Rules under `.offs.stays` or `st-` |
| Who takes his place | `succeedPage()` | `offseason.ts`, `offseason.css` | Two recruits in large, bare of any implant, their Overall and the word of the scout; the one chosen is in the light, the man who leaves in the dark. Rules under `.offs.succeed` or `hr-` |
| Goal of the season | `questPage()` | `offseason.ts`, `offseason.css` | Three goals in one large figure each (`short()`), a crest for a club to beat, the prize; the calendar lights the days that count (`lit()`), three lamps count the misses. Rules under `.offs.quest` or `qu-` |
| A rival signs | `signingPage()` | `signing.ts`, `signing.css` | The man I left alone, in large in his new colours under a stamp, against the man he replaces (`signing()`), then the next four men I can sign (`coming()` in `core/purse.ts`, the draw the market itself uses). Rules under `.signing` or `sg-` |
| Winter | `winterPage()` | `winter.ts`, `winter.css` | Twelve portraits by age, in the colour of the stage of life; the money, which always adds up to the credits (`ledger()`); the others. Every rule is under `.wintry` or has a `wt-` name |
| Rival out of his frame | `.clash > .foe` | `clash.css` | On the day of a career, lying screens only: a rival cut out of his ground passes in front of the lintel (`--over`). The purse stays in front of him, the light stops at the lintel. Never my own man, who stands under the title |
| Loss to confirm | `Question` with `stay` and `lost` | `ask.ts` | END THIS CAREER? The cursor waits on `stay` (KEEP PLAYING), never on what loses something |
| Honoured man | `honoured`, in a `.medals` | `season.ts` | His face, his name, the reason: the trophies, the end of a season |
| Portrait | `portrait(man, club)` | `roster.ts` | Never an image by hand: it knows the club, and who has no painting |
| Gauge, picture of an implant | `gauge`, `relic` | `parts.ts` | LOCKER, the market and the terminal |

## Portraits

- **One size for every man.** In the picture (400 × 480), his helmet is half as wide as the frame, its crest one twentieth from the top, and it stands in the middle. A big man shows by his shoulders, never by a larger head. Horns and spikes may go over.
- The rule lives in one place, `framed` in `tools/portraits/portraits.py`. Every tool that makes a portrait goes through it, whatever the distance of the painting. A picture that looks too large is painted again there; no screen zooms on some portraits and not on others (`tests/faces.test.ts`).
- A small square frame shows him from the crest to the collar: `50% 6% / 125%`, in `neon-brutalism.css` for the career, and in `style.css` for the change of players. The television of the press room shows the whole width of the portrait. The player card adds no zoom of its own.

- **No word over a face.** On an upright phone, the twelve tiles of LOCKER and of MARKET, BUY, are wide and low: the face stands on the right, the name on the left, the points and HURT beside the Overall. Those of SELL are nearly square: the face stands above the name. The rules are together in `lockers.css`. The terminal shares the classes `lk mk` but keeps its own tiles (`.tm`): leave it out of any new rule.
- **A long name is cut, its rank never.** `called()` in `locker-room.ts` keeps the family name and the II or III apart, so that a son is not taken for his father. Try HEBBLETHWAITE VIII, not only the short names of a new career.

## Sizes and windows

- **Six sizes**, in `src/game/type.css`: `--size-label`, `--size-text`, `--size-button`, `--size-subtitle`, `--size-number`, `--size-title`. Nothing goes under 12 px. A piece may take a share of its parent (`em`, `cqw`). Lettering drawn with its picture (a shirt number, a score, the goal across the screen) has its own size: the short list is in `tests/palette.test.ts`.
- **Four windows**, in `src/game/formats.ts`: `@media --desk`, `--tablet`, `--phone`, `--flat` (a phone lying down). `vite.config.ts` puts the real conditions in their place. A screen too full on a small television adds one limit: `@media --desk and (max-width: 1100px)`.
- The test refuses a size or a condition written by hand.

## The league at my door

`summonsPage()` in `src/game/summons.ts`, `summons.css`. One object for each: The Subpoena is a paper file with photographs, The Raid is the man in large with his implant in a sealed bag, The Scandal is a front page. They look like the other decisions of a career: the red terminal is for the black market alone. Rules under `.law` or `lw-`.

- `raided()` and `fallout()` count the same morning with and without the case, by the rules of the season: no figure is worked out by the screen.
- The words are in `charge()`, in `stories.ts`. An answer I cannot afford stays on the page, dark, and says what I have.

## Passing of the Steel

`passingPage()` in `src/game/ceremony.ts`, `ceremony.css`. After Marco's drawing: the man who leaves on the left, in grey; the piece on its pedestal under two lamps; the man who gets it on the right, in his colours. Rules under `.passing` or `ps-`.

- Each man's card says what he gains in Overall, and the page shows every number that moves. `worth()` in `core/gear.ts` gives him the piece on a copy of the season and compares: no figure is worked out by the screen.
- Two implants stand side by side, the one that stays lit. One heir only: no card, the page says so.
- A phone lying down has no room for the man who leaves: his name is on the pedestal and under the title.
- Each implant has its picture in `public/relics/`, under its own name; `tests/relics.test.ts` asks for one whenever an implant is added. `public/relics/hall.webp` is the hall behind this page and others.

## The bench and half time

`src/game/changes.ts` and `changes.css`, one page for both. Everything is under `.bn` or named `bn-`.

- My nine men by line on the left, the change in large on the right: the man going off in grey, the reserve in colour, what is gained and lost between them.
- `mostWorn()` marks one man, REST HIM, when he is under 40 energy and somebody can come on. `partner()` names the reserve: the same role first, then the closest profile, never the one already walking on for the injured.
- A man going off keeps his place, in grey, with CANCEL on him: pressing him again calls the change off.
- Half time adds the plan of the second half everywhere, and the numbers of the first on a wide screen only. The pale end of a bar is the rest.
- A click or a key draws the page again; only the man who changed slides in. The twelve faces are fetched when the match begins, `meet()`.

## The title screen

`src/game/front.ts` and `home.css`, under `.hm` or named `hm-`.

- Five looks in turn, one at each opening and at each return, `NAMES` in `home.ts`: riveted letters on the poster and on dark steel, then the crack, the ball and the slab. The last three have a neubrutalist shape (thick black outline, hard shadow, flat fills, no blur) and the matter of the game: plate, bolts, chipped paint, rust that runs from the seams. Their names come out of `tools/names/draw.cjs`, their walls out of `paintInk()` in `wall.ts`, with the club's colour as an old coat of paint.
- `index.html` puts up the kept look before the game is ready (`NEXT_LOOK`): no other name flashes by. A new look goes in both places, `home.test.ts` compares them.
- The app icons and the TV banner wear the crack, out of `tools/icon/draw.cjs`: Ravok on the icons, Morozov beside the name on the banner. On Android the wall and the star are two layers, `ic_wall` and `ic_man`.
- One gold slab, first in the page: the career under way with its day and its two crests, or KICK OFF without a career. The three other ways in stand under it, each with its line always in sight.
- `careerOf()` in `home.ts` says where the career is. TRAINING counts the drills done.
- The star on the wall signs his picture: crest, name, club, number, in the colour of his club. `heroOf()` gives the painting, `title-hero.ts` the charge.
- `#about` speaks only for a button with `data-about`: GET THE APP, WHAT'S NEW.
- The arrows go where they point: `inRow()` in `compass.ts`. Left and right stay in their row.

## KICK OFF and WATCH

`src/game/versus.ts` and `versus.css`, one page for both, under `.kk` or named `kk-`.

- Two stars in full, the eight numbers between them, the twelve crests in one press. The crests are for one side, framed in amber behind its star, until the other star is pressed. It opens on mine. The cursor is cyan; a mouse passing over a star moves neither.
- Lying screens: the helmets pass in front of the header (`--over`), as on the day of a career. The hall stands between them. Morozov and Sato stand further from the title.
- `picked()`: the crest taken by the other side swaps the two clubs. Nobody plays against himself.
- The level shows its three names. LOCKER says what was done there.
- The cursor opens on the gold button: twice OK is a match.

## HOW TO PLAY

`src/game/guide.ts` and `guide.css`, in the frame of CONTROLS (`.ct`), own rules under `.hw` or named `hw-`. One page over the title screen. The words are in `rules.ts`, and their numbers come from the constants of the game.

- One rule at a time, in large: its picture, a tag with the few signs to keep in mind, its words. Every name of the part stays in sight, and nothing scrolls.
- Left and right go to the next column, then to the next part. OK goes to the next rule, and so does NEXT.
- TRY IT opens the drill that teaches the rule, or free play. CAREER and KICK OFF have none. Coming back, HOW TO PLAY opens on the same rule.
- A mouse passing over a name does not open it: on its way to TRY IT, it would change the rule.
- MATCH and TRAINING show the real arena (`public/rules`). A new rule needs a `tag` and a picture in `SHOWN`; `tests/guide.test.ts` asks for both.

## WHAT'S NEW

`src/game/news.ts` and `news.css`, in the frame of CONTROLS with the pictures of HOW TO PLAY, own rules under `.nw` or named `nw-`. One page over the title screen. The words are those of `CHANGELOG.md`.

- The last versions one by one, then summaries of the older ones (`src/game/past.md`). `CHANGELOG.md` keeps them all.
- One of them in large: its picture, its number and date on amber, its name, all its lines. Eight in sight; NEWER and OLDER turn by eight, and are dim at either end.
- Left and right go to the next column, then to the eight before or after. OK goes to the version before it in time. Down past the last one leads to OLDER.
- NEW marks each version that came out since the last look. The dot on the button of the title screen goes when the page opens. UPDATE takes the place of WHAT'S NEW when the site has a newer game.
- The picture is named in `CHANGELOG.md`, under the heading: `<!-- picture: star anvil -->`. The kinds (`scene`, `things`, `steel`, `men`, `star`, `plan`, `crests`) are in `src/game/pictures.ts`, shared with HOW TO PLAY. `tests/news.test.ts` refuses a version without one, a file that is missing, the same picture twice in a row, and more than sixteen versions told one by one.

## SETTINGS

`src/game/options.ts` and `options.css`, in the frame of CONTROLS (`.ct`), own rules under `.ss` or named `ss-`. One page over the title screen and over the pause, which adds the score and leaves the difficulty out.

- Every value is in sight and one press away. Left and right change it at once; OK on the value it has goes to the next.
- The left side shows what the line under the cursor changes: views of the real arena (`public/settings`), a man for the difficulty and the pace, a bar for the sound.
- A new setting needs a word for each value in `SAYS`; `tests/options.test.ts` asks for it.


## CONTROLS

`src/game/commands.ts` and `commands.css`, one page over the title screen and over the pause, which adds the score and the clock. Everything is under `.ct` or named `ct-`. What a press changes stays in `keys.ts`; the flat versions read the same things as a list, `rows()`.

- What is in the hands is drawn: keyboard and mouse, one of two gamepads, or a phone. The five paintings are in `public/devices`. They carry no letter and no light: both are written over them, from the buttons really set.
- Lit: it plays. Dark: it does nothing. Amber: it belongs to the chosen line. The cursor is the cyan frame.
- An act has up to four buttons. Press a line, then a button: a new one is added, one it has becomes its only one. An act that loses its only button gets one in exchange.
- AIM is the right stick, on a gamepad only. It gives no button: ADVANCED turns it off.
- What the right stick asked for and where the ball went is kept on the device (`throw-log.ts`), shown and exported by MATCH LOG.
- How a match somebody played ran (pace, size of the picture, graphics chip) and what broke in it is kept the same way (`played-log.ts`). Training and the blind test are not.
- ADVANCED is SETTINGS (`options.ts`) with the list of the gamepad, laid over CONTROLS: in `index.html` it comes after it, or it would open underneath.
- Three parts (`groupsOf()`): ATTACK with the ball and DEFENSE without it, side by side, then GENERAL. Pass and Slide are one button, Shoot and Tackle too: they stand on the same row, and light up together.
- The four ways share one line, and each has its button on the keyboard.
- `fit()` keeps every letter of a drawing at 12 pixels or more. The names of the two small buttons of a gamepad go first: the lines have them.
- The drawn keyboard is a QWERTY. Keys are kept by place, not by letter.
- In a blind test the crests stay away until the clubs are named.

## During the match

What is drawn at every image of the match stays cheap: `me.ts` writes to the page only what changed, a bar moves by `transform`, nothing blurs, and the faces are cut small once, at the kick-off.

- Three lamps for the breakers. Each empties as its time runs out. `×1.5` is written only when one side leads.
- The energy turns amber, then red, at the thresholds of the match itself (`ENERGY`). It never says 0 while something is left.
- The pause names the best man so far, or the star of my club before anything has happened. He is a hero when he has his painting, else a portrait in a frame.
- The line of the match places every goal and every man carried off at his minute, my side above, the other below. A goal carries its scorer, an injury the man hurt. `fit()` hides a name that has no room; its ball or its cross stays.
- The BENCH tile says who is spent, or how many changes are asked for (`benchWord()`).
- In a blind test there is no painting, no crest and no name.
- On a phone, `--lesson` holds the height of the drill card, and the pause button goes under it.

## The press room

`src/game/press.css` and `src/game/tale.ts`. The one screen lit by its content: `data-tone` on `#tale` colours the wall, the glow round the speaker and the promise; `data-threat` reddens the television of the rival.

- Where clubs stand for themselves, THE DAY and the calendar, each shows its big painting (`emblem()`), even when that man is hurt, on the bench or gone: a portrait in a frame never faces a hero. A small OUT or BENCH after his name says he does not play.
- The speaker is the man on the club's poster. The star has his big painting (`public/heroes`, its proportions in `FRAMES`), anybody else his portrait, in a frame because it stops at his shoulders.
- Every man is shown whole: helmet, horns and shoulders stay on the screen, and neither the television nor the words cover them. The painting is sized by its place, never by the window. No answer moves or resizes them: the place of the longest one is kept from the start, and only the words and the light change. The speaker reacts for half a second, each tone its own way, and comes back to the same place at the same size.
- Nothing is under the cursor on arrival: the question is read first. An answer picked is the only thing filled with its tone.
- NOW, KEPT and BROKEN stand at the same place on every answer. The words are on the wall, and in the `aria-label` of the button.
- Flashes are small and far apart, never more than three in a second. `prefers-reduced-motion` stops everything that moves.

## A screen of the season

Three bands: a steel lintel (title, line of the day, plates of credits and quota), the panels, a steel sill with the buttons. BACK is first, the main action last.

The terminal is the same room in another light: `terminal.css` changes the ground and the faces. Amber still means chosen, and cyan is still the cursor.

## Windows to try

1280×720, 1600×900 and 1920×1080; 390×844 upright; 844×390 and 667×375 lying down. No word cut, no button out of the bar, no scroll bar on the day of a career. Then the arrows and Escape, and a pad when there is one.

## Waiting for Marco

Drawn on 2026-12-27 and not judged yet: the red count on LOCKER, the two club plates on an upright phone, and the end of a season between its two finalists.
