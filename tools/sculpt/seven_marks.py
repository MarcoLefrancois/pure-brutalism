"""Number 7, Priestley, a Striker: number 9's armour, fins on the shoulders, a lens in place of his right eye."""
from runner import *
STUDS = [(s, (.3, .95, 0), .15, .075, 'trim', .24, .08) for s in 'LR']
carve(P['face'], RUNNER, eyes=[(870,416)], lens=(777,420,30), nose=(830,426,836,464,481,28,1.15), mouth=(831,507,36,'teeth'), chin=(830,534,7), guard=GUARD)
def RETOUCH(IM, folder): dress(IM, folder, 'RightWingMidFiler.jpeg', 7, 8.3, ((943,506),(1045,501),(983,610)))
