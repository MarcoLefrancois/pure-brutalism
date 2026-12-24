"""Faces in the round. The profile gives the nose to the whole row, cheeks included, and most men borrow somebody else's profile: here the
skull is a plain curve, and what stands out of it is placed where each man's own front picture shows it. Pixels of that picture; forward is positive."""
import numpy as np
# How far forward the skull stands, row by row, under the two helmets, and how much the cheeks fall back from there.
RUNNER = ([365,385,400,420,480,520,550,574], [132,135,137,129,127,123,115,112], 12)
HEAVY = ([332,352,372,400,440,470,500,535,560], [167,168,165,161,153,146,142,138,126], 6)
FINE = {'face': 128}; INK = {'face': .45}  # more points on a face, and a thinner contour, which would fill the small hollows
def _ring(x, y, r): return [(x + r * np.cos(a), y + r * np.sin(a)) for a in np.linspace(0, 2 * np.pi, 20, endpoint=False)]

def carve(face, skull, eyes, nose, mouth, chin, lens=None, guard=None, beard=0, bone=1, deep=13):
    """eyes: the painted ones. nose: middle and row of the bridge, of the tip, row of its base, half its width, how strong. mouth: middle, row, half its width, and 'shut', 'teeth' or 'roar'.
    chin: middle, row, how strong. lens: middle and radius. guard: the plate under his chin, middle, row and half its size. beard: how thick. bone: how strong brow and cheekbones are. deep: how far the eyes sink."""
    bx, by, tx, ty, base, half, strong = nose; mx, my, mw, kind = mouth; cx, cy, ch = chin; mid = (bx + tx) / 2
    def mould(x, y, front):
        bump = lambda a, b, rx, ry, h: h * np.exp(-((x - a) / rx) ** 2 - ((y - b) / ry) ** 2)
        soft = lambda t: (lambda c: c * c * (3 - 2 * c))(np.clip(t, 0, 1))
        dx = np.abs(x - 828); out = np.interp(y, *skull[:2]) - front - skull[2] * (dx / 88) ** 2
        # The nose: a ridge that widens down to the nostrils, and stops short above the lip.
        ridge = np.interp(y, [by - 12, by, by + .35 * (ty - by), by + .7 * (ty - by), ty, base - 7, base + 3], np.array([3, 9, 15, 24, 32, 27, 6]) * strong)
        wide = np.interp(y, [by, ty - 12, ty, base], [6, 8, 11, half * .62]); at = np.interp(y, [by, ty], [bx, tx]); out = out + ridge * (1 - soft((np.abs(x - at) - wide) / 12))
        for s in (-1, 1): out = out + bump(tx + s * half * .8, base - 11, 7, 7, 8 * strong)
        for ex, ey in eyes:
            s = np.sign(ex - mid); out = out + bump(ex, ey + 2, 19, 9, -deep) + bump(ex - s * 3, ey - 17, 32, 7, 9 * bone) + bump(ex + s * 19, ey + 33, 17, 12, 8 * bone)
        out = out + bump(bx, by - 6, 9, 6, -5)
        if lens: out = out + bump(lens[0], lens[1] + 38, 18, 10, 4 * bone)
        for s in (-1, 1): out = out + bump(828 + s * 60, my - 8, 14, 18, -8)
        if kind == 'roar': out = out + bump(mx, my, mw * .86, 27, -5) + bump(mx, my - 36, mw * .9, 7, 7) + bump(mx, my + 38, mw * .8, 7, 9)
        elif kind == 'teeth': out = out + bump(mx, my - 17, mw * .55, 5, -3) + bump(mx, my - 3, mw * .85, 9, 8) + bump(mx, my + 14, mw * .7, 5, 5)
        else: out = out + bump(mx, my - 6, mw * .7, 4.5, 6) + bump(mx, my, mw * .9, 2.5, -3) + bump(mx, my + 8, mw * .6, 5, 8)
        out = out + bump(cx, (my + cy) / 2 + 6, 24, 5, -4) + bump(cx, cy, 24, 11, ch)
        if beard: out = out + bump(mx, my - 24, mw * .9, 7, beard * .6) + beard * soft((y - my) / 25) * (1 - soft((dx - 48) / 20))
        if guard: gx, gy, gw, gh = guard; out = out + 9 * (1 - soft((np.abs(x - gx) - gw) / 6)) * (1 - soft((np.abs(y - gy) - gh) / 5))
        return out
    face.update(step=5, mould=mould, relief=[('front', _ring(*lens), 21)] if lens else [])
GUARD = (828.5, 556, 38, 15)
