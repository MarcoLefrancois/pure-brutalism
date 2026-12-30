"""Real plates and real hands. A relief only swells the skin; here each plate is a solid of its own, laid over the body, with a bevelled edge,
and it follows one bone instead of bending with the skin. Its paint is the one of the body right under it. Pixels are those of the pictures."""
import math
import numpy as np
from scipy.spatial import Delaunay
from shapely.geometry import Polygon
from shapely import contains_xy
FINGERS = {'L': (19, 20), 'R': (21, 22)}  # after the 19 bones of the body: the knuckles, then the middle joints (src/game/figure.ts)
WIDE = 23

def ring(poly, step):
    """The outline, a point every few pixels, its corners kept."""
    out = []; c = list(poly.exterior.coords)[:-1]
    for a, b in zip(c, c[1:] + c[:1]):
        a, b = np.array(a), np.array(b); n = max(1, round(np.linalg.norm(b - a) / step)); out += [a + (b - a) * i / n for i in range(n)]
    return np.array(out)
def inward(r, by):
    a, b = np.roll(r, 1, 0), np.roll(r, -1, 0); t = lambda v: v / np.maximum(1e-6, np.linalg.norm(v, axis=1))[:, None]
    d = t(r - a); e = t(b - r); n = t(np.c_[-d[:, 1], d[:, 0]] + np.c_[-e[:, 1], e[:, 0]]); m = np.maximum(.5, (n * np.c_[-d[:, 1], d[:, 0]]).sum(1)); return r + n * (by / m)[:, None]

def sheet(piece):
    """The surface of a part laid flat: places, ways out and the pixels each picture has there, by row and by turn."""
    Q, F, N, U, W, name, grid = piece[:7]; g = next(iter(grid.values())); rows, cols = g.shape[0] - 1, g.shape[1] - 1
    r, c = np.round(U[:, 1] * rows).astype(int), np.round(U[:, 0] * cols).astype(int); S = np.zeros((rows + 1, cols + 1, 6)); S[r, c] = np.c_[Q, N]; S[:, cols] = S[:, 0]; return S, r, c
def shows(name, wide, th):
    """Which picture paints each side of a part, as unroll() of sculpt.py melts them: degrees, 0 on his left, 90 in front."""
    away = lambda t: np.abs((th - t + 180) % 360 - 180); both = name in ('torso', 'head', 'face')
    f, b = ((90, 90), (270, 90)) if wide else ((90, 45), (270, 45)) if both else ((112.5, 67.5), (247.5, 67.5)); return {'front': away(f[0]) <= f[1], 'back': away(b[0]) <= b[1], 'side': (away(0) <= 45) | (both & (away(180) <= 45))}
FINE = 4
def mask(piece, wide, cuts, less=()):
    """Where a plate lies on the flat surface: inside its outline on the picture that paints that side."""
    import cv2
    name, grid = piece[5], piece[6]; rows, cols = (n - 1 for n in next(iter(grid.values())).shape[:2]); w, h = cols * FINE, rows * FINE + 1; mx, my = np.meshgrid(np.arange(w, dtype=np.float32) / FINE, np.arange(h, dtype=np.float32) / FINE); see = shows(name, wide, np.arange(w) / w * 360); out = np.zeros((h, w), np.float32)
    for sign, some in ((1, cuts), (0, less)):
        for view, poly in some:
            g = cv2.remap(grid[view].astype(np.float32), mx, my, cv2.INTER_LINEAR); hit = contains_xy(Polygon(poly).buffer(0), g[..., 0].ravel(), g[..., 1].ravel()).reshape(h, w) & see[view][None]; out[hit] = sign
    big = cv2.GaussianBlur(np.tile(out, (1, 3)), (0, 0), 1.6)[:, w:2 * w]; m = (big > .5).astype(np.uint8)
    # One plate is one piece: crumbs left elsewhere by the edge of a picture would move with the wrong bone.
    n, lab, st, _ = cv2.connectedComponentsWithStats(np.hstack([m, m])); pick = 1 + int(st[1:, 4].argmax()); one = lab == pick; return (one[:, :w] | one[:, w:]).astype(np.uint8)
