"""The men Marco painted from close up, head and shoulders on a dark wall, and the men of the invited clubs, from the paintings of the bank.

uv run --with pillow --with numpy --with opencv-python-headless --with fonttools --with brotli python tools/portraits/close.py <folder that holds heroes/ and players/> [names to paint, all when absent]
close.json: club, name, number, close portrait. They go to the folder of their club. The same list by name is CLOSE in src/core/faces.ts.
guests.json: club, name, number, painting, build, and the scar older.py gives him when he is past 30. They go to the folder of their club."""
from concurrent.futures import ThreadPoolExecutor
import json, os, sys, cv2, numpy as np
from PIL import Image
import portraits as P, busts as B, bank as K, older as O
HERE = os.path.dirname(os.path.abspath(__file__)); listed = lambda f: json.load(open(os.path.join(HERE, f), encoding='utf-8')); CLOSE, GUESTS = listed('close.json'), listed('guests.json')
N = 1024  # Every close portrait is a square, worked at this size.
K.BODY['close'] = (.5, .36, None); K.BODY['navarro'] = (.5, .40, None)
# A runner's black sleeve hangs under each shoulder pad; these two have bare arms.
BARE = ('portrait-shinkuro-2-goto', 'portrait-vespera-1-calloway', 'portrait-4-black-tank', 'portrait-6-white-tank')
# A thin part in front of the wall, too thin to be found: the arm of the lens.
THIN = {'portrait-shinkuro-5-fujii': [(.345, .222), (.265, .289), (.29, .385)]}
# His wall is as blue as his pads.
SLATE = 'portrait-tarragona-7-navarro'
# And as blue as his helmet: his edge is drawn by hand, from one arm to the other, over the pads and the head.
EDGE = [(27, 792), (35, 758), (50, 716), (70, 682), (100, 648), (140, 620), (190, 601), (222, 593), (238, 599), (256, 628), (262, 612), (275, 603), (325, 583), (348, 590), (368, 590), (374, 594), (390, 582), (404, 578),
        (403, 545), (378, 523), (367, 526), (357, 515), (355, 502), (343, 472), (322, 452), (312, 423), (308, 380), (310, 348), (326, 328), (327, 307), (323, 302), (323, 285), (330, 270), (342, 230), (358, 197), (380, 168), (403, 147), (422, 143), (425, 135), (450, 125), (477, 116), (510, 112),
        (553, 115), (597, 130), (630, 150), (653, 177), (658, 185), (672, 203), (683, 230), (695, 270), (700, 282), (702, 295), (698, 303), (698, 327), (715, 350), (716, 380), (713, 420), (703, 452), (682, 470), (670, 502), (667, 517), (657, 526), (645, 522), (632, 542), (622, 547), (621, 576),
        (626, 584), (638, 582), (649, 591), (660, 590), (671, 594), (681, 587), (699, 582), (751, 604), (763, 614), (766, 628), (776, 614), (790, 595), (801, 593), (856, 614), (901, 636), (939, 668), (964, 700), (984, 745), (995, 792)]
# These two wear their own colours, and no number: middle of the face, then the helmet as P.head would find it. Their wall stays.
OWN = {'portrait-thorne': (.5, .417, (.485, .335, .135)), 'portrait-quill': (.53, .40, (.545, .425, .075))}
# The runners stand in the same armour, scratch for scratch: a number comes from the one who wears it, and the bare steel from all of them together.
SAME = ['portrait-shinkuro-3-mori', 'portrait-shinkuro-4-kuroda', 'portrait-shinkuro-5-fujii', 'portrait-shinkuro-6-hayashi', 'portrait-shinkuro-9-ueda', 'portrait-shinkuro-10-okabe', 'portrait-shinkuro-11-shimizu', 'portrait-ironport-7-lockhart', 'portrait-ironport-9-kinnaird', 'portrait-ironport-11-dunmore']
WEARS = {int(f.split('-')[2]): f for f in SAME}
def teal(v, floor): return ((v[..., 0] > 82) & (v[..., 0] < 108) & (v[..., 1] > 95) & (v[..., 2] > floor)).astype(np.uint8)
def calm(im, file):
    """Blue on the shoulder pads only: elsewhere the wall shines on the steel, and the dye would take it for paint."""
    v = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); blue = ((v[..., 0] > 80) & (v[..., 0] < 130)).astype(np.float32)
    if file == SLATE: pads = np.zeros((N, N), np.uint8); pads[int(.57 * N):, :int(.25 * N)] = 1; pads[int(.57 * N):, int(.78 * N):] = 1
    else: pads = cv2.morphologyEx(teal(v, 50), cv2.MORPH_OPEN, np.ones((5, 5))); pads[:int(.45 * N)] = 0; pads = cv2.dilate(pads, np.ones((21, 21)))
    k = cv2.GaussianBlur(blue * (1 - pads), (0, 0), 1)[..., None]; grey = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)[..., None] * np.array([.97, 1, 1.01], np.float32); return (im * (1 - k) + grey * k).clip(0, 255).astype(np.uint8)
