"""Anvil's number 9, Ryabin, a Striker: two red stripes down his face."""
from anvil_runner import *
def RETOUCH(IM, folder):
    k = 1752 / 1659; man(IM, folder, '9-front.jpg', [(x * k, y * k) for x, y in ((778,415),(873,415),(827,506))])
    A.stain(IM, [[(x - 13, 392), (x + 13, 392), (x + 9, 500), (x - 9, 500)] for x in (778, 873)], (.3, .28, 1.25), .8)
