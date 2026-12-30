"""The goalkeeper's armour in its calm painting, for himself and for the men who borrow it."""
from one_marks import *
import retouch as R, bench as B, anvil as A, calm as C
FILES = C.views(1); SOFT = {'face': 250, 'torso': 60, 'leg': 12, 'arm': 8, 'pad': 60, 'head': 60, 'neck': 60}; INK = {'face': .45, 'neck': .45}; SEAMS = {'torso': 4, 'leg': 3, 'arm': 6}; MEND = {'torso': (30, 110), 'arm': (70, 60)}
HEAL = {}  # the dent is gone from these pictures
TOE = [(400,2055),(402,2013),(435,1980),(477,1972),(543,1984),(577,2009),(590,2050),(520,2068),(508,2047),(421,2039),(414,2057)]
def CLEAN(view, im, folder):
    """His boots have steel toes on the back and side pictures, and leather ones in front: steel everywhere."""
    if view != 'front': return
    k = im.shape[1] / 1659; a = np.zeros(im.shape[:2], np.float32); f = im.astype(np.float32); lum = f @ np.array([.114, .587, .299], np.float32)
    for side in (TOE, flip(TOE)): cv2.fillPoly(a, [(np.array(side) * k).astype(np.int32)], 1, cv2.LINE_AA)
    a = (a * np.clip((f[..., 2] - f[..., 0] - 12) / 16, 0, 1))[..., None]; im[:] = np.clip(f * (1 - a) + lum[..., None] * np.array([1.47, 1.46, 1.42], np.float32) * a, 0, 255).astype(np.uint8)
import cv2
