"""Number 3, Thackray: the calm armour of the goalkeeper, his own face, his studs and his steel forearms."""
from calm_heavy import *
from three_marks import STUDS, P as _his
P["face"] = _his["face"]
# His cage was painted without the bars that cross his face: only those at the edge are lifted off.
_side = [[(700,391),(752,410)], [(746,412),(754,466),(769,524),(788,557)], [(700,428),(746,458)]]
BARS = dict(BARS, bare=_side + [flip(l) for l in _side])
def RETOUCH(IM, folder): C.stencil(IM, 3, True); C.face(IM, R.picture(folder, "repaint/3-front.jpeg"), C.CAGE); R.repaint(IM, (.98, 1, 1), R.FOREARMS)
