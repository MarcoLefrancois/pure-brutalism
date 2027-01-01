"""Number 4, Weber of Rheinwerk: the calm armour of number 9 in slate and brass, under a face nobody else wears. His nose was broken once, his right eye measures you."""
import slates
from calm_runner import *
KIT, SIZE = slates.kit, (2048, 1024)
features(eyes=[(784,414),(868,412)], nose=(820,420,826,462,475,28,1.08), mouth=(826,500,34,"shut"), chin=(827,532,9), bone=.95)
def RETOUCH(IM, folder): dress(IM, folder, 4, 'weber')
