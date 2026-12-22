"""Anvil's number 6, Drozdov, an Enforcer: a crest of steel blades over a red helmet."""
from anvil_heavy import *
KIT = A.kit(strip=False)
TUBES = CAGE + [([(829, y + 14, z), (829, (y + ty) / 2, (z + tz) / 2), (829, ty, tz)], [24, 14, .8]) for y, z, ty, tz in [(232, 748, 176, 700), (196, 800, 122, 772), (184, 862, 100, 862), (196, 924, 122, 954), (236, 972, 182, 1026)]]
def RETOUCH(IM, folder): number(IM, folder, 'LeftWingMidFiler.jpeg', 6); leather(IM)
