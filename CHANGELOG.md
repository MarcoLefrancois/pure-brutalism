# Changelog

What a player can notice, the newest version first. The game reads this file: WHAT'S NEW on the title screen shows it, and `npm run deploy` refuses a changed game without a new version here.

- Heading: `## number · date · name`. The middle number is the stage of the roadmap (2 The Match, 3 The Season, 4 The Legacy, 5 The Underworld, 6 The World), the last one goes up at each publication.
- Five lines at most per version, 110 characters at most per line, so that a version fits on a phone.
- Picture, under the heading: `<!-- picture: kind names -->`, out of what the game already has. The kinds are in `src/game/pictures.ts`.
- WHAT'S NEW tells the last versions one by one, and sums up the others: `src/game/past.md`. `npm test` says when to write a summary.
- Versions up to 0.4.5 were numbered afterwards, on 2026-12-23: several publications of the same hours share one.

## 0.6.127 · 2027-01-01 · Full Weight
<!-- picture: star oakhaven -->
- A heavy tackle now takes a sprint. A big man at a plain run only lands a normal one.
- A man who is worn, winded or wounded goes down more easily. The less energy he has, the longer he stays down.
- A man who takes the ball in full run keeps going straight on, until you move the stick or press a button.
- On a phone, PAUSE and BENCH answer while your other thumb holds the stick.
- OLD CAREER lists the last five careers put aside, and goes back to the one you choose.

## 0.6.126 · 2027-01-01 · The Pendulum
<!-- picture: star rheinwerk -->
- A thirteenth club in KICK OFF and WATCH: Rheinwerk Wreckers, from Germany, and their star, Lukas Weber.
- They wait at home and pick off more passes. The ball once stolen, all of them swing up the floor, then back.
- Their arena, The Pendulum Hall: a pendulum that never stops, and a siren of its own for a goal.
- Twelve painted portraits, and calm colours in the arena, as for the Boilermen and the Cyber Maniacs.
- On a phone lying down, the line under each club no longer slips behind the table of strengths.

## 0.6.125 · 2027-01-01 · In Full Stride
<!-- picture: star vespera -->
- When you change players in full stride, the new one keeps running for a moment instead of stopping dead.
- After a match, the credits go into your purse one sum after the other, then the wages come out.
- Two quick presses no longer answer for you: swaps, new men, implants, stories and the goal of the season.
- A career open in two windows is not lost any more: the game asks which to keep, OLD CAREER has the other.
- On a phone, your left thumb also works on the portrait of your player. Long names fit in LOCKER.

## 0.6.124 · 2027-01-01 · Your Level
<!-- picture: star ironport -->
- A new career asks how hard you want it. Press it on the career page, between two matches, to change it.
- TABLE and CALENDAR are now together, under SEASON.
- LOCKER: with SWAP, two starters can trade posts. Nobody goes to the bench. Only the keeper stays.
- CONTROLS has three parts: Attack, Defense, General. Press a button an act has to keep only that one.
- Out of breath, a player stops sprinting until he has some back: you, and everybody else. His bar turns red.

## 0.6.123 · 2027-01-01 · Full Power
<!-- picture: star valkyrion -->
- The Windows app now plays on the strong graphics chip of a laptop that has two: smoother and sharper.
- On a computer, a picture that had to get softer gets sharp again during the match, not only at the next one.
- A man you buy from another club now wears the real armour of yours, in place of an old rough body.
- MATCH LOG tells how smoothly your own matches ran, and what broke in them. It stays on your device.

## 0.6.122 · 2026-12-31 · Season Stories
<!-- picture: star tarragona -->
- A season of your career can have a big story: a boy the city believes in, a rival after your man, and more.
- Five of them. Each begins on the first morning, turns on a day nobody tells you, and ends on the floor.
- One question, two answers, and your word is final. The end leaves a mark on a man, or on your crowd.
- The four small stories can come back in a later season, once each: a year later, the old wound wakes up.
- A career under way keeps everything. If its season has started, the first big story comes next season.

## 0.6.121 · 2026-12-31 · First Goal
<!-- picture: star anvil -->
- The first goal of a match no longer makes the picture catch, even when you start right after opening the game.
- Its four beams are now made ready ahead. On a Pixel 10, its slowest image takes 20 ms instead of 40.
- LOCKER and MARKET in a phone browser: ratings and badges no longer cover the names of your men.

## 0.6.120 · 2026-12-30 · Safe Hands
<!-- picture: star boilermen -->
- On an iPhone, in Safari, the stick under your left thumb could stay dead: it now answers.
- Two quick taps on a button should no longer zoom the picture.
- Thank you to the player who told us. If it still happens to you, tell us which iPhone you have.

## 0.6.119 · 2026-12-30 · Light Work
<!-- picture: things devices/phone -->
- On a phone, the Classic and Side cameras draw lighter men: less work for the chip at each image.
- From up there you should see no difference. For a goal or a celebration, every man is back in full detail.
- On a tablet or a computer, the men keep their full detail all the time. A television does not change.
- On an upright tablet, the Classic camera shows 33 m of the width of the arena instead of 25.

## 0.6.118 · 2026-12-30 · Closer Look
<!-- picture: star maniacs -->
- The twelve Cyber Maniacs have new armour, smoother, and wear their masks in their portraits too.
- On a phone lying down, the Classic camera comes closer: 30 m of the arena instead of 33, with bigger men.
- With a gamepad on an upright phone, the men no longer shrink.
- At the Iron Boiler, the floor is darker and its lines give light: the club's blue, and amber round the edge.
- Where boots wear the paint away, the light fades with it. The other arenas do not change.

## 0.6.117 · 2026-12-30 · Wide Open
<!-- picture: things settings/classic -->
- You told us you wanted more room: the Classic camera now shows 33 m of the arena instead of 24.
- You see more men around the ball, and more of the pitch in front of each goal.
- The arena, the rules and the speed are the same. On an upright phone, the picture does not change.
- To see the whole arena at once, choose the Side camera in SETTINGS, or press C.

## 0.6.116 · 2026-12-30 · Heads Up
<!-- picture: star anvil -->
- On an upright phone or tablet, the name of the game stands higher on the title screen.
- It no longer covers the twelve stars: their helmets and horns stand in front of it.

## 0.6.115 · 2026-12-30 · Sound Check
<!-- picture: star shinkuro -->
- On an iPhone or an iPad, the game asks Safari to play its music and sounds with Silent mode on.
- After a call or a locked screen, the sound wakes when you come back, or at your next touch.
- The music of another app stops while the game plays its own.

