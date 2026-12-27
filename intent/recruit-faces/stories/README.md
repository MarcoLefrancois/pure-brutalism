# Stories: a face for every recruit
Status: accepted by Marco, 2026-12-27 (« Three parts »).

## Stories
| Folder | Story | Owner | Requirements | Plans | Depends on |
| :---- | :---- | :---- | :---- | :---- | :---- |
| `01-she-in-the-texts` | The texts: the game says she for every woman | Marco | R1.1 to R1.10 | `plan.md` | nothing |
| `02-new-faces` | The faces: 15 more, the second age, no more twins, the family likeness | Marco | R2.1 to R2.15 | `plan.md` | nothing |
| `03-faces-in-match` | The match: a sculpted body and the same face as in the menus | Marco | R3.x, to write | to write | `02-new-faces` |

The third folder does not exist yet.

## Order of work
In the order of the folders. Each part has its own specification and plan, accepted one at a time, and comes out in its own version.

## Shared files
The choice of a recruit's face: part 1 makes `src/game/bank.ts` follow the list of the women, part 2 replaces it with `src/core/faces.ts`, part 3 uses it in a match.
