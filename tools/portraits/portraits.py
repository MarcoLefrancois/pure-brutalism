"""Portraits of the stars and of the starting Boilermen, cut out of Marco's paintings and painted in the colours of their club.

uv run --with pillow --with numpy --with opencv-python-headless python tools/portraits/portraits.py <folder of the paintings> [contact sheet or -] [names to repaint, all when absent]
The colour formulas are those of tools/sculpt/guests.py, so a portrait and the man on the floor wear the same paint."""
import sys, os, cv2, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); PUBLIC = os.path.join(HERE, '..', '..', 'public'); SIZE = (400, 480)
light = lambda f: f @ np.array([.114, .587, .299], np.float32)
# dye, highlight, where the highlight starts, cloth, glow behind him (all BGR)
CLUB = {
    'amber': (None, None, 0, None, (20, 64, 92)),  # Painted in his own colours already.
    'boiler': (None, None, 0, None, (92, 66, 24)), 'anvil': (None, None, 0, None, (26, 24, 88)),
    'iron': ((.24, .93, 1.42), (.36, .46, .52), 150, (.66, .8, .98), (20, 58, 88)), 'night': ((2.0, .5, 1.12), (.62, .38, .52), 130, (1.16, .78, .98), (92, 30, 62)),
    'neon': ((1.16, .4, 1.82), (.62, .5, .62), 135, (1.0, .74, 1.08), (70, 22, 96)),
    'mint': ((1.04, 1.34, .74), (.86, .96, .8), 125, (.92, .96, .86), (66, 88, 48)), 'coral': ((.92, .98, 1.98), (.82, .86, 1.0), 122, (.92, .86, 1.06), (46, 40, 92)),
    'sodium': ((.36, 1.46, 1.54), (.5, .84, .9), 128, (.7, .92, .98), (24, 82, 88)),
    'moss': ((.66, .99, .95), (.78, .88, .86), 125, (.78, .86, .86), (44, 78, 68)),
    'slate': ((1.27, 1.03, .90), (.78, .74, .70), 135, (.78, .74, .74), (96, 70, 50)),
    'frost': ((2.7, 2.62, 2.5), (1.1, 1.1, 1.08), 120, (.95, .62, .42), (98, 90, 78)), 'forge': ((.34, 1.16, .92), (.4, .56, .5), 145, (.6, .74, .8), (24, 74, 54)),
}
# Shoulder plates painted apart from the rest, as in guests.py: dye, highlight, where it starts.
PADS = {'moss': ((1.2, 1.36, 1.42), (.82, .9, .94), 125)}
# name, painting, club, centre of the face (fractions of the painting), then the frame the points of LEFT were read in: its width, how far down the face sits
# Mercer stands in front of an arena: the buckles and the glove that are his, and the fence seen between his arm and his side.
HIS = [[(.66, .322), (.7, .328), (.7, .385), (.66, .378)], [(.468, .488), (.547, .491), (.596, .47), (.6, .5), (.605, .53), (.46, .53)],
       [(.77, .505), (.79, .497), (.82, .485), (.838, .468), (.868, .474), (.88, .5), (.88, .53), (.776, .53), (.767, .513)]]
FENCE = [(.69, .4035), (.68, .409), (.67, .416), (.661, .422), (.657, .431), (.65, .44), (.642, .448), (.632, .456), (.622, .462), (.612, .466), (.604, .466), (.601, .47), (.601, .478), (.603, .481), (.606, .53), (.752, .53),
         (.756, .485), (.752, .472), (.748, .465), (.74, .46), (.73, .451), (.722, .441), (.716, .431), (.707, .429), (.703, .423), (.698, .414)]