## 0.6.114 · 2026-12-30 · Two Sticks
<!-- picture: things devices/gamepad-offset devices/gamepad-symmetric -->
- With a gamepad, run with the left stick and aim with the right one. RT or R2 shoots, LT or L2 sprints.
- Your pass, your shot and your tackle go where you aim. Near their goal, the stick picks the place in it.
- In CONTROLS, one act takes up to four buttons. Press one it has to take it off.
- ADVANCED, in CONTROLS: aim on or off, free or to the corners, dead zones and vibration.
- MATCH LOG keeps what you aimed at and where the ball went, on your device only. EXPORT saves it.

## 0.6.113 · 2026-12-30 · Way Out
<!-- picture: star maniacs -->
- The Windows, Linux and Android apps have a way out: QUIT GAME, at the foot of the title screen.
- In a match, it is in the pause, behind QUIT MATCH. It asks first, and the cursor waits on KEEP PLAYING.
- Your career and your settings are kept. A career match you leave waits for you, from the kick-off.
- The picture of a match takes a little less work, with nothing changed to see: 2 ms an image on a Pixel 10.

## 0.6.112 · 2026-12-30 · Last Man Out
<!-- picture: star ironport -->
- A new song in CAREER and where you choose the clubs: Last Man Out, slow and heavy, after the shift.
- No Whistle stays where the teams walk in.

## 0.6.111 · 2026-12-30 · New Colours
<!-- picture: men vespera/thackray anvil/quill tarragona/ludlam -->
- A man you sell now wears the colours of his new club, on the sale card and in SCOUT.
- The sale card no longer shows a broken picture. It works for all six clubs of a career.

## 0.6.110 · 2026-12-30 · Four Beams
<!-- picture: star boilermen maniacs -->
- On a Rivalry Night and in the final, four beams look for each team as it walks in, then hold it.
- Two beams wear the colours of the club, two are white. The floor lights up under the men.
- After a goal, they find the man who scored. The hero of a won match gets them too.
- Not on a television for now.

## 0.6.109 · 2026-12-30 · Face to Face
<!-- picture: men thackray ludlam priestley -->
- On a phone, no name covers a face any more in LOCKER and MARKET. Your twelve men look at you.
- The points to place, HURT and what a swap changes stand beside the Overall of the man.

## 0.6.108 · 2026-12-30 · Team Colours
<!-- picture: crests boilermen -->
- The other eleven Boilermen are painted again like Ramsden: calm colours, fewer scratches, smoother faces.
- Light rounds their armour and their arms softly, where it used to break into hard facets.
- Shirt numbers are clean and easier to read. The number on the front of Ludlam is a 6, no longer an 8.
- Cyber Maniacs: the three front men stand 5 metres higher. Their matches bring more points.

## 0.6.107 · 2026-12-30 · Straight In
<!-- picture: scene rules/drop -->
- The first match after you open the game no longer freezes for a second at KICK OFF.
- The men get ready while you are in the menus. Go straight to KICK OFF, and a short wait is still there.
- In the pause on a phone, BENCH, SETTINGS and CONTROLS are wider, and SETTINGS shows its whole picture.

## 0.6.106 · 2026-12-30 · Whole Picture
<!-- picture: things devices/panel devices/gamepad-offset -->
- In the pause, SETTINGS and CONTROLS show their whole picture, and stand in line with the numbers above.
- When you only watch, the two are larger on a wide screen.
- The game takes less memory as you meet more clubs: only the men of the match are kept ready.

## 0.6.105 · 2026-12-30 · Heavy Plate
<!-- picture: things names/crack -->
- Nearly every screen is drawn again: big paintings of your men, and one way of moving through all of them.
- The title screen has five looks in turn, with three new names of the game: the crack, the ball and the slab.
- Side View, a third camera, shows the whole arena lying down, goals left and right. Press C, or see SETTINGS.
- WATCH, HOW TO PLAY and WHAT'S NEW have pages of their own. The pause gives the numbers and your bench.
- Promises to the press can be kept: one man lost, one goal, or the man you named. Ravok is on the icon.

## 0.6.104 · 2026-12-30 · Clean Hands
<!-- picture: crests boilermen -->
- Ramsden's gloves match the rest of him: brown leather, bare fingers, a teal plate on the back of the hand.
- His belt and his sleeves run clean all the way round, with no smear at the hip or under the shoulder.
- A black band down the inside of his arms is gone.

## 0.6.103 · 2026-12-30 · Fresh Paint
<!-- picture: men ramsden -->
- Ramsden, number 9 of the Boilermen, is painted again: calm colours, fewer scratches, a smoother face.
- Light rounds his armour and his arms softly, where it used to break into hard facets.
- He is the first to get this look, and easier to spot in a crowd.

## 0.6.102 · 2026-12-30 · Feet on the Floor
<!-- picture: scene rules/tackle -->
- Legs and arms no longer go through the floor in a slide, a dive or a fall, whoever the player is.
- A slide folds the back leg flat under the other. A keeper lands on his side, then pushes himself up.
- Number 9 of the Boilermen, Ramsden, wears plates that stand out from his body.
- His hands open to catch, to land and to hold a man off, and close to hit. His face is rounder.

## 0.6.101 · 2026-12-30 · Room to Breathe
<!-- picture: things devices/gamepad-symmetric -->
- On a television, the 8 and 16 bit versions slow down less when a gamepad is in play.
- Their arenas ring a little shorter after a big hit. The full game keeps its whole echo.

## 0.6.100 · 2026-12-29 · Eye to Eye
<!-- picture: men vespera/calloway anvil/drozdov tarragona/navarro -->
- Every portrait has one size: the same head at the same height, in every room of a career and on every card.
- The five invited clubs and the Cyber Maniacs have a painted portrait for everybody.
- Eleven men of the league have a new face of their own, Rourke, Calloway, Drozdov and Navarro among them.
- A player's card shows the whole helmet and the shoulders.

## 0.6.99 · 2026-12-28 · Known Faces
<!-- picture: men vespera/rourke ironport/kinnaird valkyrion/brekke -->
- Every man of the five rival clubs has a painted portrait: season, market, player cards and poster.
- When the star of a rival is out, the poster shows another of their nine.
- In a new career, nobody comes up with the face of a man who is still in the team.

## 0.6.98 · 2026-12-28 · Fight Night
<!-- picture: star boilermen anvil -->
- On a computer or a tablet, the day of a career is the poster of the match: your man against theirs.
- THIS MORNING says what waits for you. Press a line, and you are where it is dealt with.
- PASSING OF THE STEEL shows the implant a man leaves behind. Nine implants have their own painting.
- Morozov of the Anvil wears the red of his club on his head: title screen, player card and icon of the game.
- One size for each kind of text, and the same colours on every page.

## 0.6.97 · 2026-12-28 · Two Faces
<!-- picture: men mercer holloway -->
- In a career, your man of the day no longer has the same face as theirs: another of your nine takes his place.

