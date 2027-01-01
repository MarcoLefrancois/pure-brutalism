"""Lukas Weber painted like his team: an armour, a face with blue-grey eyes, then what is his alone, a short blond beard and an old powder burn, where his flat picture (the one his body is cut from) has them.

uv run --no-project --with pillow --with numpy --with opencv-python-headless --with fonttools --with brotli python tools/portraits/weber.py <folder of the paintings>
Writes public/portraits/weber.webp and public/heroes/rheinwerk.webp. Every front painting of a runner has the same outline, so nothing is fitted. Points are those of a view 1659 wide, as in tools/sculpt."""
import io, os, sys, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
import portraits as P, heroes
W, H, FX, FY = 1659, 2212, .5, .205
ARMOUR, FACE = '5-Tomas-Novak-front.jpeg', 'Garde futuriste au numéro 7.png'
OPEN = [(737, 382), (760, 374), (829, 370), (900, 374), (918, 384), (919, 430), (910, 458), (905, 500), (888, 516), (866, 532), (792, 532), (770, 516), (752, 496), (748, 460), (739, 430)]
# Sides, jaw, then back along the cheek and over the lip.
BEARD = [(746, 455), (754, 500), (772, 520), (792, 540), (866, 540), (886, 520), (905, 500), (908, 455), (900, 470), (890, 484), (876, 489), (864, 486), (846, 481), (829, 483), (812, 481), (794, 486), (781, 489), (768, 484), (757, 470)]
def read(folder, file): return cv2.resize(cv2.imdecode(np.fromfile(P.found(folder, file), np.uint8), 1), (W, H), interpolation=cv2.INTER_AREA)
def area(points, soft): a = np.zeros((H, W), np.float32); cv2.fillPoly(a, [np.array(points, np.int32)], 1); return cv2.GaussianBlur(a, (0, 0), soft)
def bearded(f):
    """Hair by hair over a darker coat, lighter where the painting is lit. The straps of his helmet stay in front."""
    rng = np.random.default_rng(4); l = P.light(cv2.GaussianBlur(f, (0, 0), 2)); skin = cv2.GaussianBlur((((f[..., 2] - f[..., 0]) > 18) & (l > 62)).astype(np.float32), (0, 0), .8)
    m = area(BEARD, 1.6); lips = np.zeros((H, W), np.float32); cv2.ellipse(lips, (828, 503), (35, 10), 0, 0, 360, 1, -1); cv2.ellipse(lips, (828, 519), (13, 4), 0, 0, 360, 1, -1); m *= 1 - cv2.GaussianBlur(lips, (0, 0), 1.4)
    lit = np.clip(l / np.median(l[(m > .5) & (skin > .5)]), .55, 1.25)[..., None]; a = (m * skin * .8)[..., None]; f = f * (1 - a) + np.array([58, 92, 128], np.float32) * lit * a
    k = 4; x0, y0, x1, y1 = 730, 440, 930, 560; hair = np.zeros(((y1 - y0) * k, (x1 - x0) * k, 4), np.float32); ys, xs = np.where(m[y0:y1, x0:x1] > .35)
    for i in rng.permutation(len(ys))[:3400]:
        x, y = xs[i] + rng.random(), ys[i] + rng.random(); side = (x + x0 - 829) / 80; top = y + y0 < 496 and abs(side) < .55; long = rng.uniform(4, 8); t = np.arctan2(1 if not top else .55, side * (.5 if not top else 1.5)) + rng.normal(0, .22)
        c = np.array([[40, 66, 96], [66, 104, 142], [96, 140, 178], [124, 168, 202]][rng.choice(4, p=[.3, .34, .25, .11])], np.float32); p = [(int(x * k), int(y * k)), (int((x + np.cos(t) * long * .5 + side * .5) * k), int((y + np.sin(t) * long * .5) * k)), (int((x + np.cos(t) * long) * k), int((y + np.sin(t) * long) * k))]
        cv2.polylines(hair, [np.array(p, np.int32)], False, (*c.tolist(), 1), int(rng.integers(3, 5)), cv2.LINE_AA)
    hair = cv2.resize(hair, (x1 - x0, y1 - y0), interpolation=cv2.INTER_AREA); box = np.s_[y0:y1, x0:x1]; near = np.clip(cv2.GaussianBlur(m, (0, 0), 1.5)[box] * 1.6, 0, 1) * (1 - cv2.GaussianBlur(lips, (0, 0), 1)[box]); q = (hair[..., 3] * skin[box] * near * .85)[..., None]
    f[box] = f[box] * (1 - q) + hair[..., :3] / np.maximum(hair[..., 3:], 1e-3) * lit[box] * q; return f
