"""Receives the pictures of /bake16.html and makes the sheets of both flat games: public/retro16 (24 dots to the metre, 64 colours a man,
each pose cut to its outline) and public/retro (12 dots, sixteen colours for everybody, a plain grid). Also paints the concrete floor of both.
Run from the root: python tools/retro/sprites16.py, then open /bake16.html?to=http://127.0.0.1:5290 on the dev server (needs Pillow and numpy).
With `plain`, and `&plain` in that address: the 8-bit sheets alone, four times fewer pictures; those of 16 bits stay as they are."""
import io, json, os, sys
from http.server import BaseHTTPRequestHandler, HTTPServer
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

FINE, PLAIN, SHRINK, CELL, WIDE = 'public/retro16', 'public/retro', 3, 120, 1024
for d in (FINE, PLAIN): os.makedirs(d, exist_ok=True)
fine, plain, book = {}, {}, {}
if os.path.exists(f'{FINE}/sheets.json'): book = json.load(open(f'{FINE}/sheets.json'))
LINE, ALONE = (11, 11, 14), 'plain' in sys.argv
STEADY = [LINE, (44, 42, 46), (86, 92, 100), (138, 146, 154), (196, 204, 210), (92, 62, 44), (196, 172, 132), (186, 126, 90), (120, 80, 58), (61, 54, 51)]
SIXTEEN = {}
def suit(club, main, eyes, ink):
    """Sixteen colours a club: ten for everybody, four shades of its paint, its eyes and its numbers."""
    rgb = lambda c: np.array([c >> 16, c >> 8 & 255, c & 255], float); m = rgb(main)
    SIXTEEN[club] = np.clip(np.array(STEADY + [m * 0.42, m * 0.66, m * 0.86, m * 1.08, rgb(eyes), rgb(ink)]), 0, 255).astype('uint8')
GRID = [f'run{i}' for i in range(8)] + ['stand0', 'tackle2', 'down4', 'slide1', 'left2', 'right2', 'cock2', 'throw1']

def small(px, n):
    """Averages n by n, colours weighed by how solid they are, with a black line outside."""
    h, w = px.shape[0] // n, px.shape[1] // n; a = px[..., 3:] / 255
    mean = lambda x: x.reshape(h, n, w, n, -1).mean((1, 3)); al = mean(a); rgb = mean(px[..., :3] * a) / np.maximum(al, 1e-3)
    solid = al[..., 0] > 0.45; p = np.pad(solid, 1); line = (p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]) & ~solid
    rgb[line] = LINE; return np.dstack([rgb, (solid | line) * 255]).astype('uint8')

def sixteen(px, tones):
    d = ((px[..., None, :3].astype(int) - tones[None, None].astype(int)) ** 2 * (3, 4, 2)).sum(-1); out = px.copy(); out[..., :3] = tones[d.argmin(-1)]; return out

def honest(dots, px, tones, n=6):
    """Steel beside orange paint averages to the colour of skin: a dot only keeps a skin tone (5 to 8) when there is some under it, else it takes the tone it covers most."""
    near = lambda c: ((c[..., None, :].astype(int) - tones.astype(int)) ** 2 * (3, 4, 2)).sum(-1).argmin(-1)
    warm = np.isin(near(dots[..., :3]), (5, 6, 7, 8)) & (dots[..., 3] > 0); ys, xs = np.where(warm)
    if not len(ys): return dots
    h, w = dots.shape[:2]; under = px[:h * n, :w * n].reshape(h, n, w, n, 4).transpose(0, 2, 1, 3, 4)[ys, xs].reshape(len(ys), n * n, 4)
    votes = np.stack([((near(under[..., :3]) == t) & (under[..., 3] > 127)).sum(1) for t in range(16)], 1); false = votes[:, 5:9].sum(1) < 0.2 * votes.sum(1)
    # A stroke of a number is thinner than a dot: a third of one is enough for it, and a fifth, for a light number, leaves pale steel at its edge. The black lines do not win a dot that was a mix of two paints.
    ink, edge = votes[:, 15] * 3 >= votes.sum(1), (votes[:, 15] * 5 >= votes.sum(1)) & (int(tones[15].sum()) > 450)
    votes[:, [0, 5, 6, 7, 8]] = 0; false &= votes.sum(1) > 0; out = dots.copy(); out[ys[false], xs[false], :3] = tones[np.where(ink, 15, np.where(edge, 4, votes.argmax(1)))[false]]; return out

