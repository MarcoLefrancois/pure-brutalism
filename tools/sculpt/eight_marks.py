"""Number 8, Mercer, a Striker and the name on the poster: number 9's armour, a lens in place of his right eye."""
from runner import *
OPENING = [(758,390),(898,390),(899,470),(884,506),(862,521),(795,521),(778,506),(757,470)]
carve(P['face'], RUNNER, eyes=[(877,416)], lens=(789,416,29), nose=(834,424,838,459,477,30,1.2), mouth=(833,504,37,'teeth'), chin=(830,533,7), guard=GUARD, bone=1.15)
def RETOUCH(IM, folder): dress(IM, folder, 'RightWingFoward.jpeg', 8, 13, ((1141,500),(1229,510),(1161,608)), (*R.ASIDE, 1, 80, 826, 832, 44), chest=814, hole=OPENING)
