"""Ironport and Vespera wear the armour of men already sculpted, in their own paint: another man's body and face, his own number, name
and helmet. Who borrows from whom is written in src/game/sculpt.ts ("iron_two:anvil_twelve")."""
import cv2, numpy as np, retouch as R, bench as B, anvil as A
def paint(dye, pale, start=135):
    """A colour under the same light as the painting: pale where the painter put a highlight."""
    dye, pale = np.array(dye, np.float32), np.array(pale, np.float32)
    def coat(lum): c = lum[..., None] * dye; shine = np.clip((lum - start) / 110, 0, 1)[..., None]; return c * (1 - shine) + (c * .55 + lum[..., None] * pale) * shine
    return coat
CLUB = {'iron': dict(dye=paint((.24, .93, 1.42), (.36, .46, .52), 150), cloth=(.66, .8, .98), strip=True, mark=(.2, .7, 1.1)),
        'night': dict(dye=paint((2.0, .5, 1.12), (.62, .38, .52), 130), cloth=(1.16, .78, .98), strip=False, mark=(1.5, .4, .95))}
NUMBER = 'zero one two three four five six seven eight nine ten eleven twelve'.split()
FIGURE = {3: ('defenseman2.jpeg', 0), 4: ('LeftWingMidfield.jpeg', 5.7), 5: ('CenterMidfield.jpeg', 0), 6: ('LeftWingMidFiler.jpeg', 0), 7: ('RightWingMidFiler.jpeg', 8.3), 8: ('RightWingFoward.jpeg', 13)}
def dress(name, folder):
    """Before the lender's marks are read: whatever number he stencils becomes this man's, and his red war paint takes the club's colour."""
    club, n = CLUB[name.split('_')[0]], NUMBER.index(name.split('_')[1]); own, drawn, stain = R.figure, B.figure, A.stain
    fig = (lambda: own(R.picture(folder, FIGURE[n][0]), n, FIGURE[n][1])) if n in FIGURE else lambda: drawn(n)
    R.figure = lambda *_: fig(); B.figure = lambda *_: fig()
    A.stain = lambda IM, shapes, tint, *rest: stain(IM, shapes, club['mark'] if tint[2] > 2 * tint[0] else tint, *rest)
    return dict(KIT=A.kit(strip=club['strip'], dye=club['dye'], cloth=np.array(club['cloth'], np.float32)), SIZE=(2048, 1024))
CLAMP = [(778,290),(784,283),(876,283),(882,290),(882,338),(858,338),(856,317),(803,317),(800,338),(778,338)]
def star(IM, folder):
    """The two stars were painted without a cage: the goalkeeper's clamps, which hold it to the helmet, come from his picture."""
    own, im = R.picture(folder, '1-front.jpg'), IM['front']; k = im.shape[1] / 1659; a = np.zeros(im.shape[:2], np.float32); cv2.fillPoly(a, [(np.array(CLAMP) * k).astype(np.int32)], 1, cv2.LINE_AA); R.lay(im, own, a, 0, 0)
def coat(club):
    """The club's paint, everywhere but on the face: a steel tooth and grey eyes are as blue as the armour was."""
    c = CLUB[club]; kit = A.kit(strip=c['strip'], dye=c['dye'], cloth=np.array(c['cloth'], np.float32))
    def lay(atlas, cell): x, y, w, h = cell['face']; face = atlas[y:y + h, x:x + w].copy(); kit(atlas, cell); atlas[y:y + h, x:x + w] = face
    return lay
