"""Number 11, Oakes, a Disruptor on the bench: a teal helmet, a lens over his left eye, steel on his hands."""
from anvil_runner import *
import bench as B
KIT = A.kit(ours=True)
carve(P['face'], RUNNER, eyes=[(776,417)], lens=(866,417,30), nose=(820,421,819,463,480,26,1), mouth=(821,507,33,'teeth'), chin=(825,533,7), guard=GUARD)
def RETOUCH(IM, folder): man(IM, folder, 'LeftWingMidfield.jpeg', ((902,524),(1024,519),(960,635))); B.light(IM, 11); R.repaint(IM, (.98, 1, 1), R.FOREARMS)