def plate(piece, m, h, K, bones, bevel=6, step=9):
    """One solid over the surface of a part, wherever `m` says. `h`: how thick, in pixels. `bones`: {index: weight}."""
    import cv2
    S, *_ = sheet(piece); rows, cols = S.shape[0] - 1, S.shape[1] - 1; high, turn = m.shape; two = np.hstack([m, m]); n, lab, st, _ = cv2.connectedComponentsWithStats(two)
    pick = max(range(1, n), key=lambda i: (st[i, 0] < turn) * st[i, 4]); one = (lab == pick).astype(np.uint8); round_ = st[pick, 2] >= turn
    if round_: one[:, turn:] = 0
    one = cv2.copyMakeBorder(one, 1, 1, 1, 1, cv2.BORDER_CONSTANT); line = max(cv2.findContours(one, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)[:, 0] - 1
    # From cells of the sheet to pixels of the pictures: how wide one turn is there, and how far apart the rows are.
    rr = np.unique(np.clip(line[:, 1] // FINE, 0, rows)); lap = np.linalg.norm(np.diff(S[rr, :, :3], axis=1), axis=2).sum(1).mean() / K / turn; fall = np.linalg.norm(np.diff(S[..., :3], axis=0), axis=2).mean() / K / FINE; size = np.array([lap, fall])
    p = Polygon(line * size).buffer(0); p = max(p.geoms, key=lambda a: a.area) if p.geom_type != 'Polygon' else p; p = Polygon(p.exterior).simplify(2.2); p = Polygon(list(p.exterior.coords)[::1 if p.exterior.is_ccw else -1]).buffer(0); p = Polygon(list(p.exterior.coords)[::1 if p.exterior.is_ccw else -1])
    def on(xy):
        c = xy / size / FINE; u = c[:, 0] / cols; x, y = c[:, 0] % cols, np.clip(c[:, 1], 0, rows); i, j = np.minimum(y.astype(int), rows - 1), np.minimum(x.astype(int), cols - 1); f, g = (y - i)[:, None], (x - j)[:, None]
        v = (S[i, j] * (1 - g) + S[i, j + 1] * g) * (1 - f) + (S[i + 1, j] * (1 - g) + S[i + 1, j + 1] * g) * f; return np.c_[v, u, np.clip(c[:, 1] / rows, 0, 1)]
    edge = ring(p, step); lip = inward(edge, bevel); top = Polygon(lip).buffer(0); m = len(edge)
    x0, y0, x1, y1 = top.bounds; mx, my = np.meshgrid(np.arange(x0, x1, step * 1.5), np.arange(y0, y1, step * 1.5)); inner = np.c_[mx.ravel(), my.ravel()]; core = top.buffer(-step * .8); inner = inner[contains_xy(core, inner[:, 0], inner[:, 1])]
    flat = np.vstack([lip, inner]); T = Delaunay(flat).simplices; mid = flat[T].mean(1); T = T[contains_xy(top, mid[:, 0], mid[:, 1])]; unit = lambda v: v / np.maximum(1e-9, np.linalg.norm(v, axis=1))[:, None]
    V, A, B, count = [], [], [], 0
    def lay(xy, lift, normal=None):
        nonlocal count
        v = on(xy); nn = unit(v[:, 3:6]); V.append(v[:, :3] + nn * lift * K); A.append(nn if normal is None else normal); B.append(v[:, 6:8]); count += len(xy); return count - len(xy)
    faces = [T + lay(flat, h)]; base = on(edge); nn = unit(base[:, 3:6]); out = unit(np.cross(nn, np.roll(base[:, :3], -1, 0) - np.roll(base[:, :3], 1, 0))); out *= np.where(((out * (base[:, :3] - on(lip)[:, :3])).sum(1)).sum() < 0, -1, 1)
    # Bevel and wall share one way out: two would tear the black contour open along the edge.
    slope = unit(nn * .8 + out); i = np.arange(m); j = (i + 1) % m; quads = lambda s, t: np.vstack([np.c_[s + i, t + i, t + j], np.c_[s + i, t + j, s + j]])
    s = lay(lip, h, unit(nn * 1.6 + out)); t = lay(edge, h - bevel * .8, slope); d = lay(edge, -6, slope); faces += [quads(s, t), quads(t, d)]
    V, A, B, F2 = np.vstack(V), np.vstack(A), np.vstack(B), np.vstack(faces); turned = (np.cross(V[F2[:, 1]] - V[F2[:, 0]], V[F2[:, 2]] - V[F2[:, 0]]) * A[F2].mean(1)).sum(1) < 0; F2[turned] = F2[turned][:, ::-1]
    X, F2 = split(np.c_[V, A, B], F2); w = np.zeros((len(X), WIDE))
    w[:] = carried(piece, bones, X[:, 7])
    return X[:, :3], F2, unit(X[:, 3:6]), X[:, 6:8], w

def carried(piece, bones, v):
    """What a plate hangs on, at these heights of the label. One bone: stiff. Two: half of it follows the skin over the joint. None: as the whole part."""
    W = np.pad(piece[4], ((0, 0), (0, WIDE - piece[4].shape[1]))); w = np.zeros((len(v), WIDE))
    if not bones: w[:] = W[0]; return w
    for b, k in bones.items(): w[:, b] = k
    if len(bones) == 1: return w
    h, first = np.unique(np.round(piece[3][:, 1], 5), return_index=True); return (w + np.stack([np.interp(v, h, W[first, b]) for b in range(WIDE)], 1)) / 2

def beneath(piece, laid, K, sink=6, joint=10):
    """What a plate hides is dark cloth, a little lower, on the skin's own bones so that nothing tears. Under a plate that rides a joint the cloth shows past the edge, or the painted plate would peep out when the leg folds. `laid`: each mask with its bones."""
    import cv2
    Q, F, N, U, W, name, grid = piece[:7]; _, r, c = sheet(piece); W2 = np.pad(W, ((0, 0), (0, WIDE - W.shape[1]))); own = np.zeros(len(Q), int); low = np.zeros(len(Q))
    for k, (m, bones) in enumerate(laid, 1):
        turn = m.shape[1]; deep = (cv2.erode if len(bones) == 1 else cv2.dilate)(np.tile(m, (1, 3)), np.ones((9, 9)))[:, turn:2 * turn]; h = deep[r * FINE, (c * FINE) % turn] > 0; own[h] = k; low[h] = sink if len(bones) == 1 else joint
    # A triangle between two plates belongs to neither: carried by both, it would be stretched over them.
    f = (own[F] > 0).all(1) & (own[F] == own[F][:, :1]).all(1); keep = np.unique(F[f]); at = np.zeros(len(Q), int); at[keep] = np.arange(len(keep)); Q = Q - N * (low * K)[:, None]
    return (Q, F[~f], *piece[2:]), (Q[keep], at[F[f]], N[keep], U[keep], W2[keep], 'under', None)

def split(X, F):
    """Cuts the triangles that lie across the seam of the label, and brings what is past it back to its start."""
    X = list(X); out = []; cut = {}; low = {}
    def cross(a, b):
        k = (min(a, b), max(a, b))
        if k not in cut: t = (1 - X[a][6]) / (X[b][6] - X[a][6]); v = X[a] + (X[b] - X[a]) * t; v[6] = 1; cut[k] = len(X); X.append(v)
        return cut[k]
    def back(i):
        if i not in low: v = X[i].copy(); v[6] -= 1; low[i] = len(X); X.append(v)
        return low[i]
    for f in F:
        s = [X[i][6] > 1 + 1e-9 for i in f]
        if not any(s): out.append(list(f)); continue
        if all(s): out.append([back(i) for i in f]); continue
        for want in (False, True):
            poly = []
            for k in range(3):
                a, b = f[k], f[(k + 1) % 3]
                if s[k] == want: poly.append(a)
                if s[k] != s[(k + 1) % 3]: poly.append(cross(a, b))
            poly = [back(i) for i in poly] if want else poly; out += [[poly[0], poly[k], poly[k + 1]] for k in range(1, len(poly) - 1)]
    return np.array(X), np.array(out)

def mirrored(p, bones):
    Q, F, N, U, W = p; m = np.array([-1, 1, 1]); w = np.zeros_like(W); names = list(bones) + ['gripL', 'tipL', 'gripR', 'tipR']
    w[:, [names.index(b[:-1] + {'L': 'R', 'R': 'L'}[b[-1]]) if b[-1] in 'LR' else i for i, b in enumerate(names)]] = W; return Q * m, F[:, ::-1], N * m, U, w

def solid(rings, U):
    """A closed skin over a row of rings, each with the same number of points."""
    R = np.array(rings); n, s = R.shape[:2]; V = np.vstack([R.reshape(-1, 3), R[0].mean(0), R[-1].mean(0)]); F = []
    for k in range(n - 1):
        for j in range(s): a, b, c, d = k*s+j, k*s+(j+1)%s, (k+1)*s+j, (k+1)*s+(j+1)%s; F += [(a, b, c), (b, d, c)]
    for j in range(s): F += [(n*s, (j+1)%s, j), (n*s+1, (n-1)*s+j, (n-1)*s+(j+1)%s)]
    F = np.array(F); N = np.zeros_like(V); f = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
    for i in range(3): np.add.at(N, F[:, i], f)
    if (N * (V - V.mean(0))).sum() < 0: F, N = F[:, ::-1], -N
    return V, F, N / np.maximum(1e-12, np.linalg.norm(N, axis=1))[:, None], U

# His left hand, hanging: the back of it looks ahead, the palm behind, the thumb towards the body. Metres on the first skeleton.
WRIST, KNUCKLE, MIDDLE = .925, .785, .712
def hand():
    parts = []; th = np.linspace(0, 2 * math.pi, 20, endpoint=False); sq = lambda c, e: np.sign(c) * np.abs(c) ** e
    cx = lambda y: np.interp(y, [.77, .93], [.548, .540])
    # Palm: narrow at the wrist, broad and thick at the knuckles.
    ys = np.array([.945, .925, .90, .875, .845, .815, .79, .772, .764]); wx = np.array([.052, .056, .066, .078, .086, .089, .088, .082, .066]); wz = np.array([.046, .046, .043, .042, .042, .042, .040, .033, .020])
    rings = [np.c_[cx(y) + a * sq(np.cos(th), .7), np.full(20, y), .004 + b * sq(np.sin(th), .8)] for y, a, b in zip(ys, wx, wz)]
    lab = np.vstack([np.c_[np.tile(np.arange(20) / 20, len(ys)), np.repeat(np.linspace(0, 1, len(ys)), 20)], [[.5, 0], [.5, 1]]]); V, F, N, U = solid(rings, lab); w = np.zeros((len(V), WIDE)); k = np.clip((V[:, 1] - .905) / .04, 0, 1); w[:, 7], w[:, 8] = k, 1 - k; parts.append((V, F, N, U, w, 'palm'))
    def finger(path, r, weigh, cell):
        p = np.array(path, float); t = np.linspace(0, len(p) - 1, (len(p) - 1) * 3 + 1); c = np.c_[[np.interp(t, range(len(p)), p[:, i]) for i in range(3)]].T; rad = np.interp(t, range(len(p)), r); d = np.gradient(c, axis=0); d /= np.linalg.norm(d, axis=1)[:, None]
        tip = [(c[-1] + d[-1] * rad[-1] * a, rad[-1] * b) for a, b in ((.45, .85), (.8, .5))]; c = np.vstack([c, [a for a, _ in tip]]); rad = np.r_[rad, [b for _, b in tip]]; d = np.vstack([d, d[-1:], d[-1:]]); s = 10; a = np.arange(s) / s * 2 * math.pi
        x = np.cross(d, [0, 0, 1.]); x /= np.linalg.norm(x, axis=1)[:, None]; z = np.cross(x, d); rings = c[:, None] + rad[:, None, None] * (x[:, None] * np.cos(a)[None, :, None] + z[:, None] * np.sin(a)[None, :, None] * .95); n = len(c)
        V, F, N, U = solid(rings, np.vstack([np.c_[np.tile(np.arange(s) / s, n), np.repeat(np.linspace(0, 1, n), s)], [[.5, 0], [.5, 1]]])); w = weigh(V); parts.append((V, F, N, U, w, cell))
    def curls(V):
        w = np.zeros((len(V), WIDE)); y = V[:, 1]; a = np.clip((KNUCKLE + .012 - y) / .024, 0, 1); b = np.clip((MIDDLE + .012 - y) / .024, 0, 1); w[:, 8], w[:, 19], w[:, 20] = 1 - a, a * (1 - b), a * b; return w
    # Index beside the thumb, so on the inner side.
    for i, (long, r) in enumerate(((.93, .0225), (1.05, .0235), (1., .0225), (.80, .020))):
        x = .548 + (i - 1.5) * .0435; out = (i - 1.5) * .013; L = .158 * long
        finger([(x, .80, .008), (x + out * .15, KNUCKLE - .005, .008), (x + out * .5, MIDDLE, .004), (x + out * .8, MIDDLE - (L - .073) * .55, -.004), (x + out, KNUCKLE - L, -.012)], [r * 1.05, r * 1.1, r * 1.03, r * .95, r * .85], curls, 'finger')
    def still(V): w = np.zeros((len(V), WIDE)); w[:, 8] = 1; return w
    finger([(.505, .885, -.004), (.462, .845, -.016), (.436, .802, -.030), (.426, .762, -.042)], [.030, .030, .026, .022], still, 'finger')
    # The plate on the back of the glove: a shallow box with bevelled edges.
    def slab(y0, y1, half, z, thick, cell):
        c = .552; f = lambda s, zz: np.array([(c - half + s, y1 - s, zz), (c + half - s, y1 - s, zz), (c + half * .92 - s, y0 + s, zz), (c - half * .92 + s, y0 + s, zz)]); lay = [f(0, z - .03), f(0, z + thick * .5), f(.007, z + thick)]; V, F, N = [], [], []; n = 0
        for a, b in zip(lay, lay[1:]):
            for j in range(4): q = np.array([a[j], a[(j+1)%4], b[(j+1)%4], b[j]]); v = np.cross(q[1] - q[0], q[3] - q[0]); v /= np.linalg.norm(v); v = v if v @ (q.mean(0) - [c, (y0+y1)/2, z - .03]) > 0 else -v; F += [(n, n+1, n+2), (n, n+2, n+3)]; V += list(q); N += [v] * 4; n += 4
        V += list(lay[-1]); N += [(0, 0, 1.)] * 4; F += [(n, n+1, n+2), (n, n+2, n+3)]; V, F, N = np.array(V), np.array(F), np.array(N); bad = (np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]) * N[F[:, 0]]).sum(1) < 0; F[bad] = F[bad][:, ::-1]
        w = np.zeros((len(V), WIDE)); w[:, 8] = 1; parts.append((V, F, N, np.c_[(V[:, 0] - c) / half / 2 + .5, (y1 - V[:, 1]) / (y1 - y0)].clip(0, 1), w, cell))
    slab(.806, .898, .068, .046, .016, 'handplate')
    return parts

def paint(cell, w, h, pic, k):
    """What the hand wears: a leather glove cut at the middle joint, skin past it. `pic`: his front picture, `k`: its scale."""
    rng = np.random.default_rng(9); import cv2
    y = np.linspace(0, 1, h)[:, None]; x = np.linspace(0, 1, w)[None]; cloud = cv2.resize(rng.random((7, 9)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC) - .5; grain = cv2.GaussianBlur(rng.random((h, w)).astype(np.float32), (0, 0), 1.2) - .5
    leather, skin, ink = np.array([34, 44, 56.]), np.array([84, 124, 190.]), np.array([12, 11, 12.]); back = np.sin(x * 2 * math.pi)  # 1 on the back of the hand
    if cell == 'under': return np.clip(np.array([34, 27, 26.]) * (1 + .5 * cloud + .5 * grain)[..., None], 0, 255).astype(np.uint8)
    if cell == 'handplate': a = np.float32([(1331, 1262), (1378, 1262), (1378, 1330), (1331, 1330)]) * k; return cv2.warpPerspective(pic, cv2.getPerspectiveTransform(a, np.float32([(0, 0), (w, 0), (w, h), (0, h)])), (w, h), flags=cv2.INTER_AREA)
    lit = (.8 + .28 * back + .35 * cloud + .5 * grain)[..., None]
    if cell == 'palm':
        out = leather * 1.15 * lit; line = lambda d, t: np.clip(1 - np.abs(d) / t, 0, 1)[..., None]; out = out * (1 - .75 * line(y - .27, .018)) * (1 - .6 * line(y - .84, .02)); strap = ((y > .08) & (y < .25))[..., None]; out = np.where(strap, np.array([70, 62, 52.]) * lit, out)
    else:
        glove = y < .46; out = np.where(glove[..., None], leather * 1.1 * lit, skin * (lit * .92 + .06)); near = lambda d, t: np.clip(1 - np.abs(d) / t, 0, 1)[..., None]
        out = out * (1 - .9 * near(y - .46, .022)) * (1 - .5 * near(y - .70, .012) * np.clip(back, 0, 1)[..., None]); stud = np.clip(1.25 - np.hypot((x - .25) * 3.4, (y - .20) * 5) / .32, 0, 1)[..., None]; out = out * (1 - np.clip(stud * 3, 0, 1)) + np.array([150, 152, 156.]) * np.clip(stud * 3, 0, 1) * (.55 + .6 * stud)
        nail = np.clip(1.4 - np.hypot((x - .25) * 5, (y - .90) * 11), 0, 1)[..., None]; out = out * (1 - .4 * nail) + np.array([150, 178, 222.]) * .4 * nail; out = out * np.where(np.abs(np.hypot((x - .25) * 5, (y - .90) * 11) - .9)[..., None] < .12, .55, 1)
    return np.clip(out, 0, 255).astype(np.uint8)
