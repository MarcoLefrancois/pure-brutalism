# Plan: Shinkuro Phantoms, the full club (from intent.md and spec.md)
Status: accepted by Marco, 2026-12-25 (« J'accepte le plan ; tu codes en local tout ce qui n'attend ni l'image ni les sons »).

One branch, `shinkuro-gate-play`, kept out of `main` until Marco accepts the full club. One commit for each step.

## Order of work
1. **Start**: every test green. Done. (R2.15, R2.17)
2. **The arena**: its page in `houses.ts`, the floor and the wall in `ground.ts`, the bearing in `halls.ts`. Its goal and its echo are borrowed until step 9. Done. (R2.4 to R2.8, R2.14)
3. **The eleven men**: pink paint in `tools/sculpt/guests.py`, bodies in `src/game/sculpt.ts`. Done. (R2.2, R2.3)
4. **Reserved to Marco: the picture of Kaito Sato.** Received 2026-12-25. (R2.1)
5. **Sato**: his marks, his body, his paint. Done, accepted by Marco, 2026-12-25 (« Oui, c'est lui »). (R2.1)
6. **The portraits**: done for the twelve and for the men without a club. Sato's comes from his picture. (R2.1, R2.3)
7. **The BLIND TEST**: dropped, it stays at six clubs. (R2.12)
8. **The locker room**: whatever looks a club up by number reads `PLAYABLE`; whatever goes through the season reads `ALL`, still six. The room of a single match is never saved, so no save changes. Done. (R2.11, R2.13)
9. **The sounds**, once `sounds-from-songs` is in `main`. The goal is a variant of the shared siren for this arena, without drums. Made, with the rain and the note of the shutters: a train that does not stop, and one small bell of glass, each chosen by Marco out of two on 2026-12-25. (R2.9)
10. **Every check**, then a match and a WATCH in the browser, on a large screen and a phone. (R2.8, R2.13, R2.15)
11. **Reserved to Marco: listening, then playing the full club.** (R2.10, R2.16)
12. **Reserved to Marco: the word to release.** Given on 2026-12-25, after a trial app on his Pixel 10 ("Release it"), for 0.6.39. Only then: version, `CHANGELOG.md`, merge, site and apps. (R2.16)
13. **The cost.** (R2.17)

## Proof
- **R2.1**: Sato's figure beside his picture, shown to Marco. **R2.2, R2.3**: `tests/phantom.test.ts`, `tests/roster.test.ts`.
- **R2.4 to R2.8, R2.14**: `tests/halls.test.ts`, `tests/crest.test.ts`, pictures from above and from the side, time of a picture in the seven arenas.
- **R2.9, R2.10**: a test of the sounds, then Marco's ears.
- **R2.11**: `tests/friendly.test.ts`, with Shinkuro on both sides, to the end of a match.
- **R2.12, R2.13**: `tests/phantom.test.ts`, `tests/blind.test.ts` untouched, the files of `tests/saves` opened as before.
- **R2.15**: nothing changed in `tests/baseline`. **R2.16, R2.17**: Marco's answer, and the cost written down.