## 0.6.96 · 2026-12-28 · Shoulder First
<!-- picture: scene settings/impact -->
- On the title screen, the next star charges in and knocks the last one down. The wall is never empty.
- The icon of the game and the portrait of Morozov come from his new painting.

## 0.6.95 · 2026-12-28 · Heads Up
<!-- picture: star tarragona anvil -->
- In a career, on a phone or tablet held upright, the two men of the day show their whole face, horns and all.

## 0.6.94 · 2026-12-28 · Three New Faces
<!-- picture: men wragg oakes cinder -->
- Wragg, Oakes and Cinder have painted portraits, like the men who start.
- Each wears his own number, and Oakes, who is 34, looks it.

## 0.6.92 · 2026-12-28 · Face First
<!-- picture: men vance -->
- A player's card opens on his face, as big as the screen allows, with his Overall beside his name.
- It shows the same numbers as LOCKER: the two of his trade first, then the six others.
- Each implant says what it is worth: how much Overall it gives, or would give.
- Turn to another player, and the card still tells how much more or less he has than the first.
- BACK stands on the left of the card, like everywhere else.

## 0.6.91 · 2026-12-28 · The Roar of the Anvil
- The star of the Anvil has a new portrait on the title screen: Morozov, number 8, in his horned helmet.
- On a phone held upright, BACK is first again on the page of the final, when two other clubs play it.

## 0.6.90 · 2026-12-28 · The Whole Manual
- HOW TO PLAY now has four parts: MATCH, KICK OFF, CAREER and TRAINING.
- CAREER explains the table, tired and hurt men, credits, MARKET, GAME PLAN, the terminal and the winter.
- TRAINING says what each of its five drills teaches, and how to pick one.
- Left and right change part, up and down read on. On a phone, press the name of a part.

## 0.6.89 · 2026-12-28 · Know Your Rival
- In a career, GAME PLAN shows what your next opponent was last seen playing. It is a clue, not a promise.
- A club that loses twice in a row may turn to PACK PRESS. Two more defeats, and it gives it up.
- TEMPO wears out a club that presses. Against the others, it tires your own men a little.
- In a career, the plans of all six clubs count from the first day.

## 0.6.88 · 2026-12-28 · Twelve Faces
- The stars take turns on the title screen: a new one every nine seconds, from the newest club to the first.
- The game always opens on the star of the newest club: today, Ravok of the Cyber Maniacs.
- With a career under way, coming back to the title shows the star of your club first.
- The turns wait while a menu is open, and stop if your device asks for less motion.

## 0.6.87 · 2026-12-28 · One Way Back
- The logo of a club always stands right before its name, on every screen and on both sides of the score.
- QUIT? and RESTART?: KEEP PLAYING takes the place of BACK, and B, Escape or Back return to the match.
- A finished BLIND TEST can be left without naming the clubs: MAIN MENU.
- BACK closes SCOUT DETAILS and MESSAGES, and B goes on after The Raid. Both used to leave the career.
- On a phone lying down, the menus have larger buttons, and The Raid and DRILLS read well again.

## 0.6.86 · 2026-12-28 · Pause on the Sofa
- On a television, in 8 and 16 bits: Options, or Back on the remote, pauses the match and opens a menu.
- CONTROLS, in that menu: choose the button of every action on your gamepad. Your choice is kept.
- Link-Ups, Impact Cam, the duel at the drop, the force bar, energy and the bench are now on television too.
- The television versions start at Rookie and Medium, like the full game. Both change in SETTINGS.
- The full game does not change.

## 0.6.85 · 2026-12-28 · Read Before You Play
- On a phone held upright, a career day opens on the next match: who is hurt, then what the others bought.
- The league table and the goal of the season follow, nearly always on the same screen.
- LOCKER ROOM is now called LOCKER.
- Android: the Back of the phone goes back one step in the game, instead of closing it.
- Paused on a phone, the two scores stand at the same height.

## 0.6.84 · 2026-12-28 · Faces in the Locker Room
- On a phone held upright, LOCKER ROOM shows the face of your twelve men.
- Each one fills his tile: his Overall and an injury at the top, his name and his energy at the bottom.
- An amber square at the top right still says he has points to place.

## 0.6.83 · 2026-12-28 · Eight Bits, One Eye
- On a television, in 8 and 16 bits, Ravok wears his own armour: amber skull, one eye lit, torn steel shoulder.
- In 8 bits, all twelve clubs are drawn again: helmets and plates in their true colours, numbers easier to read.
- Both television versions play by the rules of today. The full game does not change.

## 0.6.82 · 2026-12-28 · Know the Price
- GAME PLAN fits on one screen: every choice shows what it brings and what it costs.
- Changing one choice no longer erases the other habits of your club.
- Film Room still gives 2 INT, but your men come back with 25 less energy than after Rest. Pick your night.
- Tempo: loose passes when Chemistry is low. Hold Shape: a club that chooses it saves breath when behind.
- The press in two moves: pick an answer, read what it does, then say it.

## 0.6.81 · 2026-12-28 · Chin Up
- The faces of your recruits are no longer cut below the eyes: runners and women show their whole face.
- See it on the card of each in LOCKER ROOM, and everywhere else a small portrait is shown.

## 0.6.80 · 2026-12-28 · Strapped Back Together
- Ravok, the star of the Cyber Maniacs, plays in his own armour: a split helmet strapped shut, one eye lit.
- From above, look for his amber skull and his torn steel shoulder.
- He opens the title screen, and his club is the first opponent on offer in KICK OFF and WATCH.

## 0.6.79 · 2026-12-28 · Two New Clubs
- Oakhaven Sentinels, in KICK OFF and WATCH: they hardly tire, and their wall moves up every thirty seconds.
- Cyber Maniacs, there too: floored, they get up twice as fast. Their star, Ravok, never takes his helmet off.
- Two arenas: Bunker 09, behind three slabs, and The Assembly Hall, where a colossus stands up for a goal.
- A second song for ordinary matches, Feed the Crane, in turns with Gridlock.
- In a career, LOCKER ROOM counts your local men, among the nine who start and among the twelve.

## 0.6.78 · 2026-12-28 · One Step Back
- BACK, B, Escape and the Back of the browser do the same thing everywhere: one step back.
- BACK is always first at the bottom left. With a gamepad, it shows the button to press.
- The cursor returns to the button you came from. The stick and the arrows scroll long texts.
- Simulate, buy, sell, heal: a window asks first, with the price and what you have left.
- PLAY stays on the line of the other buttons.

## 0.6.77 · 2026-12-27 · Season Goals
- In a career, pick a goal before the first match: careful, fair or bold, for 400, 600 or 1,500 credits.
- Twelve kinds: wins in a row, a named club to beat, men sent to the crane, a trophy and more.
- The goal and how far you are stay under the league table. It is paid in the winter.
- The five other clubs have one too. Miss three in a row, and the crowd starts the season at 35.
- A season already under way gets its goals next year.

