"""Anvil's number 4, Volkov, an Enforcer: his right shoulder is studded, his eyes are painted black."""
from anvil_heavy import *
TUBES = CAGE; STUDS = [('R', d, .075, .036, 'steel') for d in [(.05,.97,.1), (.45,.88,.1), (.75,.62,.1), (.2,.75,.6), (.6,.55,.58), (.2,.75,-.6), (.6,.55,-.58)]]
def RETOUCH(IM, folder): number(IM, folder, 'LeftWingMidfield.jpeg', 4, 5.7); leather(IM); A.stain(IM, [[(748,350),(910,350),(910,392),(748,392)]], (.3, .27, .27), .85)
