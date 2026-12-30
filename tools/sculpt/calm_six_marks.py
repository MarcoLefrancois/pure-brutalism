"""Number 6, Ludlam, from her calm pictures."""
from boiler_six_marks import *
import calm as C, boiler_six_marks as _six
FILES = C.views(6, "backg"); SOFT = {"face": 250, "torso": 60, "leg": 12, "arm": 60, "pad": 60, "head": 60, "neck": 60}; INK = {"face": .45, "neck": .45}; SEAMS = {"torso": 4, "leg": 3, "arm": 6}; MEND = {"torso": (30, 110), "arm": (70, 60)}
def RETOUCH(IM, folder): _six.RETOUCH(IM, folder, "repaint/9-left.jpeg")
# Inside her leg the front and the back meet on their black outline: a band of shadow once, a hard black stripe on calm paint. Both now stop just short of the line.
_at = lambda pts, y: float(np.interp(y, *zip(*pts)))
_s = P['leg']['seam']; _front, _back = [(1160,843),(1300,853),(1360,868),(1400,878),(1455,904),(1510,914),(1600,938),(1750,949),(1870,996),(2010,998),(2095,1010)], [(1160,823),(1300,815),(1360,793),(1400,785),(1455,761),(1510,750),(1600,717),(1750,711),(1870,668),(1970,645),(2095,640)]
P = {**P, 'leg': {**P['leg'], 'seam': {**_s, 'front': [(y, _at(_front, y), b) for y, _, b in _s['front']], 'back': [(y, a, _at(_back, y)) for y, a, _ in _s['back']]}}}
