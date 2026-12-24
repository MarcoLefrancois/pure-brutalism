"""Anvil's number 7, Kasatkin, a Striker: a lens over his left eye and a black beard."""
from anvil_runner import *
carve(P['face'], RUNNER, eyes=[(793,415)], lens=(872,416,28), nose=(822,424,827,461,477,29,1.2), mouth=(829,505,36,'teeth'), chin=(829,533,7), guard=GUARD, bone=1.15, beard=3)
def RETOUCH(IM, folder): man(IM, folder, 'RightWingFoward.jpeg', ((1141,500),(1229,510),(1161,608)), ('RightWingMidFiler.jpeg', 7), 8.3, (*R.ASIDE, -1)); A.stain(IM, JAW, (.36, .34, .36), .8, MOUTH)
