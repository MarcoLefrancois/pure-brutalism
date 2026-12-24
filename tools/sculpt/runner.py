"""Players made from number 9: everything of his but the number, the face and the pieces named in their own marks."""
from nine_marks import *
import retouch as R
HEADZ = 880; TRIM = (565, 605, 1180, 1225)
def dress(IM, folder, file, n, turn, marks, aside=None, chest=790, hole=R.FACE):
    pic = R.picture(folder, file); fig = R.figure(pic, n, turn); R.number(IM, 'front', (722, 672, 846, 855), fig, (chest, 764), 166); R.number(IM, 'back', (758, 652, 900, 862), fig, (829, 757), 192); R.face(IM, pic, marks, hole=hole, aside=aside)
