"""Marco's logos, from two pictures per club to what the game draws.

  python tools/logos/trace.py <folder of the pictures> [CLUB ...]

With clubs named, only those are made again; the others stay as they are.

- `<club>_mono.jpeg`, black on white, becomes outlines in `src/game/emblems.ts`: `fine` for the floor and the boards,
  `plain` for small sizes, with the rivets and the hairlines filled in.
- `<club>.jpeg`, painted on a dark ground, is cut out into `public/logos/<club>.webp`.
"""
import re
import sys
from collections import deque
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SRC, ROOT = Path(sys.argv[1]), Path(__file__).resolve().parents[2]
CLUBS = {'BOILERMEN': 'boilermen', 'ANVIL': 'anvil', 'IRONPORT': 'Ironport', 'VESPERA': 'vespera', 'VALKYRION': 'valkyrion', 'TARRAGONA': 'tarragona', 'SHINKURO': 'shinkuro', 'AETHERIS': 'aetheris', 'CINDERFALL': 'cinderfall', 'DUSTHAVEN': 'dusthaven', 'OAKHAVEN': 'oakhaven', 'MANIACS': 'maniacs', 'RHEINWERK': 'rheinwerk'}
N = 512
# Gaps smaller than this are filled in the plain version. Those of the anvil say nothing at the size of a letter.
HOLE = {'ANVIL': 3000}
# The bolt of Shinkuro has three teeth, a blur at the size of a letter. The plain drawing has this one, with a single tooth: x y in the picture, out of 1000.
BOLT = [(545, 110), (370, 530), (488, 508), (455, 890), (632, 446), (515, 468)]

# One eye and five slots are a potato at the size of a letter. The plain mask of the Maniacs has no ears, both eyes of the painting and two teeth, all wide: x y in the picture, out of 1000.
MASK = [[(532, 505), (742, 435), (728, 578), (560, 610)], [(468, 505), (258, 435), (272, 578), (440, 610)], [(375, 712), (470, 712), (470, 850), (410, 850)], [(530, 712), (625, 712), (590, 850), (530, 850)]]


def grow(m: np.ndarray, r: float) -> np.ndarray:
    """Every point within `r` of the shape."""
    out = m.copy(); k = int(np.ceil(r)); p = np.pad(m, k)
    for dy in range(-k, k + 1):
        for dx in range(-k, k + 1):
            if dx * dx + dy * dy <= r * r: out |= p[k + dy:k + dy + m.shape[0], k + dx:k + dx + m.shape[1]]
    return out


def spots(m: np.ndarray) -> list[tuple[np.ndarray, bool]]:
    """Connected pieces of a mask: their pixels, and whether they touch the frame."""
    seen, out, (h, w) = ~m, [], m.shape
    for y0, x0 in zip(*np.nonzero(m)):
        if seen[y0, x0]: continue
        q, px, edge = deque([(y0, x0)]), [], False; seen[y0, x0] = True
        while q:
            y, x = q.popleft(); px.append((y, x)); edge |= y in (0, h - 1) or x in (0, w - 1)
            for a, b in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= a < h and 0 <= b < w and not seen[a, b]: seen[a, b] = True; q.append((a, b))
        out.append((np.array(px), edge))
    return out


def clean(ink: np.ndarray, hole: int, speck: int) -> np.ndarray:
    ink = ink.copy()
    for px, edge in spots(~ink):
        if not edge and len(px) < hole: ink[px[:, 0], px[:, 1]] = True
    for px, _ in spots(ink):
        if len(px) < speck: ink[px[:, 0], px[:, 1]] = False
    return ink


def contours(ink: np.ndarray) -> list[np.ndarray]:
    """Marching squares at half height over a slightly softened mask."""
    v = np.asarray(Image.fromarray((np.pad(ink, 4) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.1)), dtype=float) / 255 - 0.5
    nxt: dict[tuple, list[tuple]] = {}
    top = lambda y, x: ('h', y, x); left = lambda y, x: ('v', y, x)
    TABLE = {1: [(3, 2)], 2: [(2, 1)], 3: [(3, 1)], 4: [(1, 0)], 5: [(3, 0), (1, 2)], 6: [(2, 0)], 7: [(3, 0)], 8: [(0, 3)], 9: [(0, 2)], 10: [(0, 1), (2, 3)], 11: [(0, 1)], 12: [(1, 3)], 13: [(1, 2)], 14: [(2, 3)]}
    s = v > 0; code = s[:-1, :-1] * 8 + s[:-1, 1:] * 4 + s[1:, 1:] * 2 + s[1:, :-1] * 1
    for y, x in zip(*np.nonzero((code > 0) & (code < 15))):
        e = (top(y, x), left(y, x + 1), top(y + 1, x), left(y, x))
        for a, b in TABLE[int(code[y, x])]: nxt.setdefault(e[a], []).append(e[b])

    def at(k):
        d, y, x = k; a = v[y, x]; b = v[y, x + 1] if d == 'h' else v[y + 1, x]; t = a / (a - b); return (x + t, y) if d == 'h' else (x, y + t)
    out = []
    while nxt:
        first = k = next(iter(nxt)); pts = []
        while k in nxt:
            to = nxt[k].pop()
            if not nxt[k]: del nxt[k]
            pts.append(at(k)); k = to
            if k == first: break
        out.append(np.array(pts) - 4)
    return out


