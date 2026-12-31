"""Krieg, the Cyber Maniacs' number 4, an Enforcer: the heavy armour under the welder's visor, on number 2's marks. A body of his own:
borrowed, it did not come out the same to the last byte as number 2's."""
from maniac_two_marks import *
import maniacs
FILES = {view: f'repaint/maniacs-2-{name}-c.jpeg' for view, name in (('front', 'front'), ('back', 'back'), ('side', 'left'))}
def RETOUCH(IM, folder): maniacs.renumber(IM, 4)