## 0.6.76 · 2026-12-27 · Same Face on the Pitch
- In a career, recruits play with the face of their card, in all six clubs.
- Each has a sculpted body in the colours of his club, with his number and his name.
- They look older on the pitch too, from the season they turn 30.
- Careers already begun show it at once. It takes 7 MB more on a computer, 3 MB on a phone.

## 0.6.75 · 2026-12-27 · New Faces
- Three new faces among the recruits: a Nordic heavy, a Russian runner and a British woman.
- Recruits arrive young. From the season they turn 30, most wear the marks of their years.
- No two recruits of your team share a face any more.
- In careers already begun, recruits change face once, with this version. Nothing else moves.

## 0.6.74 · 2026-12-27 · Game Plan
- LOCKER ROOM has a GAME PLAN: a formation, a strategy, and what to do when you are behind.
- INT and Team Chemistry decide how well it works. A diagram shows where everybody stands.
- At half time you can change the plan for what is left.
- In CAREER, one free session a week: Rest, Film Room, Pack Drill or Conditioning. The other clubs train too.
- Pressing costs breath, never energy. Boilermen, once behind, are made for it.

## 0.6.73 · 2026-12-27 · Her Name
- The game says she to the women: Freya Lindqvist, and 67 of the recruits who can join a club.
- Card, locker room, market, terminal, stories, press and trophies: each speaks of her as her.
- Woman of the match, best woman of the season: the titles follow.
- A recruit you have not met yet is a recruit, no longer a boy.
- Careers already begun open as before. No face has changed.

## 0.6.72 · 2026-12-27 · Early Press
- On a home screen, SAVE OFFLINE can be pressed at once: it waits its turn, and no longer asks to retry.

## 0.6.71 · 2026-12-27 · No Signal
- On an iPhone or an iPad the game goes on the home screen: in Safari, Share, then Add to Home Screen.
- It has its icon there, and opens full screen.
- SAVE OFFLINE keeps the whole game on the device, about 50 MB on a phone. It then plays with no network.
- A new version only brings what changed, and takes over once it is whole.
- The home screen has its own careers: CAREER FILE carries yours over from Safari.

## 0.6.70 · 2026-12-27 · Last Two Standing
- On an upright phone or tablet, CAREER opens on the two clubs face to face, then the table, then your alerts.
- The end of a season shows the two clubs of the final. Only the champions have their light on.
- Between them, the men it is remembered by, and what the winter brings. WINTER DETAILS tells the rest.
- When your club is not in the final, the two that are stand on the screen too.

## 0.6.69 · 2026-12-27 · Same Song, Louder Room
- No Whistle plays in CAREER, and while you choose the clubs for KICK OFF and WATCH.
- Its voice opens it once, then it turns without words. MUSIC in SETTINGS turns it down, or off.

## 0.6.68 · 2026-12-27 · Face to Face
- CAREER opens on two clubs face to face, on the steel plates of CHOOSE YOUR CLUB, each behind one of its men.
- The table, the crowd, the heat and your nine stand between them. Phones keep the plates they had.
- Every recruit has a face, in the colours of his club, in careers already under way too. The floor comes later.
- MESSAGES: what waits for you this morning, and the highlights of your season, day by day.
- LOCKER ROOM and MESSAGES carry the count of MARKET when there is something to see, red when a man plays hurt.

## 0.6.67 · 2026-12-27 · Within the Lines
- On an upright phone the badge beside CAREER stays inside the menu, whatever your club.

## 0.6.66 · 2026-12-27 · The Climb
- Every winter the league gives 1,200 credits to each of its last two clubs. The winter report says so.
- 288 new names among the recruits. The II, III and IV come back only when all the others are used.
- Now and then the son of a man who has retired comes up, in his father's trade.
- Numbers go from 1 to 99: a recruit without his own wears the one of the man he replaces.
- A career opens again after its 22nd year. One with a new name does not open in an older version.

## 0.6.65 · 2026-12-27 · Money Well Spent
- A man you put a bounty on plays that match, whoever his club signs in the morning.
- Man of the match: being on the side that won only settles a tie.

## 0.6.64 · 2026-12-27 · Every Button Counts
- The ball no longer rolls by ear when you pause, and the game is silent when its page is hidden.
- The receipts show the purse you really had before the match, and the locker room leads back to them.
- Enter presses the button you moved to, and the button you chose for the bench closes it too.
- A man you signed after your last cup may ask for one more season. False papers: one set a season.
- 8 and 16-bit versions: any button of a gamepad starts the game from the demo.

## 0.6.63 · 2026-12-27 · Nothing Lost
- SEASON is now CAREER, and SEASON FILE is CAREER FILE. A season is one year of it. Your files still open.
- A career is put aside on the first morning of a year too, when a file or OLD CAREER takes its place.
- Signing a man from abroad no longer keeps a season from opening: only your choice of nine is forgotten.
- A season opens again after the last stand of a man you bought.
- OLD CAREER says so when there is no room for both careers, and yours stays where it is.

## 0.6.62 · 2026-12-26 · Two Stretchers
- A club loses two men to injury in a match, at most. It holds for both clubs, Rivalry Nights included.
- After that a man with no energy left still falls and loses the ball, but he gets up again.

## 0.6.61 · 2026-12-26 · Inside the Frame
- The list of the locker room stays in its frame, however many men are hurt.
- On an upright screen the locker room shows the name of each man, not the top of his helmet.
- The boy who takes over and the second answer to a decision are no longer past the edge of a phone.
- On a phone on its side: PLAY, the calendar, the market and the list of buttons fit on the screen.
- The card of a player: long badges, numbers and notes no longer run over anything.

## 0.6.60 · 2026-12-26 · Bolted On
- Implants no longer hide the faces: the amber bands are gone.
- Each one is a piece of steel on the body: rams, a core, shoulder plates, knee motors, an aerial, boosters.
- Its lamp shines in the colour of the club, and a small fin on the helmet marks the man who wears one.

## 0.6.59 · 2026-12-26 · Shutter
- The stars of the four guest clubs have a celebration of their own, after a goal and after a win.
- Sato slams a door behind him, and Takahashi draws a line that comes off his fist.
- Kowalski shovels coal until his chest glows, and Miller dusts himself off before he believes it.
- Two new sounds go with them: the coal, and a shoulder brushed off.

## 0.6.58 · 2026-12-26 · From the Bench
- WATCH, in a season: follow your own match from the bench and make the changes yourself. The result counts.
- Two orders at any time: SHOOT for PRESS HIGH, PASS for FALL BACK. The same one again calls it off.
- PRESS HIGH hunts the ball and tires your men. Hold it for a whole match and they get hurt.
- FALL BACK puts everybody behind the ball: made to keep a lead, and you hardly score.
- On a phone, the two orders are buttons at the foot of the screen.

