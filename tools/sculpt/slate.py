"""Rheinwerk on trial: the men of Vespera with their violet turned to slate and their names rubbed out. They go when the club has its own paintings.

  python tools/sculpt/slate.py
"""
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image

DIR = Path(__file__).resolve().parents[2] / 'public/sculpt'
# Whose painting each one wears: the man of the same number, for it is painted on. Number 3 of Vespera is its star, with a face of his own: the one of Shinkuro stands in.
FROM = {n: f'night_{n}' for n in 'one two four five six seven eight nine ten eleven twelve'.split()} | {'three': 'neon_three'}
# Black letters across the plate of the heavy ones, pale ones on the collar of the others, there and once more on the neck: x, y, x, y on a sheet 2048 wide.
HEAVY, BLACK, COLLAR, NECK = ('one', 'two', 'four', 'eleven'), [(650, 84, 890, 130)], (645, 6, 866, 74), (1900, 690, 2048, 824)
# Hues out of 255: the violet of one club and the pink of the other become slate. Skin, steel and rust are elsewhere on the wheel.
HUES, SLATE = {'neon': (205, 248), 'night': (165, 218)}, 156


def spread(m: np.ndarray, times: int) -> np.ndarray:
    for _ in range(times): p = np.pad(m, 1); m = p[1:-1, 1:-1] | p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]
    return m


def heal(part: np.ndarray, m: np.ndarray) -> np.ndarray:
    """What was under the letters: the colours round them, spread inwards."""
    f = part.astype(float); f[m] = f[~m].mean(0)
    for _ in range(400): p = np.pad(f, ((1, 1), (1, 1), (0, 0)), 'edge'); f[m] = ((p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4)[m]
    return f.astype('uint8')


def written(part: np.ndarray, pale: int) -> np.ndarray:
    return (part.mean(2) > pale) & (np.ptp(part.astype(int), 2) < 42)


def rub(a: np.ndarray, box, k: float, dark: bool) -> None:
    x, y, u, v = (round(c * k) for c in box); part = a[y:v, x:u]; m = part.mean(2) < 80 if dark else written(part, 105)
    a[y:v, x:u] = heal(part, spread(m, round(4 * k)))


def repaint(pair: tuple[str, str]) -> None:
    to, was = pair; low, high = HUES[was.split('_')[0]]
    for size in ('', '.s'):
        a = np.asarray(Image.open(DIR / f'{was}{size}.webp').convert('RGB')).copy(); k = a.shape[1] / 2048
        for box in BLACK if to in HEAVY else [COLLAR, NECK]: rub(a, box, k, to in HEAVY)
        img = Image.fromarray(a)
        h, s, v = (np.asarray(c).astype(float) for c in img.convert('HSV').split())
        # Grey steel has a hue too, and must stay grey.
        on = ((h > low) & (h < high)) * np.clip((s - 28) / 40, 0, 1)
        rgb = np.asarray(img).astype(float)
        slate = np.asarray(Image.merge('HSV', [Image.fromarray(np.clip(c, 0, 255).astype('uint8')) for c in (np.full_like(h, SLATE), s * 0.38, v * 0.68)]).convert('RGB')).astype(float)
        out = Image.fromarray((rgb + (slate - rgb) * on[..., None]).astype('uint8'))
        out.save(DIR / f'slate_{to}{size}.webp', quality=86, method=6)


if __name__ == '__main__':
    with ProcessPoolExecutor(6) as pool: list(pool.map(repaint, FROM.items()))
