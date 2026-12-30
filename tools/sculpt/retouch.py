"""What makes one player out of another's pictures: his number, his face and his colours, lifted from his own illustration."""
import os, cv2, numpy as np

def picture(folder, name): return cv2.imdecode(np.fromfile(os.path.join(folder, name), np.uint8), 1)
def lay(im, patch, alpha, x, y):
    h, w = patch.shape[:2]; a = alpha[..., None]; im[y:y + h, x:x + w] = (im[y:y + h, x:x + w] * (1 - a) + patch * a).astype(np.uint8)
def borrow(im, other, spot):
    """Inside this outline the picture gives way to another one painted on the same spot, or to one colour."""
    if other.ndim == 3 and other.shape != im.shape: other = cv2.resize(other, im.shape[1::-1], interpolation=cv2.INTER_AREA)
    k = im.shape[1] / 1659; a = np.zeros(im.shape[:2], np.float32); cv2.fillPoly(a, [(np.array(spot) * k).astype(np.int32)], 1, cv2.LINE_AA); lay(im, np.broadcast_to(other, im.shape), a, 0, 0)

# Each figure, traced on his own illustration: what is painted, then what is not.
FIGURES = {
 3: ([[(810, 804),(791, 804),(770, 810),(755, 828),(753, 847),(753, 862),(794, 862),(794, 849),(800, 837),(810, 835)], [(820, 804),(846, 805),(870, 815),(881, 836),(881, 862),(876, 878),(865, 890),(876, 899),(881, 916),(881, 947),(874, 968),(857, 983),(825, 987),(825, 958),(834, 956),(839, 949),(839, 919),(834, 911),(820, 908),(820, 878),(832, 876),(839, 868),(839, 844),(833, 837),(820, 835)], [(794, 878),(810, 878),(810, 908),(794, 908)], [(753, 931),(794, 931),(795, 948),(800, 956),(816, 958),(816, 987),(788, 985),(767, 977),(755, 960)]], []),
 4: ([[(874, 805),(884, 806),(881, 834),(844, 887),(873, 894),(869, 911),(859, 925),(809, 912),(807, 884)], [(893, 806),(928, 813),(920, 910),(935, 914),(934, 943),(916, 940),(912, 980),(878, 972)]], []),
 5: ([[(752, 675),(808, 675),(806, 708),(784, 710),(781, 747),(802, 746),(800, 779),(784, 781),(777, 793),(742, 792)], [(816, 675),(864, 675),(862, 708),(814, 708)], [(812, 746),(837, 749),(856, 760),(864, 780),(864, 824),(856, 848),(837, 862),(808, 866),(808, 833),(819, 829),(824, 819),(824, 792),(818, 783),(810, 780)], [(739, 807),(777, 807),(779, 823),(787, 831),(800, 834),(800, 866),(776, 863),(752, 853),(741, 833)]], []),
 6: ([[(795, 744),(772, 747),(757, 757),(750, 777),(750, 810),(757, 826),(750, 842),(750, 875),(759, 898),(780, 910),(805, 914),(805, 887),(793, 881),(789, 873),(789, 847),(793, 839),(795, 838),(795, 809),(789, 809),(789, 779),(795, 773)], [(802, 740),(824, 743),(841, 755),(848, 774),(848, 791),(810, 790),(810, 779),(802, 773)], [(802, 809),(834, 816),(848, 831),(853, 849),(853, 878),(845, 898),(829, 909),(812, 914),(812, 887),(816, 880),(816, 847),(811, 839),(802, 837)]], []),
 7: ([[(807, 774),(864, 783),(863, 829),(838, 825),(836, 835),(799, 829)], [(873, 785),(932, 794),(928, 830),(852, 968),(812, 965),(885, 832),(871, 829)]], []),
 8: ([[(982, 788),(1014, 791),(1049, 801),(1065, 821),(1064, 853),(1052, 876),(1036, 887),(1047, 908),(1045, 936),(1030, 962),(1001, 972),(966, 967),(934, 961),(917, 943),(917, 919),(930, 893),(949, 876),(944, 847),(950, 818),(963, 797)]], [[(998, 823),(1014, 818),(1024, 826),(1020, 853),(1013, 866),(994, 866),(983, 856),(988, 834)], [(982, 892),(1001, 893),(1009, 908),(1001, 930),(992, 942),(969, 940),(960, 927),(966, 904)], [(1017, 787),(1024, 788),(973, 974),(965, 972)]]),
}
def figure(pic, n, turn=0):
    """The stencilled figure alone, stood upright, and where its paint is."""
    on, off = FIGURES[n]; ink = np.zeros(pic.shape[:2], np.uint8)
    for p in on: cv2.fillPoly(ink, [np.array(p, np.int32)], 255, cv2.LINE_AA)
    for p in off: cv2.fillPoly(ink, [np.array(p, np.int32)], 0, cv2.LINE_AA)
    ys, xs = np.where(ink > 127); m = cv2.getRotationMatrix2D((float(xs.mean()), float(ys.mean())), turn, 1); h, w = ink.shape
    pic, ink = (cv2.warpAffine(a, m, (w, h), flags=cv2.INTER_CUBIC) for a in (pic, ink.astype(np.float32) / 255)); ys, xs = np.where(ink > .5); s = np.s_[ys.min() - 3:ys.max() + 4, xs.min() - 3:xs.max() + 4]; return pic[s], np.clip(ink[s], 0, 1)

