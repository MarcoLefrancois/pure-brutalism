"""Oakhaven's number 5, Novak, the Playmaker, from his own front picture: a long hollow face, clean-shaven, that is not out of breath."""
from runner import *
import bench as B, guests as G
FILES = {**FILES, 'front': '5-Tomas-Novak-front.jpeg'}; KIT = G.coat('moss'); SIZE = (2048, 1024)
# He was painted in number 9's own outline, to the pixel, with his own number on.
carve(P['face'], RUNNER, eyes=[(784,414),(872,411)], nose=(827,418,829,470,484,24,.92), mouth=(828,509,38,'shut'), chin=(828,540,8), guard=GUARD, bone=1.15, deep=12)
# His skin is paler than number 9's, whose back and side he borrows.
def RETOUCH(IM, folder):
    for v in ('back', 'side'): IM[v][:] = G.tan(IM[v], (1.14, 1.1, 1.03))
    R.number(IM, 'back', (758, 652, 900, 862), B.figure(5), (829, 757), 192)