STARS = [
    ('mercer', 'RightWingFoward.jpeg', 'boiler', .625, .235, .50, .36), ('morozov', 'portrait-anvil-8-red-helmet.jpeg', 'anvil', .5, .293, .88, .42), ('reid', 'Callum Reid.jpeg', 'iron', .5, .225, .53, .36),
    ('stannard', '1-front.jpg', 'boiler', .5, .225, .53, .36), ('garrick', 'defenseman1.jpeg', 'boiler', .507, .205, .53, .36), ('thackray', 'defenseman2.jpeg', 'boiler', .476, .235, .53, .36), ('boothroyd', 'LeftWingMidfield.jpeg', 'boiler', .56, .232, .50, .36),
    ('quill', 'CenterMidfield.jpeg', 'boiler', .493, .175, .47, .34), ('ludlam', '6-front.jpeg', 'boiler', .5, .205, .47, .33), ('priestley', 'RightWingMidFiler.jpeg', 'boiler', .55, .235, .50, .36), ('ramsden', '9-front.jpg', 'boiler', .5, .205, .47, .33),
    ('vance', 'Dante Vance.jpeg', 'night', .5, .225, .53, .36), ('lindqvist', '8-front.jpeg', 'frost', .5, .205, .47, .33), ('cruz', '2-front.jpeg', 'forge', .5, .225, .53, .36), ('sato', 'Kaito Sato.jpg', 'neon', .5, .205, .47, .33), ('takahashi', 'Ren Takahashi (#5).jpeg', 'mint', .5, .165, .47, .33), ('kowalski', 'Jax Kowalski.jpg', 'coral', .5, .18, .53, .27),
    ('miller', 'ColeDustMiller7.jpeg', 'sodium', .5, .205, .47, .33), ('novak', '5-Tomas-Novak-front.jpeg', 'moss', .5, .205, .47, .33), ('ravok', '6-front-ravok.jpeg', 'amber', .5, .136, .45, .32), ('weber', 'weber-front.jpeg', 'slate', .5, .205, .47, .33),
]
def cut(im, fx, fy, name):
    """Who is him and what is behind him: a pale sheet is flooded from its corners, an arena is told apart by its colours."""
    H, W = im.shape[:2]
    if im[5:60, 5:60].mean() > 190:
        m = np.zeros((H + 2, W + 2), np.uint8)
        for p in [(2, 2), (W - 3, 2), (2, H - 3), (W - 3, H - 3)]: cv2.floodFill(im.copy(), m, p, (0, 0, 0), (5,) * 3, (5,) * 3, 4 | (255 << 8) | cv2.FLOODFILL_MASK_ONLY)
        rim = 9 if 'weber' in name else 3; a = 255 - cv2.dilate(m[1:-1, 1:-1], np.ones((rim, rim), np.uint8))  # His outline is thick: cut inside it, or the sheet shows as a pale thread.
    else:
        k = 700 / W; s = cv2.resize(im, None, fx=k, fy=k, interpolation=cv2.INTER_AREA); h, w = s.shape[:2]; m = np.full((h, w), cv2.GC_BGD, np.uint8)
        m[int(.03 * h):int(.62 * h), int(.08 * w):int(.98 * w)] = cv2.GC_PR_BGD
        cv2.ellipse(m, (int(fx * w), int((fy + .2) * h)), (int(.27 * w), int(.2 * h)), 0, 0, 360, cv2.GC_PR_FGD, -1)
        cv2.ellipse(m, (int(fx * w), int(fy * h)), (int(.08 * w), int(.07 * h)), 0, 0, 360, cv2.GC_FGD, -1); cv2.ellipse(m, (int((fx - .07) * w), int((fy + .17) * h)), (int(.13 * w), int(.09 * h)), 0, 0, 360, cv2.GC_FGD, -1)
        cv2.grabCut(s, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK); a = np.where((m == 1) | (m == 3), 255, 0).astype(np.uint8)
        a = cv2.morphologyEx(cv2.morphologyEx(a, cv2.MORPH_OPEN, np.ones((5, 5))), cv2.MORPH_CLOSE, np.ones((7, 7))); n, l, st, _ = cv2.connectedComponentsWithStats(a); a = np.where(l == 1 + st[1:, 4].argmax(), 255, 0).astype(np.uint8)
        a = cv2.resize(a, (W, H), interpolation=cv2.INTER_CUBIC); a = np.where(cv2.GaussianBlur(a, (0, 0), 3) > 140, 255, 0).astype(np.uint8)
    if name != 'mercer':  # Buckles as grey as the arena leave small holes in him.
        n, l, st, _ = cv2.connectedComponentsWithStats((a == 0).astype(np.uint8)); a[np.isin(l, [i for i in range(1, n) if st[i, 4] < .0016 * W * H])] = 255
    if name == 'mercer':
        scale = lambda q: [(np.array(q) * (W, H)).astype(np.int32)]
        for q in HIS: cv2.fillPoly(a, scale(q), 255)
        cv2.fillPoly(a, scale(FENCE), 0)
    return cv2.GaussianBlur(a / 255., (0, 0), 1.3).astype(np.float32)