def number(IM, view, old, fig, centre, height, pale=150, dye=(1, 1, 1)):
    """Lift the painted number inside the box `old` off the plate and stencil the new one, in bone white unless a `dye` is given."""
    if view == 'back' and pale == 128: centre, height = (centre[0], LOW[0]), height * LOW[1]
    im = IM[view]; k = im.shape[1] / 1659; x0, y0, x1, y1 = (int(a * k) for a in old); hide = np.zeros(im.shape[:2], np.uint8)
    box = (im[y0:y1, x0:x1].min(2) > pale).astype(np.uint8); hide[y0:y1, x0:x1] = cv2.dilate(cv2.morphologyEx(box, cv2.MORPH_CLOSE, np.ones((25, 25))), np.ones((9, 9))) * 255; im[:] = cv2.inpaint(im, hide, 9, cv2.INPAINT_TELEA)
    pic, ink = fig; s = height * k / pic.shape[0]; pic, ink = (cv2.resize(a, None, fx=s, fy=s, interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC) for a in (pic, ink)); h, w = ink.shape
    # The paint keeps its own scratches; the shade it had on the ridge of his illustration goes.
    lum = pic.astype(np.float32).mean(2); soft = cv2.GaussianBlur(lum * ink, (0, 0), 6 * k) / np.maximum(.05, cv2.GaussianBlur(ink, (0, 0), 6 * k)); pic = np.clip(pic * (192 / np.maximum(60, soft))[..., None], 0, 235) * np.array(dye)
    lay(im, pic, np.clip(cv2.GaussianBlur(ink, (0, 0), .8), 0, 1) * .94, int(centre[0] * k - w / 2), int(centre[1] * k - h / 2))

FACE = [(758,390),(892,390),(893,470),(880,506),(862,521),(795,521),(778,506),(757,470)]
ASIDE = (((352, 8), (395, 13), (425, 20), (455, 24), (478, 13), (500, 4), (555, 0)), 97)
def straighten(im, k, line, out, side=1, half=80, mid=826, at=826, eye=None):
    """He was painted looking aside. `line`: how far his nose, brow to chin, stands from the middle; it comes back, and the cheeks share the room. `out`: where his right cheek really ends, so that the whole lens fits. `side` -1: the same face, mirrored. `at`: the middle of the helmet, when the picture's is not the same; the chin guard stays. `eye`: how far his good eye was painted; it goes as far from the nose as the other."""
    ys, off = zip(*line); gy, gx = np.mgrid[0:im.shape[0], 0:im.shape[1]].astype(np.float32); y = gy / k; x = (gx / k - np.interp(y, (490, 521), (at, mid))) * side
    o = np.interp(y, ys, off); src = np.where(x < 0, o + x * (o + out) / half, o + x * (half + 4 - o) / half)
    if eye: far = o + 46 * (half + 4 - o) / half; e = far + (eye - far) * np.interp(y, (370, 392, 440, 480), (0, 1, 1, 0)); src = np.where(x < 0, src, np.where(x < 46, o + x * (e - o) / 46, e + (x - 46) * (half + 4 - e) / (half - 46)))
    return cv2.remap(im, ((src * side + mid) * k).astype(np.float32), gy, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)

def face(IM, pic, marks, to=((778,415),(873,415),(827,506)), hole=FACE, aside=None):
    """His face in the helmet of number 9: both eyes and the mouth land where the relief expects them."""
    im = IM['front']; k = im.shape[1] / 1659; h, w = im.shape[:2]; m = cv2.getAffineTransform(np.float32(marks), np.float32(to) * np.float32(k)); own = cv2.warpAffine(pic, m, (w, h), flags=cv2.INTER_CUBIC)
    if aside: own = straighten(own, k, *aside)
    a = np.zeros((h, w), np.float32); cv2.fillPoly(a, [(np.array(hole) * k).astype(np.int32)], 1); lay(im, own, cv2.GaussianBlur(a, (0, 0), 3 * k), 0, 0)

