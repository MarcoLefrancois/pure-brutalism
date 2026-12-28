# Checks of the interface

Run before each publication, on top of `npm run check`.

| Check | What it replays |
| :--- | :--- |
| `tools/ui/rule.cjs` | The rule of [navigation.md](navigation.md), with a made-up gamepad on 1280 × 720 and with taps and Back on a 412 × 915 phone |

```sh
npx vite --port 5331 --strictPort
NPM_ROOT="$(npm root -g)" node tools/ui/rule.cjs
```

On each screen it checks that BACK is in its place, in sight and carries its letter; that the arrows reach every button and keep the chosen one in sight; that the right stick reads long texts to their end; and that BACK, B and Escape, or the Back of a phone, all lead to the same page with the cursor where it should be.

Rare moments (stories, league inquiries, an implant to pass on) are made up by the check. It does not replace a real gamepad nor a real phone.