# Arena left between an arm and a side: one point in each patch, in the frame of STARS, not in the finished one. The black outline of the man stops the flood.
LEFT = {'garrick': [(60, 385), (70, 412), (70, 460), (345, 455), (350, 476)], 'thackray': [(80, 360), (80, 387), (90, 400), (62, 412), (108, 418), (365, 440), (388, 450)],
        'boothroyd': [(50, 330), (60, 380), (295, 440)], 'quill': [(75, 420), (80, 455), (79, 401)], 'priestley': [(50, 308), (55, 340)]}
def sweep(f, a, name):
    n, l = cv2.connectedComponents(((light(f) > 30) & (a > .5)).astype(np.uint8), connectivity=4); gone = np.isin(l, [l[y * 2, x * 2] for x, y in LEFT.get(name, []) if l[y * 2, x * 2]]).astype(np.uint8)
    return a * (1 - cv2.GaussianBlur(cv2.dilate(gone, np.ones((5, 5), np.uint8)).astype(np.float32), (0, 0), 1))
def ripe(im):
    """A painting whose blue is duller than the others' gets theirs, or half of it would be taken for steel."""
    f = im.astype(np.float32); b, r = f[..., 0], f[..., 2]; t = cv2.GaussianBlur(np.clip(((b - r) / np.maximum(b, 1) - .14) / .08, 0, 1) * np.clip((b - 40) / 30, 0, 1), (0, 0), .8); f[..., 2] = r * (1 - .5 * t); return f.astype(np.uint8)
DULL = {'takahashi'}
def dress(im, club, fx, fy, pads=None):
    """The blue of the armour becomes the club's. The light of the painting stays, so every scratch does. Eyes keep their colour.
    `pads`: where the shoulder plates are, for a club that paints them apart. On a painting, whose helmet is steel, that is all the blue above the ribs."""
    dye, pale, start, cloth, _ = CLUB[club]
    if dye is None: return im.astype(np.float32)
    f = im.astype(np.float32); H, W = im.shape[:2]; b, r, l = f[..., 0], f[..., 2], light(f); low = 3 if club == 'frost' else 9
    a = np.clip((b - r - low) / 16, 0, 1); blue = np.clip(((b - r) / np.maximum(b, 1) - (.12 if club == 'frost' else .3)) / .16, 0, 1)[..., None]
    if club == 'frost': blue = np.maximum(blue, np.clip((l - 85) / 30, 0, 1)[..., None])  # On white paint a half-blue scratch shows.
    yy, xx = np.mgrid[0:H, 0:W]; a[np.hypot((xx - fx * W) / (.055 * W), (yy - fy * H) / (.04 * H)) < 1] = 0; a = cv2.GaussianBlur(a, (0, 0), .8)[..., None]
    def paint(dye, pale, start): dye, pale = np.array(dye, np.float32), np.array(pale, np.float32); shine = np.clip((l - start) / 110, 0, 1)[..., None]; return l[..., None] * dye * (1 - shine) + (l[..., None] * dye * .55 + l[..., None] * pale) * shine
    coat = paint(dye, pale, start)
    if club in PADS: on = (yy < fy * H + .27 * W if pads is None else pads)[..., None]; coat = np.where(on, paint(*PADS[club]), coat)
    return f * (1 - a) + (coat * blue + l[..., None] * np.array(cloth, np.float32) * (1 - blue)) * a
# One size for every portrait of the game, whoever painted it and from how far: the width of his helmet and how high it stands, in the finished frame. docs/ui-design-system.md says why.
HEAD, TOP = .5, .05
def head(a, fx, fy):
    """His helmet on the painting, in pixels: middle, width, top. From the crest down, the first line as far below it as six tenths of its own width: horns are above that line, shoulders under it."""
    H, W = a.shape; on = a > .5; x = int(fx * W)
    def run(y): r = on[y]; return x - int(np.argmin(r[x::-1])), x + int(np.argmin(r[x:]))
    crest = lambda l, r: float(np.median(np.argmax(on[:int(fy * H), int(l + .25 * (r - l)):int(r - .25 * (r - l))], axis=0))); near = int(.02 * W); top = crest(x - near, x + near)
    for _ in range(3):
        y = next(y for y in range(int(top) + near, H) if on[y, x] and y - top >= .6 * (run(y)[1] - run(y)[0]) > near); l, r = run(y); top = crest(l, r)
    return (l + r) / 2, float(r - l), top
