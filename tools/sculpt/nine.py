"""Number 9, sculpted from his painting. Every outline is traced on the picture (in pixels of a 1659 x 2212 view); Sculta
turns outlines into solids; this script bends them round the body, lays the painting on them and ties them to our skeleton.
Run: uv run --with numpy --with pillow --with opencv-python-headless python tools/sculpt/nine.py <painting.jpeg>"""
import json, math, subprocess, sys, os
import numpy as np, cv2
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', '..', 'public', 'sculpt')
BONES = ['hips','spine','chest','neck','head','clavL','armL','foreL','handL','clavR','armR','foreR','handR','legL','shinL','footL','legR','shinR','footR']
K = 0.001226
lerp = lambda pts: (lambda v: np.interp(v, [p[0] for p in pts], [p[1] for p in pts]))
trunkY = lambda y: 1.6 - (y - 660) * K
legY, legC = lerp([(1100,1.05),(1180,.97),(1590,.52),(1930,.13),(2095,0),(2200,-.08)]), lerp([(1180,963),(1480,1010),(1600,1037),(1850,1100),(1960,1125),(2090,1142)])
armY, armC = lerp([(500,1.796),(660,1.6),(940,1.24),(1160,.93),(1340,.735)]), lerp([(700,1135),(900,1186),(940,1200),(1150,1220),(1260,1195)])
armX = lambda Y: np.interp(Y, [.93,1.24,1.6], [.535,.485,.372])
# Lofts: rows (y, left, right), depth as a share of the half-width, forward shift
LOFT = {
 'head': ([(229,800,868),(236,775,900),(250,748,925),(275,725,947),(320,706,963),(360,699,969),(400,694,975),(450,694,975),(490,706,956),(520,738,930),(545,770,902),(565,795,880),(578,812,858)], 1.14, 0.0),
 'neck': ([(540,768,915),(580,765,925),(615,745,945),(650,690,1000)], .85, -.01),
 'torso': ([(622,735,950),(645,650,1025),(690,596,1082),(760,600,1086),(850,628,1066),(950,662,1040),(1020,684,1033),(1080,656,1040),(1150,642,1045),(1200,630,1056),(1270,650,1040),(1325,735,945)], .62, 0.0),
 'belt': ([(1078,640,1052),(1090,634,1058),(1140,632,1060),(1152,638,1054)], .66, 0.0),
 'arm': ([(610,1080,1150),(640,1058,1180),(690,1050,1200),(740,1050,1226),(800,1068,1240),(850,1086,1246),(900,1110,1262),(940,1130,1275),(980,1140,1285),(1030,1138,1292),(1080,1140,1290),(1120,1150,1285),(1160,1162,1280)], 1.0, 0.0),
 'leg': ([(1180,856,1072),(1250,852,1100),(1330,852,1115),(1400,868,1115),(1480,908,1115),(1540,945,1110),(1600,956,1120),(1680,972,1170),(1750,982,1184),(1850,1012,1190),(1930,1046,1200),(1975,1060,1204)], 1.02, 0.0),
}
# Plates: outline, frame, z of the middle, half thickness, how much it bends round the body, bones
PLATE = {
 'cuirass': ([(650,652),(690,628),(745,642),(778,662),(880,662),(915,638),(958,642),(985,680),(1000,780),(1012,835),(1050,895),(1040,960),(990,962),(945,952),(905,915),(870,896),(740,896),(700,915),(668,928),(642,905),(622,850),(610,790),(626,720)], ('mid',812), .1, .125, .13, 'chest'),
 'buckle': ([(735,1090),(850,1086),(857,1165),(735,1165)], ('mid',796), .172, .03, .0, 'hips'),
 'codpiece': ([(722,1170),(865,1166),(868,1210),(842,1305),(797,1332),(755,1290),(727,1215)], ('mid',796), .15, .06, .03, 'hips'),
 'pad': ([(1045,502),(1100,517),(1165,552),(1213,600),(1243,640),(1264,665),(1240,690),(1190,694),(1130,718),(1085,712),(1040,688),(985,662),(968,635),(992,580),(1017,530)], 'pad', 0, .235, .0, 'pad'),
 'pad2': ([(1090,690),(1190,680),(1236,660),(1250,745),(1225,763),(1150,768),(1126,745)], 'pad', 0, .2, .0, 'arm'),
 'hand': ([(1162,1152),(1276,1152),(1282,1200),(1273,1280),(1238,1332),(1170,1342),(1127,1308),(1107,1270),(1122,1222),(1157,1195)], 'arm', .01, .1, .0, 'hand'),
 'thigh': ([(916,1264),(985,1242),(1012,1242),(1046,1330),(1106,1440),(1108,1472),(985,1453),(960,1477),(902,1400),(892,1360),(914,1290)], 'leg', .115, .06, .075, 'leg'),
 'flank': ([(1019,1197),(1036,1187),(1074,1182),(1108,1280),(1128,1400),(1126,1433),(1104,1446),(1058,1400),(1036,1330),(1017,1240)], 'leg', .02, .13, .0, 'leg'),
 'knee': ([(967,1532),(1005,1514),(1085,1510),(1108,1540),(1111,1610),(1090,1648),(1050,1666),(1000,1653),(972,1610),(962,1560)], 'leg', .085, .055, .03, 'knee'),
 'greave': ([(987,1667),(1040,1692),(1085,1692),(1135,1635),(1163,1700),(1178,1780),(1163,1850),(1173,1893),(1110,1903),(1062,1912),(1022,1840),(992,1760)], 'leg', .07, .065, .05, 'shin'),
 'instep': ([(1067,1927),(1110,1907),(1183,1902),(1202,1963),(1150,1958),(1067,1982)], 'leg', .07, .07, .0, 'foot'),
 'boot': ([(1060,1975),(1100,1955),(1198,1960),(1223,2030),(1223,2083),(1150,2097),(1082,2093),(1057,2050)], 'leg', .055, .2, .0, 'foot'),
}