def cut(im, file):
    """Who is him and what is the wall, from the shape of a head and of a chest, and from the paint: a wall wears none."""
    n = 512; at = lambda *q: [int(v * n) for v in q]; s = cv2.resize(im, (n, n), interpolation=cv2.INTER_AREA); m = np.full((n, n), cv2.GC_PR_BGD, np.uint8); a, b, c, d, e = at(.02, .36, .24, .76, .52); m[:a] = cv2.GC_BGD; m[:b, :c] = cv2.GC_BGD; m[:b, d:] = cv2.GC_BGD
    if file in ('portrait-shinkuro-2-goto',): m[a:b, at(.2)[0]:at(.8)[0]] = cv2.GC_PR_BGD  # His horns.
    cv2.ellipse(m, at(.5, .33), at(.15, .2), 0, 0, 360, cv2.GC_FGD, -1); m[e:, at(.12)[0]:at(.88)[0]] = cv2.GC_PR_FGD; m[at(.56)[0]:at(.9)[0], at(.27)[0]:at(.73)[0]] = cv2.GC_FGD
    paint = cv2.morphologyEx(cv2.morphologyEx(teal(cv2.cvtColor(s, cv2.COLOR_BGR2HSV), 70), cv2.MORPH_OPEN, np.ones((3, 3))), cv2.MORPH_CLOSE, np.ones((9, 9))); paint[:at(.58 if file == SLATE else .4)[0]] = 0
    if file == SLATE: paint[:, at(.255)[0]:at(.775)[0]] = 0; y, z = at(.55, .578); m[:y, :at(.285)[0]] = m[:y, at(.715)[0]:] = m[b:z, :at(.34)[0]] = m[b:z, at(.66)[0]:] = cv2.GC_BGD; m[at(.5)[0]:z, :at(.38)[0]] = m[at(.5)[0]:z, at(.62)[0]:] = cv2.GC_BGD
    m[(paint if file in BARE else np.maximum.accumulate(paint, axis=0)) == 1] = cv2.GC_FGD
    if file in THIN: cv2.polylines(m, [(np.float32(THIN[file]) * n).astype(np.int32)], False, cv2.GC_FGD, 13)
    cv2.grabCut(s, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK); a = np.where((m == 1) | (m == 3), 255, 0).astype(np.uint8); a = cv2.morphologyEx(cv2.morphologyEx(a, cv2.MORPH_OPEN, np.ones((5, 5))), cv2.MORPH_CLOSE, np.ones((9, 9)))
    k, l, st, _ = cv2.connectedComponentsWithStats(a); a = np.where(l == 1 + st[1:, 4].argmax(), 255, 0).astype(np.uint8); k, l, st, _ = cv2.connectedComponentsWithStats((a == 0).astype(np.uint8)); a[np.isin(l, [i for i in range(1, k) if st[i, 4] < 900])] = 255
    a = cv2.resize(a, (N, N), interpolation=cv2.INTER_CUBIC)
    if file == SLATE: a[:792] = 0; cv2.fillPoly(a, [np.int32(EDGE)], 255)
    return cv2.GaussianBlur(np.where(cv2.GaussianBlur(a, (0, 0), 2.5) > 140, 1., 0.), (0, 0), .8).astype(np.float32)
def chest(im, plate):
    """The breastplate of another portrait, where the number is."""
    m = np.zeros((N, N), np.float32); m[int(.75 * N):, int(.325 * N):int(.56 * N)] = 1; m = cv2.GaussianBlur(m, (0, 0), .006 * N)[..., None]; return (plate * m + im * (1 - m)).astype(np.uint8)
def eight(nine):
    """An 8 is the loop of a 9 and its mirror."""
    d = nine.copy(); c, n, x0, x1 = (int(v * N) for v in (.877, .108, .345, .525)); r = d[c - n:c, x0:x1][::-1]; k = np.zeros((n, x1 - x0), np.float32); k[:-int(.008 * N), int(.012 * N):-int(.012 * N)] = 1; k = cv2.GaussianBlur(k, (0, 0), .004 * N)[..., None]; k[:int(.01 * N)] = k[int(.012 * N)]
    d[c:c + n, x0:x1] = (r * k + d[c:c + n, x0:x1] * (1 - k)).astype(np.uint8); return d
