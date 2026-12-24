"""Anvil's number 3, Lisenko, a Disruptor: black paint across the eyes."""
from anvil_runner import *
carve(P['face'], RUNNER, eyes=[(775,423),(866,423)], nose=(823,424,822,464,477,27,1.05), mouth=(822,503,40,'shut'), chin=(826,533,9), guard=GUARD, bone=1.2)
def RETOUCH(IM, folder): man(IM, folder, 'CenterMidfield.jpeg', ((792,362),(895,360),(850,474)), ('defenseman2.jpeg', 3)); A.stain(IM, EYES, (.3, .27, .27), .85)