def recipe():
    o = ['# Written by nine.py: x to the right, z up, one unit = 100 pixels of the painting']
    for n, (rows, depth, _) in LOFT.items():
        y0, y1 = rows[0][0], rows[-1][0]; L, R = lerp([(r[0], r[1]) for r in rows]), lerp([(r[0], r[2]) for r in rows]); N = max(6, int((y1 - y0) / (11 if n == 'head' else 20))); secs = []
        for i in range(N, -1, -1):
            y = y0 + (y1 - y0) * i / N; a, b = L(y), R(y); c, r = (a + b) / 200, (b - a) / 200
            secs.append(f"({-y/100:.3f},[" + ','.join(f"({c + r*math.cos(t*math.pi/20):.3f},{r*depth*math.sin(t*math.pi/20):.3f})" for t in range(40)) + '])')
        o.append(f"{n} = loft([{','.join(secs)}], segs={56 if n == 'head' else 40})")
    for n, p in PLATE.items():
        pts = p[0]; area = sum(a[0]*b[1]-b[0]*a[1] for a, b in zip(pts, pts[1:] + pts[:1])); pts = pts if area < 0 else pts[::-1]
        o.append(f"{n} = extrude2d([{','.join(f'({x/100:.2f},{-y/100:.2f})' for x, y in pts)}], -0.3, 0.3) | remesh(voxel_size={0.13 if n in ('cuirass','pad') else 0.1})")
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

