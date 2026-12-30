"""Ravok, the Cyber Maniacs' number 6: number 9's marks on his own three pictures. His helmet is stitched and has lost an eye, and the pad of his
right shoulder is torn down to the steel: the two pads are painted apart."""
from maniac_nine_marks import *
FILES = {view: f'repaint/maniacs-6-{name}.jpeg' for view, name in (('front', 'front'), ('back', 'back'), ('side', 'left'))}
def RETOUCH(IM, folder):
    # 'L' is the pad the sculptor builds, his left one, as the pictures show it. 'P' is its mirrored copy, his right one: each view turned
    # over, so that the torn pad lands where the left one is read. No picture shows it from his right side: his left side, in bare steel.
    for v in ('front', 'back'): IM[v + 'L'] = IM[v]; IM[v + 'P'] = IM[v][:, ::-1].copy()
    hsv = cv2.cvtColor(IM['side'], cv2.COLOR_BGR2HSV); bare = IM['side'].copy(); amber = (abs(hsv[..., 0].astype(int) - 19) < 7) & (hsv[..., 1] > 150) & (hsv[..., 2] > 140)
    bare[amber] = (133, 130, 124); IM['sideP'] = bare
