"""A player, sculpted from paintings of him: front, back and left side. Widths are measured on the front picture and depths
on the side one; Sculta lofts the solids; this script raises the plates, melts the pictures together round each part, and ties
everything to our skeleton. Pixels are those of a 1659 x 2212 view; his right side mirrors his left. Each player has his marks.
Run: uv run --with numpy --with pillow --with opencv-python-headless --with scipy --with shapely python tools/sculpt/sculpt.py <one ... nine> <folder of the views> [preview folder]"""
import importlib, json, math, subprocess, sys, os
import numpy as np, cv2
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', '..', 'public', 'sculpt')
BONES = ['hips','spine','chest','neck','head','clavL','armL','foreL','handL','clavR','armR','foreR','handR','legL','shinL','footL','legR','shinR','footR']
NAME = sys.argv[1]; W0, H0 = 1659, 2212
from marks import lerp, SAME, LEGS, LIFT
def roll():
    """Who is who, as the game says it: the file of each player, his name, and the man whose body he borrows."""
    import re
    l = re.findall(r"(\w+): '(\w+)(?::(\w+))?'", re.search(r'SCULPTED.*?\{(.*?)\}', open(os.path.join(HERE, '..', '..', 'src', 'game', 'sculpt.ts'), encoding='utf8').read(), re.S)[1]); return {f: (n, b) for n, f, b in l}
