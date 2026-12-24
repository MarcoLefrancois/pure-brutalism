"""Number 6, Ludlam, a Disruptor: number 9's armour cut slimmer, a lens for her left eye, a braid down her back."""
from runner import *
SLIM = dict(torso=.9, arm=.84, leg=.9, pad=.92, neck=.86)
TUBES = [([(862, 492, 985), (872, 540, 1052), (880, 580, 1092), (884, 620, 1112), (886, 660, 1124), (886, 700, 1130), (884, 735, 1130), (880, 775, 1126)], [15, 20, 15, 19, 14, 17, 10, 2], 'hair')]
carve(P['face'], RUNNER, eyes=[(784,416)], lens=(873,418,27), nose=(829,424,828,463,478,25,.9), mouth=(829,503,34,'teeth'), chin=(829,533,6), guard=GUARD, bone=.85)
def RETOUCH(IM, folder): dress(IM, folder, 'LeftWingMidFiler.jpeg', 6, 0, ((737,441),(839,437),(793,540)))
