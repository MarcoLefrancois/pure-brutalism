"""The faces of the recruits: men and women who belong to nobody, painted in the colours of the six clubs of a season.

uv run --with pillow --with numpy --with opencv-python-headless --with fonttools --with brotli python tools/portraits/bank.py <folder of the paintings> [contact sheet or -] [men, for the players of MEN only; rivals, for those of rivals.json only]
Which recruit gets which face is decided in src/core/faces.ts, whose names are those of BANK. The number on the chest is wiped: every recruit has his own.
Every face but WORN has two ages: <name>.webp, and <name>-old.webp from the season he is 30 (older.py marks the young painting, or a painting of the same man as a veteran serves).
Which folder holds the paintings is said on the command line only. The colour formulas are those of portraits.py, and the red of an Anvil is that of busts.py."""
from concurrent.futures import ThreadPoolExecutor
import io, json, os, sys, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
import portraits as P, busts as B, older as O
CLUBS = ['boilermen', 'anvil', 'ironport', 'vespera', 'valkyrion', 'tarragona']
# file to write, painting of the young one, then the scar he will have, or the painting of the veteran he becomes; nothing for a veteran who has no young painting (WORN in faces.ts)
VETERANS = [('heavy-3', 'Latino Heavy Veteran'), ('heavy-4', 'Pacific Heavy Veteran'), ('heavy-5', 'South Asian Heavy Veteran'), ('heavy-7', 'MENA Heavy Veteran'), ('heavy-8', 'Black Heavy Veteran'), ('runner-3', 'MENA Veteran Runner')]
WORN = [('heavy-2', 'East Asian Heavy Veteran', None), ('runner-4', 'East Asian Runner Veteran', None), ('runner-6', 'Latino Veteran Runner', None), ('runner-8', 'South Asian Veteran Runner', None)]
BANK = [('heavy-1', 'Black Enforcer', 'left'), ('heavy-6', 'East Asian Enforcer', 'brow'), ('heavy-9', 'Nordic Enforcer 1', 'cheek'),
        ('runner-1', 'Latino Runner', 'brow'), ('runner-2', 'Black Runner', 'left'), ('runner-5', 'South Asian Runner', 'brow'), ('runner-7', 'MENA Runner', 'cheek'), ('runner-9', 'Russia Runner 1', 'lip'),
        ('woman-1', 'East Asian Female Runner', 'brow'), ('woman-2', 'Black Female Runner', 'cheek'), ('woman-3', 'Latino Female Runner', 'left'), ('woman-4', 'South Asian Female Runner', 'lip'), ('woman-5', 'MENA Female Runner', 'left'), ('woman-6', 'Britain Female Runner', 'cheek'),
        *[(name, file + ' Young', file) for name, file in VETERANS], *WORN]
# Players of the first day painted in the same way, each from a painting the bank does not use, so no recruit is his double: portrait, number, painting, build, and his scar when he is past 30.
# They stand among the starters of portraits.py, so they are framed like them: width of the frame, how far down the face sits.
MEN = [('wragg', '10', 'Jeune guerrier casqué en armure tealWinvalid', 'runner', None), ('oakes', '11', 'Soldat futuriste en armure numéro 7', 'runner', 'left'), ('cinder', '12', 'Guerrier cuirassé au visage juvénile', 'heavy', None)]
WIDE = {'runner': (.47, .33), 'heavy': (.53, .36)}
# middle of the face, width of the frame, how far down the frame the face sits; then the box of the number. Fractions of the painting.
BODY = {'heavy': (.5, .185, .37, .42, (.435, .28, .565, .395)), 'runner': (.5, .185, .32, .42, (.43, .295, .545, .39)), 'woman': (.5, .185, .27, .42, (.445, .30, .54, .39))}
# The men of the first day who are nobody's star, those without a club and the first boys: club, name, number, face of the bank. The same list by name is FIRST in src/core/faces.ts.
RIVALS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'rivals.json'), encoding='utf-8'))
def rivals(read):
    """The face of the bank, his number on the chest, framed like the stars."""
    source = {n: (y, t) for n, y, t in BANK}; ready = {}
    for look in sorted({q[3] for q in RIVALS}):
        name = look.removesuffix('-old'); body = name.split('-')[0]; young, then = source[name]; im = read(young)
        if look != name: im = O.aged(im, body, then) if then in O.SCARS else read(then)
        ready[look] = (wiped(im, BODY[body][4]), P.cut(im, *BODY[body][:2], look), body)
    def one(q):
        club, name, number, look = q; im, a, body = ready[look]; to = os.path.join(P.PUBLIC, 'portraits', '' if club == 'boilermen' else club)
        bust(numbered(im, BODY[body][4], str(number)), a, club, body, WIDE[body]).save(os.path.join(to, name.lower() + '.webp'), quality=82, method=6)
    with ThreadPoolExecutor(4) as pool: list(pool.map(one, RIVALS))
