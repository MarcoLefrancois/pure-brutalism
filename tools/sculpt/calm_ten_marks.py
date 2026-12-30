"""Number 10, Wragg, on the bench: the calm armour of number 9 under a teal helmet, a shut mouth and a brown beard."""
from calm_runner import *
KIT = A.kit(ours=True, helmet=C.helmet); SIZE = (2048, 1024)
features(eyes=[(774,421),(864,421)], nose=(823,424,823,464,477,28,1.05), mouth=(822,503,40,"shut"), chin=(826,533,9), bone=.85)
def RETOUCH(IM, folder): dress(IM, folder, 10, 5, turned=True); A.stain(IM, JAW, (.34, .42, .56), .8, [[(796,496),(856,496),(856,508),(796,508)]])
