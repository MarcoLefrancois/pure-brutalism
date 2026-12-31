# Stories: the career mode
Status: accepted by Marco, 2026-12-27 (« Quatre parties »).

## Stories
| Folder | Story | Owner | Requirements | Plans | Depends on |
| :---- | :---- | :---- | :---- | :---- | :---- |
| `01-climb-back` | The climb: 1,200 credits for the last two, and new names for the recruits | Marco | R1.1 to R1.12 | `plan.md` | nothing |
| `02-season-goals` | The goals: three offered, one picked | Marco | R2.1 to R2.16 | `plan.md` | `01-climb-back` |
| `03-season-stories` | The first five big stories, then the small ones over several seasons | Marco | R3.1 to R3.20 | `plan.md` | `02-season-goals` |
| `04-club-sale` | The offer after a title and the expansion club | Marco | R4.x, to write | to write | the second division |

The first three folders exist so far.

## Order of work
In the order of the folders. Each part has its specification and its plan, accepted one at a time, and comes out in a version of its own.

## Shared files
The recruits (`src/core/relief.ts`), the passage from one year to the next (`src/core/season.ts`) and the career screens (`src/game/season.ts`): part 1 touches them first.
