"""Anvil's number 8, Viktor Morozov, a Tank and their captain: two steel cones on a bare helmet, the widest shoulders of the league."""
from anvil_heavy import *
TUBES = CAGE + SMALL[:3] + SMALL[5:7] + spike(108, 268, 222, 158, 36); SLIM = {'pad': 1.12}
# His number is dark red, as on the title.
OXBLOOD = (.13, .14, .56)
def RETOUCH(IM, folder): number(IM, folder, 'RightWingFoward.jpeg', 8, 13, OXBLOOD); leather(IM)