## 0.6.57 · 2026-12-26 · Sell a Man
- MARKET has a Sell tab: on days 4 and 5, one man a season goes to a named club, and a boy takes his place.
- He leaves with his implants and plays against you. Each winter, SOLD BY YOU says what became of him.
- A better man brings more credits, in a sale or in a transfer. It was 400 for everybody.
- With arrows or a gamepad, left from PLAY reaches LOCKER ROOM instead of jumping to a photo.
- A season with a sale opens only from this version on: update the apps before you import it there.

## 0.6.56 · 2026-12-26 · Lights Out
- Four more stars have a celebration of their own, at each of their goals and when their club wins.
- Reid drops an anchor, Vance puts the arena out, Lindqvist splits the floor, Cruz slams the gate open.
- Two new sounds go with them: the chain of the anchor, and the ice.

## 0.6.55 · 2026-12-26 · Walk-In
- The teams walk in on a song, and its great blow falls on the kick-off. New Sheffield has a song of its own.
- The Android app shows among the apps of a television, and draws a lighter arena there.
- For a television still too slow, a flat match in 8 or 16 bits: PURE BRUTALISM TV, on the releases page.

## 0.6.54 · 2026-12-26 · Star Turns
- Mercer and Morozov have a celebration of their own, at every goal they score.
- Win a match and the camera goes to the star of the winners. Any key skips it after a second.
- The six other celebrations each have their own ending now.

## 0.6.53 · 2026-12-26 · No Freeze
- On a phone, the match no longer stops for a second when the game lowers its picture quality.
- A computer player held in a corner gives the ball up sooner, instead of standing there with it.

## 0.6.52 · 2026-12-26 · New Rooms
- LOCKER ROOM, MARKET and TERMINAL are redrawn: what waits before the match comes first, with its button.
- Every man has an Overall out of 99. Pick him to see his numbers, his implants and what each is worth.
- MARKET sets the man for sale next to the one who leaves, and shows what your team gains and loses.
- TERMINAL shows what a deal changes, its risk and the scrutiny it adds, all before you pay.
- BACK is always at the bottom left, one step at a time. Press a man's photo to open his card.

## 0.6.51 · 2026-12-26 · Wrestling Moves
- The hardest tackles are now wrestling moves: Spear, Clothesline and Wall Crush.
- Enforcers and Tanks swing the arm, the others drive the shoulder. Near a wall, he hits the wall first.
- Strength, size and a grudge make a move easier. A small man who drops a big one wakes the crowd.
- In a season, threaten a man in the press: your team's hits on him turn into moves sooner.
- Only the show changes: a tackle does what it always did.

## 0.6.50 · 2026-12-26 · Close Quarters
- The Anvil Dome has a floor of its own: its four pylons stand close to the centre.
- Go between them or go around: there is no room in the middle. KICK OFF and WATCH, when the Anvil is at home.
- The screen before the match tells you. Seasons and every other arena keep the usual floor.

## 0.6.49 · 2026-12-26 · Three Throws
- A shot now goes over the shoulder, as in handball: hold SHOOT and he draws the ball back behind his head.
- A pass leaves from below, as a softball pitch, with either arm.
- Hold PASS and the arm goes over the head: the lob is thrown like a grenade.
- The ball is smaller in the hand, so you see the throw. In flight it keeps its size.
- Freya Lindqvist has a new face.

## 0.6.48 · 2026-12-26 · Hard Edges
- The players have a new look: firmer outlines, stronger colours, armour worn down to the bare steel.
- A heavy tackle, an injury or a pylon hit now strikes with a hard-edged ring, bolts and smoke.
- A man who is hit flashes for an instant, so you see at once who took the blow.
- The ball leaves a clean ribbon behind it when it is thrown.

## 0.6.47 · 2026-12-26 · Dusthaven Strays
- A tenth club, in KICK OFF and WATCH: Dusthaven Strays, twelve drifters led by Cole Miller, a striker.
- Nothing to Lose: behind with 20 seconds left in a half, their goalkeeper leaves his goal to attack.
- They play at The Scrapyard Bowl: a magnet drops its scrap on a goal, with its own siren.
- New sounds in every arena: pylons, breakers, walls, overloads, slides, armour, injuries and menus.
- The game opens on Miller. The season and the BLIND TEST keep their six clubs.

## 0.6.46 · 2026-12-25 · Gridlock
- The matches have their music: Gridlock. Drums and machines until the first point.
- The guitars come in when the score is close, and the bass for the last 20 seconds.
- Rivalry Night and the final have a song of their own, Meltdown Protocol.
- The music drops under the big tackles and the Link-Up Moves, and falls silent on an injury.
- MUSIC, on the title screen or in the settings, turns it off without touching the other sounds.

## 0.6.45 · 2026-12-25 · Cinderfall Furnace
- A ninth club, in KICK OFF and WATCH: Cinderfall Furnace, twelve hot heads led by Jax Kowalski, an enforcer.
- Meltdown: put enough of them on the floor and they boil over. They all go for the men, and leave their goal.
- Watch the pressure climb under their name. One of them carried off fills it at once.
- They play at The Smelter Pit: black sand, and a glass furnace that runs over on a goal, with its own siren.
- The game opens on Kowalski. The season and the BLIND TEST keep their six clubs.

## 0.6.44 · 2026-12-25 · Steel and diesel
- MUSIC ON/OFF at the bottom of the title screen. It remembers your choice and your level.
- Menus have their own sounds: a small latch to move, a bolt to confirm.
- A motor warns you before a shutter rises. You also hear a Breaker you lose, and the hammer of the Anvil Dome.
- Bodies sound like armour: falls, slides, swept legs, dives, Heavy Impact, exhaustion and injuries.

## 0.6.43 · 2026-12-25 · Aetheris Razors
- An eighth club, in KICK OFF and WATCH: Aetheris Razors, twelve men led by Ren Takahashi, a playmaker.
- Perfect Geometry: the first wall their throw meets sends the ball back faster, straight as a mirror.
- Aim a pass at a wall near a free mate: your aim is put right a little. Their own men play it all match long.
- They play at The Chrome Spire: polished steel, and a giant needle that opens on a goal, with its own siren.
- The game opens on Takahashi. The season and the BLIND TEST keep their six clubs.

## 0.6.42 · 2026-12-25 · Both fists on the phone
- On a phone held upright, Kaito Sato is a little smaller on the title screen: both his fists show.

## 0.6.41 · 2026-12-25 · Sato at full sprint
- Kaito Sato has a new picture on the title screen: at full sprint, one shoulder first.

