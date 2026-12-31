# PURE BRUTALISM: code

- Before coding, read `docs/development.md`, then search `analyse/roadmap.md` in the private notes folder (`git config purebrutalism.notes` gives its path) for the line of the work at hand; do not read the whole file. A system outside the current stage does not get coded.
- For a question of status, `handoff latest` in the private notes folder, then `git log` and `git status` of the branch, are enough. Do not run the tests again.
- `src/core` stays free of display and replays identically (rules in `docs/development.md`).
- Before handing over: `npm run check`, then play in the browser.
- A rule or a price of the career that changes also changes in `docs/career-guide.md`: `tests/career-guide.test.ts` says where.
- To publish, follow `docs/publishing.md`, on Marco's word only.
- What a player can notice gets a version at the top of `CHANGELOG.md`, in the player's words, before `npm run deploy`. The title screen shows it, and the deploy stops without it.

## Language: English only
- Every note in this repository is written in English: `README.md`, `AGENTS.md`, everything under `intent/`, code comments, commit messages, branch names, issues, pull requests, release notes and the repository description.
- This holds even when the conversation with Marco is in French: talk in French, write here in English.
- Marco's words are quoted in English translation. The answers of 2026-12-22 and 2026-12-23 under `intent/` were given in French; the originals are in the git history.
- Pages under `intent/` named `*-overview.html` are generated from their `.md`: correct the `.md`, regenerate, and keep the page's own labels in English too.
- Working notes in the private notes folder stay in French. Translate what moves from there to here.
