"""Ramsden again, with plates of their own and hands that open: the trial of 2026-12-30. His pictures, joints and seams are those of nine_marks.py."""
import copy
import nine_marks as _n
from nine_marks import *
P = copy.deepcopy(_n.P); _r = lambda part, i: _n.P[part]['relief'][i][:2]
HIPS, SPINE, CHEST, HEAD, LEG, SHIN, FOOT = 0, 1, 2, 4, 13, 14, 15
# Part, its outlines by picture, what another plate takes from it, thickness in pixels, the bones it follows (none: those of the part). What becomes a plate no longer swells the skin.
PLATES = [
 ('torso', [_r('torso', 0)], [], 22, {CHEST: 1}), ('torso', [_r('torso', 1)], [], 22, {CHEST: 1}), ('torso', [_r('torso', 5)], [], 18, {HIPS: 1}), ('torso', [_r('torso', 6)], [_r('torso', 5)], 20, {HIPS: 1}),
 ('leg', [_r('leg', 0)], [], 30, {LEG: 1}), ('leg', [_r('leg', 1), _r('leg', 2)], [_r('leg', 0)], 20, {LEG: 1}),
 ('leg', [_r('leg', 3), _r('leg', 4)], [], 30, {LEG: .5, SHIN: .5}), ('leg', [_r('leg', 5), _r('leg', 6)], [_r('leg', 3), _r('leg', 4)], 20, {SHIN: 1}), ('leg', [_r('leg', 8), _r('leg', 7)], [], 18, {FOOT: 1}),
 ('pad', [_r('pad', 2), _r('pad', 3)], [], 26, {}), ('pad', [_r('pad', 4)], [_r('pad', 2)], 24, {}), ('pad', [_r('pad', 5)], [_r('pad', 3)], 24, {}),
]
for _part, _kept in (('torso', (2, 3, 4)), ('leg', ()), ('pad', (0, 1)), ('arm', ())): P[_part]['relief'] = [_n.P[_part]['relief'][i] for i in _kept]
# The painted fist goes: the forearm stops inside the cuff of the glove.
P['arm']['rows'] = (640, 1190)
# A rounder face: the cheeks fall back, the jaw narrows down to the chin, and the light glides over it.
_rows, _out, _ = RUNNER
P['face']['front'] = [(742, 360), (912, 360), (916, 455), (908, 490), (893, 522), (872, 552), (858, 580), (800, 580), (784, 552), (764, 522), (750, 490), (742, 455)]
carve(P['face'], (_rows, _out, 42), **{**_n._nine, 'bone': .7, 'deep': 9}); SOFT = {'face': 250, 'torso': 60, 'leg': 12, 'arm': 60, 'pad': 60, 'head': 60, 'neck': 60}