def edge(pts, P):
    P = P[:, None, :]; A = np.array(pts, float); B = np.roll(A, -1, 0); d = B - A; t = np.clip(((P - A) * d).sum(-1) / (d * d).sum(-1), 0, 1); return np.sqrt((((A + t[..., None] * d) - P) ** 2).sum(-1)).min(1)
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
        px, py = v[:, 0] * 100, -v[:, 2] * 100 if n in LOFT else -v[:, 1] * 100; z = (-v[:, 1] if n in LOFT else v[:, 2]).copy()
        if n in LOFT:
            rows, depth, fwd = LOFT[n]; mid = lerp([(r[0], (r[1] + r[2]) / 2) for r in rows])(py); Z = z * 100 * K + fwd; u = mid + (px - mid) * .95; hub = mid
            if n == 'arm': Y = armY(py); X = (px - armC(py)) * K + armX(Y); w = chain(Y, [('armL', 9), ('foreL', 1.24), ('handL', .93)])
            elif n == 'leg': Y = legY(py); X = .17 + (px - legC(py)) * K; w = chain(Y, [('legL', 9), ('shinL', .52), ('footL', .11)], .07); Z = Z - .02 * np.exp(-((Y - .33) / .12) ** 2)
            else:
                Y = trunkY(py); X = (px - mid) * K; w = chain(Y, [('chest', 9), ('spine', 1.33), ('hips', 1.14)], .07)
                if n == 'belt': w = chain(Y, [('hips', 9)])
                if n == 'neck': w = chain(Y, [('head', 9), ('neck', 1.72), ('chest', 1.66)], .03)
                if n == 'head':
                    w = chain(Y, [('head', 9)]); front = np.clip(z * 100 * K / .1, 0, 1); f = np.clip(edge([(738,386),(915,386),(919,470),(906,520),(884,545),(778,545),(752,500),(740,450)], np.c_[px, py]) / 16, 0, 1)
                    inside = cv2_in([(738,386),(915,386),(919,470),(906,520),(884,545),(778,545),(752,500),(740,450)], px, py); g = lambda x, y, sx, sy: np.exp(-((px - x) / sx) ** 2 - ((py - y) / sy) ** 2)
                    Z = Z + front * (inside * f * -.036 + .046 * g(826, 462, 17, 24) + .02 * g(826, 430, 13, 26) + .02 * g(826, 392, 70, 10) + .016 * g(826, 505, 42, 18) - .016 * (g(790, 412, 17, 9) + g(868, 412, 17, 9)) + .03 * g(826, 556, 40, 14) + .012 * (g(770, 455, 16, 16) + g(888, 455, 16, 16)))
                    side = np.exp(-((py - 425) / 45) ** 2) * np.exp(-(Z / .07) ** 2); X = X * (1 + .07 * side)
        else:
            pts, frame, zc, T, bend, bone = PLATE[n]; d = edge(pts, np.c_[px, py]); reach = {'pad': 95, 'pad2': 60, 'boot': 60, 'hand': 48, 'cuirass': 60}.get(n, 20); q = np.clip(d / reach, 0, 1); prof = np.sqrt(np.maximum(0, 1 - (1 - q) ** 2)) * .82 + .18; s = np.clip(z / .24, -1, 1)
            cx = (min(p[0] for p in pts) + max(p[0] for p in pts)) / 2; half = (max(p[0] for p in pts) - min(p[0] for p in pts)) / 2; u = cx + (px - cx) * .985; hub = cx
            Z = zc + s * T * prof - bend * ((px - cx) / half) ** 2
            if frame == 'leg':
                Y = legY(py); X = .17 + (px - legC(py)) * K
                if n == 'boot': Z = zc + s * np.maximum(prof, .75) * np.where(s > 0, .21, .13) ; Y = Y * np.where(Z > .1, 1 - .3 * np.clip((Z - .08) / .15, 0, 1) * (Y > .05), 1)
                if n == 'flank': X = X + .015
            elif frame == 'arm': Y = armY(py); X = (px - armC(py)) * K + armX(Y)
            elif frame == 'pad': Y = trunkY(py) + .005; X = (px - 1115) * K * 1.04 + .385
            else: Y = trunkY(py); X = (px - frame[1]) * K
            if n == 'cuirass': Z = Z + np.clip(s, 0, 1) * .03 * (np.exp(-((px - 735) / 70) ** 2 - ((py - 760) / 70) ** 2) + np.exp(-((px - 890) / 70) ** 2 - ((py - 760) / 70) ** 2))
            if bone == 'pad': w = np.zeros((len(X), 19)); w[:, 5] = w[:, 6] = .5
            elif bone == 'knee': w = np.zeros((len(X), 19)); w[:, 13] = .45; w[:, 14] = .55
            else: w = np.zeros((len(X), 19)); w[:, BONES.index(bone if bone in BONES else bone + 'L')] = 1
        P = np.c_[X, Y, Z]; N = normals(P, F); mid = P.mean(0)
        if (N * (P - mid)).sum() < 0: F = F[:, ::-1]; N = -N
        turn = np.clip(1 - np.abs(N[:, 2]), 0, 1); u = hub + (u - hub) * (1 - {'torso': .2, 'head': .08, 'cuirass': .1}.get(n, .3) * turn ** 2); up = np.clip(N[:, 1], 0, 1) ** 2; pv = py + up * {'head': 46, 'pad': 52, 'pad2': 26, 'boot': 20}.get(n, 0) + up * Z * {'head': 170, 'pad': 130}.get(n, 0)
        pieces.append((P, F, N, np.c_[u, pv], w))
        if n in ('arm', 'leg') or (n in PLATE and isinstance(PLATE[n][1], str)):
            sw = [BONES.index(b[:-1] + {'L': 'R', 'R': 'L'}[b[-1]]) if b[-1] in 'LR' else i for i, b in enumerate(BONES)]; w2 = np.zeros_like(w); w2[:, sw] = w; m = np.array([-1, 1, 1]); pieces.append((P * m, F[:, ::-1], N * m, np.c_[u, pv], w2))
    return pieces