def wiped(im, box):
    """The cream of the number gives way to the steel around it."""
    H, W = im.shape[:2]; x0, y0, x1, y1 = (int(v * s) for v, s in zip(box, (W, H, W, H))); q = im[y0:y1, x0:x1].astype(np.float32); l = P.light(q)
    m = ((l > 150) & (q[..., 2] - q[..., 0] > 4)).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); n, t, st, _ = cv2.connectedComponentsWithStats(m)
    m = np.isin(t, [i for i in range(1, n) if st[i, 4] > 60]).astype(np.uint8) * 255; m = cv2.dilate(m, np.ones((9, 9), np.uint8)); full = np.zeros((H, W), np.uint8); full[y0:y1, x0:x1] = m; f = cv2.inpaint(im, full, 5, cv2.INPAINT_TELEA).astype(np.float32)
    grain = cv2.GaussianBlur(np.random.default_rng(7).normal(0, 1, (H, W)).astype(np.float32), (0, 0), 1.1); f += (grain * 14 * cv2.GaussianBlur(full / 255, (0, 0), 1.5))[..., None]; return f.clip(0, 255).astype(np.uint8)
def numbered(im, box, number):
    """His own number where the old one was: a cream stencil, worn where the steel is scratched."""
    from fontTools.ttLib import TTFont
    H, W = im.shape[:2]; k = 4; font = TTFont(os.path.join(P.PUBLIC, 'fonts', 'heavy-900.woff2')); font.flavor = None; file = io.BytesIO(); font.save(file); at_size = lambda size: ImageFont.truetype(io.BytesIO(file.getvalue()), size); tall = (box[3] - box[1]) * .8 * H; x, y = (box[0] + box[2]) / 2 * W, (box[1] + box[3]) / 2 * H
    m = Image.new('L', (W * k, H * k)); d = ImageDraw.Draw(m); font = at_size(100); font = at_size(100 * tall * k / (font.getbbox('0')[3] - font.getbbox('0')[1])); wide = [font.getlength(c) for c in number]; gap = .06 * tall * k; at = x * k - (sum(wide) + gap * (len(number) - 1)) / 2
    for c, w in zip(number, wide):
        d.text((at + w / 2, y * k), c, 255, font, 'mm')
        if c != '1': d.rectangle((at + w / 2 - .025 * tall * k, 0, at + w / 2 + .025 * tall * k, H * k), 0)
        at += w + gap
    m = np.asarray(m.resize((W, H), Image.LANCZOS), np.float32) / 255; f = im.astype(np.float32); l = cv2.GaussianBlur(P.light(f), (0, 0), 1); near = cv2.GaussianBlur(l, (0, 0), 12)
    worn = cv2.GaussianBlur(np.random.default_rng(int(number)).normal(0, 1, (H, W)).astype(np.float32), (0, 0), 1.6); m = m * np.clip(1.25 - np.clip(worn * 5 - 1.1, 0, 1) * .55 - np.clip((near - l - 14) / 30, 0, 1), 0, .94)
    return (f * (1 - m[..., None]) + np.array([188, 208, 214], np.float32) * (np.clip(near / 135, .8, 1.08) * m)[..., None]).clip(0, 255).astype(np.uint8)
