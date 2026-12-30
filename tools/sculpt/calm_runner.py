"""Number 9's armour in its calm painting, for the men who borrow it. His plates and his open hands stay his own."""
import copy, nine_marks, retouch as R, bench as B, anvil as A, calm as C
from nine_pilot_marks import *
from nine_pilot_marks import CLEAN as cold
from anvil_runner import JAW
P = copy.deepcopy(nine_marks.P); P['face']['front'] = [(742, 360), (912, 360), (916, 455), (908, 490), (893, 522), (872, 552), (858, 580), (800, 580), (784, 552), (764, 522), (750, 490), (742, 455)]
for _part in ('arm', 'leg'): P[_part]['inset'] = 13
del PLATES
ROUND_HEAD = (*RUNNER[:2], 42); HEADZ = 880; TRIM = (565, 605, 1180, 1225)
def features(**f): carve(P['face'], ROUND_HEAD, guard=GUARD, deep=9, **f)
def dress(IM, folder, n, who=None, x=790, turned=False, file=None, lens=False):
    pic = R.picture(folder, file or f'repaint/{who or n}-front.jpeg'); cold('front', pic, folder); lens and C.lens(pic); C.stencil(IM, n, False, x); C.face(IM, pic, turned=turned)
