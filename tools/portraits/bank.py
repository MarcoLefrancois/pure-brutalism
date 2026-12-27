"""The faces of the recruits: men and women who belong to nobody, painted in the colours of the six clubs of a season.

uv run --with pillow --with numpy --with opencv-python-headless python tools/portraits/bank.py <folder of the paintings> [contact sheet]
Which recruit gets which face is decided in src/game/bank.ts, whose names are those of BANK. The number on the chest is wiped: every recruit has his own.
The colour formulas are those of portraits.py, and the red of an Anvil is that of busts.py."""
from concurrent.futures import ThreadPoolExecutor
import os, sys, cv2, numpy as np
from PIL import Image
import portraits as P, busts as B
CLUBS = ['boilermen', 'anvil', 'ironport', 'vespera', 'valkyrion', 'tarragona']
# file to write, painting
BANK = [('heavy-1', 'Black Enforcer'), ('heavy-2', 'East Asian Heavy Veteran'), ('heavy-3', 'Latino Heavy Veteran'), ('heavy-4', 'Pacific Heavy Veteran'), ('heavy-5', 'South Asian Heavy Veteran'), ('heavy-6', 'East Asian Enforcer'), ('heavy-7', 'MENA Heavy Veteran'), ('heavy-8', 'Black Heavy Veteran'),
        ('runner-1', 'Latino Runner'), ('runner-2', 'Black Runner'), ('runner-3', 'MENA Veteran Runner'), ('runner-4', 'East Asian Runner Veteran'), ('runner-5', 'South Asian Runner'), ('runner-6', 'Latino Veteran Runner'), ('runner-7', 'MENA Runner'), ('runner-8', 'South Asian Veteran Runner'),
        ('woman-1', 'East Asian Female Runner'), ('woman-2', 'Black Female Runner'), ('woman-3', 'Latino Female Runner'), ('woman-4', 'South Asian Female Runner'), ('woman-5', 'MENA Female Runner')]
# middle of the face, width of the frame, how far down the frame the face sits; then the box of the number. Fractions of the painting.
BODY = {'heavy': (.5, .185, .37, .42, (.435, .28, .565, .395)), 'runner': (.5, .185, .32, .42, (.43, .295, .545, .39)), 'woman': (.5, .185, .27, .42, (.445, .30, .54, .39))}
def wiped(im, box):
    """The cream of the number gives way to the steel around it."""
    H, W = im.shape[:2]; x0, y0, x1, y1 = (int(v * s) for v, s in zip(box, (W, H, W, H))); q = im[y0:y1, x0:x1].astype(np.float32); l = P.light(q)
    m = ((l > 150) & (q[..., 2] - q[..., 0] > 4)).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); n, t, st, _ = cv2.connectedComponentsWithStats(m)
    m = np.isin(t, [i for i in range(1, n) if st[i, 4] > 60]).astype(np.uint8) * 255; m = cv2.dilate(m, np.ones((9, 9), np.uint8)); full = np.zeros((H, W), np.uint8); full[y0:y1, x0:x1] = m; f = cv2.inpaint(im, full, 5, cv2.INPAINT_TELEA).astype(np.float32)
    grain = cv2.GaussianBlur(np.random.default_rng(7).normal(0, 1, (H, W)).astype(np.float32), (0, 0), 1.1); f += (grain * 14 * cv2.GaussianBlur(full / 255, (0, 0), 1.5))[..., None]; return f.clip(0, 255).astype(np.uint8)
def bust(im, a, club, body):
    fx, fy, wide, down, _ = BODY[body]; H, W = im.shape[:2]; paint = B.PAINT[club]; f = P.dress(im, paint, fx, fy); w = wide * W; h = w * P.SIZE[1] / P.SIZE[0]; S = (P.SIZE[0] * 2, P.SIZE[1] * 2)
    box = np.float32([[S[0] / w, 0, -(fx * W - w / 2) * S[0] / w], [0, S[1] / h, -(fy * H - down * h) * S[1] / h]]); f = cv2.warpAffine(f, box, S, flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); a = cv2.warpAffine(a, box, S, flags=cv2.INTER_CUBIC).clip(0, 1)[..., None]
    y, x = np.mgrid[0:S[1], 0:S[0]] / np.array(S[::-1], np.float32)[:, None, None]; glow = np.clip(1 - 1.35 * np.hypot((x - .5) * 1.1, y - .36), 0, 1)[..., None] ** 1.3
    o = f * a + (np.array([24, 21, 19], np.float32) + np.array(P.CLUB[paint][4], np.float32) * glow) * (1 - a); return Image.fromarray(np.clip(o, 0, 255).astype(np.uint8)[..., ::-1]).resize(P.SIZE, Image.LANCZOS)
if __name__ == '__main__':
    done = {}
    def paint(q):
        name, file = q; body = name.split('-')[0]; im = cv2.imdecode(np.fromfile(os.path.join(sys.argv[1], file + '.jpg'), np.uint8), 1); a = P.cut(im, *BODY[body][:2], name); im = wiped(im, BODY[body][4])
        for c in CLUBS: to = os.path.join(P.PUBLIC, 'portraits', 'bank', c); os.makedirs(to, exist_ok=True); done[c, name] = p = bust(im, a, c, body); p.save(os.path.join(to, name + '.webp'), quality=82, method=6)
    with ThreadPoolExecutor(4) as pool: list(pool.map(paint, BANK))
    if len(sys.argv) > 2:
        sheet = Image.new('RGB', (205 * len(BANK), 245 * len(CLUBS))); [sheet.paste(done[c, n].resize((200, 240)), (205 * i, 245 * j)) for i, (n, _) in enumerate(BANK) for j, c in enumerate(CLUBS)]; sheet.save(sys.argv[2])