def bust(im, a, club, body, frame=None):
    fx, fy, wide, down, _ = BODY[body]; wide, down = frame or (wide, down); H, W = im.shape[:2]; paint = B.PAINT[club]; f = P.dress(im, paint, fx, fy); w = wide * W; h = w * P.SIZE[1] / P.SIZE[0]; S = (P.SIZE[0] * 2, P.SIZE[1] * 2)
    box = np.float32([[S[0] / w, 0, -(fx * W - w / 2) * S[0] / w], [0, S[1] / h, -(fy * H - down * h) * S[1] / h]]); f = cv2.warpAffine(f, box, S, flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); a = cv2.warpAffine(a, box, S, flags=cv2.INTER_CUBIC).clip(0, 1)[..., None]
    y, x = np.mgrid[0:S[1], 0:S[0]] / np.array(S[::-1], np.float32)[:, None, None]; glow = np.clip(1 - 1.35 * np.hypot((x - .5) * 1.1, y - .36), 0, 1)[..., None] ** 1.3
    o = f * a + (np.array([24, 21, 19], np.float32) + np.array(P.CLUB[paint][4], np.float32) * glow) * (1 - a); return Image.fromarray(np.clip(o, 0, 255).astype(np.uint8)[..., ::-1]).resize(P.SIZE, Image.LANCZOS)
if __name__ == '__main__':
    done = {}; only = sys.argv[3:] == ['men']; at = lambda file: next((p for p in (os.path.join(sys.argv[1], file + end) for end in ('.jpg', '.png')) if os.path.exists(p)), ''); read = lambda file: cv2.imdecode(np.fromfile(at(file), np.uint8), 1)
    lost = [f for _, young, then in ([] if only else BANK) for f in (young, *([] if then is None or then in O.SCARS else [then])) if not at(f)] + [f for _, _, f, *_ in MEN if not at(f)]
    if lost: sys.exit('Missing paintings: ' + ', '.join(lost))
    if sys.argv[3:] == ['rivals']: rivals(read); sys.exit()
    for name, number, file, body, scar in MEN:
        im = cv2.resize(read(file), (864, 1152), interpolation=cv2.INTER_AREA); im = O.aged(im, body, scar) if scar else im  # older.py knows where a face is at this size.
        bust(numbered(wiped(im, BODY[body][4]), BODY[body][4], number), P.cut(im, *BODY[body][:2], name), 'boilermen', body, WIDE[body]).save(os.path.join(P.PUBLIC, 'portraits', name + '.webp'), quality=82, method=6)
    if only: sys.exit()
    def paint(q):
        name, young, then = q; body = name.split('-')[0]; im = read(young)
        for end, p in [('', im)] + ([] if then is None else [('-old', O.aged(im, body, then) if then in O.SCARS else read(then))]):
            a = P.cut(p, *BODY[body][:2], name); p = wiped(p, BODY[body][4])
            for c in CLUBS: to = os.path.join(P.PUBLIC, 'portraits', 'bank', c); os.makedirs(to, exist_ok=True); done[c, name + end] = o = bust(p, a, c, body); o.save(os.path.join(to, name + end + '.webp'), quality=82, method=6)
    with ThreadPoolExecutor(4) as pool: list(pool.map(paint, BANK))
    if len(sys.argv) > 2 and sys.argv[2] != '-':
        names = sorted({n for _, n in done}, key=lambda n: (n.split('-')[0], int(n.split('-')[1]), n)); sheet = Image.new('RGB', (205 * 12, 245 * -(-len(names) // 12))); [sheet.paste(done[CLUBS[i // 2 % 6], n].resize((200, 240)), (205 * (i % 12), 245 * (i // 12))) for i, n in enumerate(names)]; sheet.save(sys.argv[2])