def cv2_in(poly, x, y): c = np.array(poly, np.float32); return np.array([cv2.pointPolygonTest(c, (float(a), float(b)), False) > 0 for a, b in zip(x, y)], float)

X0, X1, Y0, Y1 = 600, 1310, 215, 2110
def paint(src):
    im = cv2.imdecode(np.fromfile(src, np.uint8), 1); s = im.shape[1] / 1659; S = lambda v: int(round(v * s))
    # The ball hides his right side: the left side, mirrored, takes its place.
    a, b, c, d = S(560), S(700), S(860), S(1175); im[c:d, a:b] = im[c:d, S(1684) - b:S(1684) - a][:, ::-1]
    back = im.copy(); steel = im[S(262):S(352), S(735):S(935)]; back[S(345):S(600), S(688):S(982)] = cv2.resize(steel, (S(982) - S(688), S(600) - S(345)), interpolation=cv2.INTER_CUBIC)
    mask = np.zeros(im.shape[:2], np.uint8); mask[S(672):S(855), S(722):S(842)] = 255; plate = cv2.inpaint(back, mask, 9, cv2.INPAINT_TELEA); noise = im[S(690):S(690) + (S(855) - S(672)), S(872):S(872) + (S(842) - S(722))].astype(float); noise -= cv2.GaussianBlur(noise, (0, 0), 14)
    r = plate[S(672):S(855), S(722):S(842)].astype(float) + noise; plate[S(672):S(855), S(722):S(842)] = np.clip(r, 0, 255); back = plate
    digit = im[S(672):S(855), S(722):S(842)]; g = cv2.cvtColor(digit, cv2.COLOR_BGR2LAB).astype(float); m = np.clip((g[..., 0] - 165) / 25, 0, 1) * np.clip((g[..., 2] - 128) / 6, 0, 1); m = cv2.GaussianBlur(m, (0, 0), 1)[..., None]; x, y = S(812) - digit.shape[1] // 2, S(700); t = back[y:y + digit.shape[0], x:x + digit.shape[1]]; t[:] = t * (1 - m) + digit * m
    # Seen from behind the picture is mirrored, so the digit is painted backwards; the belt runs on where the buckle was.
    t[:] = t[:, ::-1].copy(); bx = S(868), S(925); belt = im[S(1084):S(1168), bx[0]:bx[1]]; back[S(1084):S(1168), S(728):S(864)] = cv2.resize(belt, (S(864) - S(728), S(1168) - S(1084)), interpolation=cv2.INTER_CUBIC)
    crop = lambda i: cv2.resize(i[S(Y0):S(Y1), S(X0):S(X1)], (768, 2048), interpolation=cv2.INTER_AREA)
    cv2.imencode('.webp', np.hstack([crop(im), crop(back)]), [cv2.IMWRITE_WEBP_QUALITY, 88])[1].tofile(os.path.join(OUT, 'nine.webp'))

