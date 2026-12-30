"""Number 11, Oakes, on the bench: the calm armour of number 9 under a teal helmet, a lens over his left eye."""
from calm_runner import *
KIT = A.kit(ours=True, helmet=C.helmet); SIZE = (2048, 1024)
features(eyes=[(776,417)], lens=(862,420,27), nose=(820,421,819,463,480,26,1), mouth=(821,507,33,"teeth"), chin=(825,533,7), bone=.7)
def RETOUCH(IM, folder): dress(IM, folder, 11, 4, turned=True, lens=True); R.repaint(IM, (.98, 1, 1), R.FOREARMS)
