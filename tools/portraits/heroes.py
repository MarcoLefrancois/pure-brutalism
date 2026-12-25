"""Heroes of the title screen cut out of a painting on a flat green sheet, down to the belt.

uv run --with pillow --with numpy --with opencv-python-headless python tools/portraits/heroes.py <folder of the paintings>
Green, because the pink of Shinkuro is too close to magenta. The six of the season were cut before this tool and are not made here."""
import os, sys, cv2, numpy as np
from PIL import Image
PUBLIC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public'); HIGH = 1164
# file to write, painting, bottom of the frame (fraction of the painting): above the line that closes the drawing
HEROES = [('shinkuro', 'Shinkuro-8-KaitoSato.jpeg', .943)]
def hero(folder, file, bottom):
    f = cv2.imdecode(np.fromfile(os.path.join(folder, file), np.uint8), 1).astype(np.float32); f = f[:int(bottom * len(f))]
    sheet = np.median(f[:40].reshape(-1, 3), 0); green = lambda q: q[..., 1] - np.maximum(q[..., 0], q[..., 2])
    a = np.clip(1.04 - 1.08 * green(f) / green(sheet), 0, 1)
    n, l, st, _ = cv2.connectedComponentsWithStats((a > .1).astype(np.uint8)); a[l != 1 + st[1:, 4].argmax()] = 0  # Specks of the sheet.
    f = np.where(a[..., None] > .02, (f - sheet * (1 - a[..., None])) / np.maximum(a[..., None], .02), 0).clip(0, 255); f[..., 1] = np.minimum(f[..., 1], np.maximum(f[..., 0], f[..., 2]))
    ys, xs = np.where(a > .5); box = np.s_[ys.min() - 4:, xs.min() - 12:xs.max() + 12]; f, a = f[box], a[box]; size = (round(a.shape[1] * HIGH / len(a)), HIGH)
    small = cv2.resize(np.dstack([f * a[..., None], a * 255]), size, interpolation=cv2.INTER_AREA); k = np.maximum(small[..., 3:], 1) / 255
    return Image.fromarray(np.dstack([(small[..., :3] / k)[..., ::-1], small[..., 3]]).clip(0, 255).astype(np.uint8), 'RGBA')
if __name__ == '__main__':
    for to, *q in HEROES:
        p = hero(sys.argv[1], *q); p.save(os.path.join(PUBLIC, 'heroes', to + '.webp'), quality=88, method=6); o = np.asarray(p).astype(int); left = (o[..., 1] - np.maximum(o[..., 0], o[..., 2]) > 12) & (o[..., 3] > 20)
        print(to, p.size, 'green left:', int(left.sum()))
