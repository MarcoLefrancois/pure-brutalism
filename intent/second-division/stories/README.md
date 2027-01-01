# Stories: The second division
Status: accepted by Marco, 2026-12-25 (« je prends tes recommandations pour les quatre questions »).

## Stories
| Folder | Story | Owner | Requirements | Plans | Depends on |
| :---- | :---- | :---- | :---- | :---- | :---- |
| `01-aetheris-razors` | Aetheris Razors: its way of playing, tried locally, then the dressing up and the release | Marco | R1.x | `plan-01-play.md`, `plan-02-full-club.md` | nothing |
| `02-cinderfall-furnace` | Cinderfall Furnace, the same way | Marco | R2.1 to R2.22 | `plan-01-play.md`, `plan-02-full-club.md` | `01-aetheris-razors` |
| `03-dusthaven-strays` | Dusthaven Strays, the same way | Marco | R3.1 to R3.22 | `plan-01-play.md`, `plan-02-full-club.md` | `02-cinderfall-furnace` |
| `04-oakhaven-sentinels` | Oakhaven Sentinels, the same way | Marco | R4.1 to R4.22 | `plan-01-play.md`, `plan-02-full-club.md` | `03-dusthaven-strays` |
| `05-rheinwerk-wreckers` | Rheinwerk Wreckers, the same way | Marco | R5.1 to R5.24 | `plan-01-play.md`, `plan-02-full-club.md` | `04-oakhaven-sentinels` |
| `06-two-divisions` | Two divisions: up, down, takings, saves converted | Marco | R6.x, to write | to write | the five clubs |

Only the first five folders exist so far.

## Order of work
One club at a time. For each: its way of playing first, judged by Marco locally; the dressing up only after his yes. The two divisions come last. The order after Aetheris is **[proposed]**.

## Shared files
The list of guests (`src/core/invited.ts`), the tuning of the AI (`src/core/ai.ts`) and the sounds: each club adds its part in turn.
