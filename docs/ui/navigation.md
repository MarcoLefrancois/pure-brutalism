# Navigation

One rule for the whole game, decided on 2026-12-27. `tools/ui/rule.cjs` replays it on every screen: see [checks.md](checks.md).

## The rule

1. **One way back.** The BACK button, Escape, B on a gamepad and the Back of a phone do the same thing: one step back. On the title, the Back of a phone leaves the game; in a match, it pauses.
2. **One place.** BACK is the first button at the foot of the screen, on the left, in sight without scrolling.
3. **Back where you came from.** The cursor is on the button that opened the page.
4. **A result is not skipped.** Where there is only GO ON, B does what GO ON does: the next page, never two.
5. **What can be read can be scrolled.** Up and down go to the next button; where there is none, the page scrolls. The right stick (Page Up, Page Down) scrolls the text even next to buttons.
6. **A says yes, B goes back.** With a gamepad in hand, the letter stands on BACK.

## Where BACK has another name

| Screen | Button | B, Escape, Back of a phone |
| :--- | :--- | :--- |
| QUIT?, RESTART? | KEEP PLAYING, in the place of BACK | the match goes on |
| QUIT WITHOUT SAVING? | BACK | nothing has happened |
| WHO IS YELLOW?, match over | MAIN MENU, in the place of BACK | the title, without an answer |
| TABLE | TABLE again, and BACK | closes the panel, or goes back to the message that opened it |

## Out of the game

QUIT GAME closes the game, from the foot of the title and from QUIT? in the pause. It is only there where the page can close (`way-out.ts`): the Windows, Linux and Android apps.

- On the title it closes at once: careers and settings are written as they change. It asks only about a career the device refused to keep.
- In a match, QUIT? asks first. The match waits from its kick-off, as with QUIT MATCH.
- In a browser, and from a home screen, there is no button. Chrome lets a page close its own window only while it has no history, and `way-back.ts` gives it one at the first menu. The window has its cross, a phone its own way out.
- On Android, Back on the title still puts the game aside without closing it.

## Where there is no BACK

- Pause: RESUME. Bench: PLAY ON, and B goes back to the pause it was opened from.
- Pages with only GO ON: result of the day, receipts, transfer wire, The Raid, The Chrome Sphere, winter. BACK does the same as GO ON there.
- A decision that must be taken: a story, The Subpoena, The Scandal, who takes a place, who takes an implant. B leaves for the title and the question waits there.
- Result of a match: B waits 1.2 seconds, because it is also the sprint.

## Paths

- Title: HOW TO PLAY (TRY IT opens TRAINING, which leads back to the title, on the same button), CONTROLS (ADVANCED, for a gamepad), SETTINGS, WHAT'S NEW, KICK OFF, CAREER, TRAINING, WATCH. The career under way comes first
- KICK OFF: LOCKER (GAME PLAN), then the match. WATCH: MATCH LOG, BLIND TEST
- Match: pause (BENCH and player cards, SETTINGS, CONTROLS, RESTART?, QUIT?), result
- Career: choose a club (CAREER FILE), goal of the season, page of the career
- Page of the career: SCOUT (GAME PLAN, MATCH DAY), MESSAGES (the page that settles the message: TERMINAL, MARKET, LOCKER, SCOUT, GAME PLAN or TABLE; one step back is the same message), CALENDAR (HONOURS, CAREER FILE, START OVER; the difficulty changes in place), LOCKER (GAME PLAN, MARKET, TERMINAL)
- A day: PLAY, transfer wire, the press, facing the rival, match, result (YOUR MEN), receipts
- End of a season: the final, gala, end of the season (TITLE, CALENDAR, TROPHIES, HONOURS, NEW CLUB, NEXT SEASON; nothing to press in the page), relief, implant, winter, new goal

## In the code

- `compass.ts` picks the next button that way, `reader.ts` scrolls, `way-back.ts` ties the history of the browser to the game, `foot.css` draws the foot and the sign of BACK.
- A new screen: BACK gets the class `back` and comes first in the foot; the screen answers `act('back')`; add it to `tools/ui/rule.cjs`.
