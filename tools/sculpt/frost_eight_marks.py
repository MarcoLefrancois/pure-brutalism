"""Valkyrion's number 8, Lindqvist, the Striker, from her own front picture: a shut mouth, tape across her nose, fair hair at the temples."""
from runner import *
import bench as B, guests as G
FILES = {**FILES, 'front': '8-front.jpeg'}; KIT = G.coat('frost'); SIZE = (2048, 1024)
# A lock of hair sticks out behind her helmet: it would widen it. Number 9 was painted on the same spot without it.
LOCK = [(953,478),(1000,478),(1000,528),(968,533),(945,527),(925,522),(926,513),(938,506)]
# She was painted in number 9's own outline. The armour stays; the woman under it has narrower shoulders, thinner arms and neck, a waist, and hips. By height: width, depth.
SLIM = dict(torso=[(.8, .98, 1), (.98, .97, 1), (1.07, .87, .92), (1.17, .74, .8), (1.27, .77, .84), (1.42, .86, .97), (1.55, .85, .92), (1.75, .84, .86)],
            arm=[(.75, .84, .84), (.93, .8, .8), (1.24, .76, .76), (1.6, .78, .8)], leg=[(0, .88, .94), (.13, .84, .88), (.5, .85, .88), (.7, .9, .93), (.97, .98, 1)], pad=.8, neck=.78, face=.95, head=.95)
armX = lambda Y: np.interp(Y, [.93, 1.24, 1.6], [.49, .44, .335]); padX = lambda x: (x - 1130) * K * 1.04 + .345
def CLEAN(view, im, folder):
    if view == 'front': R.borrow(im, R.picture(folder, '9-front.jpg'), LOCK)
# Her back and her side are number 9's: his skin takes her paler tone, and her number is stencilled as on her chest.
carve(P['face'], RUNNER, eyes=[(782,417),(870,415)], nose=(825,426,825,465,481,22,.72), mouth=(829,506,36,'shut'), chin=(829,533,6), guard=GUARD, bone=.6)
def RETOUCH(IM, folder):
    for v in ('back', 'side'): IM[v][:] = G.tan(IM[v], (1.27, 1.18, 1.07))
    R.number(IM, 'back', (758, 652, 900, 862), B.figure(8), (829, 757), 192)
