"""Number 9, sculpted from three paintings of him: front, back and left side. Widths are measured on the front picture and
depths on the side one; Sculta lofts the solids; this script raises the plates, picks for each triangle the painting that
faces it, and ties everything to our skeleton. Pixels are those of a 1659 x 2212 view; his right side mirrors his left.
Run: uv run --with numpy --with pillow --with opencv-python-headless python tools/sculpt/nine.py <folder of the views> [preview folder]"""
import json, math, subprocess, sys, os
import numpy as np, cv2
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', '..', 'public', 'sculpt')
BONES = ['hips','spine','chest','neck','head','clavL','armL','foreL','handL','clavR','armR','foreR','handR','legL','shinL','footL','legR','shinR','footR']
K = 0.001226; W0, H0 = 1659, 2212
lerp = lambda pts: (lambda v: np.interp(v, [p[0] for p in pts], [p[1] for p in pts]))
trunkY = lambda y: 1.6 - (y - 660) * K
legY, legC = lerp([(1100,1.05),(1180,.97),(1590,.52),(1930,.13),(2100,0)]), lerp([(1180,975),(1480,1010),(1600,1037),(1850,1100),(1960,1125),(2100,1142)])
armY, armC = lerp([(500,1.796),(660,1.6),(940,1.24),(1160,.93),(1340,.735)]), lerp([(700,1135),(900,1186),(940,1200),(1150,1290),(1260,1297)])
armX = lambda Y: np.interp(Y, [.93,1.24,1.6], [.535,.485,.372])
SAME = [(0,0),(2212,2212)]; TRUNK = [(225,226),(500,500),(1120,1092),(1335,1335)]
# Outlines round one part in one view: the picture's own silhouette is measured inside them.
P = {
 'head': dict(rows=(226,508), front=[(680,215),(990,215),(990,520),(680,520)], back=[(680,215),(985,215),(985,508),(680,508)], side=[(700,215),(1030,215),(1030,458),(985,462),(880,512),(850,505),(829,480),(838,440),(832,384),(815,376),(700,381)], ys=SAME, yb=SAME, axis=880, relief=[('side',[(868,412),(880,372),(912,354),(940,368),(950,412),(938,450),(910,462),(880,450)],9)]),
 'face': dict(rows=(368,574), front=[(742,360),(912,360),(916,470),(905,520),(880,578),(785,578),(752,505),(742,460)], side=[(725,360),(905,360),(905,520),(812,548),(806,560),(752,560)], ys=[(368,372),(574,556)], axis=880, relief=[('front',[(806,400),(842,400),(856,472),(828,484),(796,472)],9),('front',[(756,398),(800,402),(800,424),(756,420)],-7),('front',[(848,402),(892,398),(892,420),(848,424)],-7),('front',[(786,536),(875,536),(872,574),(796,574)],7)]),
 'neck': dict(rows=(484,650), F=[(484,775,915),(520,775,920),(570,770,925),(620,748,945),(650,730,965)], S=[(484,850,985),(520,835,990),(650,800,1030)], tf=[(520,785,905),(580,775,910),(600,762,928),(650,760,950)], tb=[(520,765,905),(650,740,930)], yb=[(484,476),(520,484),(585,512),(650,590)], axis=905, sides=False),
 'torso': dict(rows=(525,1345), F=[(525,765,915),(560,735,960),(600,690,1000),(625,652,1034),(645,630,1052),(690,604,1078),(760,604,1080),(850,614,1082),(950,640,1070),(1020,650,1036),(1060,640,1040),(1115,634,1046),(1200,626,1056),(1260,650,1040),(1345,745,935)], S=[(525,890,1030),(560,868,1058),(600,825,1076),(622,790,1085),(642,745,1095),(690,700,1118),(760,686,1130),(850,688,1118),(900,696,1088),(950,704,1052),(1000,708,1034),(1060,706,1032),(1115,700,1040),(1200,706,1056),(1260,724,1050),(1345,790,1000)],
   tf=[(525,740,930),(560,700,965),(600,672,985),(642,662,965),(700,655,985),(760,622,1000),(850,622,1070),(950,650,1062),(1020,654,1030),(1060,644,1036),(1115,640,1042),(1165,640,1040),(1240,690,985),(1345,760,900)], tb=[(512,745,915),(560,660,1000),(610,660,1000),(700,652,1012),(760,640,1020),(850,606,1058),(950,632,1034),(1010,642,1020),(1060,634,1030),(1110,630,1034),(1180,640,1028),(1345,640,1020)], yb=[(525,512),(622,575),(660,612),(960,945),(1120,1090),(1345,1335)], ys=[(525,525),(622,630),(960,945),(1120,1095),(1345,1330)], axis=880, sideview='clean',
   seam=dict(front=[(525,720,945),(600,672,985),(645,658,978),(760,628,995),(860,650,985),(945,655,985),(1000,680,965),(1115,662,965),(1200,690,985),(1345,760,915)], left=[(525,900,1010),(600,860,1040),(645,770,1062),(760,785,1062),(850,850,1030),(945,850,1035),(1000,810,960),(1115,828,1005),(1200,800,985),(1345,850,950)], back=[(525,745,915),(600,662,1000),(645,655,1010),(760,648,1015),(850,612,1055),(885,664,1000),(950,664,1000),(1000,700,970),(1115,715,950),(1200,690,980),(1345,690,975)]),
   relief=[('front',[(652,655),(700,640),(770,668),(880,665),(918,640),(985,690),(1005,800),(1075,880),(1062,950),(940,950),(900,892),(740,892),(655,945),(622,880),(612,790)],13),('back',[(660,615),(745,595),(915,595),(1000,615),(1015,760),(1060,860),(1035,955),(980,965),(915,918),(745,918),(680,965),(628,955),(602,860),(645,760)],12),('front',[(600,1055),(1060,1052),(1060,1118),(860,1152),(720,1152),(600,1118)],8),('back',[(600,1052),(1060,1052),(1060,1122),(600,1122)],8),('clean',[(600,1070),(740,1070),(1040,1040),(1040,1108),(740,1142),(600,1142)],8),('front',[(730,1090),(853,1088),(853,1165),(735,1166)],9),('front',[(720,1168),(872,1166),(866,1240),(832,1328),(790,1324),(745,1280)],22)]),
 'pad': dict(rows=(498,768), front=[(960,560),(1015,490),(1060,480),(1290,480),(1290,780),(1108,780),(1092,716),(962,652)], back=[(400,480),(610,480),(668,505),(662,640),(560,700),(530,780),(400,780)], side=[(818,600),(850,540),(900,480),(1125,480),(1125,640),(1060,765),(925,775),(815,650)], ys=[(498,503),(768,768)], yb=[(498,499),(768,770)], axis=962, bothsides=True, sides=False, relief=[('front',[(940,642),(1005,480),(1290,480),(1290,650),(1100,712),(985,655)],9),('back',[(690,650),(660,480),(390,480),(390,650),(540,712),(640,660)],9),('front',[(940,640),(985,632),(1098,688),(1290,618),(1290,668),(1098,726),(940,662)],19),('back',[(690,640),(645,632),(540,688),(390,628),(390,668),(540,726),(690,662)],19),('front',[(940,640),(1000,480),(1052,480),(992,645)],17),('back',[(690,645),(668,480),(606,480),(622,645)],17)]),
 'arm': dict(rows=(640,1328), F=[(640,1065,1180),(700,1050,1205),(790,1058,1238)], front=[(1060,770),(1240,770),(1265,850),(1345,1000),(1338,1075),(1365,1130),(1395,1240),(1395,1340),(1200,1340),(1200,1180),(1150,960),(1062,850)], back=[(435,770),(600,770),(600,860),(525,1000),(440,1150),(460,1340),(280,1340),(280,1160),(328,1120),(332,1000),(420,850)], side=[(215,680),(300,655),(385,664),(440,672),(560,660),(620,656),(720,640),(780,632),(805,690),(880,700),(880,802),(690,824),(560,815),(430,785),(320,812),(215,812)], turned=True,
   ys=[(640,870),(800,866),(835,842),(985,612),(1135,437),(1178,388),(1328,234)], yb=[(640,795),(800,800),(985,985),(1135,1140),(1178,1185),(1328,1316)], yf=[(640,790),(795,795),(1328,1328)], axis=734, seam=dict(front=[(640,None,1200),(800,None,1215),(900,None,1262),(1000,None,1300),(1100,None,1310),(1135,None,1272),(1250,None,1284),(1328,None,1290)], left=[(640,712,None),(800,708,None),(900,668,None),(1000,680,None),(1100,685,None),(1135,674,None),(1250,668,None),(1328,680,None)]), relief=[('side',[(298,668),(378,668),(382,738),(312,738)],9)]),
 'leg': dict(rows=(1185,2100), front=[(850,1185),(1060,1185),(1085,1175),(1145,1300),(1145,1500),(1190,1650),(1210,1900),(1240,2000),(1240,2110),(1050,2110),(1035,1880),(960,1650),(925,1540),(842,1350)], back=[(530,1170),(828,1170),(828,1335),(775,1500),(735,1600),(735,1750),(670,1900),(670,2085),(420,2085),(425,1950),(510,1890)], side=[(750,1185),(1070,1185),(1040,1340),(1025,1560),(1065,1680),(1050,1880),(1060,2115),(695,2115),(700,2030),(745,1985),(808,1965),(822,1925),(850,1890),(822,1700),(780,1640),(772,1530),(772,1480),(746,1400),(746,1290)],
   ys=[(1185,1190),(1335,1340),(1585,1600),(1680,1682),(1920,1945),(2100,2105)], yb=[(1185,1185),(1335,1335),(1585,1585),(1680,1660),(1920,1935),(2100,2075)], axis=[(1185,890),(1600,896),(1930,950),(2100,950)],
   seam=dict(front=[(1185,None,1015),(1250,None,1018),(1330,None,1036),(1400,None,1062),(1455,None,1100),(1510,None,1108),(1660,None,1095),(1690,None,1098),(1870,None,1138),(1930,None,1200),(1970,None,1200),(2010,None,1205),(2100,None,1205)], left=[(1185,845,985),(1250,838,985),(1300,838,985),(1340,840,1008),(1400,850,1008),(1455,885,1002),(1510,885,985),(1600,888,960),(1660,880,1020),(1690,872,1020),(1870,888,1018),(1930,930,1010),(1970,915,1010),(2010,760,1010),(2100,745,1010)], back=[(1185,622,None),(1300,625,None),(1340,652,None),(1440,640,None),(1500,590,None),(1600,580,None),(1660,585,None),(1870,588,None),(1930,560,None),(2000,530,None),(2100,530,None)]),
   relief=[('side',[(836,1245),(862,1192),(945,1190),(980,1240),(980,1415),(935,1460),(895,1455),(850,1400)],15),('front',[(920,1268),(1000,1238),(1050,1350),(1112,1450),(1105,1478),(990,1455),(960,1480),(893,1370)],10),('side',[(750,1260),(835,1240),(1005,1330),(1000,1440),(950,1492),(860,1490),(760,1470)],8),('front',[(962,1545),(1005,1512),(1090,1510),(1112,1580),(1090,1650),(1045,1665),(990,1640),(965,1590)],16),('side',[(778,1530),(870,1522),(890,1590),(870,1660),(830,1678),(785,1620)],14),('front',[(985,1662),(1050,1698),(1130,1632),(1165,1720),(1172,1880),(1062,1912),(1020,1800),(985,1720)],10),('side',[(828,1690),(925,1652),(965,1690),(965,1890),(945,1940),(860,1900),(870,1800)],10),('side',[(812,1955),(845,1922),(940,1950),(900,2010)],9),('front',[(1060,1930),(1190,1902),(1203,1968),(1070,1985)],9)]),
}
IM, MASK = {}, {}
def load(folder):
    for v, f in (('front','9-front.jpg'), ('back','9-back.jpg'), ('side','9-left.jpeg')):
        im = cv2.imdecode(np.fromfile(os.path.join(folder, f), np.uint8), 1); small = cv2.resize(im, (W0, H0), interpolation=cv2.INTER_AREA); IM[v] = im
        flood = np.zeros((H0 + 2, W0 + 2), np.uint8)
        for seed in ((5,5),(W0-6,5),(5,H0-6),(W0-6,H0-6)): cv2.floodFill(small, flood, seed, 0, (3,)*3, (3,)*3, 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
        near = np.abs(cv2.resize(im, (W0, H0)).astype(int) - np.array(im[8, 8], int)).max(2) < 16; MASK[v] = ~(near | (flood[1:-1, 1:-1] > 0))

def extents(p, view):
    """Where the silhouette starts and stops on each row (or column, for the arm stretched forward) of one view."""
    q = P[p]; key = {'front': 'tf', 'back': 'tb'}.get(view)
    if key in q: t = q[key]; return lerp([(r[0], r[1]) for r in t]), lerp([(r[0], r[2]) for r in t])
    if view == 'clean' or view not in q: t = q['S']; ym = lerp(q.get('ys', SAME)); return lerp([(ym(r[0]), r[1]) for r in t]), lerp([(ym(r[0]), r[2]) for r in t])
    m = np.zeros((H0, W0), np.uint8); cv2.fillPoly(m, [np.array(q[view], np.int32)], 1); m = (m > 0) & MASK[view]
    if q.get('turned') and view == 'side': m = m.T
    r = np.where(m.any(1))[0]; a = m.argmax(1)[r].astype(float); b = m.shape[1] - 1 - m[:, ::-1].argmax(1)[r].astype(float); g = np.array([1,2,3,2,1]) / 9; f = lambda v: np.convolve(np.pad(v, 2, 'edge'), g, 'valid')
    a, b = f(a), f(b); return (lambda y: np.interp(y, r, a)), (lambda y: np.interp(y, r, b))

def shape(p):
    """Width from the front picture, depth from the side one, for every row."""
    q = P[p]; y0, y1 = q['rows']; y = np.arange(y0, y1 + .1, (y1 - y0) / max(8, round((y1 - y0) / 10)))
    if 'front' in q: L, R = (f(y) for f in extents(p, 'front'))
    if 'F' in q:
        F = q['F']; a, b = np.interp(y, [r[0] for r in F], [r[1] for r in F]), np.interp(y, [r[0] for r in F], [r[2] for r in F])
        if 'front' in q: t = np.clip((y - F[-1][0]) / 40 + 1, 0, 1); L, R = a * (1 - t) + L * t, b * (1 - t) + R * t
        else: L, R = a, b
    ys = lerp(q.get('ys', SAME))(y); A, B = (f(ys if 'side' in q else ys) for f in extents(p, 'side')); ax = q['axis']; ax = lerp(ax)(y) if isinstance(ax, list) else ax
    return y, L, R, ax - B, ax - A   # back and front, forward is positive

ROUND = {'leg': .88, 'torso': .82, 'arm': .95, 'pad': .8}; ROUNDS = {'torso': 96, 'leg': 80, 'arm': 56, 'neck': 40}
def recipe():
    o = ['# Written by nine.py: x to his left, z up, one unit = 100 pixels of the paintings']
    for n in P:
        y, L, R, B, F = shape(n); N = ROUNDS.get(n, 72); e = ROUND.get(n, .92); secs = []; g = lambda c: math.copysign(abs(c) ** e, c)
        for i in range(len(y) - 1, -1, -1):
            c, r, d, h = (L[i]+R[i])/200, max(2,(R[i]-L[i])/2-2)/100, -(B[i]+F[i])/200, max(2,(F[i]-B[i])/2-2)/100
            secs.append(f"({-y[i]/100:.4f},[" + ','.join(f"({c + r*g(math.cos(t*2*math.pi/N)):.3f},{d + h*g(math.sin(t*2*math.pi/N)):.3f})" for t in range(N)) + '])')
        o.append(f"{n} = loft([{','.join(secs)}], segs={N})")
    return '\n'.join(o) + '\n'

def read(path):
    parts, V, cur = {}, [], None
    for l in open(path):
        t = l.split()
        if not t: continue
        if t[0] in 'og' and len(t) > 1: cur = parts.setdefault(t[1], [])
        elif t[0] == 'v': V.append([float(q) for q in t[1:4]])
        elif t[0] == 'f':
            f = [int(q.split('/')[0]) - 1 for q in t[1:]]; cur += [(f[0], f[i], f[i+1]) for i in range(1, len(f) - 1)]
    V = np.array(V); out = {}
    for n, f in parts.items():
        if not f: continue
        u, inv = np.unique(np.array(f), return_inverse=True); out[n] = (V[u], inv.reshape(-1, 3))
    return out

def inside(poly, x, y):
    c = np.array(poly, np.float32); return np.array([cv2.pointPolygonTest(c, (float(a), float(b)), True) for a, b in zip(x, y)])
def chain(Y, bones, band=.06):
    w = np.zeros((len(Y), len(BONES))); w[:, BONES.index(bones[0][0])] = 1
    for b, j in bones[1:]:
        t = np.clip((j + band - Y) / (2 * band), 0, 1); t = t * t * (3 - 2 * t); w *= (1 - t)[:, None]; w[:, BONES.index(b)] += t
    return w
def normals(P, F):
    n = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); N = np.zeros_like(P)
    for i in range(3): np.add.at(N, F[:, i], n)
    return N / np.maximum(1e-9, np.linalg.norm(N, axis=1))[:, None]