## 0.6.40 · 2026-12-25 · Kaito Sato on the poster
- The game opens on Kaito Sato, the star of Shinkuro Phantoms. The star of your season is back right after.
- WATCH starts with the Boilermen against Shinkuro Phantoms.
- KICK OFF remembers your club, and always offers Shinkuro Phantoms as the first opponent.
- The clubs you look at in WATCH no longer change your own club in KICK OFF.

## 0.6.39 · 2026-12-25 · Shinkuro Phantoms
- A seventh club, in KICK OFF and WATCH: Shinkuro Phantoms, twelve men led by Kaito Sato, a very fast striker.
- Phantom Step: a man who runs through an open shutter speeds up. Just before it closes, far more.
- They play at the Neon Circuit Arena: rain on glass, a giant bearing that races on a goal, its own siren.
- A small bell rings there each time the shutters open. LOCKER ROOM works with them, and against them.
- The season and the BLIND TEST keep their six clubs. Seasons under way do not change.

## 0.6.38 · 2026-12-25 · One locker room
- PICK THE NINE is gone: LOCKER ROOM does it all. Your nine, the bench, the clinic, implants and points.
- Press a man to choose him, then SWAP, HEAL or IMPLANT. A second press lets him go.
- Before a swap, every man shows what it does to your Team Chemistry. Injured men stay out of it.
- KICK OFF opens the same room. BACK undoes one step at a time.
- On a phone held upright, your men come first and the buttons take two lines at most.

## 0.6.37 · 2026-12-25 · New sounds
- Passes, shots, lobs, tackles and saves have new sounds: a harder throw is louder, a heavy man passes lower.
- A siren answers every goal and ends each period, with its own voice in each of the six arenas.
- Breakers, pylons, overloads, the post and the wall have new sounds too. Footsteps are silent in a match.
- The crowd is now made of voices: quiet between the actions, loud on a goal, a big hit or a save.
- The title screen plays a song, The Cascade. SETTINGS has a Music volume of its own; 0 turns it off.

## 0.6.36 · 2026-12-25 · Learn the drop
- TRAINING has a fifth drill, The drop: find the right moment, choose who gets the ball, then win a duel.
- After each press, it tells you how early or how late you were, in hundredths of a second.
- Free play now opens every kickoff with the duel, like a match.
- The drills you have already done stay done.

## 0.6.35 · 2026-12-25 · Six clubs, one chance
- The six clubs are closer: over a career, none of them takes a third of the cups any more.
- Between two matches of a season, men get more of their energy back, and fewer are carried off.
- Valkyrion sends one man on the carrier, not two. Ironport stands higher, Tarragona follows the ball more.
- Trailing lifts the Boilermen half as much; Vespera runs faster after cutting out a pass.
- The season you are playing goes on, with the new rest from its next match.

## 0.6.34 · 2026-12-25 · The drop
- Every kickoff is now a duel: one man from each club, at the same distance from the ball.
- Press Shoot when the ring closes on its mark: the closest man wins the ball and sends it where he aims.
- One press each: too early strikes thin air, and a dead heat drops the ball loose between the two.
- No club starts with an advantage any more: each one is first on the ball about half the time.

## 0.6.33 · 2026-12-24 · Hurt men, whole trades
- The trade of a man who is hurt reads whole beside his badge, in the Locker Room and in Your Nine.
- On phones and laptops, the implants of a man who is hurt stand beside his energy gauge.

## 0.6.32 · 2026-12-24 · Marks, points, second implants
- After a match, YOUR MEN gives each man a mark out of ten: 6 is an ordinary evening for his trade.
- Marks bring experience, and experience brings points that you place yourself in the Locker Room.
- From the second season on, a man who knows enough can wear a second implant, for 1,200 credits.
- When a man leaves with two implants, you choose the one that stays, and who wears it.
- Young men learn from what they play, no longer over the winter. The season you are playing goes on.

## 0.6.31 · 2026-12-24 · Smooth under the thumb
- On an Android phone, the picture no longer freezes for an instant each time a thumb lands on a button.
- Matches there run much closer to 60 images a second: the game was skipping images the phone could draw.
- With a gamepad on a phone, the cursor reaches every choice of the season and no longer gets lost.
- On a phone held upright, the decision screen uses its whole width again, one answer under the other.

## 0.6.30 · 2026-12-24 · Sharper locker room
- Locker Room tiles keep every man's role beside compact status badges and never clip on narrower screens.
- Transfers on The Desk show amber comparison ticks, chemistry/quota/wage chips and structured market cards.
- DONE stays anchored on the left beside PLAYER CARDS while clinic and transfer actions stay on the right.

## 0.6.29 · 2026-12-24 · Every season desk in steel
- Honours joins the steel season layout with season ledger, Hall of Fame plaques and trophy entry marks.
- Blood Feud press screen shows the rival portrait, injury log, atmosphere panel and colour-coded tone cards.
- Match results, receipts/purse, storylines, transfer wire, awards gala, retirements and winter match it.
- Your Nine matches The Desk: square portraits, stat gaps, implant sockets and role tags.

## 0.6.28 · 2026-12-24 · The jaws close
- A Tank and an Enforcer closing in on the ball carrier no longer dither and turn back halfway.
- They keep the breath their joint hit needs, so The Guillotine comes about a quarter more often.
- Goals per match and the balance between the six clubs stay the same.

## 0.6.27 · 2026-12-24 · Sharper half-time bench
- Half Time and Bench show the live score, subs used, starter portraits, HURT tags and +20 rest preview.
- Reserves compare right away against the most worn starter with colour-coded attribute chips.
- A compact first-half numbers card sits under the reserves so both columns balance cleanly.

## 0.6.26 · 2026-12-24 · Six stars, sharp ink
- Viktor Morozov on the title screen is redrawn in the same crisp comic ink as the other five club stars.
- Mercer, Vance and Cruz get new title-screen poses to match Reid and Lindqvist across both themes.

## 0.6.25 · 2026-12-24 · Under the counter
- The black market has its own lettering, the same on every device.
- On a phone, the black market pages no longer run off the right of the screen.

## 0.6.24 · 2026-12-24 · Sharp in the hand
- On a phone the picture uses every dot of the screen: faces, plates and outlines are much crisper.
- If your phone falls behind, the picture gets a little softer, one step at a time, and stays quick.
- The game brings its own lettering: titles, scoreboard and arena floor look the same on every device.
- After a match, CONTROLS tells the size of the picture next to the images a second.

## 0.6.23 · 2026-12-24 · Take it with you
- GET THE APP, at the bottom of the title screen, leads to the game for Windows, Steam Deck and Android.
- The arm a runner lifts goes into his shoulder plate instead of floating beside it.

## 0.6.22 · 2026-12-24 · Built to size
- The players stand on longer legs, in proportion with their chest and arms. Nobody gets taller.
- Faces have a real nose, mouth and chin, from the side as well as from the front.
- A raised arm stays on its shoulder, when a keeper dives and when a scorer lifts his fist.
- Only the looks change: they run, hit and shoot as before.

