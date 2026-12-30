"""The Cyber Maniacs who stand on number 9's body: the same painting under the helmet of the club, with another number on the chest and the back."""
import cv2, numpy as np, bench as B, retouch as R
from calm import BONE
# Where the nine is painted on each view: the box that holds it, then the middle and height of the digits, in pixels of a 1659 x 2212 view.
SPOTS = dict(front=((885,570,985,705), (933,637), 115), back=((755,530,905,740), (830,635), 180))
def renumber(IM, n):
    ink = B.figure(n, worn=False)[1]
    for view, ((x0, y0, x1, y1), (cx, cy), height) in SPOTS.items():
        im = IM[view]; k = im.shape[1] / 1659; box = np.s_[int(y0 * k):int(y1 * k), int(x0 * k):int(x1 * k)]; hide = np.zeros(im.shape[:2], np.uint8)
        hide[box] = cv2.morphologyEx((im[box].min(2) > 165).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((15, 15))) * 255
        im[:] = cv2.inpaint(im, cv2.dilate(hide, np.ones((11, 11), np.uint8)), 9, cv2.INPAINT_TELEA)
        f = height * (.85 if n > 9 else 1) * k / ink.shape[0]; a = cv2.resize(ink, None, fx=f, fy=f, interpolation=cv2.INTER_AREA); h, w = a.shape; R.lay(im, np.broadcast_to(BONE, (h, w, 3)), a, int(cx * k - w / 2), int(cy * k - h / 2))
def dress(n): return dict(RETOUCH=lambda IM, folder: renumber(IM, n), SIZE=(2048, 1024))
