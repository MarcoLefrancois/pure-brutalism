"""Tarragona's number 2, Cruz, the Tank, from his own front picture: a black beard, a burnt cheek, no cage and no spikes, so that his face shows."""
from anvil_heavy import *
import bench as B, guests as G
FILES = {**FILES, 'front': '2-front.jpeg'}; BARS = {**BARS, 'bare': []}; KIT = G.coat('forge'); TUBES = []
P['head']['relief'] = P['head']['relief'][:3]  # the last one is the clamp of the cage
carve(P['face'], HEAVY, eyes=[(786,371),(875,371)], nose=(829,376,829,412,431,30,1.05), mouth=(829,465,42,'shut'), chin=(830,516,8), beard=6, bone=.7, deep=7)
# His back and his side are the goalkeeper's: that skin takes his darker tone.
def RETOUCH(IM, folder):
    for v in ('back', 'side'): IM[v][:] = G.tan(IM[v], (.80, .85, .90))
    R.number(IM, 'back', (768, 572, 888, 826), B.figure(2), (829, 698), 218, 128)
