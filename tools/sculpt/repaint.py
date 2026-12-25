"""Shinkuro on trial: twelve men of Vespera with their violet turned to pink and their names rubbed out. They go when the club has its own paintings.

  python tools/sculpt/repaint.py
"""
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image

DIR = Path(__file__).resolve().parents[2] / 'public/sculpt'
# Whose painting each one wears: the man of the same number, for it is painted on. Number 3 is the star of Vespera, so number 6 stands in for him with another figure.
FROM = {n: n for n in 'one two four five six seven eight nine ten eleven twelve'.split()} | {'three': 'six'}
# Black letters across the plate of the heavy ones, pale ones on the collar of the others, there and once more on the neck: x, y, x, y on a sheet 2048 wide.
HEAVY, BLACK, PALE = ('one', 'two', 'four', 'eleven'), [(655, 86, 885, 128)], [(655, 12, 850, 74), (1908, 750, 2048, 818)]
# The 6 on the back and on the chest, and the first 3 of the 33 in the same two places.
DIGITS = [((738, 118, 802, 242), (716, 118, 767, 240)), ((238, 98, 298, 222), (216, 100, 264, 222))]
# Hues out of 255: everything from blue violet to purple becomes the pink of the club. Skin, steel and rust are elsewhere on the wheel.
LOW, HIGH, PINK = 165, 215, 232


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


def third(a: np.ndarray, k: float, size: str) -> None:
    """A 3 where the 6 was, out of the 33 of a boy."""
    boy = np.asarray(Image.open(DIR / f'night_thirtythree{size}.webp').convert('RGB'))
    for six, three in DIGITS:
        x, y, u, v = (round(c * k) for c in six); part = a[y:v, x:u]; a[y:v, x:u] = heal(part, spread(written(part, 140), round(4 * k)))
        p, q, r, t = (round(c * k) for c in three); digit = boy[q:t, p:r]; ys, xs = np.nonzero(written(digit, 150)); dx = (x + u) // 2 - (p + r) // 2
        a[ys + q, xs + p + dx] = digit[ys, xs]


def repaint(pair: tuple[str, str]) -> None:
    to, was = pair
    for size in ('', '.s'):
        a = np.asarray(Image.open(DIR / f'night_{was}{size}.webp').convert('RGB')).copy(); k = a.shape[1] / 2048
        for box in BLACK if was in HEAVY else PALE: rub(a, box, k, was in HEAVY)
        if to == 'three': third(a, k, size)
        img = Image.fromarray(a)
        h, s, v = (np.asarray(c).astype(float) for c in img.convert('HSV').split())
        # Grey steel has a hue too, and must stay grey.
        on = ((h > LOW) & (h < HIGH)) * np.clip((s - 28) / 40, 0, 1)
        rgb = np.asarray(img).astype(float)
        pink = np.asarray(Image.merge('HSV', [Image.fromarray(np.clip(c, 0, 255).astype('uint8')) for c in (np.full_like(h, PINK), s * 1.05 + 6, v * 1.12)]).convert('RGB')).astype(float)
        out = Image.fromarray((rgb + (pink - rgb) * on[..., None]).astype('uint8'))
        out.save(DIR / f'neon_{to}{size}.webp', quality=86, method=6)


if __name__ == '__main__':
    with ProcessPoolExecutor(6) as pool: list(pool.map(repaint, FROM.items()))
