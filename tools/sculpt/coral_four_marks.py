"""Cinderfall's number 4, Kowalski, the Enforcer, from his own front picture: a red horseshoe moustache, a shaved chin, no cage and no spikes, so that his face shows."""
from anvil_heavy import *
import bench as B, guests as G
FILES = {**FILES, 'front': 'Jax Kowalski.jpg'}; BARS = {**BARS, 'bare': []}; KIT = G.coat('coral'); TUBES = []
P['head']['relief'] = P['head']['relief'][:3]  # the last one is the clamp of the cage
carve(P['face'], HEAVY, eyes=[(781,375),(876,375)], nose=(829,380,829,418,436,30,1.05), mouth=(829,474,42,'shut'), chin=(830,520,9), beard=4, bone=.75, deep=8)
def RETOUCH(IM, folder): R.number(IM, 'back', (768, 572, 888, 826), B.figure(4), (829, 698), 218, 128)
