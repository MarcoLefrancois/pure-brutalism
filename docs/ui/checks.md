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

Rare moments (stories, league inquiries, an implant to pass on) are made up by the check. It does not replace a real gamepad nor a real phone.
