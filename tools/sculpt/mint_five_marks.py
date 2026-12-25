"""Aetheris's number 5, Takahashi, the Playmaker: number 9's armour, and his own face from his own picture: a goatee, a shut mouth, an old burn under his left eye."""
from runner import *
import bench as B, guests as G
KIT = G.coat('mint'); SIZE = (2048, 1024)
carve(P['face'], RUNNER, eyes=[(780,416),(876,416)], nose=(828,424,828,460,478,27,.85), mouth=(828,503,38,'shut'), chin=(828,533,8), guard=GUARD, bone=.85, deep=10, beard=3)
# He stands otherwise than number 9 on his picture, so only his face is taken from it. It goes lower and wider than the others': his beard and his burn are there.
HOLE = [(752,388),(904,388),(908,462),(894,506),(872,534),(786,534),(764,506),(748,462)]
def RETOUCH(IM, folder):
    for v in ('front', 'back', 'side'): IM[v][:] = G.tan(IM[v], (1.12, 1.09, 1.045))
    R.number(IM, 'front', (722, 672, 846, 855), B.figure(5), (790, 764), 166); R.number(IM, 'back', (758, 652, 900, 862), B.figure(5), (829, 757), 192)
    R.face(IM, R.picture(folder, 'Ren Takahashi (#5).jpeg'), ((825,330),(925,330),(875.5,437)), to=((780,416),(876,416),(828,503)), hole=HOLE)