def thin(p: np.ndarray, tol: float) -> np.ndarray:
    """Douglas-Peucker, on a closed line cut at its two farthest points."""
    def run(a):
        if len(a) < 3: return a
        d = a[-1] - a[0]; n = np.hypot(*d); r = a - a[0]
        far = np.abs(d[0] * r[:, 1] - d[1] * r[:, 0]) / n if n else np.hypot(r[:, 0], r[:, 1]); i = int(far.argmax())
        return a[[0, -1]] if far[i] < tol else np.vstack([run(a[:i + 1])[:-1], run(a[i:])])
    p = np.roll(p, -int(np.hypot(*(p - p.mean(0)).T).argmax()), 0); m = int(np.hypot(*(p - p[0]).T).argmax())
    return np.vstack([run(p[:m + 1])[:-1], run(np.vstack([p[m:], p[:1]]))[:-1]])


def write(ink: np.ndarray, tol: float, box) -> str:
    x0, y0, k = box
    return '|'.join(' '.join(str(round(v)) for q in thin(c, tol) for v in ((q[0] - x0) * k, (q[1] - y0) * k)) for c in contours(ink) if len(c) > 12)


def club_of(pair: tuple[str, str]) -> str:
    club, name = pair
    grey = np.asarray(Image.open(SRC / f'{name}_mono.jpeg').convert('L').resize((N, N), Image.LANCZOS)); ink = clean(grey < 128, 14, 60)
    ys, xs = np.nonzero(ink); box = ((xs.min() + xs.max() + 1) / 2, (ys.min() + ys.max() + 1) / 2, 1000 / max(np.ptp(xs) + 1, np.ptp(ys) + 1))
    r = 5.5; plain = clean(~grow(~grow(np.pad(ink, 12), r), r)[12:-12, 12:-12], HOLE.get(club, 420), 300)
    if club == 'SHINKURO':
        halves = ink.copy()
        for px, _ in spots(ink):
            if abs(px[:, 1].mean() / N - 0.5) < 0.1: halves[px[:, 0], px[:, 1]] = False
        bolt = Image.new('1', (N, N)); ImageDraw.Draw(bolt).polygon([(x * N / 1000, y * N / 1000) for x, y in BOLT], fill=1); plain = halves | np.asarray(bolt)
    if club == 'MANIACS':
        plain = clean(plain, N * N, 300); xs0 = np.arange(N) / N; plain[:, (xs0 < 0.222) | (xs0 > 0.778)] = False
        cut = Image.new('1', (N, N))
        for p in MASK: ImageDraw.Draw(cut).polygon([(x * N / 1000, y * N / 1000) for x, y in p], fill=1)
        plain &= ~np.asarray(cut)
    fine, small = write(ink, 0.55, box), write(plain, 1.1, box); line = (f"  {club}: {{\n    fine: '{fine}',\n    plain: '{small}',\n  }},")

    # The painting: everything the drawing encloses, and its black line, in front of nothing.
    art = Image.open(SRC / f'{name}.jpeg').convert('RGB').resize((1024, 1024), Image.LANCZOS); lum = np.asarray(art.filter(ImageFilter.GaussianBlur(1.5)).convert('L')).astype(int)
    lit = clean(lum > 44, 0, 500); body = ~grow(~grow(lit, 5), 5)
    # The deepest shadows are as dark as the ground: there, the black and white picture knows what is steel.
    body |= np.asarray(Image.fromarray((ink * 255).astype('uint8')).resize((1024, 1024), Image.LANCZOS)) > 128
    for px, edge in spots(~body):
        if not edge and len(px) < 2600: body[px[:, 0], px[:, 1]] = True
    body = grow(body, 5); ys, xs = np.nonzero(body); alpha = Image.fromarray((body * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2)); art.putalpha(alpha)
    side = max(np.ptp(xs), np.ptp(ys)) + 9; cx, cy = (xs.min() + xs.max()) // 2, (ys.min() + ys.max()) // 2; a, b = cx - side // 2, cy - side // 2
    art.crop((a, b, a + side, b + side)).resize((384, 384), Image.LANCZOS).save(ROOT / f'public/logos/{club.lower()}.webp', quality=88, method=6)
    return line


if __name__ == '__main__':
    if sys.argv[2:]:
        out = ROOT / 'src/game/emblems.ts'; text = out.read_text(encoding='utf8')
        for club in sys.argv[2:]:
            line = club_of((club, CLUBS[club])); text, n = re.subn(rf"  {club}: \{{\n.*?\n  \}},", lambda _: line, text, flags=re.S)
            if n != 1: sys.exit(f'{club} is not in emblems.ts yet')
        out.write_text(text, encoding='utf8', newline='\n'); sys.exit()
    with ProcessPoolExecutor(6) as pool: lines = list(pool.map(club_of, CLUBS.items()))
    (ROOT / 'public/logos').mkdir(exist_ok=True)
    (ROOT / 'src/game/emblems.ts').write_text("import type { Club } from './houses';\n/** Marco's logos as outlines, traced by tools/logos/trace.py: do not edit by hand. Lines are parted by `|`, points run x y x y, a logo is 1000 wide or tall round its middle. */\nexport interface Emblem { /** Every rivet: the floor, the boards. */ fine: string; /** For the size of a letter: the shape and its wide gaps only. */ plain: string }\nexport const EMBLEMS: Record<Club, Emblem> = {\n" + '\n'.join(lines) + '\n};\n', encoding='utf8', newline='\n')
