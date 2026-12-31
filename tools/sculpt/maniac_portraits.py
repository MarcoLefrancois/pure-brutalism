"""The Cyber Maniacs' portraits, cut from their calm front pictures: the helmet each one wears on the pitch, and his number.
Run from tools/sculpt: uv run --with numpy --with opencv-python-headless --with scipy --with pillow --with shapely python maniac_portraits.py <folder of the views>"""
import os, sys, cv2, numpy as np
import maniacs
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'portraits')
read = lambda folder, f: cv2.imdecode(np.fromfile(os.path.join(folder, 'repaint', f), np.uint8), 1)
W, H = 400, 480
NAMES = ['hexley', 'brandt', 'voss', 'krieg', 'corvin', 'ravok', 'lazar', 'riggs', 'quint', 'tasker', 'nemeth', 'marrow']
FRONT = {1: 'maniacs-1-front.jpeg', 2: 'maniacs-2-front-b.jpeg', 4: 'maniacs-2-front-c.jpeg', 6: 'maniacs-6-front.jpeg', 12: 'maniacs-2-front-b.jpeg'}

def backdrop():
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.clip(np.hypot(x - W / 2, y - H * .36) / 307, 0, 1)[..., None]
    return (1 - d) * np.array([32, 62, 84], np.float32) + d * np.array([12, 18, 24], np.float32)

def figure(im):
    """What is not the plain background round the man."""
    flood = np.zeros((2214, 1661), np.uint8)
    for seed in ((5, 5), (1653, 5)):
        cv2.floodFill(im.copy(), flood, seed, 0, (3,) * 3, (3,) * 3, 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
    return (flood[1:-1, 1:-1] == 0).astype(np.uint8)

def portrait(folder, n):
    im = read(folder, FRONT.get(n, 'maniacs-9-front-a.jpeg')); heavy = n in (1, 2, 4, 12)
    if n not in (1, 2, 6, 9):
        views = dict(front=im, back=im.copy()); maniacs.renumber(views, n); im = views['front']
    im = cv2.resize(im, (1659, 2212), interpolation=cv2.INTER_AREA); man = figure(im)
    # The numbers of the shoulders go, as on the pitch: only inside the man, so that no amber spills on the background.
    inside = cv2.erode(man, np.ones((7, 7), np.uint8)); hide = np.zeros(man.shape, np.uint8)
    for x0, y0, x1, y1 in ([(395, 415, 545, 565), (1115, 415, 1262, 565)] if heavy else [(440, 455, 535, 590), (1122, 455, 1220, 590)]):
        box = np.s_[y0:y1, x0:x1]
        digit = cv2.morphologyEx((im[box].max(2) < 60).astype(np.uint8), cv2.MORPH_OPEN, np.ones((13, 13))) if n == 1 else (im[box].min(2) > 165).astype(np.uint8)
        hide[box] = cv2.dilate(digit * 255, np.ones((9, 9), np.uint8)) * inside[box]
    # The painting is flat: what is taken off is filled with the plain amber round it.
    hue = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); amber = (abs(hue[..., 0].astype(int) - 19) < 7) & (hue[..., 1] > 150) & (hue[..., 2] > 140)
    im[hide > 0] = np.median(im[amber], 0)
    w, top = (760, 140) if heavy else (640, 80); box = np.s_[top:top + int(w * H / W), 829 - w // 2:829 + w // 2]
    pic = cv2.resize(im[box], (W, H), interpolation=cv2.INTER_AREA).astype(np.float32)
    a = cv2.resize(cv2.GaussianBlur(man.astype(np.float32), (0, 0), 1.2)[box], (W, H), interpolation=cv2.INTER_AREA)[..., None]
    return (pic * a + backdrop() * (1 - a)).astype(np.uint8)

def title(folder):
    """Ravok for the title screen (public/heroes/maniacs.webp): the same front picture, cut out to the thighs, numbered on his chest only."""
    im = cv2.resize(read(folder, FRONT[6]), (1659, 2212), interpolation=cv2.INTER_AREA); man = figure(im); inside = cv2.erode(man, np.ones((7, 7), np.uint8)); hide = np.zeros(man.shape, np.uint8)
    for x0, y0, x1, y1 in [(1122, 455, 1220, 590), (552, 1195, 635, 1350), (1024, 1195, 1108, 1350)]:
        box = np.s_[y0:y1, x0:x1]; hide[box] = cv2.dilate((im[box].min(2) > 165).astype(np.uint8) * 255, np.ones((9, 9), np.uint8)) * inside[box]
    hue = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); amber = (abs(hue[..., 0].astype(int) - 19) < 7) & (hue[..., 1] > 150) & (hue[..., 2] > 140)
    im[hide > 0] = np.median(im[amber], 0)
    alpha = cv2.GaussianBlur(cv2.erode(man, np.ones((3, 3), np.uint8)).astype(np.float32) * 255, (0, 0), 1)
    top, h = 70, 1310; w = round(h * 1125 / 1164); box = np.s_[top:top + h, 829 - w // 2:829 - w // 2 + w]
    return cv2.resize(np.dstack([im, alpha.astype(np.uint8)])[box], (1125, 1164), interpolation=cv2.INTER_AREA)

if __name__ == '__main__':
    for n, name in enumerate(NAMES, 1):
        path = os.path.join(OUT, *(() if name == 'ravok' else ('maniacs',)), name + '.webp')
        cv2.imencode('.webp', portrait(sys.argv[1], n), [cv2.IMWRITE_WEBP_QUALITY, 90])[1].tofile(path)
    cv2.imencode('.webp', title(sys.argv[1]), [cv2.IMWRITE_WEBP_QUALITY, 90])[1].tofile(os.path.join(OUT, '..', 'heroes', 'maniacs.webp'))
    print('12 portraits and the title picture')
