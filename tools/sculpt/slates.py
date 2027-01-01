"""Rheinwerk Wreckers in the calm paint of the Boilermen: the body and the face of one of ours, another number, slate for the teal, and something of his own on the skin.
Even colours have no highlight, so the paint has none either. Weber alone has a face nobody else wears: slate_four_marks.py.

  uv run --no-project --with numpy --with pillow --with opencv-python-headless --with scipy --with shapely python tools/sculpt/sculpt.py slate_six <pictures>
Who borrows from whom is written in src/game/sculpt.ts ("slate_six:calm_twelve")."""
import importlib, cv2, numpy as np, anvil as A, calm as C, retouch as R
from anvil_runner import JAW
SLATE, BRASS = np.array([1.27, 1.03, .90], np.float32), np.array([.38, .78, 1.02], np.float32)
def flat(tint, k): return lambda lum: lum[..., None] * tint * k
PLATE, PAD, CLOTH = flat(SLATE, .9), flat(SLATE, 1.1), np.array([.78, .74, .74], np.float32)
def kit(atlas, cell):
    """Slate plates, a little paler on the shoulders, which are most of a man from above, cloth of a cold black. The white stripes turn to brass: left white, he was taken for a man of Valkyrion. The face keeps its own colours: grey eyes are as blue as the plates were."""
    x, y, w, h = cell['face']; face = atlas[y:y + h, x:x + w].copy(); pads = atlas.copy(); coat = lambda dye: A.kit(strip=False, dye=dye, cloth=CLOTH, helmet=PLATE)
    coat(PLATE)(atlas, cell); coat(PAD)(pads, cell)
    for x0, y0, w0, h0 in (cell[k] for k in ('pad', 'padL') if k in cell): atlas[y0:y0 + h0, x0:x0 + w0] = pads[y0:y0 + h0, x0:x0 + w0]
    for k, low in (('pad', 0), ('padL', 0), ('leg', .53)):  # below the knee, whose cap stays bone
        if k not in cell: continue
        x0, y0, w0, h0 = cell[k]; y0, h0 = y0 + int(h0 * low), h0 - int(h0 * low); c = atlas[y0:y0 + h0, x0:x0 + w0]; f = c.astype(np.float32); a = cv2.GaussianBlur(np.clip((f.min(2) - 148) / 14, 0, 1) * np.clip((f[..., 2] - f[..., 0] - 6) / 8, 0, 1), (0, 0), .8)[..., None]; c[:] = np.clip(f * (1 - a) + A.light(f)[..., None] * BRASS * a, 0, 255).astype(np.uint8)
    atlas[y:y + h, x:x + w] = face
def dress(n, body):
    """Before the lender's marks are read: the number he stencils becomes this man's."""
    his = C.stencil; C.stencil = lambda IM, _, heavy, x=790: his(IM, n, heavy, x); marks = importlib.import_module(body + '_marks'); own = getattr(marks, 'RETOUCH', None)
    def retouch(IM, folder):
        if own: own(IM, folder)
        else: C.stencil(IM, n, False)  # number 9 was painted with his own on
        for f in TOUCH.get(n, ()): f(IM)
    return dict(RETOUCH=retouch, KIT=kit, SIZE=(2048, 1024))
def tone(*t):
    import guests as G
    def f(IM):
        for v in IM: IM[v][:] = G.tan(IM[v], t)
    return f
def paint(shapes, tint, deep=.8, skip=()): return lambda IM: A.stain(IM, shapes, tint, deep, skip)
MOUTH, FAIR, DARK, INK = [(796,492),(866,492),(866,526),(796,526)], (.42, .80, 1.12), (.34, .40, .50), (.62, .50, .42)
# Eleven men wear the face of a Boilerman, and three pairs wear the same one here: skin, beard and war paint tell them apart, and follow the portrait each has (tools/portraits/guests.json).
TOUCH = {
 1: [tone(.90, .92, .95)],
 2: [tone(1.10, 1.06, 1.02), paint([[(748,430),(790,424),(790,440),(748,446)], [(868,424),(910,430),(910,446),(868,440)]], INK, .85)],
 3: [tone(1.14, 1.08, 1.02), paint([[(752,440),(902,440),(902,456),(752,456)]], INK, .85)],
 4: [paint(JAW, FAIR, .85, [MOUTH])],  # On trial, until his picture is here.
 5: [tone(.72, .77, .84), paint(JAW, DARK, .85, [MOUTH])],
 6: [tone(.86, .89, .93)],
 7: [tone(.90, .92, .95)],
 8: [tone(.76, .80, .86), paint([[(862,440),(872,440),(888,492),(878,492)], [(882,440),(892,440),(904,484),(894,484)]], INK, .9)],
 9: [tone(.86, .89, .92)],
 10: [tone(.50, .55, .61)],
 11: [tone(.80, .84, .89), paint([[(820,366),(834,366),(834,408),(820,408)]], INK, .85)],
 12: [tone(.74, .78, .84)],
}
