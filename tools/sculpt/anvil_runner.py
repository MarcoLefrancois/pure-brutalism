"""Anvil's light men wear number 9's armour under a red helmet with a steel strip. Their faces are other men's, turned about and marked."""
from runner import *
import anvil as A
KIT = A.kit(); SIZE = (2048, 1024)
def man(IM, folder, file, marks, n=None, turn=0, aside=None):
    pic = R.picture(folder, file)
    if n: fig = R.figure(R.picture(folder, n[0]), n[1], turn); R.number(IM, 'front', (722, 672, 846, 855), fig, (790, 764), 166); R.number(IM, 'back', (758, 652, 900, 862), fig, (829, 757), 192)
    R.face(IM, *A.mirrored(pic, marks), aside=aside)
EYES = [[(752,392),(898,392),(898,436),(850,446),(826,436),(800,446),(752,436)]]
JAW = [[(757,455),(790,470),(826,474),(862,470),(893,455),(880,520),(860,560),(795,560),(775,520)]]; MOUTH = [[(790,488),(826,482),(862,488),(866,514),(826,524),(786,514)]]
