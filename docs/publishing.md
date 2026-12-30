# Publishing

Only on Marco's word, one agreement for one version. If another session is merging, wait for it, then publish once. `main` may hold more than one version that is not online: `git log origin/main..main` tells, and Marco must know all that goes out.

A version goes to four places: `main` on GitHub, the site (`gh-pages`), a release with the three apps, and Marco's phone. The site alone is also a choice.

## From which folder

From the main clone, never from a worktree. Two things there are not in git: `public/lent/`, the sounds of Mixkit (`tools/sounds/lent.py` makes them again from the downloaded files), and `desktop/node_modules`. The site and the desktop packaging refuse to go on without the sounds. **The Android build does not**: it would quietly ship the old sounds, so look for `lent.bin` in the APK.

## Before

1. `git fetch`, then look at `git log main` again: other sessions merge, and may have taken the version number.
2. The version stands at the top of `CHANGELOG.md`: five lines at most, 110 characters at most, in the player's words. Two versions in a row do not carry the same picture. Past sixteen versions told one by one, `npm test` asks for a summary of the eight oldest in `src/game/past.md`.
3. Say nothing in it that was not measured. A gain seen on a computer is not a gain on a phone.
4. `npm run check`, then [the checks of the interface](ui/checks.md), alone on the computer.

## The apps

```sh
npm run build
npm --prefix desktop run package
(cd android && ./gradlew --offline assembleRelease)      # ANDROID_HOME set to the Android SDK
cp android/app/build/outputs/apk/release/app-release.apk release/pure-brutalism-<version>-android.apk
unzip -l release/pure-brutalism-<version>-android.apk | grep lent.bin
NPM_ROOT="$(npm root -g)" node tools/publish/windows.cjs  # says: errors [] match
```

If the code changes afterwards, build all three again.

## Send

```sh
git push origin main
npm run deploy                                            # about five minutes: it runs the tests again
export GH_TOKEN="$(gh auth token --user MarcoLefrancois)"
gh release create v<version> release/pure-brutalism-<version>-windows.zip release/pure-brutalism-<version>-linux.tar.gz release/pure-brutalism-<version>-android.apk -R MarcoLefrancois/pure-brutalism --target "$(git rev-parse main)" --title "PURE BRUTALISM <version>" --notes-file <notes> --latest
```

- `deploy` switches to the right GitHub account by itself, then back. The release needs the token above.
- Notes: take those of the last release (`gh release view --json body --jq .body`), change the numbers and the news, and tell under "Good to know" only what was really opened, on which machine.

## After

1. `git ls-remote origin main gh-pages`; `sha256sum release/*<version>*` against `gh release view v<version> --json assets`.
2. `CHANGELOG.md` on the site starts with the new version (a minute or two), and `sounds/lent.bin` answers 200.
3. `NPM_ROOT="$(npm root -g)" node tools/publish/site.cjs` says `match []` twice.
4. The phone, below. Then the roadmap and the handoff, in the private notes folder.

## On the phone

```sh
export MSYS_NO_PATHCONV=1                                 # Git Bash would rewrite the paths of the phone
adb devices                                               # always name the phone with -s: a television may be listed too
adb -s <phone> install -r release/pure-brutalism-<version>-android.apk
adb -s <phone> shell dumpsys window | grep -E "isKeyguardShowing|mCurrentFocus"
adb -s <phone> exec-out screencap -p > screen.png
```

- It installs over the last one and keeps the career. Never uninstall: the career would go with it.
- It locks within seconds. Ask for it plugged in **and** unlocked, and check that the game is in front before each touch.
- Look at a page of the career and at the pause of a single match. Play nothing in Marco's career, and warn him before stopping an app that may be in a match.
- A branch that is not merged can be seen in Chrome on the phone: `adb -s <phone> reverse tcp:5331 tcp:5331`, then `http://localhost:5331/`. That career is another one: the app keeps its own.