def repaint(IM, tint, boxes, keep=1):
    """The teal inside these boxes takes another colour and keeps its shading."""
    for v, (x0, x1, y0, y1) in boxes.items():
        k = IM[v].shape[1] / 1659; c = IM[v][int(y0 * k):int(y1 * k), int(x0 * k):int(x1 * k)]; f = c.astype(np.float32); lum = f @ np.array([.114, .587, .299], np.float32)
        a = np.clip((f[..., 0] - f[..., 2] - 12) / 22, 0, 1); a = cv2.GaussianBlur(a, (0, 0), 1)[..., None]; c[:] = np.clip(f * (1 - a) + lum[..., None] * np.array(tint) * a, 0, 255).astype(np.uint8)
FOREARMS = dict(front=(1190, 1500, 880, 1320), back=(150, 470, 880, 1320), side=(530, 805, 630, 815))

def band(IM, mid, front, tint, lift=0):
    """A painted band over his left shoulder pad only: the outline drawn on the front picture is mirrored on the back one."""
    for v in ('front', 'back'):
        im = IM[v].copy(); k = im.shape[1] / 1659; m = np.zeros(im.shape[:2], np.float32); cv2.fillPoly(m, [(np.array([(x if v == 'front' else 2 * mid - x, y) for x, y in front]) * k).astype(np.int32)], 1, cv2.LINE_AA)
        f = im.astype(np.float32); lum = f @ np.array([.114, .587, .299], np.float32); a = np.clip((f[..., 0] - f[..., 2] - 12) / 22, 0, 1) * m; a = cv2.GaussianBlur(a, (0, 0), .8)[..., None]
        IM[v + 'L'] = np.clip(f * (1 - a) + (lum[..., None] + lift * np.clip(lum[..., None] / 60, 0, 1)) * np.array(tint) * a, 0, 255).astype(np.uint8)

# The name on his back: over the plate on the shirt for number 9's armour, on the plate itself for the goalkeeper's, whose number makes room. Pale on cloth, black on steel.
LOW = (735, .8)
def lettering(who, height, wide, tone):
    """His name in paint that has seen some matches: chipped, and squeezed if it is long."""
    from PIL import Image, ImageDraw, ImageFont
    f = ImageFont.truetype('impact.ttf', 200); gap = 14; s = [f.getbbox(c) for c in who]; w = sum(b[2] - b[0] + gap for b in s) - gap; top, foot = min(b[1] for b in s), max(b[3] for b in s); im = Image.new('L', (w, foot - top)); d = ImageDraw.Draw(im); x = 0
    for c, b in zip(who, s): d.text((x - b[0], -top), c, 255, f); x += b[2] - b[0] + gap
    w = min(wide, w * height / im.height); ink = np.array(im.resize((int(w), int(height)), Image.LANCZOS), np.float32) / 255; h, w = ink.shape; g = np.random.default_rng(sum(map(ord, who)))
    cloud = lambda r: (lambda a: (a - a.mean()) / a.std())(cv2.GaussianBlur(g.standard_normal((h, w)).astype(np.float32), (0, 0), r)); chips = np.clip(np.clip(cloud(2.4) * 2 - 4, 0, 1) + np.clip(cloud(1.3) * 2 - 4.6, 0, 1), 0, 1)
    return np.clip((tone + 8 * cloud(6))[..., None] * np.array([.93, .98, 1.03]), 0, 235).astype(np.uint8), ink * (1 - .7 * chips)
def name(IM, who, heavy, spot=None):
    im = IM['back']; k = im.shape[1] / 1659; x, y, height, wide = spot or ((829, 598, 52, 290 if who != 'Steenkamp' else 250) if heavy else (836, 557, 46, 212))
    pic, ink = lettering(who.upper(), height * k, wide * k, 30 if heavy else 200); h, w = ink.shape; lay(im, pic, ink * .94, int(x * k - w / 2), int(y * k - h / 2))
ONE = [(806,582),(857,582),(857,773),(882,774),(882,816),(781,816),(781,774),(802,773),(802,643),(776,642),(776,615),(786,607),(787,600)]
def lower(IM):
    """The goalkeeper's own number, painted with him, makes room too."""
    im = IM['back']; k = im.shape[1] / 1659; x0, y0, x1, y1 = (int(a * k) for a in (770, 576, 888, 822)); m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [(np.array(ONE) * k).astype(np.int32)], 255, cv2.LINE_AA)
    number(IM, 'back', (768, 572, 888, 826), (im[y0:y1, x0:x1].copy(), m[y0:y1, x0:x1].astype(np.float32) / 255), (829, 698), 246, 128)