WHO, BODY = roll().get(NAME, (NAME, None)); WHO = WHO.split('_')[0]; COAT = {}
if BODY: import guests; COAT = guests.dress(NAME, sys.argv[2], BODY)
# A recruit is painted for recruits.py: 'recruit-<face>-<whose body>', his picture in FACE (none for the bare armour), and the painting goes to TO.
if NAME.startswith('recruit-'): import guests; BODY = NAME.rsplit('-', 1)[1]; COAT = guests.recruit(os.environ.get('FACE'), BODY)
globals().update({k: v for k, v in vars(importlib.import_module((BODY or NAME) + '_marks')).items() if not k.startswith('__')}); globals().update(COAT)
IM, MASK = {}, {}
hide_edges = lambda m: cv2.dilate(m, np.ones((3, 3), np.uint8))
def load(folder):
    for v, f in FILES.items():
        im = cv2.imdecode(np.fromfile(os.path.join(folder, f), np.uint8), 1); globals().get('CLEAN', lambda *_: None)(v, im, folder); small = cv2.resize(im, (W0, H0), interpolation=cv2.INTER_AREA); IM[v] = im
        for p in globals().get('HEAL', {}).get(v, []): hole = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(hole, [(np.array(p) * im.shape[1] / 1659).astype(np.int32)], 255); im[:] = cv2.inpaint(im, hide_edges(hole), 9, cv2.INPAINT_TELEA)
        flood = np.zeros((H0 + 2, W0 + 2), np.uint8)
        for seed in ((5,5),(W0-6,5),(5,H0-6),(W0-6,H0-6)): cv2.floodFill(small, flood, seed, 0, (3,)*3, (3,)*3, 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
        near = np.abs(cv2.resize(im, (W0, H0)).astype(int) - np.array(im[8, 8], int)).max(2) < 16; _, lab, st, _ = cv2.connectedComponentsWithStats(near.astype(np.uint8)); near = (st[:, 4] > globals().get('SPECK', 0))[lab] & near; MASK[v] = ~(near | (flood[1:-1, 1:-1] > 0))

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
    q = P[p]; y0, y1 = q['rows']; y = np.arange(y0, y1 + .1, (y1 - y0) / max(8, round((y1 - y0) / q.get('step', 10))))
    if 'front' in q: L, R = (f(y) for f in extents(p, 'front'))
    if 'F' in q:
        F = q['F']; a, b = np.interp(y, [r[0] for r in F], [r[1] for r in F]), np.interp(y, [r[0] for r in F], [r[2] for r in F])
        if 'front' in q and F[-1][0] < y1: t = np.clip((y - F[-1][0]) / 40 + 1, 0, 1); L, R = a * (1 - t) + L * t, b * (1 - t) + R * t
        else: L, R = a, b
    ys = lerp(q.get('ys', SAME))(y); A, B = (f(ys if 'side' in q else ys) for f in extents(p, 'side')); ax = q['axis']; ax = lerp(ax)(y) if isinstance(ax, list) else ax
    return y, L, R, ax - B, ax - A   # back and front, forward is positive

ROUND = {'leg': .88, 'torso': .82, 'arm': .95, 'pad': .8}; ROUNDS = {'torso': 96, 'leg': 80, 'arm': 56, 'neck': 40, **globals().get('FINE', {})}
def recipe():
    o = ['# Written by sculpt.py: x to his left, z up, one unit = 100 pixels of the paintings']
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


def soften(N, F, times):
    """Light that glides over a part instead of breaking on every small hollow: each way out leans towards its neighbours."""
    for _ in range(times):
        M = N.copy()
        for i in range(3): np.add.at(M, F[:, i], N[F[:, (i + 1) % 3]] + N[F[:, (i + 2) % 3]])
        N = M / np.maximum(1e-9, np.linalg.norm(M, axis=1))[:, None]
    return N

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
            yy = lerp(q.get({'front': 'yf', 'back': 'yb', 'side': 'ys'}[view], SAME))(low); a, c = (f(yy) for f in extents(n, sheet)); m, h = (a + c) / 2, np.maximum(2, (c - a) / 2 - q.get('inset', 18 if n == 'face' and view == 'front' else 5)); side = view == 'side'; f = -fz if side else (np.arcsin(np.clip(fx, -1, 1)) / (math.pi / 2) if n == 'pad' else fx) * (1 if view == 'front' else -1)
            # Where two pictures meet, both must show the same plate edge: the seam is given by hand on each of them.
            f0, f1 = (-cut, cut) if side or both and not wide else (-1, 1) if wide else (-1, cut) if view == 'front' else (-cut, 1); t = q.get('seam', {}).get('left' if side else view, []); s0, s1 = m + h * f0, m + h * f1
            if t and t[0][1] is not None: s0 = np.interp(py, [r[0] for r in t], [r[1] for r in t])
            if t and t[0][2] is not None: s1 = np.interp(py, [r[0] for r in t], [r[2] for r in t])
            u = np.clip(s0 + (f - f0) / (f1 - f0) * (s1 - s0), m - h, m + h)
            uv[view] = np.c_[yy, u] if q.get('turned') and view == 'side' else np.c_[u, yy]
        push = np.zeros(len(v))
        for view, poly, h in q.get('relief', []):
            key = 'side' if view == 'clean' else view; face = {'front': N0[:, 2], 'back': -N0[:, 2], 'side': N0[:, 0] if not q.get('bothsides') and n not in ('torso', 'head') else np.abs(N0[:, 0])}[key]; face = np.where(fz >= 0 if key == 'front' else fz < 0, 1, 0) if q.get('facing') else face; k = np.clip(inside(poly, *uv[key].T) / 5 + .5, 0, 1) * np.clip((face - .15) / .25, 0, 1); push = np.where(np.abs(k * h) > np.abs(push), k * h, push)
        if 'mould' in q: z = z + q['mould'](*uv['front'].T, d) * np.clip(N0[:, 2] / .35, 0, 1) * (fz > 0)
        side = N0 * [1, .3, 1]; side /= np.maximum(.2, np.linalg.norm(side, axis=1))[:, None]; px, z = px + side[:, 0] * push, z + side[:, 2] * push
        if n == 'arm': Y = armY(py); X = (px - armC(py)) * K + armX(Y); w = chain(Y, [('armL', 9), ('foreL', 1.24), ('handL', .93)])
        elif n == 'leg': Y = legY(py); X = .17 + (px - legC(py)) * K; w = chain(Y, [('legL', 9), ('shinL', .52 * LEGS), ('footL', .11 * LEGS)], .07)
        elif n == 'pad': Y = trunkY(py) + PADY; X = padX(px); w = np.zeros((len(X), 19)); w[:, 5] = w[:, 6] = .5
        else:
            Y = trunkY(py); X = (px - (MID if n in ('face', 'head') else mid)) * K; w = chain(Y, [('chest', 9), ('spine', 1.33), ('hips', 1.14)], .07) if n == 'torso' else chain(Y, [('head', 9), ('neck', 1.72), ('chest', 1.66)], .03) if n == 'neck' else chain(Y, [('head', 9)])
        slim = globals().get('SLIM', {}).get(n)
        if slim: mid = armX(Y) if n == 'arm' else .17 if n == 'leg' else padX(1130) if n == 'pad' else 0; wide, deep = (slim, slim) if np.isscalar(slim) else (lerp([(h, r[i]) for h, *r in slim])(Y / LEGS if n == 'leg' else Y) for i in (0, 1)); X, z = mid + (X - mid) * wide, z * deep  # one figure, or a figure by height
        Q = np.c_[X, Y, z * K]; N = soften(normals(Q, F), F, globals().get('SOFT', {}).get(n, 0)); row = np.abs(py[:, None] - y[None]).argmin(1); C = ROUNDS.get(n, 72); col = np.round(th / (2 * math.pi) * C).astype(int) % C; grid = {}
        for view, t in uv.items():
            g = np.full((len(y), C + 1, 2), np.nan); g[row, col] = t; g[:, C] = g[:, 0]; assert not np.isnan(g).any(), n; grid[view] = g
        pieces.append((Q, F, N, np.c_[col / C, row / (len(y) - 1)], w, n, grid))
        if n in ('arm', 'leg', 'pad'):
            sw = [BONES.index(b[:-1] + {'L': 'R', 'R': 'L'}[b[-1]]) if b[-1] in 'LR' else i for i, b in enumerate(BONES)]; w2 = np.zeros_like(w); w2[:, sw] = w; m = np.array([-1, 1, 1]); pieces.append((Q * m, F[:, ::-1], N * m, np.c_[col / C, row / (len(y) - 1)], w2, n, None))
    return pieces

CELL = {'torso': (0,0,1536,832), 'leg': (1536,0,1024,928), 'arm': (2560,0,512,704), 'head': (0,960,1024,400), 'pad': (1024,960,1024,400), 'face': (2048,960,640,400), 'neck': (2688,960,384,256), 'steel': (2560,704,256,192), 'trim': (2816,704,256,192), 'hair': (2688,1216,256,128), 'palm': (0,1364,512,168), 'finger': (516,1364,512,168), 'handplate': (1032,1364,256,168), 'under': (1292,1364,256,168)}; AW, AH = 3072, 1536
def sheets():
    """The paintings, their colours carried past the outline so that no background shows on an edge."""
    out = {}
    for s in ('front', 'back', 'side', 'clean') + (('bare', 'bareside') if 'BARS' in globals() else ()) + tuple(v for v in IM if v.endswith(('L', 'P')) or v == 'sideR'):
        v = {'clean': 'side', 'bare': 'front', 'bareside': 'side', 'frontL': 'front', 'backL': 'back', 'sideR': 'side', 'frontP': 'front', 'backP': 'back', 'sideP': 'side'}.get(s, s); im = IM[s if s in IM else v].copy(); k = im.shape[1] / W0; m = cv2.erode(MASK[v].astype(np.uint8), np.ones((3, 3))); m = cv2.resize(m, (im.shape[1], im.shape[0]), interpolation=cv2.INTER_NEAREST); S = lambda a: int(round(a * k))
        if s.startswith('bare'):
            hide = np.zeros(m.shape, np.uint8)
            for line in BARS[s]: cv2.polylines(hide, [(np.array(line) * k).astype(np.int32)], False, 255, S(23))
            im = cv2.inpaint(im, hide, 5, cv2.INPAINT_TELEA)
        if s == 'clean':
            # Under the raised arm nobody painted the shirt: carry it up from the waist.
            shirt = im[S(SHIRT[0]):S(SHIRT[1]), S(SHIRT[2]):S(SHIRT[3])]; hole = np.zeros(m.shape, np.uint8); cv2.fillPoly(hole, [(np.array(HOLE) * k).astype(np.int32)], 1); soft = shirt.reshape(-1, 3).mean(0); shirt = (soft + (shirt - soft) * globals().get('FOLDS', 1)).astype(np.uint8) if 'FOLDS' in globals() else shirt; tile = np.vstack([shirt, shirt[::-1]]); tile = np.hstack([tile, tile[:, ::-1]]); big = np.tile(tile, (im.shape[0] // tile.shape[0] + 1, im.shape[1] // tile.shape[1] + 1, 1))[:im.shape[0], :im.shape[1]]; im[hole > 0] = big[hole > 0]; m[hole > 0] = 1
        _, lab = cv2.distanceTransformWithLabels((m == 0).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.where(m > 0); look = np.zeros((lab.max() + 1, 3), np.uint8); look[lab[ys, xs]] = im[ys, xs]; out[s] = (np.where(m[..., None] > 0, im, look[lab]).astype(np.uint8), k)
    return out
BAND = {'arm': 13, 'torso': 7, 'head': 9, 'face': 7, 'leg': 5, **globals().get('SEAMS', {})}
def mend(pic, wt, most, reach):
    """Where two pictures meet, a belt or a hem is not at the same height on both: each slides half the way, less and less over `reach` columns. `most`: rows of slide at the seam."""
    names = list(pic); h, w = pic[names[0]].shape[:2]; own = np.array([wt[v] for v in names]).argmax(0); rows = np.arange(h); slide = {v: np.zeros((h, w), np.float32) for v in names}; D = np.arange(-most, most + 1); half = D / 2
    for x in np.where(own != np.roll(own, 1))[0]:
        a, b = names[own[x - 1]], names[own[x]]; line = lambda v: cv2.GaussianBlur(np.take(pic[v], np.arange(x - 3, x + 4), 1, mode='wrap').mean(1).astype(np.float32)[None], (0, 0), 1.5)[0]; A, B = line(a), line(b); at = lambda L, y: np.stack([np.interp(y, rows, L[:, c]) for c in range(3)], 1)
        # The cheapest slide, row after row: alike colours, no sudden jump, no slide without a reason.
        cost = np.stack([np.abs(at(A, rows - d) - at(B, rows + d)).mean(1) for d in half], 1) + .06 * np.abs(D); best = cost[0].copy(); back = np.zeros((h, len(D)), int); jump = 9 * np.abs(D[:, None] - D[None])
        for y in range(1, h): t = best[None] + jump; back[y] = t.argmin(1); best = t.min(1) + cost[y]
        k = best.argmin(); path = np.zeros(h)
        for y in range(h - 1, -1, -1): path[y] = half[k]; k = back[y][k]
        path = cv2.GaussianBlur(path.astype(np.float32)[None], (0, 0), 5)[0]; far = np.abs((np.arange(w) - x + w / 2) % w - w / 2); fade = np.clip(1 - far / reach, 0, 1); fade = fade ** 2 * (3 - 2 * fade)
        slide[a] -= path[:, None] * fade; slide[b] += path[:, None] * fade
    mx, my = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    for v in names: pic[v] = cv2.remap(pic[v].astype(np.float32), mx, my + slide[v].astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
def unroll(n, grid, sh):
    """One part laid flat like the label of a tin: round it from left to right, top to bottom; the pictures melt into each other."""
    x0, y0, w, h = CELL[n]; q = P[n]; r, c = next(iter(grid.values())).shape[:2]; mx, my = np.meshgrid(np.linspace(0, c - 1, w).astype(np.float32), np.linspace(0, r - 1, h).astype(np.float32)); th = np.linspace(0, 360, w); up, side = 90 - np.abs(th - 90), None
    away = lambda t: np.abs((th - t + 180) % 360 - 180); both = n in ('torso', 'head', 'face'); wide = q.get('sides') is False; half = {'front': (90, 90) if wide else (90, 80) if n == 'face' else (90, 45) if both else (112.5, 67.5), 'back': (270, 90) if wide else (270, 45) if both else (247.5, 67.5)}
    pic, wt = {}, {}
    for v, g in grid.items():
        im, k = sh[('clean' if v == 'side' and q.get('sideview') else v) if not q.get('bare') else {'front': 'bare', 'side': 'bareside'}.get(v, v)]; g = cv2.remap(g.astype(np.float32), mx, my, cv2.INTER_LINEAR); pic[v] = cv2.remap(im, g[..., 0] * k, g[..., 1] * k, cv2.INTER_AREA if False else cv2.INTER_LINEAR).astype(np.float32); band = BAND.get(n, 5)
        # What she wears on one side of her head only: the other side has a picture of its own.
        if v == 'side' and 'sideR' in sh and n in ('head', 'face'): pic[v] = np.where((np.abs(th - 180) < 90)[None, :, None], cv2.remap(sh['sideR'][0], g[..., 0] * k, g[..., 1] * k, cv2.INTER_LINEAR), pic[v]).astype(np.float32)
        # A face belongs to the front picture up to the ears: his profile would add a second eye and a second mouth corner.
        reach = np.where((th > 0) & (th < 180), 10, 45) if n == 'face' else 45
        if v == 'side': d = np.maximum(reach - away(0), reach - away(180) if both else -999); d = np.maximum(d, 60 - away(270)) if n == 'face' else d
        else: m, a = half[v]; d = a - away(m)
        wt[v] = np.clip(.5 + d / (2 * band), 0, 1); wt[v] = wt[v] ** 2 * (3 - 2 * wt[v])
    if n in globals().get('MEND', {}): mend(pic, wt, *MEND[n])
    soft = {v: cv2.GaussianBlur(p, (0, 0), 26) for v, p in pic.items()}; tot = sum(wt.values()) + 1e-6; mean = sum(soft[v] * wt[v][None, :, None] for v in pic) / tot[None, :, None]; out = 0
    for v in pic:
        # Near a seam both pictures lean towards their common tint, away from it each keeps its own.
        near = np.zeros(w)
        for u in pic:
            if u != v: near = np.maximum(near, np.clip(4 * wt[v] * wt[u], 0, 1))
        near = cv2.GaussianBlur(np.tile(near[None].astype(np.float32), (3, 3)), (0, 0), w / 60)[1, w:2 * w]; near = near / max(near.max(), 1e-6)
        out = out + (pic[v] + np.clip(mean - soft[v], -45, 45) * near[None, :, None]) * (wt[v] / tot)[None, :, None]
    if 'shade' in q:  # the bottom of a hollow lies in the dark
        g = cv2.remap(grid['front'].astype(np.float32), mx, my, cv2.INTER_LINEAR); lit = np.where(up > 0, np.clip(-inside(q['shade'], g[..., 0].ravel(), g[..., 1].ravel()).reshape(h, w) / 8 + .5, 0, 1), 1)
        out = out * (.1 + .9 * lit[..., None])
    return np.clip(out, 0, 255).astype(np.uint8)

def tube(path, r, sides=8):
    """A bar through these points, rounded at the corners; a radius per point makes a spike."""
    p = np.array(path, float); t = np.linspace(0, len(p) - 1, (len(p) - 1) * 4 + 1); i = np.minimum(t.astype(int), len(p) - 2); f = (t - i)[:, None]; g = lambda j: p[np.clip(j, 0, len(p) - 1)]
    c = .5 * (2 * g(i) + (g(i + 1) - g(i - 1)) * f + (2 * g(i - 1) - 5 * g(i) + 4 * g(i + 1) - g(i + 2)) * f ** 2 + (3 * g(i) - g(i - 1) - 3 * g(i + 1) + g(i + 2)) * f ** 3)
    d = np.gradient(c, axis=0); d /= np.linalg.norm(d, axis=1)[:, None]
    # The ring is carried from one step to the next: picked afresh each time, it turned over in the bends and pinched the bar shut.
    a = [np.cross(d[0], [0, 0, 1.] if abs(d[0, 2]) < .8 else [0, 1., 0])]
    for u in d[1:]: a.append(a[-1] - u * (a[-1] @ u))
    a = np.array(a); a /= np.linalg.norm(a, axis=1)[:, None]; b = np.cross(d, a); w = np.arange(sides) / sides * 2 * math.pi; n = len(c); rad = np.interp(t, range(len(p)), r) if np.ndim(r) else np.full(n, r)
    ring = a[:, None] * np.cos(w)[None, :, None] + b[:, None] * np.sin(w)[None, :, None]; Q = np.vstack([(c[:, None] + ring * rad[:, None, None]).reshape(-1, 3), c[:1], c[-1:]]); F = []
    for k in range(n - 1):
        for j in range(sides): q0, q1, q2, q3 = k*sides+j, k*sides+(j+1)%sides, (k+1)*sides+j, (k+1)*sides+(j+1)%sides; F += [(q0, q1, q2), (q1, q3, q2)]
    for j in range(sides): F += [(n*sides, (j+1)%sides, j), (n*sides+1, (n-1)*sides+j, (n-1)*sides+(j+1)%sides)]
    U = np.vstack([np.c_[np.tile(np.abs(np.arange(sides) * 2 / sides - 1), n), np.repeat(t / t[-1], sides)], [[.5, 0], [.5, 1]]]); return Q, np.array(F), U
BARLINE = .4  # a thin bar gets a thin contour, or the black would close the gaps between them
def outward(Q, F, N):
    ctr = Q[:-2].reshape(-1, 8, 3).mean(1); return (F[:, ::-1], -N) if (N[:8] * (Q[:8] - ctr[0])).sum() < 0 else (F, N)
def extras(pieces):
    out = []; pads = dict(zip('LR', [p for p in pieces if p[5] == 'pad']))
    # Studs and fins grow out of a shoulder pad, in a direction given for his left one.
    for side, d, length, r, skin, *fin in globals().get('STUDS', []):
        flat, bend = fin or (1, 0); d = np.array(d, float) / np.linalg.norm(d) * [1 if side == 'L' else -1, 1, 1]; V = pads[side][0]; i = ((V - V.mean(0)) / np.ptp(V, axis=0) @ d).argmax(); b = V[i]; o = np.array([bend * np.sign(d[0]), 0, 0])
        Q, F, U = tube([b - d * length * .35, b + d * length * .45 + o * .2, b + d * length + o], [r * 1.15, r * .62, .001]); Q[:, 2] = b[2] + (Q[:, 2] - b[2]) * flat if flat < 1 else Q[:, 2]
        F, N = outward(Q, F, normals(Q, F)); out.append((Q, F, N, U, np.tile(pads[side][4][i], (len(Q), 1)), skin, None))
    # Spikes stand where his picture shows them, square to the plate and leaning up: side, place on his left pad, in front or behind.
    for side, x, y, way in globals().get('SPIKES', []):
        V, N0, m = pads[side][0], pads[side][2], 1 if side == 'L' else -1; i = np.where(V[:, 2] * way > 0, np.hypot(V[:, 0] * m - padX(x), V[:, 1] - trunkY(y) - PADY), 9).argmin(); b = V[i]; d = N0[i] / np.linalg.norm(N0[i]) + [0, .45, 0]; d /= np.linalg.norm(d)
        Q, F, U = tube([b - d * .02, b + d * .028, b + d * .066], [.021, .0125, .001]); F, N = outward(Q, F, normals(Q, F)); out.append((Q, F, N, U, np.tile(pads[side][4][i], (len(Q), 1)), 'steel', None, BARLINE))
    for path, r, *skin in globals().get('TUBES', []):
        W = [((x - MID) * K, float(trunkY(y)), (HEADZ - z) * K) for x, y, z in path]; Q, F, U = tube(W, np.array(r) * K if np.ndim(r) else r * K); N = normals(Q, F); ctr = Q[:-2].reshape(-1, 8, 3).mean(1)
        if (N[:8] * (Q[:8] - ctr[0])).sum() < 0: F = F[:, ::-1]; N = -N
        w = np.zeros((len(Q), 19)); w[:, 4] = 1; out.append((Q, F, N, U, w, skin[0] if skin else 'steel', None, 1 if np.ndim(r) else BARLINE))
    return out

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
    r = subprocess.run(f'npx -y -p sculta-3d@0.6.0 sculta-mcp --root "{HERE}"', shell=True, input='\n'.join(json.dumps({'jsonrpc': '2.0', **m}) for m in msgs) + '\n', capture_output=True, text=True, encoding='utf8', cwd=HERE, timeout=100)
    for l in r.stdout.splitlines()[1:]: print(l[:260])
    print(r.stderr[-300:])
    import glob, shutil
    for f in glob.glob(os.path.join(tmp, '*.png')): shutil.copy(f, dst)
    shutil.rmtree(tmp)

def sign():
    """His name goes on his back; the game says who he is."""
    import retouch as R
    heavy = os.path.basename(FILES['back']).startswith('1-')
    if (BODY or NAME) in ('one', 'anvil_one'): R.lower(IM)
    # A bright patch of the plate was taken for the background: the paint of the letters would run into it.
    if heavy: MASK['back'][540:660, 690:970] = 1
    R.name(IM, WHO, heavy, globals().get('NAMEPLATE'))

def solid_plates(pieces):
    """Plates and hands with a shape of their own, for whoever has them in his marks (plates.py)."""
    if 'PLATES' not in globals(): return pieces
    import plates as S
    out = []; add = lambda q, cell, line, two: out.extend((*b, cell, None, line) for b in ([q, S.mirrored(q, BONES)] if two else [q]))
    for n in dict.fromkeys(p[0] for p in PLATES):
        i = next(i for i, p in enumerate(pieces) if p[5] == n and p[6]); body = pieces[i]; two = n in ('arm', 'leg', 'pad'); laid = []
        for _, cuts, less, h, on in (p for p in PLATES if p[0] == n): m = S.mask(body, P[n].get('sides') is False, cuts, less); laid.append((m, on)); add(S.plate(body, m, h, K, on), n, PLATE_LINE, two)
        if n == 'pad': continue
        pieces[i], under = S.beneath(body, laid, K); under[0][:, 1] -= LIFT * (n == 'leg'); add(under[:5], 'under', 0, two)
        if two: q = S.mirrored((*pieces[i][:4], np.pad(pieces[i][4], ((0, 0), (0, S.WIDE - len(BONES))))), BONES); pieces[i + 1] = (*q, n, None)
    for *q, cell in S.hand(): add(q, cell, .6, True)
    return pieces + out
PLATE_LINE = .7  # the contour of a plate is thinner than the one round the whole man

def main():
    load(sys.argv[2]); globals().get('RETOUCH', lambda *_: None)(IM, sys.argv[2]); sign(); os.makedirs(OUT, exist_ok=True); rec = os.path.join(HERE, NAME + '.sculta'); obj = os.path.join(HERE, NAME + '.obj'); open(rec, 'w').write(recipe())
    r = subprocess.run(f'npx -y sculta-3d@0.6.0 eval --scene --out "{obj}" "{rec}"', shell=True, capture_output=True, text=True, encoding='utf8'); print(r.stdout[-1500:], r.stderr[-500:])
    pos, nor, uv, bi, bw, idx, ink = [], [], [], [], [], [], []; base = 0; solids = read(obj); pieces = bake(solids); pieces = solid_plates(pieces + extras(pieces)); os.remove(obj)
    for p in pieces:
        if p[5] != 'leg': p[0][:, 1] += LIFT
    if len(sys.argv) > 3: preview([p[:2] for p in pieces], [n for n in solids for _ in range(2 if n in ('arm', 'leg', 'pad') else 1)], sys.argv[3])
    # A shoulder pad painted for one side only takes a cell of its own.
    global AH
    sh = sheets(); lone = 'frontL' in sh
    if lone: AH, CELL['padL'] = 1936, (0, 1536, 1024, 400)
    atlas = np.zeros((AH, AW, 3), np.uint8)
    for Q, F, N, U, W, n, grid, *line in pieces:
        line = line or [globals().get('INK', {}).get(n, 1)]  # how thick its black contour is
        x, y, w, h = CELL['padL' if lone and n == 'pad' and grid else n]; c = U[F, 0]; wrap = (c < .25) & (c.max(1) > .75)[:, None] & (n not in ('steel', 'trim', 'hair', 'handplate')) & (line[0] != PLATE_LINE); k, inv = np.unique(F * 2 + wrap, return_inverse=True); v, s = k // 2, k % 2; t = np.c_[(x + 2 + (U[v, 0] + s) * (w - 5)) / AW, 1 - (y + 2 + U[v, 1] * (h - 5)) / AH]
        if n == 'hair': g = np.random.default_rng(6).random((1, w)) * .5 + .6; atlas[y:y + h, x:x + w] = (g[..., None] * np.array([44, 58, 86])).astype(np.uint8)
        if n in ('steel', 'trim'): a = STEEL if n == 'steel' else TRIM; k = sh['front'][1]; atlas[y:y + h, x:x + w] = cv2.resize(sh['front'][0][int(a[0]*k):int(a[1]*k), int(a[2]*k):int(a[3]*k)], (w, h))
        if n in ('palm', 'finger', 'handplate', 'under'): import plates as S; atlas[y:y + h, x:x + w] = S.paint(n, w, h, *sh['front'])
        if grid: atlas[y:y + h, x:x + w] = unroll(n, grid, {**sh, 'front': sh['frontL'], 'back': sh['backL']} if lone and n == 'pad' else sh)
        if grid and lone and n == 'pad': x, y, w, h = CELL[n]; atlas[y:y + h, x:x + w] = unroll(n, grid, {**sh, **{v: sh[v + 'P'] for v in ('front', 'back', 'side') if v + 'P' in sh}})
        pos.append(Q[v]); nor.append(N[v]); ink.append(np.full(len(v), line[0])); uv.append(t); W = np.pad(W, ((0, 0), (0, 23 - W.shape[1]))); o = np.argsort(-W[v], 1)[:, :4]; q = np.take_along_axis(W[v], o, 1); bi.append(o); bw.append(q / q.sum(1, keepdims=True)); idx.append(inv.reshape(-1, 3) + base); base += len(v)
    pos, nor, uv, bi, bw, idx, ink = map(np.concatenate, (pos, nor, uv, bi, bw, idx, ink))
    head = json.dumps({'vertices': int(base), 'triangles': int(len(idx))}).encode().ljust(64)
    raw = os.path.join(HERE, NAME + '.raw')
    with open(raw, 'wb') as f:
        f.write(head)
        for a, t in ((pos, '<f4'), (nor, '<f4'), (uv, '<f4'), (bw, '<f4'), (idx, '<u4'), (ink, '<f4'), (bi, '<u2')): f.write(a.astype(t).tobytes())
    r = subprocess.run(['node', os.path.join(HERE, 'thin.mjs'), raw, os.path.join(HERE if BODY else OUT, NAME + '.bin')], capture_output=True, text=True, encoding='utf8'); print(r.stdout, r.stderr); os.remove(raw)
    # A borrowed body is not written twice, but it has to be the same one.
    if BODY: mine = os.path.join(HERE, NAME + '.bin'); same = open(mine, 'rb').read() == open(os.path.join(OUT, BODY + '.bin'), 'rb').read(); os.remove(mine); os.remove(rec); print('same body as', BODY, same); assert same
    # A club may lay its own colours over the finished painting, and a smaller one saves memory.
    if 'KIT' in globals(): KIT(atlas, CELL)
    if 'SIZE' in globals(): atlas = cv2.resize(atlas, SIZE, interpolation=cv2.INTER_AREA)
    print(base, 'vertices', len(idx), 'triangles', pos.min(0), pos.max(0)); cv2.imencode('.png', atlas)[1].tofile(os.environ['TO']) if NAME.startswith('recruit-') else cv2.imencode('.webp', atlas, [cv2.IMWRITE_WEBP_QUALITY, 90])[1].tofile(os.path.join(OUT, NAME + '.webp'))
main()
