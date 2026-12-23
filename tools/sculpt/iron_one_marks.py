"""Ironport's number 1, Reid, the veteran goalkeeper, from his own front picture: a closed mouth in a grey beard, the small spikes on his helmet."""
from anvil_heavy import *
import guests as G
FILES = {**FILES, 'front': 'Callum Reid.jpeg'}; BARS = {**BARS, 'bare': []}; KIT = G.coat('iron')
P['face']['relief'] = [('front', [(812,360),(846,360),(864,420),(829,434),(794,420)], 9)] + P['face']['relief'][1:3] + [('front', [(780,440),(829,430),(878,440),(896,500),(868,545),(829,556),(790,545),(762,500)], 6)]
def RETOUCH(IM, folder): G.star(IM, folder); R.lower(IM)
