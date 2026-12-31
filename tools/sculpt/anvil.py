"""Krasnometal Anvil: the same armour as the Boilermen, as on the picture of both captains, in red, steel, leather and dark brown."""
import cv2, numpy as np, retouch as R
RED, BROWN = np.array([.42, .38, 1.36], np.float32), np.array([.62, .78, 1.06], np.float32)
def light(f): return f @ np.array([.114, .587, .299], np.float32)
def red(lum):
    """Red paint under the same light: it goes pale where the painter put a highlight."""
    c = lum[..., None] * RED; shine = np.clip((lum - 135) / 110, 0, 1)[..., None]; return c * (1 - shine) + (c * .55 + lum[..., None] * np.array([.40, .42, .52], np.float32)) * shine

TEAL = np.array([1.36, 1.2, .42], np.float32)
def teal(lum): c = lum[..., None] * TEAL; shine = np.clip((lum - 150) / 105, 0, 1)[..., None]; return c * (1 - shine) + (c * .5 + lum[..., None] * .5) * shine

def kit(shell=True, strip=True, ours=False, dye=red, cloth=BROWN, helmet=None):
    """The last coat, on the unrolled painting: teal turns red, navy cloth turns brown, and the helmet may be painted with a bare steel strip.
    `ours`: a Boilerman keeps his colours, and his helmet turns teal. `dye`, `cloth`: another club's paint."""
    def coat(atlas, cell):
        f = atlas.astype(np.float32); seen = atlas if dye is red else atlas.copy(); own = helmet or (teal if ours else dye); b, r = f[..., 0], f[..., 2]; lum = light(f); a = cv2.GaussianBlur(np.clip((b - r - 9) / 16, 0, 1), (0, 0), .8)[..., None]
        if ours: a = a * 0
        blue = np.clip(((b - r) / np.maximum(b, 1) - .3) / .16, 0, 1)[..., None]; atlas[:] = np.clip(f * (1 - a) + (dye(lum) * blue + lum[..., None] * cloth * (1 - blue)) * a, 0, 255).astype(np.uint8)
        if not ours:  # a dent the painter lit with warm light would look like skin on red paint: bare steel shows there instead.
            # Ochre itself is as warm as skin, so on another club's paint the dents are looked for on the picture as it was.
            for part, low in (('pad', 95), ('leg', 150)):
                x, y, w, h = cell[part]; c = atlas[y:y + h, x:x + w]; f = seen[y:y + h, x:x + w].astype(np.float32); b, g, r = (f[..., i] for i in range(3)); warm = np.clip((r - low) / 30, 0, 1) * np.clip((g / np.maximum(r, 1) - .42) / .1, 0, 1) * np.clip(((r - b) / np.maximum(r, 1) - .2) / .1, 0, 1)
                warm = cv2.GaussianBlur(warm, (0, 0), 1.5)[..., None]; c[:] = np.clip(c * (1 - warm) + light(f)[..., None] * np.array([.93, .95, .97], np.float32) * warm, 0, 255).astype(np.uint8)
        if shell:
            x, y, w, h = cell['head']; c = atlas[y:y + h, x:x + w]; f = c.astype(np.float32); grey = np.clip((52 - (f.max(2) - f.min(2))) / 20, 0, 1); lum = light(f); u, v = np.meshgrid(np.arange(w) / w, np.arange(h) / h)
            if strip:  # round the crown the label is narrower: the strip widens to keep its breadth
                breadth = .03 / np.sqrt(np.maximum(.03, 1 - (1 - np.clip(v / .55, 0, 1)) ** 2)); d = np.minimum(np.abs(u - .25), np.abs(u - .75)); grey = grey * np.clip((d - breadth) * w / 3 + .5, 0, 1); edge = np.clip(1.6 - np.abs(d - breadth) * w / 3, 0, 1)
            else: edge = np.zeros((h, w))
            grey = cv2.GaussianBlur(grey.astype(np.float32), (0, 0), .8)[..., None]; c[:] = np.clip((f * (1 - grey) + own(lum * .92) * grey) * (1 - .8 * edge[..., None]), 0, 255).astype(np.uint8)
    return coat

def mirrored(pic, marks): w = pic.shape[1] - 1; l, r, m = marks; return pic[:, ::-1].copy(), ((w - r[0], r[1]), (w - l[0], l[1]), (w - m[0], m[1]))
def stain(IM, shapes, tint, deep, skip=()):
    """War paint or a beard on the front picture: these outlines darken, their drawing still shows through."""
    im = IM['front']; k = im.shape[1] / 1659; a = np.zeros(im.shape[:2], np.float32)
    for s in shapes: cv2.fillPoly(a, [(np.array(s) * k).astype(np.int32)], 1, cv2.LINE_AA)
    for s in skip: cv2.fillPoly(a, [(np.array(s) * k).astype(np.int32)], 0, cv2.LINE_AA)
    a = cv2.GaussianBlur(a, (0, 0), 2.5 * k)[..., None] * deep; f = im.astype(np.float32); f = f * (1 - a) + light(f)[..., None] * np.array(tint, np.float32) * a; im[:] = np.clip(f, 0, 255).astype(np.uint8)