def save(sheet, path, colours):
    solid = sheet[..., 3] > 0; flat = sheet[..., :3].copy(); flat[~solid] = LINE
    few = Image.fromarray(flat).quantize(colours, dither=Image.Dither.NONE); pal = few.getpalette()[:colours * 3]; idx = np.asarray(few).copy(); idx[~solid] = 255
    im = Image.fromarray(idx, 'P'); im.putpalette(pal + [0] * (768 - len(pal))); im.save(path, transparency=255, optimize=True)

def pack(man):
    if not ALONE: cut(man)
    if man != 'things':
        cells, grid = plain.pop(man), np.zeros((16 * 60, 16 * 60, 4), 'uint8')
        for i, pose in enumerate(GRID):
            for way in range(16): grid[way * 60:way * 60 + 60, i * 60:i * 60 + 60] = cells.get((pose, way), cells.get((pose, way // 2)) if (pose, 8) not in cells else None)
        save(grid, f'{PLAIN}/{man}.png', 16)
    print(man, flush=True)

def cut(man):
    parts = []
    for (pose, way), px in fine.pop(man).items():
        ys, xs = np.where(px[..., 3]); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        parts.append((pose, way, px[y0:y1, x0:x1], int(x0) - CELL // 2, int(y0) - CELL // 2))
    parts.sort(key=lambda p: -p[2].shape[0]); x = y = tall = 0; where, spots = {}, []
    for pose, way, px, ox, oy in parts:
        h, w = px.shape[:2]
        if x + w > WIDE: x, y, tall = 0, y + tall, 0
        where.setdefault(pose, {})[way] = [x, y, w, h, ox, oy]; spots.append((x, y, px)); x += w; tall = max(tall, h)
    sheet = np.zeros((y + tall, WIDE, 4), 'uint8')
    for x, y, px in spots: sheet[y:y + px.shape[0], x:x + px.shape[1]] = px
    save(sheet, f'{FINE}/{man}.png', 64); book[man] = {pose: [w[k] for k in sorted(w)] for pose, w in where.items()}
    json.dump(book, open(f'{FINE}/sheets.json', 'w'), separators=(',', ':'))

def floor():
    """Poured concrete in slabs, stained and cracked, and apart, in white, the lines of light: the game gives them the colours of the two clubs."""
    S, W, H = 24, 816, 1440; rnd = np.random.default_rng(2075); a = np.full((H, W), 92.0)
    for n, k in ((6, 13), (18, 9), (60, 7), (240, 5)):
        a += (np.asarray(Image.fromarray((rnd.random((n * 2, n)) * 255).astype('uint8')).resize((W, H), Image.BICUBIC), float) / 255 - 0.5) * 2 * k
    a += rnd.normal(0, 2.2, (H, W)); im = Image.fromarray(np.clip(np.dstack([a * 0.98, a, a * 0.99]), 0, 255).astype('uint8')); d = ImageDraw.Draw(im)
    for y in range(0, H, 180): d.line((0, y, W, y), (52, 54, 56), 3); d.line((0, y + 3, W, y + 3), (116, 118, 118), 1)
    for x in range(0, W + 1, 204): d.line((x, 0, x, H), (52, 54, 56), 3); d.line((x + 3, 0, x + 3, H), (116, 118, 118), 1)
    for _ in range(16):
        x, y, t = rnd.random() * W, rnd.random() * H, rnd.random() * 6.3
        for _ in range(int(rnd.integers(6, 18))): t += rnd.normal(0, 0.5); u, v = x + np.cos(t) * 13, y + np.sin(t) * 13; d.line((x, y, u, v), (48, 50, 52), 2); x, y = u, v
    AMBER = CYAN = (255, 255, 255); lines = Image.new('RGB', (W, H)); l = ImageDraw.Draw(lines); m = W // 2
    for top in (True, False):
        c, y0, y = (AMBER, 0, lambda v: v) if top else (CYAN, H, lambda v: H - v)
        box = lambda p, q: (min(p[0], q[0]), min(p[1], q[1]), max(p[0], q[0]), max(p[1], q[1]))
        l.rectangle(box((m - 190, y(-9)), (m + 190, y(200))), outline=c, width=5); l.arc(box((m - 70, y(130)), (m + 70, y(270))), *((0, 180) if top else (180, 360)), fill=c, width=5)
        l.arc((m - 190, H // 2 - 190, m + 190, H // 2 + 190), *((180, 360) if top else (0, 180)), fill=c, width=6); l.line((12, H // 2 + (-14 if top else 14), 12, y(12)), c, 4); l.line((W - 13, H // 2 + (-14 if top else 14), W - 13, y(12)), c, 4); l.line((12, y(12), W - 13, y(12)), c, 4)
    l.line((12, H // 2 - 2, W - 13, H // 2 - 2), AMBER, 3); l.line((12, H // 2 + 2, W - 13, H // 2 + 2), CYAN, 3)
    ink = np.asarray(lines, float); worn = np.clip(np.asarray(Image.fromarray((rnd.random((H // 7, W // 7)) * 255).astype('uint8')).resize((W, H), Image.BICUBIC), float) / 255 * 2.6 - 0.15, 0.35, 1)[..., None]
    halo = np.asarray(lines.filter(ImageFilter.GaussianBlur(14)), float) * 1.5 + np.asarray(lines.filter(ImageFilter.GaussianBlur(4)), float) * 0.45
    out = Image.fromarray(np.clip(np.asarray(im, float) * 0.8, 0, 255).astype('uint8')); out.quantize(64, dither=Image.Dither.NONE).save(f'{FINE}/floor.png', optimize=True); out.resize((W // 2, H // 2), Image.BOX).quantize(10, dither=Image.Dither.NONE).save(f'{PLAIN}/floor.png', optimize=True)
    a = np.clip(np.maximum((ink.max(2) > 0) * worn[..., 0] * 0.94, halo.max(2) / 255 * 0.42), 0, 1); glow = Image.fromarray((np.round(a * 63) / 63 * 255).astype('uint8')); white = lambda m: Image.merge('LA', (Image.new('L', m.size, 255), m))
    white(glow).save(f'{FINE}/lines.png', optimize=True); low = np.asarray(glow.resize((W // 2, H // 2), Image.BOX), float) / 255
    white(Image.fromarray((np.select([low > 0.6, low > 0.36, low > 0.17], [0.95, 0.5, 0.16], 0) * 255).astype('uint8'))).save(f'{PLAIN}/lines.png', optimize=True)

class Take(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_POST(self):
        name, body = self.path[1:], self.rfile.read(int(self.headers['Content-Length'])); self.send_response(200); self.end_headers()
        if name == 'done': self.server.left -= 1; print('done', flush=True); return
        man, pose, *rest = name.split('~')
        if pose == 'suit': suit(man, *json.loads(body)); return
        if pose == 'end': pack(man); return
        px = np.asarray(Image.open(io.BytesIO(body)).convert('RGBA')).astype(float); tones = SIXTEEN.get(man.split('-')[0]); half = honest(sixteen(small(px, 6), tones), px, tones) if pose in GRID else None; px = None if ALONE else small(px, 3)
        for i in range(int(rest[0])):
            if px is not None: fine.setdefault(man, {})[pose, i] = px[:, i * CELL:(i + 1) * CELL]
            if half is not None: plain.setdefault(man, {})[pose, i] = half[:, i * 60:(i + 1) * 60]

if not ALONE: floor()
if 'floor' in sys.argv: sys.exit()
domes = np.asarray(Image.open('tools/retro/pylon.png').convert('RGBA'))
for i in range(4): fine.setdefault('things', {})['pylon', i] = domes[:, i * 120:(i + 1) * 120]
if not ALONE: Image.fromarray(small(domes.astype(float), 2)).save(f'{PLAIN}/pylon.png')
s = HTTPServer(('127.0.0.1', 5290), Take); s.left = next((int(a) for a in sys.argv[1:] if a.isdigit()), 1)  # how many pages draw at the same time
while s.left > 0: s.handle_request()