def burnt(f):
    rng = np.random.default_rng(9); k = 4; x0, y0, n = 862, 420, 60; s = np.zeros((n * k, n * k), np.float32)
    for _ in range(95): cv2.circle(s, tuple(int(v * k) for v in rng.normal((30, 29), (6.2, 8.5))), int(rng.uniform(1.4, 4.2)), float(rng.uniform(.5, .9)), -1, cv2.LINE_AA)
    a = cv2.resize(s, (n, n), interpolation=cv2.INTER_AREA); yy, xx = np.mgrid[0:n, 0:n]; a = np.maximum(a, .16 * np.exp(-((xx - 30) / 9) ** 2 - ((yy - 29) / 12) ** 2))[..., None]; box = np.s_[y0:y0 + n, x0:x0 + n]; warm = np.clip((f[box][..., 2:] - f[box][..., :1] - 12) / 12, 0, 1)
    a = a * warm; f[box] = f[box] * (1 - a) + np.array([112, 98, 84], np.float32) * a; return f
FIVE = [(727, 677), (845, 677), (846, 710), (775, 710), (775, 724), (830, 724), (848, 752), (848, 812), (832, 846), (800, 856), (755, 854), (728, 834), (722, 795), (724, 758), (722, 758)]
SEVEN = [[(732, 676), (848, 676), (848, 722), (732, 722)], [(806, 706), (848, 706), (815, 790), (794, 852), (732, 852), (752, 800), (782, 755)]]
def plate(f, seven):
    """The five he wore is gone from the steel: what lies under it is on the painting that carries a seven, but for the strokes they share. Then his four, worn where the steel is scratched."""
    five, hide = area(FIVE, .1), np.maximum(*(area(q, .1) for q in SEVEN)); both = cv2.dilate((five * hide > .5).astype(np.uint8), np.ones((5, 5), np.uint8)); a = cv2.GaussianBlur(cv2.dilate(five, np.ones((11, 11))), (0, 0), 2)[..., None]
    im = f * (1 - a) + seven * a; im = cv2.inpaint(im.clip(0, 255).astype(np.uint8), both, 7, cv2.INPAINT_TELEA).astype(np.float32); grain = cv2.GaussianBlur(np.random.default_rng(7).normal(0, 1, (H, W)).astype(np.float32), (0, 0), 1.8); im += (grain * 24 * cv2.GaussianBlur(both.astype(np.float32), (0, 0), 2))[..., None]
    font = TTFont(os.path.join(P.PUBLIC, 'fonts', 'heavy-900.woff2')); font.flavor = None; file = io.BytesIO(); font.save(file); k = 3; m = Image.new('L', (300 * k, 300 * k)); d = ImageDraw.Draw(m); d.text((150 * k, 150 * k), '4', 255, ImageFont.truetype(io.BytesIO(file.getvalue()), 214 * k), 'mm')
    d.rectangle((147 * k, 165 * k, 152 * k, 300 * k), 0); ink = np.asarray(m.resize((300, 300), Image.LANCZOS), np.float32) / 255; m = np.zeros((H, W), np.float32); m[604:904, 640:940] = ink  # The slit of a stencil, under the eye of the four only.
    l = cv2.GaussianBlur(P.light(im), (0, 0), 1.5); near = cv2.GaussianBlur(l, (0, 0), 22); worn = cv2.GaussianBlur(np.random.default_rng(4).normal(0, 1, (H, W)).astype(np.float32), (0, 0), 2.6) * 9.2
    m = (m * np.clip(1.25 - np.clip(worn - 1.5, 0, 1) * .5 - np.clip((near - l - 14) / 30, 0, 1), 0, .94))[..., None]; return im * (1 - m) + np.array([188, 208, 214], np.float32) * np.clip(near / 135, .8, 1.08)[..., None] * m
def painting(folder):
    body = read(folder, ARMOUR); im = read(folder, FACE).astype(np.float32); hole = area(OPEN, 1.5)[..., None]
    # His skin takes the warmth of the neck and the arms that come with the armour.
    own, his = (np.median(v[425:470, 775:800].reshape(-1, 3), 0) for v in (body.astype(np.float32), im)); warm = np.clip((im[..., 2:] - im[..., :1] - 15) / 15, 0, 1); im = im * (1 - warm) + im * (1 + (own / his - 1) * .6) * warm
    f = burnt(bearded(body * (1 - hole) + im * hole))
    return plate(f, read(folder, 'ColeDustMiller7.jpeg')).clip(0, 255).astype(np.uint8)
if __name__ == '__main__':
    im = painting(sys.argv[1]); a = P.cut(im, FX, FY, 'painted'); f = P.dress(im, 'slate', FX, FY)
    P.framed(f, a, 'slate', P.head(a, FX, FY)).save(os.path.join(P.PUBLIC, 'portraits', 'weber.webp'), quality=82, method=6)
    h = H // 2; heroes.framed(f[:h], a[:h]).save(os.path.join(P.PUBLIC, 'heroes', 'rheinwerk.webp'), quality=88, method=6)