## 0.6.21 · 2026-12-24 · Cleaner season desk
- League table: VS sits inside the opponent row and a Top 2 cutoff line separates the final spots cleanly.
- Away arena pill and away Crowd Hype take the host club colour; Domestic Quota now states the minimum.
- Next Match: Scout Details moves to the header, alerts list each fact clearly, and the nine open cards.
- Pick the Nine and Locker Room share the header pills; Pick the Nine warns when starters play hurt.

## 0.6.20 · 2026-12-24 · Clean front door
- Four game modes stay on the left; help, controls, settings and version sit in a steel bar below.
- Two looks alternate at random: the concrete-and-amber poster and dark riveted steel over the arena.
- The star on the right matches your season club, or picks among all six clubs between seasons.
- SEASON shows your current day and club right on the front menu.

## 0.6.19 · 2026-12-24 · The right names
- Before a match against a man who waits for you, the big board behind him names tonight's two clubs.

## 0.6.18 · 2026-12-24 · The walk-in
- On a Rivalry Night and in the final, both teams walk in, their star at the point of the arrow.
- The announcer names the nine, and says how it ended last time. Any button skips it.

## 0.6.17 · 2026-12-24 · How fast is your phone
- On a phone, CONTROLS now tells how smoothly your last match ran, as it does on a computer.
- Its last line gives the images a second and the slow ones. Read it after a match, or in the pause.

## 0.6.16 · 2026-12-24 · Steel shines again
- The arena no longer stays darker when your device cuts the 3D picture and gives it back.
- The glow of the goals, pylons and implants looks the same and asks less of the graphics chip of a computer.

## 0.6.15 · 2026-12-24 · First time
- One-timer: near their goal, pass, then press SHOOT before the ball gets there. He strikes it as it comes.
- The sooner you press, the harder it leaves. Steer to pick the corner: he is your man as soon as you press.
- With his back to the goal he needs time to turn. Hit him before the ball comes, and there is no shot.
- The other clubs do it too, now and then: rarely on Rookie, more often on Brutal.
- TRAINING has a lesson for it. Near their goal SHOOT no longer curves a pass: PASS still does.

## 0.6.14 · 2026-12-24 · Season in steel
- The season screens are in riveted steel, like the locker room: the table, the calendar and the season file.
- The table counts wins, draws and losses, and points at your next opponent. Your nine are beside it.
- NEXT MATCH: both clubs face to face, who is hurt, what the other club bought. DETAILS has the full story.
- CALENDAR: every day with its place, its result and its score, the leaders with bars, and your streak.
- SEASON FILE: one card to save, one to open. It shows which season you are about to save.

## 0.6.13 · 2026-12-24 · Over the wall
- A lob goes higher and farther the longer you hold PASS. Held long enough, it clears the steel shutters.
- It now comes down on the man you look at: a short hold finds a near one, a long hold a far one.
- A force meter under the name of your man, for passes and for shots. Past the notch, the pass goes up.
- With a shutter in the way, the meter is red while the ball would hit it, and says OVER once it clears.
- A high lob also flies over the pylons.

## 0.6.12 · 2026-12-24 · Two buttons, swapped
- Without the ball, PASS now slides and SHOOT now tackles. It was the other way round.
- Same on the keyboard, the mouse, the gamepad and the phone. Buttons you chose yourself stay where they are.
- A tackle about to miss can still go to the floor: press PASS on the way.

## 0.6.11 · 2026-12-24 · Hands off
- The game only hears your gamepad when its window is in front. Play something else, it stays where it was.
- You play with a gamepad and go to another window: the match pauses.
- Back in the game, a button you still hold does nothing until you let go.

## 0.6.10 · 2026-12-24 · The desk
- LOCKER ROOM: one man on THE DESK, with his numbers, his state and the three places for an implant.
- Only one place is for his trade. The two others stay shut: still one implant for each man.
- ON THE MARKET has its own tab, with the number of men for sale. CANCEL brings you back to it.
- PLAYER CARDS: a new card, in the colours of his club, with its logo, its shape and its strength.
- Eight bars that say what each number does, and what he gains or loses against another man.

## 0.6.9 · 2026-12-24 · Passing of the Steel
- When a man leaves his implant to the club, it lies under the lamps, with his name on a brass plate.
- His career, what the steel gives, and who may wear it: all on one screen, on a phone too.
- Kinetic Pauldrons are painted. The five other implants show their name on a steel plate for now.
- A scoreboard hangs in the six halls: clubs, score, clock and half. You see it as the teams walk in.
- The menus and the pause answer your gamepad sooner, and no longer miss a quick press.

## 0.6.8 · 2026-12-24 · Quick locker room
- KICK OFF has a LOCKER ROOM: pick your nine, look at the cards and swap men before a single match.
- You have 1,500 credits for that match: implants, or a free agent. The other club spends as much as you do.
- It stays for a rematch, and is forgotten when you change club or go back to the title screen.
- Your season is never touched.

## 0.6.7 · 2026-12-24 · Smoother picture
- On a computer with a quick screen, the game draws many more images a second: everything moves more smoothly.
- When your computer cannot keep up, the picture stays sharper than before.
- It gets softer than that only when the game falls under 60 images a second.

## 0.6.6 · 2026-12-24 · Season file
- SEASON FILE, in the calendar: save your season, your men and your honours to a file.
- Open that file on another device, or after your browser forgot everything. CHOOSE YOUR CLUB has it too.
- The season it replaces is put aside: OLD SEASON brings it back.
- When your browser cannot keep your season, the game tells you, instead of losing it in silence.

## 0.6.5 · 2026-12-24 · Painted steel
- New logos for the six clubs: on the floor, the banners, the shoulders and every screen.
- Choosing a club, in KICK OFF and in a season: plates of riveted steel, lit in its colour, its logo in full.
- Seventeen new sounds that say what is happening. Breakers count aloud: one, two or three notes.
- Lockdown runs its chain, Surge charges and tears, Dead Weight sinks. A team-mate shouts for a Link-Up.
- Each Link-Up Move has its own: pinball bumpers, a falling blade, skittles, iron doors, brass.

## 0.6.4 · 2026-12-24 · Quicker buttons
- Your buttons answer sooner, above all on a large screen.
- When your computer cannot keep up, the picture gets a little softer instead of late.
- CONTROLS tells how the last match ran: images a second, and silences of the gamepad.

## 0.6.3 · 2026-12-24 · Your buttons
- CONTROLS: play with a gamepad or with the keyboard and mouse only. The other one stays out of the match.
- Every button can be changed, there and in the pause. The names are those of your gamepad, PS5 included.
- The stick answers sooner and runs at full speed earlier. Pushed straight, it shoots straight.
- A quick press on a gamepad is never lost, even in slow motion. The D-pad moves too.
- The mouse plays: left click to pass and tackle, right click to shoot and slide.

