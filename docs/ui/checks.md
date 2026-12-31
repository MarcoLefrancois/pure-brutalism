# Checks of the interface

Run before each publication, on top of `npm run check`.

| Check | What it replays |
| :--- | :--- |
| `tools/ui/rule.cjs` | The rule of [navigation.md](navigation.md), with a made-up gamepad on 1280 × 720 and with taps and Back on a 412 × 915 phone |

```sh
npx vite --port 5331 --strictPort
NPM_ROOT="$(npm root -g)" node tools/ui/rule.cjs
```

Do not put `timeout` of Git Bash in front of it, nor of any script that opens Chrome. On Windows, when the time is up, it takes Chrome down with the script: Playwright then says `Page crashed` or `Target crashed` (error code -1073741819), as if the game had crashed. It always comes at the same place, since the time is always the same. The exit code tells: 124 is `timeout`. For a long check, run it in the background, or one part at a time.

On each screen it checks that BACK is in its place, in sight and carries its letter; that the arrows reach every button and keep the chosen one in sight; that the right stick reads long texts to their end; and that BACK, B and Escape, or the Back of a phone, all lead to the same page with the cursor where it should be.

Without a part, it plays all ten, three at a time, for about five minutes. Let it run alone. On 2026-12-30 it gave faults by the dozen on a phone (a tap on BACK without effect, never at the same place) while the computer was busy, and none a few minutes later, on a fresh server, with the same code. The load is the likely cause, not a proven one. Before blaming a change, play the same part on the commit before it, on a server of its own: `BASE=http://localhost:<port>/ node tools/ui/rule.cjs phone career`.

Do not edit the sources while it runs: the server reloads the page under it.

Rare moments (stories, league inquiries, an implant to pass on) are made up by the check. It does not replace a real gamepad nor a real phone.