def twenties(steel, number):
    """Twenty-something, for a man who may be sold: nobody wears it, so it is drawn on a smooth plate, where no scratch eats it, then laid on the bare steel."""
    flat = cv2.GaussianBlur(steel, (0, 0), 14); cream = np.array([188, 208, 214], np.float32); m = ((K.numbered(flat, (.33, .765, .545, .98), str(number)).astype(np.float32) - flat) / np.maximum(cream - flat, 20)).mean(2).clip(0, .95)[..., None]
    return (steel * (1 - m) + cream * m * np.clip(P.light(flat.astype(np.float32)) / 135, .8, 1.08)[..., None]).clip(0, 255).astype(np.uint8)
def unmarked(im):
    """The white of a number that is not his, on the chest and on both pads of the mask, gives way to what is around it."""
    m = np.zeros(im.shape[:2], np.uint8); H, W = m.shape
    for x0, y0, x1, y1 in ((.52, .245, .605, .33), (.25, .19, .322, .275), (.675, .19, .74, .275)): b = slice(int(y0 * H), int(y1 * H)), slice(int(x0 * W), int(x1 * W)); q = im[b]; m[b] = ((q.min(2) > 150)).astype(np.uint8)
    return cv2.inpaint(im, cv2.dilate(m, np.ones((7, 7), np.uint8)), 5, cv2.INPAINT_TELEA)
def closeups(folder, only):
    def read(f): return cv2.resize(cv2.imdecode(np.fromfile(os.path.join(folder, 'heroes', f + '.jpeg'), np.uint8), 1), (N, N), interpolation=cv2.INTER_AREA)
    rows = [q for q in CLOSE if not only or q[1] in only]; files = sorted({q[3] for q in rows})
    with ThreadPoolExecutor(6) as pool:
        art = dict(zip([*files, *SAME], pool.map(read, [*files, *SAME]))); bare = np.percentile(np.stack([art[f][int(.7 * N):] for f in SAME]), 25, axis=0).astype(np.uint8); steel = art[SAME[0]].copy(); steel[int(.7 * N):] = bare
        shape = dict(zip(files, pool.map(lambda f: np.ones((N, N), np.float32) if f in OWN else cut(art[f], f), files)))
        def one(q):
            club, name, number, file = q; im = art[file]; to = os.path.join(P.PUBLIC, 'portraits', '' if club == 'boilermen' else club); os.makedirs(to, exist_ok=True); to = os.path.join(to, name.lower() + '.webp')
            if file in OWN: P.framed(im.astype(np.float32), shape[file], 'amber', [v * N for v in OWN[file][2]]).save(to, quality=82, method=6); return
            if number != int(file.split('-')[1 if file.endswith('tank') else 2]): im = chest(im, art[WEARS[number]] if number in WEARS else eight(art[WEARS[9]]) if number == 8 else twenties(steel, number))
            im = P.ripe(im if file.endswith(('calloway', 'tank')) else calm(im, file))
            K.bust(im, shape[file], club, 'navarro' if file == SLATE else 'close').save(to, quality=82, method=6)
        return len(list(pool.map(one, rows)))
def guests(folder, only):
    # The mask of the Maniacs is painted in their colours already.
    K.BODY['mask'] = (.5, .125, None); digit = (.525, .25, .6, .33)
    def read(f):
        for p in (os.path.join(folder, d, f + e) for d in ('players',) for e in ('.jpg', '.png', '.jpeg')):
            if os.path.exists(p): return cv2.imdecode(np.fromfile(p, np.uint8), 1)
        sys.exit('Missing painting: ' + f)
    def ready(k):
        file, build, scar = k; im = read(file)
        im = cv2.resize(im, (864, 1152), interpolation=cv2.INTER_AREA)
        if build == 'mask': return k, (unmarked(im), P.cut(im, .5, .125, file))
        im = O.aged(im, build, scar) if scar else im; return k, (K.wiped(im, K.BODY[build][2]), P.cut(im, *K.BODY[build][:2], file))
    rows = [q for q in GUESTS if not only or q[1] in only]
    with ThreadPoolExecutor(6) as pool:
        art = dict(pool.map(ready, sorted({tuple(q[3:]) for q in rows})))
        def one(q):
            club, name, number, file, build, _ = q; im, a = art[tuple(q[3:])]; to = os.path.join(P.PUBLIC, 'portraits', club); os.makedirs(to, exist_ok=True)
            o = K.bust(K.numbered(im, digit, str(number)), a, 'ravok', 'mask') if build == 'mask' else K.bust(K.numbered(im, K.BODY[build][2], str(number)), a, club, build); o.save(os.path.join(to, name.lower() + '.webp'), quality=82, method=6)
        return len(list(pool.map(one, rows)))
if __name__ == '__main__': cv2.setNumThreads(1); print(closeups(sys.argv[1], sys.argv[2:]), 'from close up,', guests(sys.argv[1], sys.argv[2:]), 'from the bank')
