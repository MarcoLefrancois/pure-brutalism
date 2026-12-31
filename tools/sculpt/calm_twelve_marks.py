"""Number 12, Cinder, on the bench: the calm armour of the goalkeeper under a teal helmet without a spike, steel forearms, soot round the eyes."""
from calm_heavy import *
from anvil_heavy import CAGE
KIT = A.kit(ours=True, helmet=C.helmet); SIZE = (2048, 1024); TUBES = CAGE
def RETOUCH(IM, folder): C.stencil(IM, 12, True); R.repaint(IM, (.98, 1, 1), R.FOREARMS); A.stain(IM, [[(748,346),(910,346),(910,400),(870,412),(829,396),(788,412),(748,400)]], (.32, .32, .34), .8)
