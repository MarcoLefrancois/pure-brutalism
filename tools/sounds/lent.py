"""The sounds of Mixkit the game plays (Marco, 2026-12-26), cut and packed for `src/game/lent.ts`.

    uv run --with numpy python tools/sounds/lent.py <folder of the downloaded files>

Mixkit lets a game carry them (Sound Effects Free License, read on 2026-12-26), but not hand them on alone or with source files.
This repository is public: what this writes, `public/lent/`, is never committed. Run it before a build that is to be released:
the build packs the files in one, `sounds/lent.bin`, and no loose one leaves this machine.
"""
import glob, re, subprocess, sys
from pathlib import Path
import numpy as np

R, out = 44100, Path(__file__).parents[2] / 'public' / 'lent'
wanted = sorted({int(n) for n in re.findall(r"'mix-(\d+)'", (Path(__file__).parents[2] / 'src/game/lent.ts').read_text(encoding='utf-8'))})
out.mkdir(exist_ok=True)
# Poured from the bag of coins by `show.py`, not packed as it is.
MADE = {3187}
for old in out.glob('mix-*.mp3'):
    if int(old.stem[4:]) not in MADE: old.unlink()
for no in MADE & set(wanted):
    if not (out / f'mix-{no}.mp3').exists(): print(f'mix-{no} is still missing: run tools/sounds/show.py')
for no in sorted(set(wanted) - MADE):
    found = glob.glob(f'{glob.escape(sys.argv[1])}/mixkit-*-{no}.wav')
    if not found: sys.exit(f'No file mixkit-*-{no}.wav in {sys.argv[1]}')
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', found[0], '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32).copy(); top = abs(x).max(); on = np.where(abs(x) > top * 0.01)[0]
    x = x[max(0, on[0] - 100):on[-1] + 400]; n = min(400, len(x) // 4); x[-n:] *= np.linspace(1, 0, n); x *= 0.9 / top
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-map_metadata', '-1', '-b:a', '112k', str(out / f'mix-{no}.mp3')], input=x.tobytes(), check=True)
print(f'{len(wanted)} sounds in {out}')