# A shoulder touches his helmet: read on the painting by eye, in fractions of its width, of its width and of its height.
READ = {'thackray': (.478, .190, .117), 'boothroyd': (.561, .206, .115), 'priestley': (.548, .194, .114)}
def framed(f, a, club, at):
    """Him in the frame, his helmet where everybody has it, a light of his club behind. A painting that stops too soon sinks into the dark."""
    H, W = a.shape; x, wide, top = at; w = wide / HEAD; h = w * SIZE[1] / SIZE[0]
    if (short := (H - top) / (1 - TOP)) < h: h = max(short, .92 * h); w = h * SIZE[0] / SIZE[1]  # A painting that stops a little too soon: he comes a little closer.
    y = top - TOP * h; S = (SIZE[0] * 2, SIZE[1] * 2); k = S[0] / w; box = np.float32([[k, 0, -(x - w / 2) * k], [0, k, -y * k]]); how = cv2.INTER_CUBIC if k > .8 else cv2.INTER_LINEAR
    if y + h > H + 1: a = a * np.clip((H - np.arange(H)) / (.03 * h), 0, 1)[:, None].astype(np.float32)
    f = cv2.warpAffine(f, box, S, flags=how, borderMode=cv2.BORDER_REPLICATE); a = cv2.warpAffine(a, box, S, flags=how).clip(0, 1)[..., None]
    y, x = np.mgrid[0:S[1], 0:S[0]] / np.array(S[::-1], np.float32)[:, None, None]; glow = np.clip(1 - 1.35 * np.hypot((x - .5) * 1.1, y - .36), 0, 1)[..., None] ** 1.3
    o = f * a + (np.array([24, 21, 19], np.float32) + np.array(CLUB[club][4], np.float32) * glow) * (1 - a); return Image.fromarray(o.clip(0, 255).astype(np.uint8)[..., ::-1]).resize(SIZE, Image.LANCZOS)
def found(folder, file):
    """The painting, in the folder or in one of the two Marco keeps them in."""
    return next((p for d in ('', 'players', 'heroes', 'repaint', 'players/repaint') if os.path.exists(p := os.path.join(folder, d, file))), os.path.join(folder, file))
def portrait(folder, name, file, club, fx, fy, wide, down):
    file = found(folder, file)
    if name == 'morozov':  # On a dark wall: cut as the hero of the title screen is, but down to the bottom of the painting.
        import heroes; p = np.array(heroes.wall('', file, 1, heroes.WALL[0][3])); f = p[..., 2::-1].astype(np.float32); alpha = p[..., 3].astype(np.float32) / 255
    else: im = cv2.imdecode(np.fromfile(file, np.uint8), 1); alpha = cut(im, fx, fy, name); f = dress(ripe(im) if name in DULL else im, club, fx, fy)
    at = np.array(READ[name]) * (alpha.shape[1], alpha.shape[1], alpha.shape[0]) if name in READ else head(alpha, fx, fy)
    if name in LEFT:
        H, W = f.shape[:2]; w = wide * W; h = w * SIZE[1] / SIZE[0]; box = np.float32([[SIZE[0] * 2 / w, 0, -(fx * W - w / 2) * SIZE[0] * 2 / w], [0, SIZE[1] * 2 / h, -(fy * H - down * h) * SIZE[1] * 2 / h]]); S = (SIZE[0] * 2, SIZE[1] * 2)
        q = cv2.warpAffine(alpha, box, S, flags=cv2.INTER_AREA); gone = q - sweep(cv2.warpAffine(f, box, S, flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE), q, name); alpha = np.clip(alpha - cv2.warpAffine(gone, box, (W, H), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP), 0, 1)
    return framed(f, alpha, club, at)
if __name__ == '__main__':
    only = sys.argv[3:]; done = [(q[0], portrait(sys.argv[1], *q)) for q in STARS if not only or q[0] in only]
    for name, p in done: p.save(os.path.join(PUBLIC, 'portraits', name + '.webp'), quality=82, method=6)
    if len(sys.argv) > 2 and sys.argv[2] != '-':
        sheet = Image.new('RGB', (410 * 4 + 10, 490 * -(-len(done) // 4) + 10), (12, 13, 15)); [sheet.paste(p, (10 + 410 * (i % 4), 10 + 490 * (i // 4))) for i, (_, p) in enumerate(done)]; sheet.save(sys.argv[2], quality=90)
