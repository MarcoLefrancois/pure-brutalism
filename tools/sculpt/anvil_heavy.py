"""Anvil's heavies wear the goalkeeper's armour, with leather forearms."""
from one_marks import *
import retouch as R, anvil as A
KIT = A.kit(shell=False); SIZE = (2048, 1024)
def spike(dx, y, tx, ty, r=26): return [([(829 + s * dx, y, 862), (829 + s * (dx + tx) / 2, (y + ty) / 2, 860), (829 + s * tx, ty, 856)], [r, r * .55, .8]) for s in (-1, 1)]
SMALL = TUBES[-10:]; CAGE = TUBES[:-10]
def number(IM, folder, file, n, turn=0, dye=(1, 1, 1)):
    fig = R.figure(R.picture(folder, file), n, turn); R.number(IM, 'front', (778, 650, 882, 854), fig, (829, 752), 190, 128, dye); R.number(IM, 'back', (768, 572, 888, 826), fig, (829, 698), 218, 128, dye)
def leather(IM): R.repaint(IM, (.5, .7, .98), R.FOREARMS)
