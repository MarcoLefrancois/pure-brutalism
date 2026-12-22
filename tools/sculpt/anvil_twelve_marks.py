"""Anvil's number 12, Medvedko, a Tank on the bench: short horns on a bare helmet, a brown beard, leather forearms."""
from anvil_heavy import *
import bench as B
TUBES = CAGE + [([(829 + s * 108, 256, 862), (829 + s * 148, 232, 860), (829 + s * 166, 176, 856)], [25, 16, .8]) for s in (-1, 1)]
def RETOUCH(IM, folder): B.heavy(IM, 12); leather(IM); A.stain(IM, [[(744,440),(790,440),(868,440),(914,440),(900,520),(870,562),(788,562),(760,520)]], (.36, .46, .66), .85, [[(790,452),(868,452),(870,502),(852,520),(806,520),(788,502)]])
