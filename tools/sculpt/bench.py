"""The men on the bench: numbers of two figures, stencilled here because nobody painted them, and a face that grits its teeth."""
import cv2, numpy as np, retouch as R
_half = [(46,0),(30,0),(0,30),(0,160),(30,190),(46,190),(46,150),(40,144),(40,46),(46,40)]
DIGIT = {  # 100 wide, 190 high, cut in two like his other stencils
    '0': [_half, [(100 - x, y) for x, y in _half]],
    '1': [[(4,48),(34,0),(50,0),(50,190),(2,190),(2,158),(26,158),(26,48)], [(56,0),(72,0),(72,158),(96,158),(96,190),(56,190)]],
    '2': [[((x - 127) * .4, (y - 119) * .546) for x, y in p] for p in ([(239,119),(190,119),(150,134),(127,172),(127,238),(203,238),(203,205),(213,187),(239,180)], [(243,290),(140,390),(127,422),(127,467),(241,467),(241,404),(208,404),(243,368)],
           [(261,119),(320,119),(357,138),(372,178),(372,240),(355,277),(261,366),(261,273),(292,240),(295,203),(285,186),(261,180)], [(261,404),(375,404),(375,467),(261,467)])]}
# The others are drawn as strokes, then cut the same way.
STROKE = {'3': [[(15,48),(15,30),(30,15),(70,15),(85,30),(85,78),(70,93),(44,93)], [(70,93),(85,108),(85,160),(70,175),(30,175),(15,160),(15,142)]], '4': [[(58,15),(15,118),(15,132),(94,132)], [(70,82),(70,177)]],
          '5': [[(86,15),(17,15),(17,84),(70,84),(85,99),(85,160),(70,175),(30,175),(15,160),(15,142)]], '6': [[(84,15),(32,15),(15,32),(15,160),(30,175),(70,175),(85,160),(85,104),(70,89),(18,89)]], '7': [[(12,15),(85,15),(85,34),(44,176)]],
          '8': [[(30,15),(70,15),(85,30),(85,78),(70,93),(30,93),(15,78),(15,30),(30,15)], [(30,93),(15,108),(15,160),(30,175),(70,175),(85,160),(85,108),(70,93)]], '9': [[(82,101),(30,101),(15,86),(15,30),(30,15),(70,15),(85,30),(85,158),(68,175),(16,175)]]}
def figure(n, worn=True):
    s = 2; w, h = (100 * len(str(n)) + 12) * s + 8, 190 * s + 8; ink = np.zeros((h, w), np.uint8)
    for i, c in enumerate(str(n)):
        at = lambda x, y: ((x + i * 112) * s + 4, y * s + 4)
        for p in STROKE.get(c, []): cv2.polylines(ink, [np.int32([at(x, y) for x, y in p])], False, 255, 29 * s, cv2.LINE_AA)
        if c in STROKE and c not in '47': cv2.fillPoly(ink, [np.int32([at(x, y) for x, y in ((46,-4),(54,-4),(54,194),(46,194))])], 0)
        for p in DIGIT.get(c, []): cv2.fillPoly(ink, [np.int32([((x + i * 112) * s + 4, y * s + 4) for x, y in p])], 255, cv2.LINE_AA)
    if not worn: return None, ink.astype(np.float32) / 255
    # Worn paint: clouds, and chips down to the steel.
    g = np.random.default_rng(n); cloud = lambda r: (lambda a: (a - a.mean()) / a.std())(cv2.GaussianBlur(g.standard_normal((h, w)).astype(np.float32), (0, 0), r))
    chips = np.clip(cloud(3) * 2 - 3.6, 0, 1) + np.clip(cloud(1.6) * 2 - 4.4, 0, 1); pic = (192 + 9 * cloud(7) + 5 * cloud(2))[..., None] * np.array([.93, .98, 1.03]); return np.clip(pic, 0, 235).astype(np.uint8), (ink / 255 * (1 - .8 * np.clip(chips, 0, 1))).astype(np.float32)
def light(IM, n): f = figure(n); R.number(IM, 'front', (722, 672, 846, 855), f, (800, 760), 138); R.number(IM, 'back', (758, 652, 900, 862), f, (829, 757), 160)
def heavy(IM, n): f = figure(n); R.number(IM, 'front', (778, 650, 882, 854), f, (829, 745), 155, 128); R.number(IM, 'back', (768, 572, 888, 826), f, (829, 698), 180, 128)

def gritted(IM, folder):
    """Clenched teeth under the goalkeeper's cage: the bars painted over that face are lifted off first."""
    pic = R.picture(folder, 'defenseman2.jpeg'); hide = np.zeros(pic.shape[:2], np.uint8); at = lambda pts: [np.int32([(700 + x / 2.037, 430 + y / 2.037) for x, y in pts])]
    for l in ([(0,225),(60,252),(115,272),(250,290),(385,272),(430,252),(468,232)], [(112,272),(138,450)], [(388,272),(362,445)], [(5,335),(50,400),(138,455)], [(466,330),(420,405),(362,455)]): cv2.polylines(hide, at(l), False, 255, 19)
    R.face(IM, cv2.inpaint(pic, hide, 5, cv2.INPAINT_TELEA), ((773, 494), (877, 493), (824, 594)), ((795, 367), (873, 367), (829, 484)), [(750,338),(908,338),(912,440),(894,515),(868,558),(790,558),(764,515),(746,440)])
