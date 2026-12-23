"""Tarragona's number 2, Cruz, the Tank, from his own front picture: a black beard, a burnt cheek, no cage and no spikes, so that his face shows."""
from anvil_heavy import *
import bench as B, guests as G
FILES = {**FILES, 'front': '2-front.jpeg'}; BARS = {**BARS, 'bare': []}; KIT = G.coat('forge'); TUBES = []
P['head']['relief'] = P['head']['relief'][:3]  # the last one is the clamp of the cage
P['face']['relief'] = [('front', [(812,360),(846,360),(864,420),(829,434),(794,420)], 9)] + P['face']['relief'][1:3] + [('front', [(770,440),(829,428),(888,440),(896,500),(868,545),(829,556),(790,545),(762,500)], 6)]
# His back and his side are the goalkeeper's: that skin takes his darker tone.
def RETOUCH(IM, folder):
    for v in ('back', 'side'): IM[v][:] = G.tan(IM[v], (.80, .85, .90))
    R.number(IM, 'back', (768, 572, 888, 826), B.figure(2), (829, 698), 218, 128)
