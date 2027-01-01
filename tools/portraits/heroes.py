"""Heroes of the title screen cut out of a painting on a flat green sheet, down to the belt.

uv run --with pillow --with numpy --with opencv-python-headless python tools/portraits/heroes.py <folder of the paintings>
Green, because the pink of Shinkuro is too close to magenta. A man standing on a pale sheet is cut and painted by portraits.py instead. The six of the season were cut before this tool and are not made here."""
import os, sys, cv2, numpy as np
from PIL import Image
import portraits as P
PUBLIC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public'); HIGH = 1164
# file to write, painting, bottom of the frame (fraction of the painting): above the line that closes the drawing
HEROES = [('shinkuro', 'Shinkuro-8-KaitoSato.jpeg', .943)]
# file to write, painting, paint of the club, middle of his face, bottom of the frame: for a man who has no painting in action yet
STANDING = [('aetheris', 'Ren Takahashi (#5).jpeg', 'mint', .5, .165, .492), ('cinderfall', 'Jax Kowalski.jpg', 'coral', .5, .18, .5), ('dusthaven', 'ColeDustMiller7.jpeg', 'sodium', .5, .205, .5), ('oakhaven', '5-Tomas-Novak-front.jpeg', 'moss', .5, .205, .5), ('maniacs', '6-front-ravok.jpeg', 'amber', .5, .136, .478), ('rheinwerk', 'repaint/weber-front.jpeg', 'slate', .5, .205, .5)]
# Their blue is duller than the others'. On Miller, whose blue is right, the same help would paint his shirt too.
PALE = {'Ren Takahashi (#5).jpeg', 'Jax Kowalski.jpg'}
# file to write, painting on a dark wall, bottom of the frame: under his number, just after his elbows meet the sides. Then the wall seen between arm and chest
WALL = [('anvil', 'portrait-anvil-8-red-helmet.jpeg', .9, [(.195, .9), (.81, .9)])]
def framed(f, a):
    """Him alone, 1164 pixels high. Blue, green, red, and how much of him there is."""
    ys, xs = np.where(a > .5); box = np.s_[ys.min() - 4:, xs.min() - 12:xs.max() + 12]; f, a = f[box], a[box]; size = (round(a.shape[1] * HIGH / len(a)), HIGH)
    small = cv2.resize(np.dstack([f * a[..., None], a * 255]), size, interpolation=cv2.INTER_AREA if len(a) > HIGH else cv2.INTER_CUBIC); k = np.maximum(small[..., 3:], 1) / 255
    return Image.fromarray(np.dstack([(small[..., :3] / k)[..., ::-1], small[..., 3]]).clip(0, 255).astype(np.uint8), 'RGBA')
def standing(folder, file, club, fx, fy, bottom):
    im = cv2.imdecode(np.fromfile(os.path.join(folder, file), np.uint8), 1); a = P.cut(im, fx, fy, file); h = int(bottom * len(im)); return framed(P.dress(P.ripe(im) if file in PALE else im, club, fx, fy)[:h], a[:h])
def hero(folder, file, bottom):
    f = cv2.imdecode(np.fromfile(os.path.join(folder, file), np.uint8), 1).astype(np.float32); f = f[:int(bottom * len(f))]
    sheet = np.median(f[:40].reshape(-1, 3), 0); green = lambda q: q[..., 1] - np.maximum(q[..., 0], q[..., 2])
    a = np.clip(1.04 - 1.08 * green(f) / green(sheet), 0, 1)
    n, l, st, _ = cv2.connectedComponentsWithStats((a > .1).astype(np.uint8)); a[l != 1 + st[1:, 4].argmax()] = 0  # Specks of the sheet.
    f = np.where(a[..., None] > .02, (f - sheet * (1 - a[..., None])) / np.maximum(a[..., None], .02), 0).clip(0, 255); f[..., 1] = np.minimum(f[..., 1], np.maximum(f[..., 0], f[..., 2]))
    return framed(f, a)
def wall(folder, file, bottom, holes):
    """The wall goes from grey to nearly black and his steel has its colour: only the ink around him tells them apart."""
    f = cv2.imdecode(np.fromfile(os.path.join(folder, file), np.uint8), 1); high, wide = f.shape[:2]
    ink = cv2.dilate((f.mean(2) < 30).astype(np.uint8), np.ones((5, 5), np.uint8)); _, l, _, _ = cv2.connectedComponentsWithStats(1 - ink, connectivity=4)
    out = np.isin(l, [l[int(y * high), int(x * wide)] for x, y in [(.5, .01), *holes]]); f = f[:int(bottom * high)].astype(np.float32); out = out[:len(f)]
    # Between the wall and the ink, a pixel is black over wall: how far it is from the wall says how much black.
    k = out.astype(np.float32); sheet = cv2.GaussianBlur(f * k[..., None], (0, 0), 6) / np.maximum(cv2.GaussianBlur(k, (0, 0), 6), 1e-3)[..., None]
    edge = (cv2.dilate(out.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0) & ~out; a = (~out).astype(np.float32); a[edge] = np.clip(1.1 - 1.1 * f[edge].mean(1) / np.maximum(sheet[edge].mean(1), 1), 0, 1); f[edge] = 8
    return framed(np.pad(f, ((0, 0), (16, 16), (0, 0))), np.pad(a, ((0, 0), (16, 16))))  # He touches both sides.
if __name__ == '__main__':
    only = sys.argv[2:]
    for to, *q in STANDING:
        if not only or to in only: p = standing(sys.argv[1], *q); p.save(os.path.join(PUBLIC, 'heroes', to + '.webp'), quality=88, method=6); print(to, p.size)
    for to, *q in WALL:
        if not only or to in only: p = wall(sys.argv[1], *q); p.save(os.path.join(PUBLIC, 'heroes', to + '.webp'), quality=88, method=6); print(to, p.size)
    for to, *q in HEROES:
        if only and to not in only: continue
        p = hero(sys.argv[1], *q); p.save(os.path.join(PUBLIC, 'heroes', to + '.webp'), quality=88, method=6); o = np.asarray(p).astype(int); left = (o[..., 1] - np.maximum(o[..., 0], o[..., 2]) > 12) & (o[..., 3] > 20)
        print(to, p.size, 'green left:', int(left.sum()))