def bake(solids):
    pieces = []
    for n, (v, F) in solids.items():
        q = P[n]; px, py, z = v[:, 0] * 100, -v[:, 2] * 100, -v[:, 1] * 100; y, L, R, B, D = shape(n); at = lambda a: np.interp(py, y, a)
        l, r, b, d = map(at, (L, R, B, D)); mid = (l + r) / 2; fx, fz = np.clip((px - mid) / ((r - l) / 2 - 2), -1, 1), np.clip((z - (b + d) / 2) / ((d - b) / 2 - 2), -1, 1)
        flat = np.c_[px, -py, z]; N0 = normals(flat, F)
        if (N0 * (flat - flat.mean(0))).sum() < 0: F = F[:, ::-1]; N0 = -N0
        up = np.clip(N0[:, 1], 0, 1) ** 2; low = py + up * {'head': 70, 'pad': 30}.get(n, 0); uv = {}
        e = ROUND.get(n, .92); th = np.arctan2(np.sign(fz) * np.abs(fz) ** (1/e), np.sign(fx) * np.abs(fx) ** (1/e)); cut = math.cos(math.pi / 4) ** e; both = n in ('torso', 'head', 'face'); wide = q.get('sides') is False
        for view in ('front', 'back', 'side'):
            sheet = q.get('sideview', 'side') if view == 'side' else view
            if view == 'side' and q.get('sides') is False or view == 'back' and n == 'face': continue
            yy = lerp(q.get({'front': 'yf', 'back': 'yb', 'side': 'ys'}[view], SAME))(low); a, c = (f(yy) for f in extents(n, sheet)); m, h = (a + c) / 2, np.maximum(2, (c - a) / 2 - 5); side = view == 'side'; f = -fz if side else (np.arcsin(np.clip(fx, -1, 1)) / (math.pi / 2) if n == 'pad' else fx) * (1 if view == 'front' else -1)
            # Where two pictures meet, both must show the same plate edge: the seam is given by hand on each of them.
            f0, f1 = (-cut, cut) if side or both and not wide else (-1, 1) if wide else (-1, cut) if view == 'front' else (-cut, 1); t = q.get('seam', {}).get('left' if side else view, []); s0, s1 = m + h * f0, m + h * f1
            if t and t[0][1] is not None: s0 = np.interp(py, [r[0] for r in t], [r[1] for r in t])
            if t and t[0][2] is not None: s1 = np.interp(py, [r[0] for r in t], [r[2] for r in t])
            u = np.clip(s0 + (f - f0) / (f1 - f0) * (s1 - s0), m - h, m + h)
            uv[view] = np.c_[yy, u] if q.get('turned') and view == 'side' else np.c_[u, yy]
        push = np.zeros(len(v))
        for view, poly, h in q.get('relief', []):
            key = 'side' if view == 'clean' else view; face = {'front': N0[:, 2], 'back': -N0[:, 2], 'side': N0[:, 0] if not q.get('bothsides') and n not in ('torso', 'head') else np.abs(N0[:, 0])}[key]; k = np.clip(inside(poly, *uv[key].T) / 5 + .5, 0, 1) * np.clip((face - .15) / .25, 0, 1); push = np.where(np.abs(k * h) > np.abs(push), k * h, push)
        side = N0 * [1, .3, 1]; side /= np.maximum(.2, np.linalg.norm(side, axis=1))[:, None]; px, z = px + side[:, 0] * push, z + side[:, 2] * push
        if n == 'arm': Y = armY(py); X = (px - armC(py)) * K + armX(Y); w = chain(Y, [('armL', 9), ('foreL', 1.24), ('handL', .93)])
        elif n == 'leg': Y = legY(py); X = .17 + (px - legC(py)) * K; w = chain(Y, [('legL', 9), ('shinL', .52), ('footL', .11)], .07)
        elif n == 'pad': Y = trunkY(py) + .005; X = (px - 1115) * K * 1.04 + .385; w = np.zeros((len(X), 19)); w[:, 5] = w[:, 6] = .5
        else:
            Y = trunkY(py); X = (px - (mid if n == 'torso' else {'face': 835}.get(n, 835 if n == 'head' else mid))) * K; w = chain(Y, [('chest', 9), ('spine', 1.33), ('hips', 1.14)], .07) if n == 'torso' else chain(Y, [('head', 9), ('neck', 1.72), ('chest', 1.66)], .03) if n == 'neck' else chain(Y, [('head', 9)])
        Q = np.c_[X, Y, z * K]; N = normals(Q, F); row = np.abs(py[:, None] - y[None]).argmin(1); C = ROUNDS.get(n, 72); col = np.round(th / (2 * math.pi) * C).astype(int) % C; grid = {}
        for view, t in uv.items():
            g = np.full((len(y), C + 1, 2), np.nan); g[row, col] = t; g[:, C] = g[:, 0]; assert not np.isnan(g).any(), n; grid[view] = g
        pieces.append((Q, F, N, np.c_[col / C, row / (len(y) - 1)], w, n, grid))
        if n in ('arm', 'leg', 'pad'):
            sw = [BONES.index(b[:-1] + {'L': 'R', 'R': 'L'}[b[-1]]) if b[-1] in 'LR' else i for i, b in enumerate(BONES)]; w2 = np.zeros_like(w); w2[:, sw] = w; m = np.array([-1, 1, 1]); pieces.append((Q * m, F[:, ::-1], N * m, np.c_[col / C, row / (len(y) - 1)], w2, n, None))
    return pieces

