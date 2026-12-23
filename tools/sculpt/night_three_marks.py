"""Vespera's number 3, Vance, the Enforcer, from his own front picture: a grin with a steel tooth, a plain helmet, spikes on his right shoulder only."""
from anvil_heavy import *
import guests as G
FILES = {**FILES, 'front': 'Dante Vance.jpeg'}; BARS = {**BARS, 'bare': []}; KIT = G.coat('night'); TUBES = CAGE
P['face']['relief'] = [('front', [(812,360),(846,360),(866,420),(829,434),(792,420)], 9)] + P['face']['relief'][1:3]
SPIKES = [('R', x, y, 1) for x, y in [(1113,428), (1196,462), (1268,512), (1118,490), (1176,535), (1098,553), (1228,580), (1158,622)]] + [('R', x, y, -1) for x, y in [(1095,425), (1168,440), (1243,480)]]
def RETOUCH(IM, folder): G.star(IM, folder); R.number(IM, 'back', (768, 572, 888, 826), R.figure(R.picture(folder, 'defenseman2.jpeg'), 3), (829, 698), 218, 128)
