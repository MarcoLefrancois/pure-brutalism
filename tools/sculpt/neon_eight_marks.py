"""Shinkuro's number 8, Sato, the Striker, from his own front picture: a shut mouth, straight black eyebrows, a thin scar down one cheek."""
from runner import *
import bench as B, guests as G
FILES = {**FILES, 'front': 'Kaito Sato.jpg'}; KIT = G.coat('neon'); SIZE = (2048, 1024)
# He was painted in number 9's own outline, to the pixel. His eyes sit less deep, and the bridge of his nose is lower.
carve(P['face'], RUNNER, eyes=[(782,417),(870,415)], nose=(825,424,826,468,480,23,.72), mouth=(826,505,36,'shut'), chin=(828,532,6), guard=GUARD, bone=.65, deep=9)
# His skin is a shade paler than number 9's, whose back and side he borrows.
def RETOUCH(IM, folder):
    for v in ('back', 'side'): IM[v][:] = G.tan(IM[v], (1.12, 1.09, 1.045))
    R.number(IM, 'back', (758, 652, 900, 862), B.figure(8), (829, 757), 192)
