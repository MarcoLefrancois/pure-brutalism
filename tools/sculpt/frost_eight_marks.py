"""Valkyrion's number 8, Lindqvist, the Striker, from her own front picture: a shut mouth, tape across her nose, fair hair at the temples."""
from runner import *
import cv2, bench as B, guests as G
FILES = {**FILES, 'front': '8-front.jpeg'}; KIT = G.coat('frost'); SIZE = (2048, 1024)
# Everything below is measured in number 9's outline. The armour stays; the woman under it has narrower shoulders, thinner arms and neck, a waist, and hips. By height: width, depth.
SLIM = dict(torso=[(.8, .98, 1), (.98, .97, 1), (1.07, .87, .92), (1.17, .74, .8), (1.27, .77, .84), (1.42, .86, .97), (1.55, .85, .92), (1.75, .84, .86)],
            arm=[(.75, .84, .84), (.93, .8, .8), (1.24, .76, .76), (1.6, .78, .8)], leg=[(0, .88, .94), (.13, .84, .88), (.5, .85, .88), (.7, .9, .93), (.97, .98, 1)], pad=.8, neck=.78, face=.95, head=.95)
armX = lambda Y: np.interp(Y, [.93, 1.24, 1.6], [.49, .44, .335]); padX = lambda x: (x - 1130) * K * 1.04 + .345
# Her second picture (2026-12-25) gives her shoulders of her own, lower and closer in. Her left pad and arm are drawn back out to number 9's outline, where the
# marks look for them; SLIM narrows the solid afterwards. By row: how far down and how far in she was painted, and where the pad or the arm begins.
DOWN = lerp([(455, 0), (490, 32), (534, 29), (570, 25), (642, 18), (714, 10), (768, 5), (860, 0)])
IN = lerp([(480, 28), (534, 34), (570, 39), (606, 43), (660, 46), (714, 42), (768, 40), (860, 40), (930, 36), (1000, 33), (1070, 25), (1105, 19), (1175, 15), (1328, 10), (1380, 0)])
FROM = lerp([(800, 965), (895, 1085), (965, 1152), (1000, 1160), (1070, 1193), (1150, 1232), (1250, 1213), (1328, 1245)])
EDGE = lerp([(498, 1073), (516, 1144), (534, 1181), (570, 1221), (606, 1244), (660, 1270), (714, 1246), (768, 1240), (860, 1264), (930, 1302), (1000, 1334), (1105, 1343), (1210, 1376), (1328, 1345)])
def CLEAN(view, im, folder):
    if view != 'front': return
    k = im.shape[1] / 1659; x, y = np.meshgrid(np.arange(im.shape[1]) / k, np.arange(im.shape[0]) / k)
    inward = IN(y) * np.clip((x - FROM(y)) / (EDGE(y) - FROM(y)), 0, 1); down = DOWN(y) * np.clip((x - 950) / 50, 0, 1)
    im[:] = cv2.remap(im, ((x - inward) * k).astype(np.float32), ((y + down) * k).astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
# Her back and her side are number 9's: his skin takes her paler tone, and her number is stencilled as on her chest.
carve(P['face'], RUNNER, eyes=[(782,417),(870,415)], nose=(825,426,825,465,481,22,.72), mouth=(829,506,36,'shut'), chin=(829,533,6), guard=GUARD, bone=.6)
def RETOUCH(IM, folder):
    for v in ('back', 'side'): IM[v][:] = G.tan(IM[v], (1.27, 1.18, 1.07))
    R.number(IM, 'back', (758, 652, 900, 862), B.figure(8), (829, 757), 192)
