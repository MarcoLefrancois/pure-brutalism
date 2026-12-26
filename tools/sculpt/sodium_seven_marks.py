"""Dusthaven's number 7, Miller, the Striker, from his own front picture: a crooked half smile, freckles, a fresh black eye and a split lip."""
from runner import *
import bench as B, guests as G
FILES = {**FILES, 'front': 'ColeDustMiller7.jpeg'}; KIT = G.coat('sodium'); SIZE = (2048, 1024)
# He was painted in number 9's own outline, to the pixel, with his own number on.
carve(P['face'], RUNNER, eyes=[(782,417),(868,415)], nose=(829,424,831,468,481,24,.78), mouth=(831,504,40,'shut'), chin=(828,533,7), guard=GUARD, bone=.7, deep=9)
# His skin is paler than number 9's, whose back and side he borrows.
def RETOUCH(IM, folder):
    for v in ('back', 'side'): IM[v][:] = G.tan(IM[v], (1.12, 1.09, 1.045))
    R.number(IM, 'back', (758, 652, 900, 862), B.figure(7), (829, 757), 192)