## 0.6.2 · 2026-12-24 · Six halls
- Six arenas: a drop hammer, a warship in dry dock, a vault door, a forge under ice, a ladle of steel.
- Each has its own floor, light and air: rain at Ironport, frost at Valkyrion, sparks at Tarragona.
- Every hall answers a goal in its own voice. In The Vault, red lamps turn when a man is carried off.
- A match opens on the hall. Any key, click or touch cuts it short.
- Nothing changes in the rules, the plan or the walls.

## 0.6.1 · 2026-12-24 · Under one mark
- Every club has its logo: flame, anvil, anchor, moon, frost and tower.
- Every man wears it on his left shoulder. It hangs over the stands and on the sign of the hall.
- It stands beside the name in the score, the league table, the calendar and at the end of a match.
- Each club has its motto. It is shown when you choose a club for a season, and when a club wins.

## 0.6.0 · 2026-12-24 · Six ways to play
- Each club stands in a figure of its own: arrowhead, pack, two blocks, high line, two wings or wall.
- It shows where the clubs are chosen, for a match and for a season.
- WATCH has a BLIND TEST: two clubs in yellow and purple, the whole floor in view, and you name them.
- A season hurts more: about four injuries a match, against three.
- A season already started goes on.

## 0.5.2 · 2026-12-23 · Bolder sparks
- Seen from above, the sparks of a heavy tackle are thicker and longer.

## 0.5.1 · 2026-12-23 · Under the lamp
- After a goal the arena goes down and one lamp finds the scorer, in the colours of the club.
- The scorer drops everything to celebrate, and the ball leaves the floor until kickoff.
- Heavy tackles, knock-outs, Hammer and Stomp throw sparks.
- A sharper neon edge on every man, a shadow under his feet, and haze over the stands.

## 0.5.0 · 2026-12-23 · The Underworld
- After a bad injury or a lost Rivalry Night, a terminal opens in the locker room. It sells what is forbidden.
- Overclocked implants, Stims, a contract on a rival, a leak, false papers: one deal before each match.
- Every deal raises League Scrutiny. From 40 the press asks about it, and you may refuse to answer.
- From 75 the league comes the morning after: The Subpoena, The Raid or The Scandal.
- A season already started goes on.

## 0.4.6 · 2026-12-23 · The changelog
- WHAT'S NEW on the title screen: every version of the game, and what changed in it.
- A red number tells how many versions came out since you last looked.
- When a newer version is out, the title screen and the end of a match tell you.

## 0.4.5 · 2026-12-23 · Payday
- Your twelve are paid out of the takings of each match. Better men cost more.
- Wages rise for the first two winters. All six clubs pay, and none goes into debt.
- A season already started goes on.

## 0.4.4 · 2026-12-23 · Four stories
- What happens to one of your men may become a question with two answers, twice a season at most.
- The Last Stand, The Return, Mentor vs. Protege and The Weight of the Crown.
- The match decides how it ends, and his card remembers.

## 0.4.3 · 2026-12-23 · Scars
- A grave injury may leave a scar for good: weaker, angrier, and loved by the crowd.
- Playing hurt doubles the risk. From thirty, a grave injury may end a career.
- The press names whoever did it.
- The Anvil hit less hard as a club.

## 0.4.2 · 2026-12-23 · Hall of Fame
- Trophies after the final. The winner of the Chrome Sphere is hunted all the next season.
- Great men who leave go into the Hall of Fame, kept with your honours.
- The implant of a man who leaves goes to a team-mate, with his name on it.
- The six clubs are closer to one another.

## 0.4.1 · 2026-12-23 · New blood
- The oldest men say goodbye, and you choose one of two boys for each place.
- A carrier shut in a corner gives the ball up instead of staying pinned there.

## 0.4.0 · 2026-12-23 · The Legacy
- NEXT SEASON: play on with the same men, their implants and your credits.
- Men grow older. The young learn, the old lose their legs, and a winter screen shows it.
- HONOURS keeps every season you finished.

## 0.3.6 · 2026-12-23 · Your club
- Run any of the six clubs through a season.
- YOUR NINE: every man has a portrait, and a card beside the nine.
- A calendar, the top scorers and the men most often hurt.
- HOW TO PLAY gives the rules on one page. WATCH can draw two clubs at random.
- Your man waits for you when you let go of the stick, and a season is never thrown away.

## 0.3.5 · 2026-12-23 · Training ground
- TRAINING: four short drills, then the arena to yourself.
- Choose both clubs before KICK OFF and WATCH. Every club plays in its own colour.
- A real pause, and a real end to a match, with the match in numbers.
- Player cards: every man has numbers of his own.
- MATCH LOG keeps the matches you watch.

## 0.3.4 · 2026-12-23 · Six clubs
- The Valkyrion Icebreakers and the Tarragona Bastion join: ten match days, then the final.
- A transfer window on days four and five, and four local men in every twelve.
- The arena is drawn in ink, and the ball is carried under one arm.
- Lindqvist, Cruz and Ludlam get bodies of their own.

## 0.3.3 · 2026-12-23 · Crowd and Heat
- Team Chemistry: men who play together make their club stronger.
- Crowd Hype and Heat: a full house carries its nine, bad blood makes a Rivalry Night.
- Credits and armour lie on the floor of season matches.
- Game speed in the settings: Slow, Medium or Fast.

## 0.3.2 · 2026-12-22 · Locker room
- Credits: the gate pays, and you spend it on the clinic, implants and new men.
- Seven men without a club are looking for one. The other clubs spend too.
- An implant glows on the man who wears it.
- A new title screen: riveted steel letters, and Morozov in front.

## 0.3.1 · 2026-12-22 · Blood Feud
- Every return match goes past the press, and your rivals remember what you said.
- The final can go to overtime.
- Ironport and Vespera get a strength of their own, and their own colours.
- Every man wears his name on his back, and the arena is dressed by the home club.

## 0.3.0 · 2026-12-22 · The Season
- SEASON: four clubs, a table, tired and hurt men, and a final.
- Play your match, or simulate it.
- Two buttons: one to pass and tackle, one to shoot and slide. Hold SHOOT for power.

## 0.2.1 · 2026-12-22 · In your hands
- The game plays on a phone, with a stick under the left thumb and buttons under the right one.
- Both clubs are sculpted man by man.
- The floor wears out where men run and fall.

## 0.2.0 · 2026-12-22 · The Match
- First version online: nine against nine, two halves, goals and shoulder charges.
- Breakers, Shutters, Overloads, Link-Up Moves, injuries and a bench.
- Three levels: Rookie, Pro and Brutal.
