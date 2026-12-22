"""Number 8, Mercer, a Striker and the name on the poster: number 9's armour, a lens in place of his right eye."""
from runner import *
optic(-1)
# The helmet is built round 835 and the face was painted round 826: his comes to the middle, relief and paint together.
P['face']['relief'] = [(v, [(x + 6, y) for x, y in p], d) if v == 'front' else (v, p, d) for v, p, d in P['face']['relief']]
OPENING = [(758,390),(898,390),(899,470),(884,506),(862,521),(795,521),(778,506),(757,470)]
def RETOUCH(IM, folder): dress(IM, folder, 'RightWingFoward.jpeg', 8, 13, ((1141,500),(1229,510),(1161,608)), (*R.ASIDE, 1, 80, 826, 832, 44), chest=814, hole=OPENING)