TINT = {'head': (.42,.43,.45), 'neck': (.72,.45,.3), 'torso': (.13,.14,.18), 'belt': (.3,.2,.14), 'arm': (.72,.45,.3), 'leg': (.13,.14,.18), 'cuirass': (.5,.5,.5), 'buckle': (.78,.74,.65), 'hand': (.25,.19,.15), 'knee': (.78,.74,.65), 'boot': (.27,.2,.16)}
def preview(pieces, names, dst):
    # The assembled figure, shown by Sculta's own renderer.
    tmp = os.path.join(HERE, 'tmp'); os.makedirs(tmp, exist_ok=True); lines = []
    for i, (n, (P, F, *_)) in enumerate(zip(names, pieces)):
        with open(os.path.join(tmp, f'{i}.obj'), 'w') as f: f.writelines([f'v {a:.5f} {-c:.5f} {b:.5f}\n' for a, b, c in P] + [f'f {a+1} {b+1} {c+1}\n' for a, b, c in F])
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
    os.makedirs(OUT, exist_ok=True); rec = os.path.join(HERE, 'nine.sculta'); obj = os.path.join(HERE, 'nine.obj'); open(rec, 'w').write(recipe())
    r = subprocess.run(f'npx -y sculta-3d@0.4.7 eval --scene --out "{obj}" "{rec}"', shell=True, capture_output=True, text=True, encoding='utf8'); print(r.stdout[-1500:], r.stderr[-800:])
    pos, nor, uv, bi, bw, idx = [], [], [], [], [], []; base = 0; solids = read(obj); pieces = bake(solids)
    if len(sys.argv) > 2: preview(pieces, [n for n in solids for _ in range(2 if n in ('arm', 'leg') or (n in PLATE and isinstance(PLATE[n][1], str)) else 1)], sys.argv[2])
    for P, F, N, U, W in pieces:
        fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); rear = (fn[:, 2] < 0).astype(int); key = F * 2 + rear[:, None]; k, inv = np.unique(key, return_inverse=True); v, side = k // 2, k % 2
        pos.append(P[v]); nor.append(N[v]); u = np.clip((U[v, 0] - X0) / (X1 - X0), .004, .996); uv.append(np.c_[(u + side) / 2, 1 - np.clip((U[v, 1] - Y0) / (Y1 - Y0), .002, .998)])
        o = np.argsort(-W[v], 1)[:, :4]; q = np.take_along_axis(W[v], o, 1); bi.append(o); bw.append(q / q.sum(1, keepdims=True)); idx.append(inv.reshape(-1, 3) + base); base += len(v)
    cat = np.concatenate; pos, nor, uv, bi, bw, idx = map(cat, (pos, nor, uv, bi, bw, idx))
    head = json.dumps({'vertices': int(base), 'triangles': int(len(idx))}).encode().ljust(64)
    with open(os.path.join(OUT, 'nine.bin'), 'wb') as f:
        f.write(head)
        for a, t in ((pos, '<f4'), (nor, '<f4'), (uv, '<f4'), (bw, '<f4'), (idx, '<u4'), (bi, '<u2')): f.write(a.astype(t).tobytes())
    print(base, 'vertices', len(idx), 'triangles', pos.min(0), pos.max(0)); paint(sys.argv[1]); os.remove(obj)
main()
