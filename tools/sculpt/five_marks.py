"""Number 5, Quill, the Playmaker: number 9's armour, a white band on his left shoulder, and a colder temper."""
from runner import *
carve(P['face'], RUNNER, eyes=[(789,421),(878,421)], nose=(832,424,833,465,478,28,1.05), mouth=(833,502,40,'shut'), chin=(832,533,9), guard=GUARD, bone=1.2)
def RETOUCH(IM, folder):
    dress(IM, folder, 'CenterMidfield.jpeg', 5, 0, ((792,362),(895,360),(850,474))); R.band(IM, 835, [(1078,470),(1150,470),(1192,600),(1200,780),(1120,780),(1112,610)], (.83, .92, .96), 78)
