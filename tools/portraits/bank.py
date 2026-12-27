"""The faces of the recruits: men and women who belong to nobody, painted in the colours of the six clubs of a season.

uv run --with pillow --with numpy --with opencv-python-headless python tools/portraits/bank.py <folder of the paintings> [contact sheet]
Which recruit gets which face is decided in src/core/faces.ts, whose names are those of BANK. The number on the chest is wiped: every recruit has his own.
Every face has two ages: <name>.webp, and <name>-old.webp from the season he is 30 (older.py marks the young painting, or a painting of the same man as a veteran serves).
Which folder holds the paintings is said on the command line only. The colour formulas are those of portraits.py, and the red of an Anvil is that of busts.py."""
from concurrent.futures import ThreadPoolExecutor
import os, sys, cv2, numpy as np
from PIL import Image
import portraits as P, busts as B, older as O
CLUBS = ['boilermen', 'anvil', 'ironport', 'vespera', 'valkyrion', 'tarragona']
# file to write, painting of the young one, then the scar he will have, or the painting of the veteran he becomes
VETERANS = [('heavy-2', 'East Asian Heavy Veteran'), ('heavy-3', 'Latino Heavy Veteran'), ('heavy-4', 'Pacific Heavy Veteran'), ('heavy-5', 'South Asian Heavy Veteran'), ('heavy-7', 'MENA Heavy Veteran'), ('heavy-8', 'Black Heavy Veteran'),
            ('runner-3', 'MENA Veteran Runner'), ('runner-4', 'East Asian Runner Veteran'), ('runner-6', 'Latino Veteran Runner'), ('runner-8', 'South Asian Veteran Runner')]
BANK = [('heavy-1', 'Black Enforcer', 'left'), ('heavy-6', 'East Asian Enforcer', 'brow'), ('heavy-9', 'Britain Enforcer 1', 'cheek'), ('heavy-10', 'Britain Enforcer 2', 'left'), ('heavy-11', 'Russia Enforcer 1', 'brow'), ('heavy-12', 'Russia Enforcer 2', 'lip'), ('heavy-13', 'Nordic Enforcer 1', 'cheek'), ('heavy-14', 'Nordic Enforcer 2', 'left'),
        ('runner-1', 'Latino Runner', 'brow'), ('runner-2', 'Black Runner', 'left'), ('runner-5', 'South Asian Runner', 'brow'), ('runner-7', 'MENA Runner', 'cheek'), ('runner-9', 'Britain Runner 1', 'left'), ('runner-10', 'Britain Runner 2', 'brow'), ('runner-11', 'Russia Runner 1', 'lip'), ('runner-12', 'Russia Runner 2', 'cheek'), ('runner-13', 'Nordic Runner 1', 'brow'), ('runner-14', 'Nordic Runner 2', 'left'),
        ('woman-1', 'East Asian Female Runner', 'brow'), ('woman-2', 'Black Female Runner', 'cheek'), ('woman-3', 'Latino Female Runner', 'left'), ('woman-4', 'South Asian Female Runner', 'lip'), ('woman-5', 'MENA Female Runner', 'left'), ('woman-6', 'Britain Female Runner', 'cheek'), ('woman-7', 'Russia Female Runner', 'brow'), ('woman-8', 'Nordic Female Runner', 'lip'),
        *[(name, file + ' Young', file) for name, file in VETERANS]]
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
    done = {}; at = lambda file: os.path.join(sys.argv[1], file + '.jpg'); read = lambda file: cv2.imdecode(np.fromfile(at(file), np.uint8), 1)
    lost = [f for _, young, then in BANK for f in (young, *([] if then in O.SCARS else [then])) if not os.path.exists(at(f))]
    if lost: sys.exit('Missing paintings: ' + ', '.join(lost))
    def paint(q):
        name, young, then = q; body = name.split('-')[0]; im = read(young)
        for end, p in (('', im), ('-old', O.aged(im, body, then) if then in O.SCARS else read(then))):
            a = P.cut(p, *BODY[body][:2], name); p = wiped(p, BODY[body][4])
            for c in CLUBS: to = os.path.join(P.PUBLIC, 'portraits', 'bank', c); os.makedirs(to, exist_ok=True); done[c, name + end] = o = bust(p, a, c, body); o.save(os.path.join(to, name + end + '.webp'), quality=82, method=6)
    with ThreadPoolExecutor(4) as pool: list(pool.map(paint, BANK))
    if len(sys.argv) > 2:
        names = sorted({n for _, n in done}, key=lambda n: (n.split('-')[0], int(n.split('-')[1]), n)); sheet = Image.new('RGB', (205 * 12, 245 * -(-len(names) // 12))); [sheet.paste(done[CLUBS[i // 2 % 6], n].resize((200, 240)), (205 * (i % 12), 245 * (i // 12))) for i, n in enumerate(names)]; sheet.save(sys.argv[2])
