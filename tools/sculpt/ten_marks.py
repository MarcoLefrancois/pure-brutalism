"""Number 10, Wragg, a Striker on the bench: a teal helmet, a shut mouth and a brown beard."""
from anvil_runner import *
import bench as B
KIT = A.kit(ours=True)
carve(P['face'], RUNNER, eyes=[(774,421),(864,421)], nose=(823,424,823,464,477,28,1.05), mouth=(822,503,40,'shut'), chin=(826,533,9), guard=GUARD, bone=1.2)
def RETOUCH(IM, folder): man(IM, folder, 'CenterMidfield.jpeg', ((792,362),(895,360),(850,474))); B.light(IM, 10); A.stain(IM, JAW, (.34, .42, .56), .8, [[(796,496),(856,496),(856,508),(796,508)]])
