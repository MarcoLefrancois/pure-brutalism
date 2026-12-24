"""Anvil's number 11, Kuvaldin, an Enforcer on the bench: a bare helmet, clenched teeth, steel forearms."""
from anvil_heavy import *
import bench as B
TUBES = CAGE
carve(P['face'], HEAVY, eyes=[(795,368),(871,368)], nose=(828,376,828,425,441,24,1.1), mouth=(831,486,37,'teeth'), chin=(829,533,8), guard=(829,553,32,10), bone=.7, deep=7)
def RETOUCH(IM, folder): B.gritted(IM, folder); B.heavy(IM, 11); R.repaint(IM, (.98, 1, 1), R.FOREARMS)
