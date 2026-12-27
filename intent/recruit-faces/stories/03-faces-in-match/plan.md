# Plan: the same face in a match (from ../../intent.md and spec.md)
Status: accepted by Marco, 2026-12-27 (« Yes, begin »).

One plan, one version of the game, 0.6.76, on the branch `faces-in-match`.

## Files that change
- `tools/sculpt/recruits.py` [NEW]: paints the 18 bare armours and cuts out the 44 pieces of skin.
- `tools/sculpt/guests.py`, `sculpt.py` [MODIFY]: a body with no number and no name, and the skin in the tone of the face.
- `public/sculpt/bank/` [NEW]: 62 pictures, each in full size and in phone size.
- `src/game/recruit.ts` [NEW]: which armour, which skin, where number and name go, and the putting together.
- `src/game/sculpt.ts`, `figure.ts`, `main.ts` [MODIFY]: a recruit counts as a sculpted player, and every player of the match gets the face of his card.
- `tests/recruit.test.ts` [NEW]; `tests/offline.test.ts` [MODIFY]; `CHANGELOG.md` [MODIFY].

## Order of work
1. **The time on the Pixel** (R3.9), before any code of the game.
2. **The pictures** [NEW] (R3.2, R3.3, R3.4, R3.5, R3.10). The script keeps the outline of the body and changes the paint only.
3. **Putting together** [NEW] [MODIFY] (R3.6, R3.7, R3.8), with the fonts of the game. A missing picture leaves the body made in code.
4. **Plugging in** [MODIFY] (R3.1, R3.2, R3.5, R3.7, R3.11, R3.12). The game keeps each player by club and number: the face enters that key, or a recruit of 30, or another career, would keep the old one.
5. **The whole proof** (R3.1 to R3.12): full suite, then a real career match looked at closely.
6. **The version** [MODIFY].
7. **Merging, pushing, publishing and installing: on Marco's word only.**

## Changed on the way
- The script is `recruits.py`, not `bank.py`: `tools/portraits/bank.py` already has that name, and one reads the other.
- A recruit who is not in the match of the day leaves the memory, and is put together again if he comes back. Kept, a long career would hold hundreds of paintings.

## Risks
- **An old face that stays**: the key of step 4.
- **Memory**: a painting takes about 2 MB on a phone and 8 MB on a computer. Counted after several matches in turn.
- **The tone of the arms**: read on the painted arm. The script stops when it finds no skin there.
- **The game with no network**: the new pictures are kept like the others, in the size of the device.
- **Set aside**: one whole painting for each face and each club, 264 of them, over 100 MB. Set aside too: dyeing the armour while the game runs, lighter but slower on a phone.
- **Going back**: one `git revert` for each step. Nothing is written in the saves.

## Proof
- **R3.1, R3.2, R3.3, R3.5, R3.10**: `npx vitest run tests/recruit.test.ts`, on long careers of the six clubs.
- **R3.4**: a sheet of the 24 faces at both ages, face and arms.
- **R3.6**: pictures from the front and the back, with a number of two digits and the longest name.
- **R3.7**: a match with a recruit who comes on, and implants on recruits.
- **R3.8**: same command: a refused picture leaves the body made in code; then a real match with one picture taken away.
- **R3.9**: on the Pixel 10, 12 recruits against 12 painted players, then frames per second in a match.
- **R3.11**: a career of 0.6.75 opens and its file stays the same.
- **R3.12**: `git diff --stat main`: no painting changed, nothing in `src/core`; the 200 reference matches are played again.
- **Accepted when**: the full suite, `npx tsc --noEmit` and `npm run build` succeed, and Marco has seen the sheet and the pictures of the match.
