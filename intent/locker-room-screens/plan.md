# Plan: LOCKER ROOM, MARKET, TERMINAL
Status: slice 1 accepted by Marco on 2026-12-26 ("Yes, first slice. I try it before the rest"). Slice 2 accepted the same day ("The screen suits me"). Slice 3 accepted after the trial of the market ("The market suits me"). The three are published together in 0.6.52.

| File | Change |
| :--- | :--- |
| `src/game/overall.ts` | New: the Overall |
| `src/game/choices.ts` | New: what is offered, what is refused and why. No page in it |
| `src/game/locker-room.ts` | New: draws the room and the man |
| `src/game/market.ts` | New: draws the market |
| `src/game/deals.ts` | New: the five deals, who they can be about, what they do |
| `src/game/terminal.ts` | New: draws the terminal |
| `src/game/parts.ts` | New: the small pieces the screens share |
| `src/game/rooms.css` | New: the layout for every window |
| `src/game/season.ts` | The room is wired there; BACK is one button and one path |

## Order of work
1. **LOCKER ROOM, the man, the navigation.** Then Marco tries it.
2. **MARKET** on a screen of its own.
3. **TERMINAL**, its two pages in one.
4. **Clean**: done. `small` and `sheet` are out of `roster.ts`, with some 300 rules that matched nothing any more in `locker.css`, `neon-brutalism.css`, `season.css` and `style.css`. Each selector taken out was tried on the screens of a season: none found anything. `main` (0.6.51, Wrestling Moves) is merged in; `src/core` is the same as on `main`.
5. **Version**: 0.6.52, on Marco's word ("The TERMINAL suits me; publish the three screens, without the trial on a phone"). A real phone and a pad are still to be tried.

## Proof
`tests/overall.test.ts` (his twelve notes), `tests/choices.test.ts` (greyed on the screen means refused by the game, for every man), the seven windows measured in the browser, `npm run check`.

## Risks
- The panel of a man with two implants, points and a scar scrolls at 1280x720 and on a phone. SWAP and HEAL stay at its foot, except on a phone lying down.
- The second implant of a Disruptor can lower his Overall. The screen says so.

| Tempting | Answer |
| :--- | :--- |
| "Work the reason out here, it is simpler" | Two copies of a rule end up disagreeing |
| "Scale the drawing down on a phone" | Buttons fell to 10 px |
