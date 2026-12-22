"""Players made from number 9: everything of his but the number, the face and the pieces named in their own marks."""
from nine_marks import *
import retouch as R
HEADZ = 880; TRIM = (565, 605, 1180, 1225)
def dress(IM, folder, file, n, turn, marks, aside=None, chest=790, hole=R.FACE):
    pic = R.picture(folder, file); fig = R.figure(pic, n, turn); R.number(IM, 'front', (722, 672, 846, 855), fig, (chest, 764), 166); R.number(IM, 'back', (758, 652, 900, 862), fig, (829, 757), 192); R.face(IM, pic, marks, hole=hole, aside=aside)
def optic(side):
    """A lens in place of one eye: the painted ring stands out of the face. -1 is his right eye."""
    x = 826 + side * 48; ring = [(x + 25 * np.cos(a), 415 + 25 * np.sin(a)) for a in np.linspace(0, 2 * np.pi, 20, endpoint=False)]; f = P['face']
    f['relief'] = [r for r in f['relief'] if not (r[2] == -7 and (np.mean([p[0] for p in r[1]]) - 826) * side > 0)] + [('front', ring, 21)]
