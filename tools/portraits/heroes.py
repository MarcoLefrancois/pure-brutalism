"""Heroes of the title screen made from a full-length painting: cut out, in the colours of their club, down to the fists, with the thick black line of the others.

uv run --with pillow --with numpy --with opencv-python-headless python tools/portraits/heroes.py <folder of the paintings>
The six of the season were painted for the title screen itself and are not made here. The cut and the paint are those of portraits.py."""
import os, sys, cv2, numpy as np
from PIL import Image
import portraits as P
HIGH, LINE = 1164, 9
# file to write, name, painting, club, centre of the face, bottom of the frame (fractions of the painting)
HEROES = [('shinkuro', 'sato', 'Kaito Sato.jpg', 'neon', .5, .205, .608)]
def hero(folder, name, file, club, fx, fy, bottom):
    im = cv2.imdecode(np.fromfile(os.path.join(folder, file), np.uint8), 1); a = P.cut(im, fx, fy, name); f = P.dress(im, club, fx, fy)
    ys, xs = np.where(a > .5); foot = int(bottom * im.shape[0]); xs = xs[ys < foot]; top, left, right = ys.min() - 4, xs.min() - 8, xs.max() + 8
    k = HIGH / (foot - top); size = (round((right - left) * k), HIGH); big = lambda q: cv2.resize(q[top:foot, left:right], size, interpolation=cv2.INTER_LANCZOS4)
    f = big(f); f = f + (f - cv2.GaussianBlur(f, (0, 0), 2.2)) * .7  # Twice as large as it was painted: the ink gets its edge back.
    a = np.clip((cv2.GaussianBlur(big(a), (0, 0), 4) - .5) * 6 + .5, 0, 1); own = cv2.GaussianBlur(cv2.erode(a, np.ones((5, 5))), (0, 0), 1)[..., None]  # The pale sheet stays out of his edge.
    disc = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (LINE, LINE)); round_him = cv2.GaussianBlur(cv2.dilate(cv2.copyMakeBorder(a, 0, 20, 0, 0, cv2.BORDER_REPLICATE), disc), (0, 0), 1)[:HIGH]
    return Image.fromarray(np.dstack([(f * own).clip(0, 255)[..., ::-1], round_him * 255]).clip(0, 255).astype(np.uint8), 'RGBA')
if __name__ == '__main__':
    for to, *q in HEROES: p = hero(sys.argv[1], *q); p.save(os.path.join(P.PUBLIC, 'heroes', to + '.webp'), quality=88, method=6); print(to, p.size)
