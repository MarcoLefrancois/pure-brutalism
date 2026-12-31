"""Hexley, the Cyber Maniacs' number 1: the heavy armour sealed in amber, on number 2's marks. His pictures lie on the same outline."""
from maniac_two_marks import *
from maniac_two_marks import _numbers
FILES = {view: f'repaint/maniacs-1-{name}.jpeg' for view, name in (('front', 'front'), ('back', 'back'), ('side', 'left'))}
def CLEAN(view, im, folder):
    """His numbers are black: the ones of the shoulders and thighs go. Only strokes as broad as a digit are taken, the thin lines stay."""
    k = im.shape[1] / 1659; hide = np.zeros(im.shape[:2], np.uint8); broad = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13))
    for x0, y0, x1, y1 in _numbers.get(view, []):
        box = np.s_[int(y0 * k):int(y1 * k), int(x0 * k):int(x1 * k)]; hide[box] = cv2.morphologyEx((im[box].max(2) < 60).astype(np.uint8), cv2.MORPH_OPEN, broad) * 255
    if hide.any(): im[:] = cv2.inpaint(im, cv2.dilate(hide, np.ones((9, 9), np.uint8)), 7, cv2.INPAINT_TELEA)