CELL = {'torso': (0,0,1536,832), 'leg': (1536,0,1024,928), 'arm': (2560,0,512,704), 'head': (0,960,1024,400), 'pad': (1024,960,1024,400), 'face': (2048,960,640,400), 'neck': (2688,960,384,256)}; AW, AH = 3072, 1536
def sheets():
    """The paintings, their colours carried past the outline so that no background shows on an edge."""
    out = {}
    for s in ('front', 'back', 'side', 'clean'):
        v = 'side' if s == 'clean' else s; im = IM[v].copy(); k = im.shape[1] / W0; m = cv2.erode(MASK[v].astype(np.uint8), np.ones((3, 3))); m = cv2.resize(m, (im.shape[1], im.shape[0]), interpolation=cv2.INTER_NEAREST); S = lambda a: int(round(a * k))
        if s == 'clean':
            # Under the raised arm nobody painted the shirt: carry it up from the waist.
            shirt = im[S(972):S(1040), S(800):S(985)]; hole = np.zeros(m.shape, np.uint8); cv2.fillPoly(hole, [(np.array([(590,480),(1085,480),(1100,640),(1062,770),(1010,840),(850,842),(830,822),(690,822),(590,822)]) * k).astype(np.int32)], 1); big = np.tile(np.vstack([shirt, shirt[::-1]]), (20, 1, 1)); big = np.hstack([big, big[:, ::-1]] * 6)[:im.shape[0], :im.shape[1]]; im[hole > 0] = big[hole > 0]; m[hole > 0] = 1
        _, lab = cv2.distanceTransformWithLabels((m == 0).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.where(m > 0); look = np.zeros((lab.max() + 1, 3), np.uint8); look[lab[ys, xs]] = im[ys, xs]; out[s] = (np.where(m[..., None] > 0, im, look[lab]).astype(np.uint8), k)
    return out
BAND = {'arm': 13, 'torso': 7, 'head': 9, 'face': 12, 'leg': 5}
def unroll(n, grid, sh):
    """One part laid flat like the label of a tin: round it from left to right, top to bottom; the pictures melt into each other."""
    x0, y0, w, h = CELL[n]; q = P[n]; r, c = next(iter(grid.values())).shape[:2]; mx, my = np.meshgrid(np.linspace(0, c - 1, w).astype(np.float32), np.linspace(0, r - 1, h).astype(np.float32)); th = np.linspace(0, 360, w); up, side = 90 - np.abs(th - 90), None
    away = lambda t: np.abs((th - t + 180) % 360 - 180); both = n in ('torso', 'head', 'face'); wide = q.get('sides') is False; half = {'front': (90, 90) if wide else (90, 45) if both else (112.5, 67.5), 'back': (270, 90) if wide else (270, 45) if both else (247.5, 67.5)}
    pic, wt = {}, {}
    for v, g in grid.items():
        im, k = sh['clean' if v == 'side' and q.get('sideview') else v]; g = cv2.remap(g.astype(np.float32), mx, my, cv2.INTER_LINEAR); pic[v] = cv2.remap(im, g[..., 0] * k, g[..., 1] * k, cv2.INTER_AREA if False else cv2.INTER_LINEAR).astype(np.float32); band = BAND.get(n, 5)
        if v == 'side': d = np.maximum(45 - away(0), 45 - away(180) if both else -999); d = np.maximum(d, 60 - away(270)) if n == 'face' else d
        else: m, a = half[v]; d = a - away(m)
        wt[v] = np.clip(.5 + d / (2 * band), 0, 1); wt[v] = wt[v] ** 2 * (3 - 2 * wt[v])
    soft = {v: cv2.GaussianBlur(p, (0, 0), 26) for v, p in pic.items()}; tot = sum(wt.values()) + 1e-6; mean = sum(soft[v] * wt[v][None, :, None] for v in pic) / tot[None, :, None]; out = 0
    for v in pic:
        # Near a seam both pictures lean towards their common tint, away from it each keeps its own.
        near = np.zeros(w)
        for u in pic:
            if u != v: near = np.maximum(near, np.clip(4 * wt[v] * wt[u], 0, 1))
        near = cv2.GaussianBlur(np.tile(near[None].astype(np.float32), (3, 3)), (0, 0), w / 60)[1, w:2 * w]; near = near / max(near.max(), 1e-6)
        out = out + (pic[v] + np.clip(mean - soft[v], -45, 45) * near[None, :, None]) * (wt[v] / tot)[None, :, None]
    return np.clip(out, 0, 255).astype(np.uint8)

TINT = {'head': (.42,.43,.45), 'face': (.72,.45,.3), 'neck': (.13,.14,.18), 'torso': (.42,.42,.43), 'arm': (.72,.45,.3), 'leg': (.09,.42,.54)}
def preview(pieces, names, dst):
    # The assembled figure, shown by Sculta's own renderer.
    tmp = os.path.join(HERE, 'tmp'); os.makedirs(tmp, exist_ok=True); lines = []
    for i, (n, (Q, F, *_)) in enumerate(zip(names, pieces)):
        with open(os.path.join(tmp, f'{i}.obj'), 'w') as f: f.writelines([f'v {a:.5f} {-c:.5f} {b:.5f}\n' for a, b, c in Q] + [f'f {a+1} {b+1} {c+1}\n' for a, b, c in F])
        lines.append(f'p{i}_{n} = load("tmp/{i}.obj") | smooth(40) | mat("{n}", color={TINT.get(n, (.09,.42,.54))}, metallic={.5 if n in ("head", "cuirass") else .1}, roughness=.45)')
    msgs = [{'method': 'initialize', 'id': 1, 'params': {'protocolVersion': '2024-11-05', 'capabilities': {}, 'clientInfo': {'name': 'nine', 'version': '1'}}}, {'method': 'notifications/initialized'},
            {'method': 'tools/call', 'id': 2, 'params': {'name': 'eval', 'arguments': {'code': '\n'.join(lines), 'strict': False}}}]
    for i, v in enumerate(('front', 'quad')): msgs.append({'method': 'tools/call', 'id': 3 + i, 'params': {'name': 'export', 'arguments': {'path': f'tmp/sculta-numero-9-{v}.png', 'scene': True, 'view': v, 'size': 1400}}})
    r = subprocess.run(f'npx -y -p sculta-3d@0.4.7 sculta-mcp --root "{HERE}"', shell=True, input='\n'.join(json.dumps({'jsonrpc': '2.0', **m}) for m in msgs) + '\n', capture_output=True, text=True, encoding='utf8', cwd=HERE, timeout=100)
    for l in r.stdout.splitlines()[1:]: print(l[:260])
    print(r.stderr[-300:])
    import glob, shutil
    for f in glob.glob(os.path.join(tmp, '*.png')): shutil.copy(f, dst)
    shutil.rmtree(tmp)

def main():
    load(sys.argv[1]); os.makedirs(OUT, exist_ok=True); rec = os.path.join(HERE, 'nine.sculta'); obj = os.path.join(HERE, 'nine.obj'); open(rec, 'w').write(recipe())
    r = subprocess.run(f'npx -y sculta-3d@0.4.7 eval --scene --out "{obj}" "{rec}"', shell=True, capture_output=True, text=True, encoding='utf8'); print(r.stdout[-1500:], r.stderr[-500:])
    pos, nor, uv, bi, bw, idx = [], [], [], [], [], []; base = 0; solids = read(obj); pieces = bake(solids); os.remove(obj)
    if len(sys.argv) > 2: preview([p[:2] for p in pieces], [n for n in solids for _ in range(2 if n in ('arm', 'leg', 'pad') else 1)], sys.argv[2])
    atlas = np.zeros((AH, AW, 3), np.uint8); sh = sheets()
    for Q, F, N, U, W, n, grid in pieces:
        x, y, w, h = CELL[n]; c = U[F, 0]; wrap = (c < .25) & (c.max(1) > .75)[:, None]; k, inv = np.unique(F * 2 + wrap, return_inverse=True); v, s = k // 2, k % 2; t = np.c_[(x + 2 + (U[v, 0] + s) * (w - 5)) / AW, 1 - (y + 2 + U[v, 1] * (h - 5)) / AH]
        if grid: atlas[y:y + h, x:x + w] = unroll(n, grid, sh)
        pos.append(Q[v]); nor.append(N[v]); uv.append(t); o = np.argsort(-W[v], 1)[:, :4]; q = np.take_along_axis(W[v], o, 1); bi.append(o); bw.append(q / q.sum(1, keepdims=True)); idx.append(inv.reshape(-1, 3) + base); base += len(v)
    pos, nor, uv, bi, bw, idx = map(np.concatenate, (pos, nor, uv, bi, bw, idx))
    head = json.dumps({'vertices': int(base), 'triangles': int(len(idx))}).encode().ljust(64)
    with open(os.path.join(OUT, 'nine.bin'), 'wb') as f:
        f.write(head)
        for a, t in ((pos, '<f4'), (nor, '<f4'), (uv, '<f4'), (bw, '<f4'), (idx, '<u4'), (bi, '<u2')): f.write(a.astype(t).tobytes())
    print(base, 'vertices', len(idx), 'triangles', pos.min(0), pos.max(0)); cv2.imencode('.webp', atlas, [cv2.IMWRITE_WEBP_QUALITY, 90])[1].tofile(os.path.join(OUT, 'nine.webp'))
main()
