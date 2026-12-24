"""Ironport's number 1, Reid, the veteran goalkeeper, from his own front picture: a closed mouth in a grey beard, the small spikes on his helmet."""
from anvil_heavy import *
import guests as G
FILES = {**FILES, 'front': 'Callum Reid.jpeg'}; BARS = {**BARS, 'bare': []}; KIT = G.coat('iron')
carve(P['face'], HEAVY, eyes=[(789,372),(872,372)], nose=(830,378,830,414,433,27,1.05), mouth=(830,472,40,'shut'), chin=(830,520,9), beard=7, bone=.7, deep=7)
def RETOUCH(IM, folder): G.star(IM, folder); R.lower(IM)
